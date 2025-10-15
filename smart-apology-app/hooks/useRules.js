const { readStorage, writeStorage } = require('../services/storageService');
const { matchRuleForContact } = require('../services/ruleEngine');
const callDetector = require('../services/callDetector');

let state = null;

function loadState() {
  if (state) return state;
  const s = readStorage();
  // set sensible defaults
  state = Object.assign({ default_message: 'Sorry I missed your call. I\'ll call you soon.', auto_send: false, rules: [], contact_overrides: {}, events: [] }, s);
  return state;
}

function saveState() {
  writeStorage({ default_message: state.default_message, auto_send: state.auto_send, rules: state.rules, contact_overrides: state.contact_overrides });
}

function useRules() {
  const s = loadState();

  function simulateRuleNow(contactE164) {
    const now = new Date();
    const ctx = { contact_name: contactE164, time: now.toLocaleTimeString() };
    const match = matchRuleForContact(contactE164, now, s, ctx);
    const event = { timestamp: now.toISOString(), contact: contactE164, messagePreview: match.message, source: match.source };
    s.events = s.events || [];
    s.events.unshift(event);
    // cap
    s.events = s.events.slice(0, 50);
    saveState();
    console.log('Simulated event', event);
    return event;
  }

  function saveSettings(obj) {
    s.auto_send = obj.auto_send;
    s.default_message = obj.default_message;
    saveState();
  }

  function saveRule(rule) {
    s.rules = s.rules || [];
    s.rules.push(rule);
    saveState();
  }

  // wire call detector
  callDetector.on('missed_call', ({ contact }) => {
    simulateRuleNow(contact);
  });

  return { state: s, simulateRuleNow, saveSettings, saveRule };
}

module.exports = { useRules };
