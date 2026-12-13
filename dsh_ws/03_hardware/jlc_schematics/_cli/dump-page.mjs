// Structural report of one .esch2 page: record types, component/attr/pin/wire inventory.
// Usage: node _cli/dump-page.mjs <page.esch2>
import { readPage, indexPage } from './lib/esch2.mjs';

const file = process.argv[2];
const { segs, page } = readPage(file);
const by = indexPage(page.recs);
console.log('file', file);
console.log('documents', segs.length, 'page atoms', page.recs.length);
console.log('types', JSON.stringify(Object.fromEntries(Object.entries(by).map(([k, v]) => [k, v.length]))));

for (const t of ['COMPONENT', 'PIN', 'WIRE', 'TEXT', 'NETLABEL', 'NET_FLAG']) {
  if (!by[t]) continue;
  console.log('\n=== ' + t + ' (' + by[t].length + ') first 3 ===');
  for (const r of by[t].slice(0, 3)) console.log(' H:' + JSON.stringify(r.h) + '\n B:' + JSON.stringify(r.b).slice(0, 900));
}

console.log('\n=== ATTR keys in page ===');
const keys = {};
for (const r of (by.ATTR || [])) { const k = (r.b && r.b.key) || '?'; keys[k] = (keys[k] || 0) + 1; }
console.log(JSON.stringify(keys, null, 1));

// designators
const desig = (by.ATTR || []).filter(r => r.b && r.b.key === 'Designator');
console.log('\ndesignator attrs', desig.length, desig.slice(0, 5).map(r => r.b.value + '@' + r.b.x + ',' + r.b.y).join(' '));
const comps = (by.COMPONENT || []);
console.log('components', comps.length);
for (const c of comps.slice(0, 3)) console.log(' COMP ' + JSON.stringify(c.b).slice(0, 500));
