// Compare two Protel2 netlists pin-by-pin (AC-005 electrical preservation, AC-004 MCU pins).
// Usage: node _cli/netdiff.mjs <base.net> <new.net> [--json out.json]
import fs from 'node:fs';

const [, , baseFile, newFile] = process.argv;
const jsonIdx = process.argv.indexOf('--json');
const outJson = jsonIdx > 0 ? process.argv[jsonIdx + 1] : null;

function parse(file) {
  const text = fs.readFileSync(file, 'utf8');
  const nets = new Map();
  const re = /\(\r?\n([^\r\n]+)\r?\n([\s\S]*?)\r?\n\)/g;
  let m;
  while ((m = re.exec(text))) {
    const name = m[1].trim();
    const pins = new Set();
    for (const line of m[2].split(/\r?\n/)) {
      const pm = line.trim().match(/^([A-Za-z0-9_.#-]+?)-(\d+|[A-Za-z0-9_+/-]+)\s+(\S+)\s+(\S+)/);
      if (pm) pins.add(pm[1] + '-' + pm[2]);
    }
    nets.set(name, pins);
  }
  const comps = new Set();
  const cre = /\[\r?\nDESIGNATOR\r?\n([^\r\n]+)/g;
  while ((m = cre.exec(text))) comps.add(m[1].trim());
  return { nets, comps };
}

const A = parse(baseFile);
const B = parse(newFile);
const res = {
  base: baseFile, next: newFile,
  baseNets: A.nets.size, newNets: B.nets.size,
  baseComps: A.comps.size, newComps: B.comps.size,
  removedNets: [], addedNets: [], changedNets: [],
  addedPins: {}, removedPins: {},
};
for (const [name, pins] of A.nets) {
  if (!B.nets.has(name)) {
    // a net may legitimately disappear if it only existed as a floating power symbol
    const still = pins.size === 0;
    if (!still) res.removedNets.push({ name, pins: [...pins] });
    continue;
  }
  const nb = B.nets.get(name);
  const added = [...nb].filter(p => !pins.has(p));
  const removed = [...pins].filter(p => !nb.has(p));
  if (added.length) { res.addedPins[name] = added; }
  if (removed.length) { res.removedPins[name] = removed; }
  if (added.length || removed.length) res.changedNets.push(name);
}
for (const name of B.nets.keys()) if (!A.nets.has(name)) res.addedNets.push({ name, pins: [...B.nets.get(name)] });

const fmt = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.length]));
res.summary = {
  removedNets: res.removedNets.length,
  addedNets: res.addedNets.length,
  changedNets: res.changedNets.length,
  addedPinCount: Object.values(res.addedPins).reduce((n, v) => n + v.length, 0),
  removedPinCount: Object.values(res.removedPins).reduce((n, v) => n + v.length, 0),
  addedByNet: fmt(res.addedPins),
  removedByNet: fmt(res.removedPins),
};

console.log('base nets', res.baseNets, '-> new nets', res.newNets);
console.log('base comps', res.baseComps, '-> new comps', res.newComps);
console.log('removed nets', res.summary.removedNets, 'added nets', res.summary.addedNets, 'changed', res.summary.changedNets);
console.log('pins added', res.summary.addedPinCount, JSON.stringify(res.summary.addedByNet));
console.log('pins removed', res.summary.removedPinCount, JSON.stringify(res.summary.removedByNet));
for (const r of res.removedNets) console.log('  REMOVED NET', r.name, r.pins.join(','));
for (const a of res.addedNets) console.log('  ADDED NET', a.name, a.pins.join(','));
if (outJson) fs.writeFileSync(outJson, JSON.stringify(res, null, 1), 'utf8');
