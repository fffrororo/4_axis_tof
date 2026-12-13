// Extract embedded DEVICE metadata (LCSC/Manufacturer/Datasheet/...) from .esch2 page files.
// The project embeds one DEVICE document per placed part, so this is the authoritative
// per-part library record for the parts actually used.
// Usage: node _cli/extract-device-attrs.mjs <out.json> <page.esch2|dir> ...
import fs from 'node:fs';
import path from 'node:path';

const [outFile, ...inputs] = process.argv.slice(2);
const files = [];
for (const p of inputs) {
  const st = fs.statSync(p);
  if (st.isDirectory()) {
    for (const f of fs.readdirSync(p)) if (f.endsWith('.esch2')) files.push(path.join(p, f));
  } else files.push(p);
}

const devices = {};
const pages = {};

for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  let cur = null;
  const recs = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const i = line.indexOf('||');
    if (i < 0) continue;
    let h, b = null;
    try { h = JSON.parse(line.slice(0, i)); } catch { continue; }
    let body = line.slice(i + 2).trim();
    if (body.endsWith('|')) body = body.slice(0, -1);
    if (body) { try { b = JSON.parse(body); } catch { b = null; } }
    if (h.type === 'DOCHEAD') { cur = b ? b.docType : null; continue; }
    if (cur === 'DEVICE' && h.type === 'META' && b && b.attributes) {
      const key = b.title || b.uuid;
      devices[key] = { title: b.title, attributes: b.attributes, uuid: b.uuid };
    }
    recs.push({ h, b, doc: cur });
  }
  pages[path.basename(file, '.esch2')] = recs;
}

fs.writeFileSync(outFile, JSON.stringify({ files, devices, pageCount: Object.keys(pages).length }, null, 1), 'utf8');
console.log('files', files.length, 'devices', Object.keys(devices).length, '->', outFile);
for (const [k, v] of Object.entries(devices)) {
  const a = v.attributes || {};
  console.log([k, a['Supplier Part'] || '', a['Manufacturer Part'] || '', a['Manufacturer'] || '', (a.Datasheet || '').slice(0, 60)].join(' | '));
}
