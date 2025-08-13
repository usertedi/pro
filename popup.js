// SafeGuard Popup Script
// Handles popup interface interactions and status display

class PopupController {
  constructor() {
    this.currentTab = null;
    this.extensionData = null;
    this.init();
  }

  async init() {
    try {
      await this.getCurrentTab();
      await this.loadExtensionData();
      await this.loadStatistics();
      this.setupEventListeners();
      this.updateUI();
      this.hideLoading();
    } catch (error) {
      console.error('Popup initialization failed:', error);
      this.showError('Failed to initialize popup');
    }
  }

  async getCurrentTab() {
    return new Promise((resolve) => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs[0]) {
          this.currentTab = tabs[0];
        }
        resolve();
      });
    });
  }

  async loadExtensionData() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: 'getRules' }, (response) => {
        if (response) {
          this.extensionData = response;
        }
        resolve();
      });
    });
  }

  async loadStatistics() {
    return new Promise((resolve) => {
      chrome.storage.local.get(['blockedStats'], (result) => {
        this.stats = result.blockedStats || {
          totalBlocked: 0,
          blockedToday: 0,
          lastReset: new Date().toDateString()
        };

        // Reset daily count if it's a new day
        const today = new Date().toDateString();
        if (this.stats.lastReset !== today) {
          this.stats.blockedToday = 0;
          this.stats.lastReset = today;
          chrome.storage.local.set({ blockedStats: this.stats });
        }

        resolve();
      });
    });
  }

  setupEventListeners() {
    // Toggle switch
    const toggleSwitch = document.getElementById('toggle-switch');
    if (toggleSwitch) {
      toggleSwitch.addEventListener('click', () => this.toggleProtection());
    }

    // Dashboard button
    const dashboardBtn = document.getElementById('open-dashboard');
    if (dashboardBtn) {
      dashboardBtn.addEventListener('click', () => this.openDashboard());
    }

    // Report site button
    const reportBtn = document.getElementById('report-site');
    if (reportBtn) {
      reportBtn.addEventListener('click', () => this.reportSite());
    }

    // Whitelist site button
    const whitelistBtn = document.getElementById('whitelist-site');
    if (whitelistBtn) {
      whitelistBtn.addEventListener('click', () => this.whitelistSite());
    }
  }

  updateUI() {
    this.updateStatus();
    this.updateCurrentSite();
    this.updateStatistics();
  }

  updateStatus() {
    const statusEl = document.getElementById('status');
    const statusTextEl = document.getElementById('status-text');
    const toggleSwitchEl = document.getElementById('toggle-switch');

    if (!this.extensionData) return;

    const isEnabled = this.extensionData.enabled;

    if (isEnabled) {
      statusEl.className = 'status active';
      statusTextEl.textContent = 'Protection Active';
      toggleSwitchEl.classList.add('active');
    } else {
      statusEl.className = 'status inactive';
      statusTextEl.textContent = 'Protection Disabled';
      toggleSwitchEl.classList.remove('active');
    }
  }

  updateCurrentSite() {
    const siteStatusEl = document.getElementById('site-status');
    const siteUrlEl = document.getElementById('site-url');
    const whitelistBtn = document.getElementById('whitelist-site');

    if (!this.currentTab || !this.currentTab.url) {
      siteUrlEl.textContent = 'No active tab';
      return;
    }

    const url = this.currentTab.url;
    const hostname = new URL(url).hostname;

    siteUrlEl.textContent = hostname;

    if (this.extensionData && this.extensionData.rules) {
      const isBlocked = this.isUrlBlocked(url, hostname);
      const isWhitelisted = this.isUrlWhitelisted(hostname);

      if (isBlocked) {
        siteStatusEl.textContent = '🚫 Blocked Site';
        siteStatusEl.style.color = '#dc3545';
        whitelistBtn.style.display = 'block';
      } else if (isWhitelisted) {
        siteStatusEl.textContent = '✅ Whitelisted Site';
        siteStatusEl.style.color = '#28a745';
        whitelistBtn.style.display = 'none';
      } else {
        siteStatusEl.textContent = '🟢 Safe Site';
        siteStatusEl.style.color = '#28a745';
        whitelistBtn.style.display = 'none';
      }
    }
  }

  updateStatistics() {
    const blockedTodayEl = document.getElementById('blocked-today');
    const totalBlockedEl = document.getElementById('total-blocked');

    if (blockedTodayEl) {
      blockedTodayEl.textContent = this.stats.blockedToday.toString();
    }

    if (totalBlockedEl) {
      totalBlockedEl.textContent = this.stats.totalBlocked.toString();
    }
  }

  isUrlBlocked(url, hostname) {
    if (!this.extensionData || !this.extensionData.rules) return false;

    const rules = this.extensionData.rules;

    // Check blocked sites
    for (const blockedSite of rules.blocked_sites || []) {
      if (this.matchesPattern(hostname, blockedSite)) {
        return true;
      }
    }

    // Check blocked patterns
    for (const pattern of rules.blocked_patterns || []) {
      try {
        if (new RegExp(pattern, 'i').test(url)) {
          return true;
        }
      } catch (e) {
        // Invalid regex
      }
    }

    // Check categories
    if (rules.categories) {
      for (const [categoryName, category] of Object.entries(rules.categories)) {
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

  isUrlWhitelisted(hostname) {
    if (!this.extensionData || !this.extensionData.rules || !this.extensionData.rules.whitelist) {
      return false;
    }

    return this.extensionData.rules.whitelist.some(whitelistEntry => {
      if (whitelistEntry.includes('*')) {
        const pattern = whitelistEntry.replace(/\*/g, '.*');
        return new RegExp(pattern).test(hostname);
      }
      return hostname.includes(whitelistEntry);
    });
  }

  matchesPattern(hostname, pattern) {
    if (pattern.startsWith('*.')) {
      const domain = pattern.substring(2);
      return hostname.endsWith(domain);
    }
    return hostname.includes(pattern);
  }

  async toggleProtection() {
    const newState = !this.extensionData.enabled;

    try {
      await new Promise((resolve) => {
        chrome.runtime.sendMessage(
          { action: 'toggleEnabled', enabled: newState },
          (response) => {
            if (response && response.success) {
              this.extensionData.enabled = newState;
              this.updateStatus();
            }
            resolve();
          }
        );
      });
    } catch (error) {
      console.error('Failed to toggle protection:', error);
      this.showError('Failed to toggle protection');
    }
  }

  openDashboard() {
    chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') });
    window.close();
  }

  async reportSite() {
    if (!this.currentTab || !this.currentTab.url) return;

    const url = this.currentTab.url;
    const hostname = new URL(url).hostname;

    // Create a simple report (in a real app, this might send to a server)
    const report = {
      url: hostname,
      fullUrl: url,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      reason: 'User reported as inappropriate'
    };

    try {
      // Store report locally
      const { reports = [] } = await new Promise(resolve => {
        chrome.storage.local.get(['reports'], resolve);
      });

      reports.push(report);
      
      await new Promise(resolve => {
        chrome.storage.local.set({ reports }, resolve);
      });

      // Show confirmation
      this.showNotification('Site reported successfully', 'success');

    } catch (error) {
      console.error('Failed to report site:', error);
      this.showError('Failed to report site');
    }
  }

  async whitelistSite() {
    if (!this.currentTab || !this.currentTab.url) return;

    const hostname = new URL(this.currentTab.url).hostname;

    try {
      // Add to whitelist
      const updatedRules = { ...this.extensionData.rules };
      if (!updatedRules.whitelist) {
        updatedRules.whitelist = [];
      }

      if (!updatedRules.whitelist.includes(hostname)) {
        updatedRules.whitelist.push(hostname);

        await new Promise((resolve) => {
          chrome.runtime.sendMessage(
            { action: 'updateRules', rules: updatedRules },
            (response) => {
              if (response && response.success) {
                this.extensionData.rules = updatedRules;
                this.updateCurrentSite();
                this.showNotification('Site added to whitelist', 'success');
              }
              resolve();
            }
          );
        });
      }
    } catch (error) {
      console.error('Failed to whitelist site:', error);
      this.showError('Failed to whitelist site');
    }
  }

  showNotification(message, type = 'info') {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 10px;
      left: 10px;
      right: 10px;
      padding: 10px;
      border-radius: 5px;
      background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
      color: ${type === 'success' ? '#155724' : '#721c24'};
      border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
      z-index: 1000;
      font-size: 14px;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 3000);
  }

  hideLoading() {
    const loadingEl = document.getElementById('loading');
    const mainContentEl = document.getElementById('main-content');

    if (loadingEl) loadingEl.style.display = 'none';
    if (mainContentEl) mainContentEl.style.display = 'block';
  }

  showError(message) {
    const loadingEl = document.getElementById('loading');
    const mainContentEl = document.getElementById('main-content');
    const errorContentEl = document.getElementById('error-content');
    const errorMessageEl = document.getElementById('error-message');

    if (loadingEl) loadingEl.style.display = 'none';
    if (mainContentEl) mainContentEl.style.display = 'none';
    if (errorContentEl) errorContentEl.style.display = 'block';
    if (errorMessageEl) errorMessageEl.textContent = message;
  }
}

// Initialize popup when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new PopupController();
});

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'statsUpdated') {
    // Refresh statistics if popup is open
    const popup = window.popupController;
    if (popup) {
      popup.loadStatistics().then(() => {
        popup.updateStatistics();
      });
    }
  }
});