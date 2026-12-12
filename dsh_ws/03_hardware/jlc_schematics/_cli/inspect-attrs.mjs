import fs from 'node:fs';
const file = process.argv[2];
const raw = fs.readFileSync(file, 'utf8');
const recs = [];
for (const line of raw.split('\n').filter(Boolean)) {
  const i = line.indexOf('||');
  if (i < 0) continue;
  const head = JSON.parse(line.slice(0, i));
  let body = null;
  try { body = JSON.parse(line.slice(i + 2).replace(/\|$/, '')); } catch { }
  recs.push({ head, body });
}
const keys = {};
for (const r of recs.filter(r => r.head.type === 'ATTR')) {
  const k = r.body?.key;
  keys[k] = (keys[k] || 0) + 1;
}
console.log('ATTR keys:', JSON.stringify(keys, null, 1));
const w = recs.find(r => r.head.type === 'WIRE');
console.log('\nWIRE sample:', JSON.stringify(w).slice(0, 600));
const wl = recs.filter(r => r.head.type === 'LINE' && r.body.lineGroup);
console.log('\nLINE with lineGroup sample:', JSON.stringify(wl[0]).slice(0, 500));
const t = recs.filter(r => r.head.type === 'TEXT');
console.log('\nTEXT samples:', t.length);
for (const x of t.slice(0, 6)) console.log(JSON.stringify({ x: x.body.x, y: x.body.y, v: x.body.value || x.body.text, fs: x.body.fontSize }));
// text-like net labels: ATTR with key NET?
const anyNet = recs.filter(r => r.head.type === 'ATTR' && /net/i.test(String(r.body?.key)));
console.log('\nATTR keys matching net:', anyNet.map(a => a.body.key).slice(0, 20));
console.log('sample such attr:', anyNet.length ? JSON.stringify(anyNet[0].body).slice(0, 400) : 'none');
