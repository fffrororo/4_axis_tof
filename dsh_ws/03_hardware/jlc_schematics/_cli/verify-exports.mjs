// Verify the v1.2 export set: PNG dimensions, PDF magic, netlist header, and file inventory.
// Usage: node _cli/verify-exports.mjs [version]
import fs from 'node:fs';
import path from 'node:path';

const version = process.argv[2] || 'v1.2';
const dir = 'dsh_ws/03_hardware/jlc_schematics';
const files = fs.readdirSync(dir).filter(f => f.includes(version));

const report = { version, dir, pngs: [], pdfs: [], nets: [], others: [], problems: [] };

const pngRe = new RegExp('_SCHEMATIC_' + version + '_P\\d+\\.png$');
const pdfRe = new RegExp('_SCHEMATIC_' + version + '\\.pdf$');
const netRe = new RegExp('_SCHEMATIC_' + version + '\\.net$');

for (const f of files.sort()) {
  const p = path.join(dir, f);
  const b = fs.readFileSync(p);
  if (pngRe.test(f)) {
    const isPng = b.slice(0, 8).toString('hex') === '89504e470d0a1a0a';
    const w = isPng ? b.readUInt32BE(16) : 0;
    const h = isPng ? b.readUInt32BE(20) : 0;
    report.pngs.push({ file: f, isPng, width: w, height: h, bytes: b.length });
    if (!isPng) report.problems.push(f + ': not a PNG');
    if (isPng && w !== 3200) report.problems.push(f + ': width ' + w + ' != 3200');
  } else if (pdfRe.test(f)) {
    const isPdf = b.slice(0, 4).toString('latin1') === '%PDF';
    const hasEof = b.slice(-1024).toString('latin1').includes('%%EOF');
    report.pdfs.push({ file: f, isPdf, hasEof, bytes: b.length });
    if (!isPdf) report.problems.push(f + ': not a PDF');
    if (!hasEof) report.problems.push(f + ': missing %%EOF');
  } else if (netRe.test(f)) {
    const t = b.toString('utf8');
    const header = t.split(/\r?\n/)[0];
    const nets = (t.match(/^\(/gm) || []).length;
    report.nets.push({ file: f, header, bytes: b.length, netBlocks: nets });
    if (!/PROTEL NETLIST/.test(header)) report.problems.push(f + ': bad netlist header');
  } else if (b.slice(0, 2).toString('latin1') === 'PK') {
    report.others.push({ file: f, kind: 'zip', bytes: b.length });
  } else {
    report.others.push({ file: f, bytes: b.length });
  }
}

const dims = new Set(report.pngs.map(p => p.width + 'x' + p.height));
console.log('version', version);
console.log('pngs', report.pngs.length, 'dims', [...dims].join(','), 'min bytes', Math.min(...report.pngs.map(p => p.bytes)));
console.log('pdfs', report.pdfs.length, 'nets', report.nets.length, 'others', report.others.length);
console.log('problems', report.problems.length);
for (const p of report.problems) console.log('  !', p);
fs.writeFileSync(path.join(dir, '_cli/evidence/verify-exports-' + version + '.json'), JSON.stringify(report, null, 1), 'utf8');
