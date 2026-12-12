// Parse a Protel2 netlist: components, nets, and pin→net mapping.
// Usage: node parse-net.mjs <file.net> [--json out.json]
import fs from 'node:fs';

const file = process.argv[2];
const jsonIdx = process.argv.indexOf('--json');
const outJson = jsonIdx > 0 ? process.argv[jsonIdx + 1] : null;
const text = fs.readFileSync(file, 'utf8');

const comps = new Map();
const compRe = /\[\r?\nDESIGNATOR\r?\n([^\r\n]+)([\s\S]*?)\r?\n\* ?\r?\n\]/g;
let m;
while ((m = compRe.exec(text))) {
  const desig = m[1].trim();
  const body = m[2];
  const get = (k) => {
    const r = new RegExp('\\r?\\n' + k + '\\r?\\n([^\\r\\n]*)');
    const mm = body.match(r);
    return mm ? mm[1].trim() : '';
  };
  comps.set(desig, {
    designator: desig,
    footprint: get('FOOTPRINT'),
    parttype: get('PARTTYPE'),
    value: get('Value'),
    supplierPart: get('Supplier Part'),
    manufacturer: get('Manufacturer'),
  });
}

const nets = new Map();
const netRe = /\(\r?\n([^\r\n]+)\r?\n([\s\S]*?)\r?\n\)/g;
while ((m = netRe.exec(text))) {
  const name = m[1].trim();
  const pins = new Map();
  for (const line of m[2].split(/\r?\n/)) {
    const pm = line.trim().match(/^([A-Za-z0-9_.#-]+?)-(\d+|[A-Za-z0-9_+/-]+)\s+(\S+)\s+(\S+)/);
    if (!pm) continue;
    const desig = pm[1];
    pins.set(desig + '-' + pm[2], { comp: desig, pin: pm[2] });
  }
  nets.set(name, pins);
}

const result = {
  file,
  componentCount: comps.size,
  netCount: nets.size,
  components: [...comps.values()],
  nets: [...nets.entries()].map(([name, pins]) => ({ name, pins: [...pins.keys()] })),
};
if (outJson) fs.writeFileSync(outJson, JSON.stringify(result, null, 1), 'utf8');
console.log('file', file);
console.log('components', result.componentCount, 'nets', result.netCount);
for (const n of result.nets.slice(0, 8)) console.log('  net', n.name, n.pins.length, 'pins');
