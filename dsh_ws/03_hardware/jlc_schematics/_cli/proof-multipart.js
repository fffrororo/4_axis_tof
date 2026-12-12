// PROOF: place STM32F405RGT6 part .1 and part .2 under the SAME designator; verify 64 pins in netlist.
const out = { errors: [], log: [] };
const SYS = '0819f05c4eef4c71ace90d822a990e87';
const DEV = 'STM32F405RGT6';

const info = await eda.dmt_Project.getCurrentProjectInfo();
out.projectId = info && info.uuid;
const schs = ((info && info.data) || []).filter(d => d.itemType === 'Schematic');
if (!schs.length) { out.errors.push('no schematic'); return out; }
const schematicName = schs[0].name;
const pageName = (schs[0].page && schs[0].page[0] && schs[0].page[0].name) || 'P1';
const ctx = { projectId: out.projectId, schematicName, pageName };
out.ctx = { schematicName, pageName };

const placed = [];
for (const [sub, desig, x, y] of [
  ['STM32F405RGT6.1', 'U9', 420, 430],
  ['STM32F405RGT6.2', 'U9', 420, 140],
]) {
  let r;
  try {
    r = await eda.sch_SourcePrimitiveComponent.add({ ...ctx, libraryUuid: SYS, name: DEV, x, y, designator: desig, subPartName: sub });
  } catch (e) { out.errors.push('add ' + sub + ': ' + e.message); continue; }
  if (!r || !r.ok) { out.errors.push('add ' + sub + ': ' + JSON.stringify(r && r.error)); continue; }
  const pid = r.value.primitiveId;
  const g = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: pid });
  const pins = (g && g.value) || [];
  let n = 0;
  for (const p of pins) {
    const dx = p.side === 'left' ? -50 : 50;
    try {
      const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[p.x, p.y], [p.x + dx, p.y]], net: 'P' + p.pinNumber });
      if (w && w.ok) n++;
    } catch (e) { out.errors.push('wire ' + p.pinNumber + ': ' + e.message); }
  }
  const got = await eda.sch_SourcePrimitiveComponent.get({ ...ctx, designator: desig });
  placed.push({ sub, pid, pins: pins.length, wired: n, subPartName: got && got.ok ? got.value.subPartName : null });
}
out.placed = placed;

await eda.sch_SourceDocument.waitForPersistReady({ projectId: out.projectId });
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { out.errors.push('consistent: ' + e.message); }

const nl = await eda.sch_Netlist.getNetlist('Protel2');
if (typeof nl === 'string') {
  out.netlistLength = nl.length;
  const pins = nl.match(/^U9-\d+\b/gm) || [];
  out.u9PinCount = pins.length;
  out.u9Pins = pins.map(s => s.replace('U9-', '')).sort((a, b) => Number(a) - Number(b));
}
return out;
