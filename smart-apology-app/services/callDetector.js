/**
 * callDetector stub
 * In a real Android app, this module would hook into native modules to detect outgoing calls and states.
 * For demo/testing we expose a simulateMissedCall(contact) function that other parts of the app can call.
 */

const EventEmitter = require('events');
const emitter = new EventEmitter();

function on(event, cb) {
  emitter.on(event, cb);
}

function simulateMissedCall(contact) {
  // Emit an event with contact and state
  emitter.emit('missed_call', { contact });
}

module.exports = { on, simulateMissedCall };
