// _build-data.js — embeds the item bank into data.js so journey.html opens from file://
// Run from repo root:  node lumi/app/js/_build-data.js
// (Avnei-Yesod uses the same "embedded-data" trick; Lumi keeps its own, self-contained.)
const fs = require('fs');
const path = require('path');

const itemsDir = path.join(__dirname, '..', '..', 'items');
const items = JSON.parse(fs.readFileSync(path.join(itemsDir, 'animals.json'), 'utf8'));
const emoji = JSON.parse(fs.readFileSync(path.join(itemsDir, '_emoji.json'), 'utf8'));
const instructions = JSON.parse(fs.readFileSync(path.join(itemsDir, 'instructions-he.json'), 'utf8'));

const banner =
  '// AUTO-GENERATED from lumi/items/*.json — do not edit by hand.\n' +
  '// Regenerate: node lumi/app/js/_build-data.js\n';
const body = 'window.LUMI_DATA = ' + JSON.stringify({ items, emoji, instructions }) + ';\n';

fs.writeFileSync(path.join(__dirname, 'data.js'), banner + body);
console.log('data.js written:', items.length, 'items,', Object.keys(emoji).length, 'emoji');
