const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('app.js', 'utf8');
const start = source.indexOf('  function displayOrderNote(');
const end = source.indexOf('  function openAlcoholManual(', start);
assert(start >= 0 && end > start, 'bar note formatters are present');
const { displayOrderNote, highlightOrderOptions } = vm.runInNewContext(
  `${source.slice(start, end)}\n({ displayOrderNote, highlightOrderOptions })`,
  { escapeHtml: value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;') }
);

const warmup = displayOrderNote('Warmup / 氷なし / hot');
assert.equal(warmup.prefix, 'Warmup / ');
assert.equal(warmup.optionText, '氷なし / hot');
assert.equal(highlightOrderOptions('Warmup / 氷なし'),
  'Warmup / <span class="order-option-values">氷なし</span>');
assert.equal(displayOrderNote('飲み放題: アルコールSP / 氷なし').prefix,
  '飲み放題: アルコールSP / ');
assert.equal(displayOrderNote('通常メモ / 氷なし').optionText, undefined);
assert.equal(displayOrderNote('オプション: 氷: 氷なし / 温度: hot').text, '氷なし / hot');
console.log('PASS Warmup and standard drink notes keep plan names separate from options');
