// PROOF: create symbol + device in project library, place U1, verify all 64 pins enter the netlist.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [], steps: [] };
async function step(label, fn) {
  try { const v = await fn(); out.steps.push(label); return v; }
  catch (e) {
    let detail;
    try { detail = JSON.stringify(e); } catch { detail = String(e); }
    out.errors.push(label + ': ' + ((e && e.message) || '') + ' | ' + detail);
    return undefined;
  }
}

const LIB = 'project';
const NAME = 'STM32F405RGT6_FC_ALLPINS';
const FP = { uuid: '90a2611289f34560adc652831e7b3901', libraryUuid: '0819f05c4eef4c71ace90d822a990e87' };
const SRC = 'D:/4_axis_tof_ws/dsh_ws/03_hardware/jlc_schematics/_cli/evidence/STM32F405RGT6_FC_ALLPINS.esym';

const info = await step('info', () => eda.dmt_Project.getCurrentProjectInfo());
out.projectId = info && info.uuid;
const schs = ((info && info.data) || []).filter(d => d.itemType === 'Schematic');
out.schematics = schs.map(s => ({ name: s.name, pages: (s.page || []).map(p => p.name) }));
if (!schs.length) return out;
const schematicName = schs[0].name;
const pageName = (schs[0].page && schs[0].page[0] && schs[0].page[0].name) || 'P1';
const ctx = { projectId: out.projectId, schematicName, pageName };
out.ctx = { schematicName, pageName };

// --- symbol ---
let sym = null;
const found = await step('symSearch', () => eda.lib_Symbol.search(NAME, LIB, [], undefined, 20, 1));
sym = (found || []).find(s => s.name === NAME) || null;
out.symExisting = !!sym;
if (!sym) {
  const uuid = await step('symCreate', () => eda.lib_Symbol.create(LIB, NAME, [], 2, 'STM32F405RGT6 all-pins single-part symbol.'));
  if (!uuid) return out;
  sym = { uuid };
}
out.symbolUuid = sym.uuid;

const srcRaw = (typeof PAYLOAD !== 'undefined' && PAYLOAD && PAYLOAD.source) ? PAYLOAD.source : null;
if (!srcRaw) { out.errors.push('no source in payload'); return out; }
// the DOCHEAD uuid must match the target library symbol, otherwise the write is rejected
const src = srcRaw.replace(/("uuid"\s*:\s*")([^"]*)(")/, (m, p1, p2, p3) => p1 + sym.uuid + p3);
out.uuidPatched = src !== srcRaw;
out.srcLength = src.length;
out.updated = await step('updateDocSource', () => eda.lib_Symbol.updateDocumentSource(sym.uuid, LIB, src));
if (!out.updated) { out.diag = { head: src.slice(0, 220), symbolUuid: sym.uuid }; return out; }

const geo = await step('geo', () => eda.lib_Symbol.getGeometry(sym.uuid, LIB));
if (geo) {
  const nums = (geo.pins || []).map(p => String(p.pinNumber));
  out.geo = { pins: nums.length, unique: new Set(nums).size, body: geo.bodyBBox, subPartName: geo.subPartName };
}

// --- device ---
let dev = null;
const dfound = await step('devSearch', () => eda.lib_Device.search(NAME, LIB, undefined, undefined, 20, 1));
dev = (dfound || []).find(d => d.name === NAME) || null;
out.devExisting = !!dev;
if (!dev) {
  const duuid = await step('devCreate', () => eda.lib_Device.create(
    LIB, NAME, [],
    { symbol: { uuid: sym.uuid, libraryUuid: LIB }, footprint: FP },
    'STM32F405RGT6 LQFP-64 reference device for the 4_axis_tof FC schematic (all 64 pins visible).',
    {
      designator: 'U', addIntoBom: true, addIntoPcb: true,
      supplier: 'LCSC', supplierId: 'C15742', manufacturer: 'ST', manufacturerId: 'STM32F405RGT6',
      otherProperty: {
        'Supplier Part': 'C15742', 'Manufacturer Part': 'STM32F405RGT6', 'Supplier Footprint': 'LQFP-64(10x10)',
        'Symbol': NAME, 'Footprint': 'LQFP-64_L10.0-W10.0-P0.50-LS12.0-BL',
      },
    }
  ));
  dev = duuid ? { uuid: duuid } : null;
}
out.deviceUuid = dev ? dev.uuid : null;
if (!dev) return out;

// --- place U1 and wire every pin to TEST_P<num> ---
const add = await step('placeU1', () => eda.sch_SourcePrimitiveComponent.add({
  ...ctx, libraryUuid: LIB, name: NAME, x: 585, y: 430, designator: 'U1',
}));
out.placeResult = add ? (add.ok ? { ok: true, primitiveId: add.value.primitiveId } : add) : null;
if (!add || !add.ok) return out;
const pid = add.value.primitiveId;

const geo2 = await step('pinGeo', () => eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: pid }));
const pins = geo2 && geo2.value ? geo2.value : [];
out.pinCount = pins.length;
let wires = 0; const wireErrs = [];
for (const p of pins) {
  const isLeft = p.side === 'left';
  const dx = isLeft ? -60 : 60;
  const net = 'TEST_P' + p.pinNumber;
  try {
    const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[p.x, p.y], [p.x + dx, p.y]], net });
    if (w && w.ok) wires++; else wireErrs.push(w && w.error && w.error.code);
  } catch (e) { wireErrs.push(e.message); }
}
out.wires = wires; out.wireErrs = wireErrs.slice(0, 5);

await step('persist', () => eda.sch_SourceDocument.waitForPersistReady({ projectId: out.projectId }));
await step('consistent', () => eda.sch_Document.waitForAllDocsConsistent());

const nl = await step('netlist', () => eda.sch_Netlist.getNetlist('Protel2'));
if (typeof nl === 'string') {
  out.netlistLength = nl.length;
  const blocks = nl.split(/\r?\n\r?\n/).filter(b => /^U1\b/m.test(b));
  out.u1Block = blocks.length ? blocks[0].slice(0, 400) : null;
  const pinLines = (nl.match(/^U1-\d+\b/gm) || []);
  out.u1PinCount = pinLines.length;
  out.u1Pins = pinLines.slice(0, 5).concat(['...'], pinLines.slice(-5));
  // nets containing U1-1 / U1-64
  const netBlocks = nl.split(/\r?\n\r?\n/).filter(b => /U1-(1|12|13|18|19|32|48|63|64)\b/.test(b));
  out.powerNets = netBlocks.map(b => b.split(/\r?\n/)[0]).slice(0, 12);
}
return out;
