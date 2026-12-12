import fs from 'node:fs';
const file = process.argv[2];
const recs = [];
for (const line of fs.readFileSync(file, 'utf8').split('\n').filter(Boolean)) {
  const i = line.indexOf('||');
  if (i < 0) continue;
  const head = JSON.parse(line.slice(0, i));
  let body = null;
  try { body = JSON.parse(line.slice(i + 2).replace(/\|$/, '')); } catch { }
  recs.push({ head, body });
}
const attrs = recs.filter(r => r.head.type === 'ATTR');
const nets = attrs.filter(a => a.body?.key === 'NET');
console.log('NET attrs:', nets.length);
console.log('valueVisible set:', JSON.stringify(nets.reduce((m, a) => (m[a.body.valueVisible] = (m[a.body.valueVisible] || 0) + 1, m), {})));
console.log('align set:', JSON.stringify(nets.reduce((m, a) => (m[a.body.align] = (m[a.body.align] || 0) + 1, m), {})));
for (const n of nets.slice(0, 8)) console.log(JSON.stringify({ v: n.body.value, x: n.body.x, y: n.body.y, vis: n.body.valueVisible, rot: n.body.rotation }));
const nc = attrs.filter(a => a.body?.key === 'NO_CONNECT');
console.log('\nNO_CONNECT:', nc.length, 'visible:', JSON.stringify(nc.reduce((m, a) => (m[a.body.valueVisible] = (m[a.body.valueVisible] || 0) + 1, m), {})));
for (const n of nc.slice(0, 5)) console.log(JSON.stringify({ x: n.body.x, y: n.body.y, vis: n.body.valueVisible }));
// designator/value attr placement for U1 and one conn
const comps = recs.filter(r => r.head.type === 'COMPONENT');
for (const c of comps.slice(0, 4)) {
  const own = attrs.filter(a => a.body?.parentId === c.head.id && ['Designator', 'Value', 'Name'].includes(a.body.key));
  console.log('\ncomp', c.head.id, 'at', c.body.x, c.body.y);
  for (const o of own) console.log('  ', o.body.key, '=', o.body.value, 'at', o.body.x, o.body.y, 'align', o.body.align, 'vis', o.body.valueVisible, 'fs', o.body.fontSize);
}
