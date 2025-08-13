// SafeGuard Parental Control - Background Service Worker
// Handles URL filtering and rule management

class SafeGuardFilter {
  constructor() {
    this.rules = null;
    this.isEnabled = true;
    this.init();
  }

  async init() {
    try {
      await this.loadRules();
      await this.setupWebRequestFiltering();
      await this.setupDeclarativeRules();
      console.log('SafeGuard initialized successfully');
    } catch (error) {
      console.error('SafeGuard initialization failed:', error);
    }
  }

  async loadRules() {
    try {
      // Try to load from local storage first (user customizations)
      const stored = await chrome.storage.local.get(['customRules', 'isEnabled']);
      
      if (stored.customRules) {
        this.rules = stored.customRules;
        console.log('Loaded custom rules from storage');
      } else {
        // Load default rules from data/rules.json
        const response = await fetch(chrome.runtime.getURL('data/rules.json'));
        this.rules = await response.json();
        console.log('Loaded default rules from file');
      }

      this.isEnabled = stored.isEnabled !== undefined ? stored.isEnabled : true;
    } catch (error) {
      console.error('Failed to load rules:', error);
      this.rules = { blocked_sites: [], keywords: { en: [], am: [] }, whitelist: [] };
    }
  }

  async setupWebRequestFiltering() {
    // Remove existing listeners
    if (chrome.webRequest.onBeforeRequest.hasListener(this.handleRequest)) {
      chrome.webRequest.onBeforeRequest.removeListener(this.handleRequest);
    }

    // Add new listener
    chrome.webRequest.onBeforeRequest.addListener(
      this.handleRequest.bind(this),
      { urls: ["<all_urls>"] },
      ["blocking"]
    );
  }

  async setupDeclarativeRules() {
    try {
      // Clear existing rules
      const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
      const ruleIds = existingRules.map(rule => rule.id);
      
      if (ruleIds.length > 0) {
        await chrome.declarativeNetRequest.updateDynamicRules({
          removeRuleIds: ruleIds
        });
      }

      // Create new blocking rules
      const newRules = [];
      let ruleId = 1;

      // Add blocked sites rules
      for (const site of this.rules.blocked_sites || []) {
        newRules.push({
          id: ruleId++,
          priority: 1,
          action: { type: "block" },
          condition: {
            urlFilter: this.convertWildcardToFilter(site),
            resourceTypes: ["main_frame"]
          }
        });
      }

      // Add blocked patterns rules
      for (const pattern of this.rules.blocked_patterns || []) {
        newRules.push({
          id: ruleId++,
          priority: 1,
          action: { type: "block" },
          condition: {
            regexFilter: pattern,
            resourceTypes: ["main_frame"]
          }
        });
      }

      if (newRules.length > 0) {
        await chrome.declarativeNetRequest.updateDynamicRules({
          addRules: newRules
        });
        console.log(`Added ${newRules.length} declarative rules`);
      }
    } catch (error) {
      console.error('Failed to setup declarative rules:', error);
    }
  }

  convertWildcardToFilter(wildcard) {
    // Convert wildcard patterns to declarativeNetRequest filter format
    if (wildcard.startsWith('*.')) {
      return wildcard.substring(2); // Remove *. prefix
    }
    return wildcard;
  }

  handleRequest(details) {
    if (!this.isEnabled || !this.rules) {
      return { cancel: false };
    }

    const url = details.url;
    const hostname = new URL(url).hostname;

    // Check whitelist first
    if (this.isWhitelisted(hostname)) {
      return { cancel: false };
    }

    // Check if URL should be blocked
    if (this.shouldBlockUrl(url, hostname)) {
      console.log('Blocked URL:', url);
      return {
        redirectUrl: chrome.runtime.getURL('blocked.html?url=' + encodeURIComponent(url))
      };
    }

    return { cancel: false };
  }

  isWhitelisted(hostname) {
    if (!this.rules.whitelist) return false;
    
    return this.rules.whitelist.some(whitelistEntry => {
      if (whitelistEntry.includes('*')) {
        const pattern = whitelistEntry.replace(/\*/g, '.*');
        return new RegExp(pattern).test(hostname);
      }
      return hostname.includes(whitelistEntry);
    });
  }

  shouldBlockUrl(url, hostname) {
    // Check exact matches
    for (const blockedSite of this.rules.blocked_sites || []) {
      if (this.matchesPattern(hostname, blockedSite)) {
        return true;
      }
    }

    // Check regex patterns
    for (const pattern of this.rules.blocked_patterns || []) {
      try {
        if (new RegExp(pattern, 'i').test(url)) {
          return true;
        }
      } catch (e) {
        console.warn('Invalid regex pattern:', pattern, e);
      }
    }

    // Check category-based blocking
    if (this.rules.categories) {
      for (const [categoryName, category] of Object.entries(this.rules.categories)) {
        if (category.enabled && category.sites) {
          for (const site of category.sites) {
            if (this.matchesPattern(hostname, site)) {
              return true;
            }
          }
        }
      }
    }

    return false;
  }

  matchesPattern(hostname, pattern) {
    if (pattern.startsWith('*.')) {
      const domain = pattern.substring(2);
      return hostname.endsWith(domain);
    }
    return hostname.includes(pattern);
  }

  // Public methods for extension management
  async updateRules(newRules) {
    this.rules = newRules;
    await chrome.storage.local.set({ customRules: newRules });
    await this.setupDeclarativeRules();
  }

  async toggleEnabled(enabled) {
    this.isEnabled = enabled;
    await chrome.storage.local.set({ isEnabled: enabled });
  }

  async addBlockedSite(site) {
    if (!this.rules.blocked_sites.includes(site)) {
      this.rules.blocked_sites.push(site);
      await this.updateRules(this.rules);
    }
  }

  async removeBlockedSite(site) {
    const index = this.rules.blocked_sites.indexOf(site);
    if (index > -1) {
      this.rules.blocked_sites.splice(index, 1);
      await this.updateRules(this.rules);
    }
  }
}

// Initialize the filter
const safeGuardFilter = new SafeGuardFilter();

// Listen for messages from popup/dashboard
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.action) {
    case 'getRules':
      sendResponse({ rules: safeGuardFilter.rules, enabled: safeGuardFilter.isEnabled });
      break;
    
    case 'updateRules':
      safeGuardFilter.updateRules(message.rules).then(() => {
        sendResponse({ success: true });
      });
      return true; // Async response
    
    case 'toggleEnabled':
      safeGuardFilter.toggleEnabled(message.enabled).then(() => {
        sendResponse({ success: true });
      });
      return true;
    
    case 'addBlockedSite':
      safeGuardFilter.addBlockedSite(message.site).then(() => {
        sendResponse({ success: true });
      });
      return true;
    
    case 'removeBlockedSite':
      safeGuardFilter.removeBlockedSite(message.site).then(() => {
        sendResponse({ success: true });
      });
      return true;
    
    case 'checkKeywords':
      // This will be handled by content script
      chrome.tabs.sendMessage(sender.tab.id, message);
      break;
  }
});

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('SafeGuard Parental Control installed');
    chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') });
  }
});

// Export for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SafeGuardFilter;
}