/**
 * Defines the contract for all Notification Plugins.
 */
class NotificationPlugin {
  constructor() {
    if (this.constructor === NotificationPlugin) {
      throw new Error("Cannot instantiate abstract class NotificationPlugin.");
    }
  }

  /**
   * Unique identifier for the plugin.
   * @returns {string}
   */
  get id() {
    throw new Error("Must implement id getter.");
  }

  /**
   * Checks if the current URL matches this plugin's target.
   * @param {string} url - Current page URL.
   * @returns {boolean}
   */
  match(url) {
    throw new Error("Must implement match method.");
  }

  /**
   * Analyzes the environment and returns the capabilities required by this plugin.
   * @returns {Array<{id: string, supported: boolean, reason: string}>}
   */
  detect() {
    throw new Error("Must implement detect method.");
  }

  /**
   * Transforms the notification data based on privacy rules.
   * @param {Object} notification - The original notification data.
   * @param {Object} rules - The active profile rules.
   * @returns {Object} - The modified notification data.
   */
  transform(notification, rules) {
    throw new Error("Must implement transform method.");
  }

  /**
   * Lists the capabilities this plugin depends on.
   * @returns {string[]}
   */
  capabilities() {
    return ['NotificationConstructor', 'ShowNotification'];
  }
}

export default NotificationPlugin;
