import BrowserAdapter from '../../core/browser-adapter.js';

const adapter = new BrowserAdapter();

async function loadCapabilities() {
  const capData = await adapter.storageLocalGet('capability_registry');
  const caps = capData.capability_registry || [];
  
  const container = document.getElementById('capabilities');
  container.innerHTML = caps.map(c => 
    `<p>${c.id}: <span class="${c.supported ? 'status-ok' : 'status-fail'}">${c.supported ? '✅ Supported' : '❌ Impossible'}</span> - ${c.reason}</p>`
  ).join('');
}

async function loadLogs() {
  const logData = await adapter.storageLocalGet('logs');
  const logs = logData.logs || [];
  
  const container = document.getElementById('logs');
  container.innerHTML = logs.map(l => 
    `<li>[${l.timestamp}] [${l.level}] [${l.context}] ${l.message}</li>`
  ).join('');
}

document.getElementById('testNotification').addEventListener('click', () => {
  if ('Notification' in window) {
    Notification.requestPermission().then(p => {
      if (p === 'granted') {
        new Notification('Test API', { body: 'This is a test' });
      } else {
        alert('Permission not granted.');
      }
    });
  }
});

document.getElementById('exportDebug').addEventListener('click', async () => {
  const capData = await adapter.storageLocalGet('capability_registry');
  const logData = await adapter.storageLocalGet('logs');
  
  const report = {
    version: adapter.manifest.version,
    browser: navigator.userAgent,
    capabilities: capData.capability_registry || [],
    logs: logData.logs || [],
    generatedAt: new Date().toISOString()
  };

  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `debug-report-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

loadCapabilities();
loadLogs();
