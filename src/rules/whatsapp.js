import NotificationPlugin from './plugin-sdk.js';

class WhatsAppPlugin extends NotificationPlugin {
  get id() {
    return 'whatsapp';
  }

  match(url) {
    return url.includes('web.whatsapp.com');
  }

  detect() {
    // In a real scenario, this checks window objects
    const hasNotification = typeof window !== 'undefined' && 'Notification' in window;
    const hasServiceWorker = typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
    
    return [
      {
        id: 'NotificationConstructor',
        supported: hasNotification,
        reason: hasNotification ? 'window.Notification is available' : 'Not found',
      },
      {
        id: 'ShowNotification',
        supported: hasServiceWorker,
        reason: hasServiceWorker ? 'Service Worker API is available' : 'Not found',
      }
    ];
  }

  transform(notification, rules) {
    // Apply regex rules if provided, otherwise apply default static replacements
    let newTitle = rules.title || 'WhatsApp';
    let newBody = rules.body || 'You have a new message';

    // Advanced regex rule handling
    if (rules.regexEnabled && rules.titleRegex) {
      const regex = new RegExp(rules.titleRegex, 'i');
      if (regex.test(notification.title)) {
        newTitle = rules.regexReplacementTitle || newTitle;
      }
    }

    return {
      ...notification,
      title: newTitle,
      body: newBody,
      // If custom icon rule is 'website', we keep the original icon, 
      // otherwise we could strip it to further protect privacy.
      icon: rules.icon === 'hidden' ? '' : notification.icon
    };
  }

  capabilities() {
    return ['NotificationConstructor', 'ShowNotification'];
  }
}

export default new WhatsAppPlugin();
