import fs from 'node:fs';
const f = process.argv[2];
const want = (process.argv[3] || '').split(',').filter(Boolean);
const recs = [];
let inPage = false;
for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
  if (!line.trim()) continue;
  const i = line.indexOf('||');
  if (i < 0) continue;
  const h = JSON.parse(line.slice(0, i));
  if (h.type === 'DOCHEAD') {
    let dt = ''; try { dt = JSON.parse(line.slice(i + 2).replace(/\|$/, '')).docType || ''; } catch { }
    inPage = dt === 'SCH_PAGE'; continue;
  }
  if (!inPage) continue;
  let b = null; try { b = JSON.parse(line.slice(i + 2).replace(/\|$/, '')); } catch { }
  recs.push({ h, b });
}
const lines = recs.filter(r => r.h.type === 'LINE');
const wires = recs.filter(r => r.h.type === 'WIRE');
const attrs = recs.filter(r => r.h.type === 'ATTR' && r.b && r.b.key === 'NET');

for (const a of attrs) {
  if (want.length && !want.includes(a.b.value)) continue;
  const w = wires.find(x => x.h.id === a.b.parentId);
  const segs = lines.filter(l => l.b && l.b.lineGroup === a.b.parentId)
    .map(l => `${l.b.startX},${l.b.startY}->${l.b.endX},${l.b.endY}`);
  console.log(JSON.stringify({ net: a.b.value, label: [a.b.x, a.b.y], wire: w && w.h.id, segs }));
}
console.log('total NET attrs', attrs.length);
