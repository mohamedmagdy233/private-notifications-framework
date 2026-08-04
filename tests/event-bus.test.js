import { describe, it, expect, vi } from 'vitest';
import EventBus from '../src/events/event-bus.js';

describe('EventBus', () => {
  it('should emit and listen to events locally', () => {
    const bus = new EventBus('test');
    const callback = vi.fn();
    
    bus.on('TestEvent', callback);
    bus.emit('TestEvent', { data: 123 });
    
    expect(callback).toHaveBeenCalledWith({ data: 123 }, 'test');
  });

  it('should handle removing listeners', () => {
    const bus = new EventBus('test');
    const callback = vi.fn();
    
    bus.on('TestEvent', callback);
    bus.off('TestEvent', callback);
    bus.emit('TestEvent', { data: 123 });
    
    expect(callback).not.toHaveBeenCalled();
  });
});
