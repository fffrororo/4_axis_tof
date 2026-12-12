// Summarize an .esch2 page: components, wires, net attrs, text positions.
// Usage: node inspect-page.mjs <path-to-esch2> [limit]
import fs from 'node:fs';

const file = process.argv[2];
const limit = Number(process.argv[3] || 40);
const raw = fs.readFileSync(file, 'utf8');
const lines = raw.split('\n').filter(Boolean);

const recs = [];
for (const line of lines) {
  const i = line.indexOf('||');
  if (i < 0) continue;
  const head = JSON.parse(line.slice(0, i));
  let body = null;
  try { body = JSON.parse(line.slice(i + 2).replace(/\|$/, '')); } catch { body = null; }
  recs.push({ head, body });
}

const byType = {};
for (const r of recs) byType[r.head.type] = (byType[r.head.type] || 0) + 1;
console.log('file:', file);
console.log('records:', recs.length, JSON.stringify(byType));

const comps = recs.filter(r => r.head.type === 'COMPONENT');
const attrs = recs.filter(r => r.head.type === 'ATTR');
const wires = recs.filter(r => r.head.type === 'WIRE');
const nets = attrs.filter(r => r.body && r.body.key === 'Net');
const lines_ = recs.filter(r => r.head.type === 'LINE');

console.log('\n-- components --');
for (const c of comps) {
  const own = attrs.filter(a => a.body && a.body.parentId === c.head.id);
  const get = k => own.find(a => a.body.key === k)?.body.value;
  console.log(JSON.stringify({ id: c.head.id, x: c.body?.x, y: c.body?.y, rot: c.body?.rotation,
    desig: get('Designator'), val: get('Value'), name: get('DeviceName') }));
}

console.log('\n-- sample net attrs (first ' + limit + ') --');
for (const n of nets.slice(0, limit)) {
  const p = wires.find(w => w.head.id === n.body.parentId);
  console.log(JSON.stringify({ net: n.body.value, x: n.body.x, y: n.body.y, rot: n.body.rotation,
    fontSize: n.body.fontSize, align: n.body.align, vis: n.body.valueVisible, parent: n.body.parentId,
    wire: p ? { start: p.body.startX != null ? [p.body.startX, p.body.startY] : null } : null }));
}
console.log('\nnet attr total:', nets.length, ' wires:', wires.length, ' lines:', lines_.length);
