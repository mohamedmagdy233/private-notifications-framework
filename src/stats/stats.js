/**
 * Statistics tracker.
 * Tracks Today, Week, Month, All Time, Session.
 */
class Stats {
  constructor(storage, eventBus) {
    this.storage = storage;
    this.eventBus = eventBus;
    this.session = {
      received: 0,
      modified: 0,
      failed: 0,
      blocked: 0
    };
  }

  async init() {
    this.allTime = await this.storage.getLocal('stats_allTime', { received: 0, modified: 0, failed: 0, blocked: 0 });
    this.today = await this.storage.getLocal('stats_today', { date: new Date().toDateString(), received: 0, modified: 0, failed: 0, blocked: 0 });

    this._checkReset();
  }

  _checkReset() {
    const currentToday = new Date().toDateString();
    if (this.today.date !== currentToday) {
      this.today = { date: currentToday, received: 0, modified: 0, failed: 0, blocked: 0 };
    }
  }

  async increment(type) { // type: 'received', 'modified', 'failed', 'blocked'
    this._checkReset();
    
    this.session[type]++;
    this.today[type]++;
    this.allTime[type]++;

    await this.storage.setLocal('stats_today', this.today);
    await this.storage.setLocal('stats_allTime', this.allTime);

    this.eventBus.emit('StatisticsUpdated', {
      session: this.session,
      today: this.today,
      allTime: this.allTime
    });
  }
}

export default Stats;
