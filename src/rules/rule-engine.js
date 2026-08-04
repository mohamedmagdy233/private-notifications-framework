import whatsapp from './whatsapp.js';

/**
 * The Decision Engine evaluates capabilities before transforming notifications.
 */
class DecisionEngine {
  constructor() {
    this.plugins = [whatsapp];
  }

  getPluginForUrl(url) {
    return this.plugins.find(plugin => plugin.match(url));
  }

  /**
   * Processes the notification through the capability decision tree.
   * @param {string} url 
   * @param {Object} notificationData 
   * @param {Object} userRules 
   * @param {string} triggeredApi - e.g., 'NotificationConstructor' or 'ShowNotification'
   * @param {Array} currentCapabilities - Array of capabilities from inject.js
   * @returns {Object} result - { action: 'TRANSFORM'|'PASS'|'EXPLAIN', payload: NotificationData, reason: string }
   */
  process(url, notificationData, userRules, triggeredApi, currentCapabilities = []) {
    const plugin = this.getPluginForUrl(url);
    if (!plugin) {
      return { action: 'PASS', payload: notificationData, reason: 'No plugin matched' };
    }
    
    const rules = userRules[plugin.id] || {};
    if (rules.enabled === false) {
      return { action: 'PASS', payload: notificationData, reason: 'Plugin disabled by user' };
    }

    // Capability Evaluation Decision
    const requiredCaps = plugin.capabilities();
    const specificCap = currentCapabilities.find(c => c.id === triggeredApi);

    if (!specificCap || specificCap.confidence === 'Blocked' || specificCap.confidence === 'Impossible') {
      return { 
        action: 'EXPLAIN', 
        payload: notificationData, 
        reason: `Modification impossible. Browser security blocked interception of ${triggeredApi}.` 
      };
    }

    // Proceed to transform
    const transformed = plugin.transform(notificationData, rules);
    return { action: 'TRANSFORM', payload: transformed, reason: 'Capability supported, rule applied.' };
  }
}

export default DecisionEngine;
