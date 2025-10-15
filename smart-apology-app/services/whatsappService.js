const querystring = require('querystring');

function buildWhatsAppUrl(e164, text) {
  const encoded = encodeURIComponent(text);
  // primary intent
  return `whatsapp://send?phone=${e164}&text=${encoded}`;
}

function buildWaMeUrl(e164, text) {
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${e164}?text=${encoded}`;
}

module.exports = { buildWhatsAppUrl, buildWaMeUrl };
