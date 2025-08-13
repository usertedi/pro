// SafeGuard Parental Control - Content Script
// Handles keyword detection and page content filtering

class KeywordDetector {
  constructor() {
    this.rules = null;
    this.isEnabled = true;
    this.observerActive = false;
    this.searchTrie = null;
    this.normalizedKeywords = new Map();
    this.init();
  }

  async init() {
    try {
      await this.loadRules();
      this.buildSearchTrie();
      this.scanInitialContent();
      this.observeChanges();
      console.log('SafeGuard content script initialized');
    } catch (error) {
      console.error('Content script initialization failed:', error);
    }
  }

  async loadRules() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: 'getRules' }, (response) => {
        if (response && response.rules) {
          this.rules = response.rules;
          this.isEnabled = response.enabled;
        }
        resolve();
      });
    });
  }

  // Build a Trie data structure for fast keyword matching (Aho-Corasick-like)
  buildSearchTrie() {
    this.searchTrie = new TrieNode();
    this.normalizedKeywords.clear();

    if (!this.rules || !this.rules.keywords) return;

    // Process all languages
    for (const [lang, keywords] of Object.entries(this.rules.keywords)) {
      for (const keyword of keywords) {
        const normalized = this.normalizeText(keyword);
        this.normalizedKeywords.set(normalized, keyword);
        this.addToTrie(normalized);
      }
    }

    // Process category-based keywords
    if (this.rules.categories) {
      for (const [categoryName, category] of Object.entries(this.rules.categories)) {
        if (category.enabled && category.keywords) {
          for (const keyword of category.keywords) {
            const normalized = this.normalizeText(keyword);
            this.normalizedKeywords.set(normalized, keyword);
            this.addToTrie(normalized);
          }
        }
      }
    }
  }

  addToTrie(keyword) {
    let node = this.searchTrie;
    for (const char of keyword) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }
      node = node.children[char];
    }
    node.isEndOfWord = true;
    node.keyword = keyword;
  }

  normalizeText(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
      .replace(/[^\w\s]/g, ' ') // Replace punctuation with spaces
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim();
  }

  scanInitialContent() {
    if (!this.isEnabled) return;

    const content = this.extractTextContent(document.body);
    if (this.containsHarmfulKeywords(content)) {
      this.blockPage('Harmful content detected on this page');
    }
  }

  extractTextContent(element) {
    if (!element) return '';

    // Skip script and style elements
    if (element.tagName === 'SCRIPT' || element.tagName === 'STYLE') {
      return '';
    }

    let text = '';
    for (const node of element.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        text += node.textContent + ' ';
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        text += this.extractTextContent(node) + ' ';
      }
    }

    return text;
  }

  containsHarmfulKeywords(text) {
    if (!text || !this.searchTrie) return false;

    const normalizedText = this.normalizeText(text);
    const words = normalizedText.split(/\s+/);
    
    // Check individual words and phrases
    for (let i = 0; i < words.length; i++) {
      // Check single words
      if (this.searchInTrie(words[i])) {
        return true;
      }

      // Check phrases (up to 5 words)
      for (let j = i + 1; j < Math.min(i + 5, words.length); j++) {
        const phrase = words.slice(i, j + 1).join(' ');
        if (this.searchInTrie(phrase)) {
          return true;
        }
      }
    }

    // Also check for partial matches in the full text
    return this.searchInTriePartial(normalizedText);
  }

  searchInTrie(word) {
    let node = this.searchTrie;
    for (const char of word) {
      if (!node.children[char]) {
        return false;
      }
      node = node.children[char];
    }
    return node.isEndOfWord;
  }

  searchInTriePartial(text) {
    // Sliding window approach for finding keywords anywhere in text
    for (let i = 0; i < text.length; i++) {
      let node = this.searchTrie;
      for (let j = i; j < text.length; j++) {
        const char = text[j];
        if (!node.children[char]) {
          break;
        }
        node = node.children[char];
        if (node.isEndOfWord) {
          return true;
        }
      }
    }
    return false;
  }

  observeChanges() {
    if (this.observerActive) return;

    const observer = new MutationObserver((mutations) => {
      if (!this.isEnabled) return;

      let shouldCheck = false;
      for (const mutation of mutations) {
        if (mutation.type === 'childList') {
          for (const node of mutation.addedNodes) {
            if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
              shouldCheck = true;
              break;
            }
          }
        } else if (mutation.type === 'characterData') {
          shouldCheck = true;
        }
        if (shouldCheck) break;
      }

      if (shouldCheck) {
        // Debounce the check to avoid excessive processing
        clearTimeout(this.checkTimeout);
        this.checkTimeout = setTimeout(() => {
          this.checkNewContent(mutations);
        }, 100);
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });

    this.observerActive = true;
  }

  checkNewContent(mutations) {
    for (const mutation of mutations) {
      if (mutation.type === 'childList') {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const content = this.extractTextContent(node);
            if (this.containsHarmfulKeywords(content)) {
              this.blockPage('Harmful content detected in new page content');
              return;
            }
          } else if (node.nodeType === Node.TEXT_NODE) {
            if (this.containsHarmfulKeywords(node.textContent)) {
              this.blockPage('Harmful content detected in text');
              return;
            }
          }
        }
      } else if (mutation.type === 'characterData') {
        if (this.containsHarmfulKeywords(mutation.target.textContent)) {
          this.blockPage('Harmful content detected in modified text');
          return;
        }
      }
    }
  }

  blockPage(reason) {
    console.log('Blocking page:', reason, 'URL:', window.location.href);
    
    // Create blocking overlay
    const overlay = document.createElement('div');
    overlay.id = 'safeguard-block-overlay';
    overlay.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #fff;
        z-index: 999999;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        font-family: Arial, sans-serif;
        text-align: center;
        padding: 20px;
        box-sizing: border-box;
      ">
        <div style="
          max-width: 500px;
          background: #f8f9fa;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        ">
          <div style="
            width: 80px;
            height: 80px;
            background: #dc3545;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            color: white;
            font-size: 40px;
          ">⚠</div>
          <h2 style="color: #dc3545; margin: 0 0 15px 0;">Access Blocked</h2>
          <p style="color: #666; margin: 0 0 20px 0; line-height: 1.5;">
            This page has been blocked by SafeGuard Parental Control due to inappropriate content.
          </p>
          <p style="color: #888; font-size: 14px; margin: 0;">
            Reason: ${reason}
          </p>
          <button onclick="window.history.back()" style="
            margin-top: 20px;
            padding: 10px 20px;
            background: #007bff;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
          ">Go Back</button>
        </div>
      </div>
    `;

    // Remove all existing content
    document.documentElement.innerHTML = overlay.outerHTML;
    
    // Prevent navigation
    window.stop();
  }

  // Update rules when they change
  updateRules(newRules, enabled) {
    this.rules = newRules;
    this.isEnabled = enabled;
    this.buildSearchTrie();
  }
}

// Trie node class for efficient keyword matching
class TrieNode {
  constructor() {
    this.children = {};
    this.isEndOfWord = false;
    this.keyword = null;
  }
}

// Initialize detector when DOM is ready
let keywordDetector;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    keywordDetector = new KeywordDetector();
  });
} else {
  keywordDetector = new KeywordDetector();
}

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.action) {
    case 'updateRules':
      if (keywordDetector) {
        keywordDetector.updateRules(message.rules, message.enabled);
      }
      sendResponse({ success: true });
      break;
    
    case 'checkKeywords':
      if (keywordDetector) {
        const content = keywordDetector.extractTextContent(document.body);
        const hasHarmfulContent = keywordDetector.containsHarmfulKeywords(content);
        sendResponse({ hasHarmfulContent, url: window.location.href });
      }
      break;
  }
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { KeywordDetector, TrieNode };
}