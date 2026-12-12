// Apply the generated eSym source to the project-library symbol and verify geometry.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [], steps: [] };
async function step(label, fn) {
  try { const v = await fn(); out.steps.push(label); return v; }
  catch (e) { out.errors.push(label + ': ' + (e && (e.message || JSON.stringify(e)))); return undefined; }
}

const LIB = 'project';
const NAME = 'STM32F405RGT6_FC_ALLPINS';
const SRC_PATH = a.srcPath || 'D:/4_axis_tof_ws/dsh_ws/03_hardware/jlc_schematics/_cli/evidence/STM32F405RGT6_FC_ALLPINS.esym';

const found = await step('search', () => eda.lib_Symbol.search(NAME, LIB, [], undefined, 20, 1));
out.found = (found || []).map(s => ({ name: s.name, uuid: s.uuid }));
const sym = (found || []).find(s => s.name === NAME);
if (!sym) throw new Error('symbol not found in project library');
out.symbolUuid = sym.uuid;

const file = await step('readFile', () => eda.sys_FileSystem.readFileFromFileSystem(SRC_PATH));
out.fileMeta = file ? { name: file.name, size: file.size } : null;
if (!file) return out;
const src = await file.text();
out.srcLength = src.length;

const updated = await step('updateDocumentSource', () => eda.lib_Symbol.updateDocumentSource(sym.uuid, LIB, src));
out.updated = updated;

const geo = await step('getGeometry', () => eda.lib_Symbol.getGeometry(sym.uuid, LIB));
if (geo) {
  const pins = geo.pins || [];
  const nums = pins.map(p => String(p.pinNumber));
  const uniq = new Set(nums);
  out.geometry = {
    bodyBBox: geo.bodyBBox, fullBBox: geo.fullBBox, subPartName: geo.subPartName,
    pinCount: pins.length, uniqueNumbers: uniq.size,
    missing: [...Array(64)].map((_, i) => String(i + 1)).filter(n => !uniq.has(n)),
    sides: pins.reduce((m, p) => (m[p.side] = (m[p.side] || 0) + 1, m), {}),
    power: pins.filter(p => String(p.pinNumber) === '1' || ['12', '13', '18', '19', '32', '48', '63', '64'].includes(String(p.pinNumber)))
      .map(p => ({ n: p.pinNumber, name: p.pinName, x: p.x, y: p.y, side: p.side })),
    sample: pins.slice(0, 3).map(p => ({ n: p.pinNumber, name: p.pinName, x: p.x, y: p.y, side: p.side })),
  };
}
const back = await step('readBack', () => eda.lib_Symbol.getDocumentSource(sym.uuid, LIB));
out.readBackLength = typeof back === 'string' ? back.length : 0;
return out;
