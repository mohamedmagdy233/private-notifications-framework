import BrowserAdapter from '../../core/browser-adapter.js';

const adapter = new BrowserAdapter();

document.getElementById('btnOptions').addEventListener('click', () => {
  adapter.api.runtime.openOptionsPage();
});

document.getElementById('btnDebug').addEventListener('click', () => {
  adapter.api.tabs.create({ url: adapter.api.runtime.getURL('src/ui/debug/debug.html') });
});

// Load stats and settings
async function init() {
  const profile = await adapter.storageSyncGet('activeProfile');
  if (profile.activeProfile) {
    document.getElementById('profileSelect').value = profile.activeProfile;
  }
}

document.getElementById('profileSelect').addEventListener('change', async (e) => {
  await adapter.storageSyncSet({ activeProfile: e.target.value });
});

init();
