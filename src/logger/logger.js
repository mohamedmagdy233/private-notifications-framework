/**
 * Logger utility.
 * Emits LogGenerated events through the EventBus so they can be centrally stored
 * in chrome.storage.local by the background script, supporting a 1000-log history limit.
 */
class Logger {
  constructor(eventBus, context) {
    this.eventBus = eventBus;
    this.context = context;
  }

  _log(level, message, data = null) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      level,
      context: this.context,
      message,
      data
    };

    // Console output for immediate debugging in dev
    if (level === 'ERROR') {
      console.error(`[${this.context}] ${message}`, data || '');
    } else if (level === 'WARN') {
      console.warn(`[${this.context}] ${message}`, data || '');
    } else if (level === 'INFO') {
      console.info(`[${this.context}] ${message}`, data || '');
    } else {
      // DEBUG
      console.debug(`[${this.context}] ${message}`, data || '');
    }

    // Emit to EventBus for central storage (handled by background script)
    if (this.eventBus) {
      this.eventBus.emit('LogGenerated', logEntry);
    }
  }

  info(message, data) {
    this._log('INFO', message, data);
  }

  warn(message, data) {
    this._log('WARN', message, data);
  }

  error(message, data) {
    this._log('ERROR', message, data);
  }

  debug(message, data) {
    this._log('DEBUG', message, data);
  }
}

export default Logger;
