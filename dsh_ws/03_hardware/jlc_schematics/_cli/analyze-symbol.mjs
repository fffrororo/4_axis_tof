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
const byType = {};
for (const r of recs) byType[r.head.type] = (byType[r.head.type] || 0) + 1;
console.log('records', recs.length, JSON.stringify(byType));

console.log('\nPARTS:');
for (const p of recs.filter(r => r.head.type === 'PART')) console.log(' ', p.head.id, JSON.stringify(p.body));

const pins = recs.filter(r => r.head.type === 'PIN');
console.log('\nPIN count:', pins.length);
console.log('PIN sample:', JSON.stringify(pins[0]));

const attrs = recs.filter(r => r.head.type === 'ATTR');
const pinAttrs = attrs.filter(a => a.body?.key === 'Pin Number');
console.log('\nPin Number attrs:', pinAttrs.length);
console.log('sample pin attrs for one pin:');
const one = pinAttrs[0];
for (const a of attrs.filter(a => a.body?.parentId === one.body.parentId)) {
  console.log('  ', JSON.stringify({ key: a.body.key, value: a.body.value, x: a.body.x, y: a.body.y, align: a.body.align, vis: a.body.valueVisible }));
}

console.log('\nRECT records:');
for (const r of recs.filter(r => r.head.type === 'RECT')) console.log(' ', JSON.stringify(r.body).slice(0, 300));

console.log('\nELE_PLACEHOLDER:');
for (const r of recs.filter(r => r.head.type === 'ELE_PLACEHOLDER')) console.log(' ', r.head.id, JSON.stringify(r.body));

console.log('\nother non-ATTR/PIN types sample:');
for (const r of recs.filter(r => !['ATTR', 'PIN', 'PART', 'ELE_PLACEHOLDER', 'RECT', 'DOCHEAD', 'META', 'CANVAS'].includes(r.head.type)).slice(0, 6)) {
  console.log(' ', r.head.type, JSON.stringify(r.body).slice(0, 200));
}

// all pins of part .2 with their names/numbers
console.log('\nPart .2 pins (power):');
const p2 = pins.filter(p => p.body.partId && String(p.body.partId).endsWith('.2'));
for (const p of p2) {
  const nm = attrs.find(a => a.body?.parentId === p.head.id && a.body.key === 'Pin Name');
  const nu = attrs.find(a => a.body?.parentId === p.head.id && a.body.key === 'Pin Number');
  const ty = attrs.find(a => a.body?.parentId === p.head.id && a.body.key === 'Pin Type');
  console.log('  ', JSON.stringify({ id: p.head.id, x: p.body.x, y: p.body.y, len: p.body.length, rot: p.body.rotation, num: nu?.body.value, name: nm?.body.value, type: ty?.body.value }));
}
