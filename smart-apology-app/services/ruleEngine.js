/**
 * Rule engine for time-based message selection.
 * Exports: matchRuleForContact(contact, now, storage)
 */

const WEEKDAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

function toMinutes(hhmm) {
  const [hh, mm] = hhmm.split(':').map(s => parseInt(s, 10));
  return hh * 60 + mm;
}

function isTimeInRange(nowMinutes, startMinutes, endMinutes) {
  if (startMinutes <= endMinutes) {
    return nowMinutes >= startMinutes && nowMinutes <= endMinutes;
  }
  // wraps past midnight
  return nowMinutes >= startMinutes || nowMinutes <= endMinutes;
}

function evaluatePlaceholders(template, ctx) {
  return template.replace(/\{(\w+)\}/g, (_, key) => (ctx[key] != null ? ctx[key] : ''));
}

function findMatchingRule(rules, now = new Date(), ctx = {}) {
  const day = WEEKDAYS[now.getDay()];
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  let matches = [];
  for (const r of rules || []) {
    if (!r.enabled) continue;
    const start = toMinutes(r.start_time || '00:00');
    const end = toMinutes(r.end_time || '23:59');
    const days = (r.days || []);
    if (days.length && !days.includes(day)) continue;
    if (isTimeInRange(nowMinutes, start, end)) {
      matches.push(r);
    }
  }

  if (matches.length === 0) return null;

  // choose by priority if present, else by longest duration
  matches.sort((a, b) => (b.priority || 0) - (a.priority || 0));
  const chosen = matches[0];
  const message = evaluatePlaceholders(chosen.message_template || '', ctx);
  return { rule: chosen, message };
}

function matchRuleForContact(contactE164, now, storage, ctx = {}) {
  // storage should contain default_message, rules array, contact_overrides map
  const overrides = (storage.contact_overrides && storage.contact_overrides[contactE164]) || [];
  const perContact = findMatchingRule(overrides, now, ctx);
  if (perContact) return { source: 'contact_override', ...perContact };

  const global = findMatchingRule(storage.rules || [], now, ctx);
  if (global) return { source: 'global_rule', ...global };

  const defaultMsg = evaluatePlaceholders(storage.default_message || 'Sorry I missed your call.', ctx);
  return { source: 'default', rule: null, message: defaultMsg };
}

module.exports = { matchRuleForContact, findMatchingRule, toMinutes, isTimeInRange, evaluatePlaceholders };
