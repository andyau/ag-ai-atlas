#!/usr/bin/env node
// Checks data/entries.json: required fields, allowed types, https links, no duplicates.
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'data', 'entries.json');
const TYPES = ['Research', 'Software & data', 'Business', 'Program & policy', 'Outlook'];
const errors = [], warnings = [];
let data;
try { data = JSON.parse(fs.readFileSync(file, 'utf8')); }
catch (e) { console.error('Cannot read data/entries.json: ' + e.message); process.exit(1); }
if (!Array.isArray(data)) { console.error('entries.json must be an array'); process.exit(1); }
const urls = new Set(), titles = new Set();
data.forEach((e, i) => {
  const at = '#' + (i + 1) + ' ' + (e && e.title ? '"' + e.title + '"' : '(no title)');
  ['title', 'type', 'summary', 'url', 'source', 'date'].forEach(k => {
    if (typeof e[k] !== 'string' || !e[k].trim()) errors.push(at + ': missing or empty "' + k + '"');
  });
  if (!TYPES.includes(e.type)) errors.push(at + ': type must be one of ' + TYPES.join(', '));
  if (!Array.isArray(e.regions) || !e.regions.length || e.regions.some(r => typeof r !== 'string' || !r.trim()))
    errors.push(at + ': regions must be a non-empty list of strings');
  if (typeof e.date === 'string' && !/^\d{4}(-(0[1-9]|1[0-2]))?$/.test(e.date)) errors.push(at + ': date must be YYYY or YYYY-MM');
  if (typeof e.url === 'string' && !/^https:\/\/[^\s]+$/.test(e.url)) errors.push(at + ': url must start with https:// and have no spaces');
  if (urls.has(e.url)) warnings.push(at + ': url already used by another entry');
  if (titles.has((e.title || '').toLowerCase())) errors.push(at + ': duplicate title');
  urls.add(e.url); titles.add((e.title || '').toLowerCase());
});
warnings.forEach(w => console.warn('Warning ' + w));
if (errors.length) { console.error(errors.length + ' problem(s):\n' + errors.join('\n')); process.exit(1); }
console.log('OK: ' + data.length + ' entries');
