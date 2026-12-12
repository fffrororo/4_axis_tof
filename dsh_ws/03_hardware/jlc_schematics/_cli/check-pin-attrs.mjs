import fs from 'node:fs';
const file = process.argv[2];
const recs = [];
for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
  if (!line.trim()) continue;
  const i = line.indexOf('||');
  if (i < 0) continue;
  const head = JSON.parse(line.slice(0, i));
  let body = null;
  try { body = JSON.parse(line.slice(i + 2).replace(/\|$/, '')); } catch { }
  recs.push({ head, body });
}
const attrs = recs.filter(r => r.head.type === 'ATTR');
const pins = recs.filter(r => r.head.type === 'PIN');
const numOf = p => attrs.find(a => a.body?.parentId === p.head.id && a.body.key === 'Pin Number')?.body.value;

for (const want of ['26', '7', '1', '12']) {
  const p = pins.find(x => numOf(x) === want);
  if (!p) { console.log('pin', want, 'not found'); continue; }
  console.log('\n=== pin', want, '===');
  console.log('PIN ', JSON.stringify(p.body));
  for (const a of attrs.filter(a => a.body?.parentId === p.head.id)) {
    console.log('  ATTR', JSON.stringify({ key: a.body.key, value: a.body.value, x: a.body.x, y: a.body.y, align: a.body.align, vis: a.body.valueVisible, fontSize: a.body.fontSize }));
  }
}
console.log('\n=== pin 26 order-by-side check (all pins on right half) ===');
const right = pins.filter(p => p.body.x > 0).map(p => ({ n: numOf(p), x: p.body.x, y: p.body.y, rot: p.body.rotation, part: p.body.partId }));
console.log(JSON.stringify(right));
