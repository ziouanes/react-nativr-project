const assert = require('assert');
const { matchRuleForContact, toMinutes, isTimeInRange } = require('../services/ruleEngine');

function mkStorage() {
  return {
    default_message: 'Default sorry',
    auto_send: false,
    rules: [
      { id: 'r1', start_time: '16:00', end_time: '17:00', days: ['Mon','Tue','Wed','Thu','Fri'], message_template: 'Weekday afternoon', enabled: true, priority: 5 },
      { id: 'r2', start_time: '23:00', end_time: '02:00', days: [], message_template: 'Night rule', enabled: true }
    ],
    contact_overrides: {
      '+15551234567': [ { id: 'o1', start_time: '00:00', end_time: '23:59', days: [], message_template: 'Contact-specific', enabled: true } ]
    }
  };
}

function testWeekdayMatch() {
  const storage = mkStorage();
  const t = new Date('2025-10-13T16:30:00'); // Monday
  const res = matchRuleForContact('+19998887777', t, storage, { contact_name: 'Bob' });
  assert.strictEqual(res.source, 'global_rule');
  assert.strictEqual(res.message, 'Weekday afternoon');
}

function testContactOverride() {
  const storage = mkStorage();
  const t = new Date('2025-10-13T16:30:00');
  const res = matchRuleForContact('+15551234567', t, storage, { contact_name: 'Alice' });
  assert.strictEqual(res.source, 'contact_override');
  assert.strictEqual(res.message, 'Contact-specific');
}

function testWrapAround() {
  const storage = mkStorage();
  const t = new Date('2025-10-14T00:30:00'); // 00:30
  const res = matchRuleForContact('+19990001111', t, storage, {});
  assert.strictEqual(res.source, 'global_rule');
  assert.strictEqual(res.message, 'Night rule');
}

function runAll() {
  testWeekdayMatch();
  testContactOverride();
  testWrapAround();
  console.log('All ruleEngine tests passed');
}

module.exports = { runAll };
