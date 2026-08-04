/**
 * EventBus for cross-context communication.
 * Handles dispatching and listening to events within the same context,
 * and seamlessly bridges window (inject <-> content) and runtime (content <-> background).
 */

class EventBus {
  constructor(context) {
    this.context = context; // 'inject', 'content', 'background', 'popup', 'options', 'debug'
    this.listeners = new Map();
    this.setupListeners();
  }

  setupListeners() {
    // Listen to local window messages (used by inject and content scripts)
    if (typeof window !== 'undefined') {
      window.addEventListener('message', (event) => {
        if (event.source !== window || !event.data || event.data.type !== 'PRIVATE_NOTIFICATIONS_EVENT') {
          return;
        }
        
        // Prevent infinite loops if event was dispatched by this context
        if (event.data.sourceContext === this.context) {
          return;
        }

        this._trigger(event.data.eventName, event.data.payload, event.data.sourceContext);
      });
    }

    // Listen to extension runtime messages (used by content, background, popup, etc.)
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
      chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if (message.type !== 'PRIVATE_NOTIFICATIONS_EVENT') {
          return false;
        }
        
        if (message.sourceContext === this.context) {
          return false;
        }

        this._trigger(message.eventName, message.payload, message.sourceContext);
        
        // Always send a simple response to keep the channel clean, unless it's an async request
        sendResponse({ received: true });
        return false;
      });
    }
  }

  on(eventName, callback) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    this.listeners.get(eventName).add(callback);
  }

  off(eventName, callback) {
    if (this.listeners.has(eventName)) {
      this.listeners.get(eventName).delete(callback);
    }
  }

  emit(eventName, payload = {}) {
    // 1. Trigger local listeners
    this._trigger(eventName, payload, this.context);

    const message = {
      type: 'PRIVATE_NOTIFICATIONS_EVENT',
      sourceContext: this.context,
      eventName,
      payload
    };

    // 2. Broadcast to Window (for inject <-> content)
    if (typeof window !== 'undefined' && window.postMessage) {
      window.postMessage(message, '*');
    }

    // 3. Broadcast to Runtime (for content <-> background/ui)
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
      // Content scripts send to background. Background sends to all tabs?
      // For simplicity, emit to runtime. Background script should handle relaying if needed.
      chrome.runtime.sendMessage(message).catch(() => {
        // Ignore errors when no listeners are available
      });
    }
  }

  _trigger(eventName, payload, sourceContext) {
    if (this.listeners.has(eventName)) {
      this.listeners.get(eventName).forEach((callback) => {
        try {
          callback(payload, sourceContext);
        } catch (error) {
          // Fallback console log since Logger might use EventBus
          console.error(`Error in EventBus listener for ${eventName}:`, error);
        }
      });
    }
  }
}

export default EventBus;
