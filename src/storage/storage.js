/**
 * Storage wrapper.
 * Utilizes the BrowserAdapter (implemented in core later) to abstract chrome/browser differences.
 * Provides easy access to local and sync storage.
 */
class Storage {
  constructor(browserAdapter) {
    this.browserAdapter = browserAdapter;
  }

  async getLocal(key, defaultValue = null) {
    const data = await this.browserAdapter.storageLocalGet(key);
    return data[key] !== undefined ? data[key] : defaultValue;
  }

  async setLocal(key, value) {
    return this.browserAdapter.storageLocalSet({ [key]: value });
  }

  async getSync(key, defaultValue = null) {
    const data = await this.browserAdapter.storageSyncGet(key);
    return data[key] !== undefined ? data[key] : defaultValue;
  }

  async setSync(key, value) {
    return this.browserAdapter.storageSyncSet({ [key]: value });
  }
}

export default Storage;
