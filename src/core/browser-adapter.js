/**
 * BrowserAdapter creates a unified API surface across Chrome and Firefox.
 * Resolves Manifest V3 differences.
 */
class BrowserAdapter {
  constructor() {
    this.isFirefox = typeof browser !== 'undefined' && browser.runtime;
    this.api = this.isFirefox ? browser : chrome;
  }

  async storageLocalGet(key) {
    if (this.isFirefox) {
      return this.api.storage.local.get(key);
    }
    return new Promise((resolve) => {
      this.api.storage.local.get(key, resolve);
    });
  }

  async storageLocalSet(data) {
    if (this.isFirefox) {
      return this.api.storage.local.set(data);
    }
    return new Promise((resolve) => {
      this.api.storage.local.set(data, resolve);
    });
  }

  async storageSyncGet(key) {
    if (this.isFirefox) {
      return this.api.storage.sync.get(key);
    }
    return new Promise((resolve) => {
      this.api.storage.sync.get(key, resolve);
    });
  }

  async storageSyncSet(data) {
    if (this.isFirefox) {
      return this.api.storage.sync.set(data);
    }
    return new Promise((resolve) => {
      this.api.storage.sync.set(data, resolve);
    });
  }

  get manifest() {
    return this.api.runtime.getManifest();
  }
}

export default BrowserAdapter;
