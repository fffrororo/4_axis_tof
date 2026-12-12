import fs from 'node:fs';
const base = 'dsh_ws/03_hardware/jlc_schematics/_cli/evidence/';
for (const f of ['build-pdb2-result', 'build-fc2-result', 'export-pdb2', 'export-fc2', 'drc-pdb-detail', 'drc-fc-detail']) {
  const raw = fs.readFileSync(base + f + '.json', 'utf8').replace(/^\uFEFF/, '');
  let j;
  try { j = JSON.parse(raw); } catch { j = JSON.parse(raw.split('\n').find(l => l.trim().startsWith('{'))); }
  const v = j.value || {};
  if (f.startsWith('drc')) console.log(f, 'count', v.count, 'byRule', JSON.stringify(v.byRule), 'errors', JSON.stringify(v.errors));
  else console.log(f, JSON.stringify({ placed: v.placed, wires: v.wires, nets: v.nets, nc: v.nc, errs: (v.errors || []).length, pdf: v.pdf && v.pdf.size, png: v.png && v.png.size, len: v.netlistLength, netSaved: v.netSaved }));
}
