import EventBus from '../events/event-bus.js';
import RuleEngine from '../rules/rule-engine.js';
import BrowserAdapter from '../core/browser-adapter.js';

const eventBus = new EventBus('content');
const ruleEngine = new RuleEngine();
const adapter = new BrowserAdapter();

// Inject the main world script
function injectScript(filePath) {
  const script = document.createElement('script');
  // Use the adapter for getting the URL to support cross-browser natively
  script.src = (adapter.isFirefox ? browser : chrome).runtime.getURL(filePath);
  script.onload = () => {
    script.remove();
  };
  (document.head || document.documentElement).appendChild(script);
}

// Pass active rules to the injected script
async function syncRules() {
  const plugin = ruleEngine.getPluginForUrl(window.location.href);
  if (plugin) {
    const data = await adapter.storageSyncGet('activeProfile');
    const profileId = data.activeProfile || 'default';
    const profileData = await adapter.storageSyncGet(`profile_${profileId}`);
    
    let rules = {};
    if (profileData[`profile_${profileId}`] && profileData[`profile_${profileId}`].rules) {
      rules = profileData[`profile_${profileId}`].rules[plugin.id] || {};
    }

    eventBus.emit('RulesUpdated', rules);
  }
}

// Start
injectScript('inject.js');
syncRules();

// Re-sync if profile changes
eventBus.on('ProfileChanged', syncRules);
