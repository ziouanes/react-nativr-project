const { runAll } = require('./ruleEngine.test');

try {
  runAll();
  process.exit(0);
} catch (e) {
  console.error('Tests failed', e);
  process.exit(1);
}
