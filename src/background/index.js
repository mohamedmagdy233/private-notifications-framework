import EventBus from '../events/event-bus.js';
import BrowserAdapter from '../core/browser-adapter.js';
import Storage from '../storage/storage.js';
import Stats from '../stats/stats.js';

const eventBus = new EventBus('background');
const adapter = new BrowserAdapter();
const storage = new Storage(adapter);
const stats = new Stats(storage, eventBus);

// Initialize Stats
stats.init();

// Handle Logs
eventBus.on('LogGenerated', async (logEntry) => {
  const logs = await storage.getLocal('logs', []);
  logs.unshift(logEntry); // Add to beginning
  
  if (logs.length > 1000) {
    logs.pop(); // Keep only 1000
  }
  
  await storage.setLocal('logs', logs);
});

// Handle Telemetry and Stats
eventBus.on('NotificationDetected', () => {
  stats.increment('received');
});

eventBus.on('NotificationModified', () => {
  stats.increment('modified');
});

// Update capability registry
eventBus.on('InjectionSucceeded', async ({ capabilities }) => {
  await storage.setLocal('capability_registry', capabilities);
  
  // Update badge for this tab?
  // adapter.api.action.setBadgeText({ text: 'On' });
});
