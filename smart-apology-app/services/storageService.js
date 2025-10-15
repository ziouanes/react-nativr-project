const fs = require('fs');
const path = require('path');

const STORAGE_PATH = path.resolve(__dirname, '..', 'data', 'storage.json');

function ensureStorage() {
  const dir = path.dirname(STORAGE_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(STORAGE_PATH)) fs.writeFileSync(STORAGE_PATH, JSON.stringify({}), 'utf8');
}

function readStorage() {
  ensureStorage();
  const raw = fs.readFileSync(STORAGE_PATH, 'utf8');
  try {
    return JSON.parse(raw || '{}');
  } catch (e) {
    return {};
  }
}

function writeStorage(obj) {
  ensureStorage();
  fs.writeFileSync(STORAGE_PATH, JSON.stringify(obj, null, 2), 'utf8');
}

module.exports = { readStorage, writeStorage };
