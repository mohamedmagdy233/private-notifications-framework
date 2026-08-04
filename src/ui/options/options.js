import BrowserAdapter from '../../core/browser-adapter.js';

const adapter = new BrowserAdapter();
const editor = document.getElementById('rulesEditor');

async function loadRules() {
  const profile = await adapter.storageSyncGet('activeProfile');
  const activeProfile = profile.activeProfile || 'default';
  
  const data = await adapter.storageSyncGet(`profile_${activeProfile}`);
  const rules = data[`profile_${activeProfile}`] || { rules: {} };
  
  editor.value = JSON.stringify(rules, null, 2);
}

document.getElementById('saveRules').addEventListener('click', async () => {
  try {
    const rules = JSON.parse(editor.value);
    const profile = await adapter.storageSyncGet('activeProfile');
    const activeProfile = profile.activeProfile || 'default';
    
    await adapter.storageSyncSet({ [`profile_${activeProfile}`]: rules });
    alert('Rules saved!');
  } catch (e) {
    alert('Invalid JSON: ' + e.message);
  }
});

loadRules();
