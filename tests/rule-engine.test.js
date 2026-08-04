import { describe, it, expect } from 'vitest';
import DecisionEngine from '../src/rules/rule-engine.js';

describe('DecisionEngine', () => {
  const caps = [{ id: 'NotificationConstructor', confidence: 'Supported' }];

  it('should transform WhatsApp URL if capability is supported', () => {
    const engine = new DecisionEngine();
    const result = engine.process(
      'https://web.whatsapp.com', 
      { title: 'John Doe', body: 'Hello', icon: 'test.png' }, 
      {},
      'NotificationConstructor',
      caps
    );
    
    expect(result.action).toBe('TRANSFORM');
    expect(result.payload.title).toBe('WhatsApp');
    expect(result.payload.body).toBe('You have a new message');
  });

  it('should PASS if plugin is disabled', () => {
    const engine = new DecisionEngine();
    const result = engine.process(
      'https://web.whatsapp.com', 
      { title: 'John Doe', body: 'Hello' }, 
      { whatsapp: { enabled: false } },
      'NotificationConstructor',
      caps
    );
    
    expect(result.action).toBe('PASS');
    expect(result.payload.title).toBe('John Doe');
  });

  it('should EXPLAIN if capability is blocked', () => {
    const engine = new DecisionEngine();
    const result = engine.process(
      'https://web.whatsapp.com', 
      { title: 'John Doe', body: 'Hello' }, 
      {},
      'NotificationConstructor',
      [{ id: 'NotificationConstructor', confidence: 'Blocked' }]
    );
    
    expect(result.action).toBe('EXPLAIN');
    expect(result.reason).toContain('blocked');
  });
});
