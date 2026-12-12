import fs from 'node:fs';
const f = process.argv[2];
const recs = [];
for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
  if (!line.trim()) continue;
  const i = line.indexOf('||');
  if (i < 0) continue;
  const h = JSON.parse(line.slice(0, i));
  let b = null;
  const payload = line.slice(i + 2).replace(/\|$/, '');
  try { b = JSON.parse(payload); } catch { b = null; }
  recs.push({ h, b });
}
const types = {};
for (const r of recs) types[r.h.type] = (types[r.h.type] || 0) + 1;
console.log('types', JSON.stringify(types));

const wires = recs.filter(r => r.h.type === 'WIRE');
const lines = recs.filter(r => r.h.type === 'LINE');
for (const w of wires) {
  const ls = lines.filter(l => l.b && l.b.lineGroup === w.h.id).map(l => [l.b.startX, l.b.startY, l.b.endX, l.b.endY]);
  const net = recs.find(r => r.h.type === 'ATTR' && r.b && r.b.key === 'NET' && r.b.parentId === w.h.id);
  console.log('WIRE', w.h.id, JSON.stringify(ls), 'NET=', JSON.stringify(net ? { v: net.b.value, x: net.b.x, y: net.b.y, rot: net.b.rotation, align: net.b.align } : null));
}
for (const t of recs.filter(r => r.h.type === 'TEXT')) {
  console.log('TEXT', JSON.stringify({ v: t.b.text ?? t.b.value, x: t.b.x, y: t.b.y, align: t.b.align, fs: t.b.fontSize }));
}
for (const a of recs.filter(r => r.h.type === 'ATTR' && r.b && /NET|Net/.test(String(r.b.key)))) {
  console.log('ATTR', JSON.stringify({ k: a.b.key, v: a.b.value, x: a.b.x, y: a.b.y, rot: a.b.rotation, align: a.b.align, vis: a.b.valueVisible, parent: a.b.parentId }));
}
