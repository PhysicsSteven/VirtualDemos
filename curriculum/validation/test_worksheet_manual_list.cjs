'use strict';
/* VD.WS_MANUAL in demos/lib/vd.js (worksheets filled in by hand, which a demo must not claim to send readings to; GPT VE7-VE9
   E13, 2026-12-29) equals the student worksheets that have no FROM_DEMO map in curriculum/labs/worksheet.js. */
const assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../..');
const ws = fs.readFileSync(path.join(root, 'curriculum/labs/worksheet.js'), 'utf8'), vd = fs.readFileSync(path.join(root, 'demos/lib/vd.js'), 'utf8');
const mapped = new Set();
for (const m of ws.matchAll(/^\s*'?([a-z0-9-]+)'?\s*:\s*\{\s*demo:/gm)) mapped.add(m[1]);
for (const m of ws.matchAll(/FROM_DEMO(?:\[['"]([a-z0-9-]+)['"]\]|\.([a-z0-9_]+))\s*=/g)) mapped.add(m[1] || m[2]);
const sheets = fs.readdirSync(path.join(root, 'curriculum/labs/students')).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
const manual = sheets.filter((s) => !mapped.has(s)).sort();
const listed = JSON.parse(vd.match(/VD\.WS_MANUAL = (\[[^\]]*\])/)[1].replace(/'/g, '"')).sort();
assert.deepEqual(listed, manual, 'VD.WS_MANUAL should list exactly the worksheets with no FROM_DEMO map');
console.log('PASS VD.WS_MANUAL lists the', manual.length, 'hand filled worksheets');
