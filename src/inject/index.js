import EventBus from '../events/event-bus.js';

const eventBus = new EventBus('inject');
let activeRules = {};

function initCapabilityDetection() {
  const capabilities = [];
  
  try {
    const hasNotification = typeof window !== 'undefined' && 'Notification' in window;
    capabilities.push({
      id: 'NotificationConstructor',
      confidence: hasNotification ? 'Supported' : 'Impossible',
      reason: hasNotification ? 'window.Notification is available' : 'Object missing'
    });
  } catch (e) {
    capabilities.push({ id: 'NotificationConstructor', confidence: 'Blocked', reason: e.message });
  }

  try {
    const hasSW = typeof ServiceWorkerRegistration !== 'undefined' && 'showNotification' in ServiceWorkerRegistration.prototype;
    capabilities.push({
      id: 'ShowNotification',
      confidence: hasSW ? 'Likely Supported' : 'Impossible',
      reason: hasSW ? 'Service Worker API is available, but out-of-context push interception is impossible' : 'Missing'
    });
  } catch (e) {
    capabilities.push({ id: 'ShowNotification', confidence: 'Blocked', reason: e.message });
  }

  eventBus.emit('InjectionSucceeded', { capabilities });
}

function overrideNotificationAPI() {
  if (typeof window.Notification !== 'undefined') {
    const OriginalNotification = window.Notification;

    window.Notification = function(title, options) {
      eventBus.emit('NotificationDetected', { api: 'NotificationConstructor', original: { title, options } });

      if (activeRules.enabled !== false) {
        // We apply a basic transformation here, normally this would call the rule engine.
        // For simplicity in the inject script, the content script passes down pre-calculated rules for this host.
        const modifiedTitle = activeRules.title || 'Private Notification';
        const modifiedOptions = { ...options, body: activeRules.body || 'You have a new message' };
        
        eventBus.emit('NotificationModified', { api: 'NotificationConstructor' });
        return new OriginalNotification(modifiedTitle, modifiedOptions);
      }
      
      return new OriginalNotification(title, options);
    };

    Object.assign(window.Notification, OriginalNotification);
    window.Notification.prototype = OriginalNotification.prototype;
  }
}

function overrideServiceWorkerAPI() {
  if (typeof ServiceWorkerRegistration !== 'undefined' && ServiceWorkerRegistration.prototype.showNotification) {
    const originalShowNotification = ServiceWorkerRegistration.prototype.showNotification;

    ServiceWorkerRegistration.prototype.showNotification = function(title, options) {
      eventBus.emit('NotificationDetected', { api: 'ShowNotification', original: { title, options } });

      if (activeRules.enabled !== false) {
        const modifiedTitle = activeRules.title || 'Private Notification';
        const modifiedOptions = { ...options, body: activeRules.body || 'You have a new message' };
        
        eventBus.emit('NotificationModified', { api: 'ShowNotification' });
        return originalShowNotification.call(this, modifiedTitle, modifiedOptions);
      }

      return originalShowNotification.call(this, title, options);
    };
  }
}

// Listen for rules update from content script
eventBus.on('RulesUpdated', (payload) => {
  activeRules = payload;
});

// Initialization
try {
  initCapabilityDetection();
  overrideNotificationAPI();
  overrideServiceWorkerAPI();
} catch (error) {
  eventBus.emit('InjectionFailed', { error: error.message });
}
