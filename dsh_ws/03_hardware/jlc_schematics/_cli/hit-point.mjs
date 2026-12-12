// List every wire segment that passes through a given point (to find unintended junctions).
import fs from 'node:fs';
const f = process.argv[2];
const [px, py] = (process.argv[3] || '').split(',').map(Number);
const recs = [];
let inPage = false;
for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
  if (!line.trim()) continue;
  const i = line.indexOf('||');
  if (i < 0) continue;
  const h = JSON.parse(line.slice(0, i));
  if (h.type === 'DOCHEAD') {
    let dt = '';
    try { dt = JSON.parse(line.slice(i + 2).replace(/\|$/, '')).docType || ''; } catch { }
    inPage = dt === 'SCH_PAGE';
    continue;
  }
  if (!inPage) continue;
  let b = null;
  try { b = JSON.parse(line.slice(i + 2).replace(/\|$/, '')); } catch { b = null; }
  recs.push({ h, b });
}
const lines = recs.filter(r => r.h.type === 'LINE' && r.b && r.b.lineGroup);
const netByWire = {};
for (const a of recs.filter(r => r.h.type === 'ATTR' && r.b && r.b.key === 'NET')) netByWire[a.b.parentId] = a.b.value;
const nets = [...new Set(Object.values(netByWire))].sort();
console.log('nets on page:', nets.length, JSON.stringify(nets));
if (Number.isFinite(px) && Number.isFinite(py)) {
  for (const l of lines) {
    const b = l.b;
    const inX = Math.min(b.startX, b.endX) - 0.01 <= px && px <= Math.max(b.startX, b.endX) + 0.01;
    const inY = Math.min(b.startY, b.endY) - 0.01 <= py && py <= Math.max(b.startY, b.endY) + 0.01;
    if (inX && inY) console.log('HIT', JSON.stringify({ net: netByWire[b.lineGroup] || null, seg: [b.startX, b.startY, b.endX, b.endY] }));
  }
}
