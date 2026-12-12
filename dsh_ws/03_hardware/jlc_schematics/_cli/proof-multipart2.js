// Clean test: new page; place STM32F405RGT6 part .1 and .2 as U9; inspect geometry; netlist count.
const out = { errors: [], parts: [] };
const SYS = '0819f05c4eef4c71ace90d822a990e87';
const DSG = 'U9';

const info = await eda.dmt_Project.getCurrentProjectInfo();
out.projectId = info && info.uuid;
const schs = ((info && info.data) || []).filter(d => d.itemType === 'Schematic');
const sch = schs[0];
out.schematic = sch.name;

// create a fresh page
let pageName = null;
try {
  const p = await eda.dmt_Schematic.createSchematicPage(sch.uuid);
  await eda.dmt_Project.waitForReady();
  const all = await eda.dmt_Schematic.getAllSchematicPagesInfo();
  const mine = (all || []).filter(x => x.parentSchematicUuid === sch.uuid);
  pageName = mine[mine.length - 1].name;
} catch (e) { out.errors.push('page:' + e.message); }
out.page = pageName;
if (!pageName) return out;
const ctx = { projectId: out.projectId, schematicName: sch.name, pageName };

for (const [sub, y] of [['STM32F405RGT6.1', 520], ['STM32F405RGT6.2', 200]]) {
  const rec = { sub };
  let r;
  try {
    r = await eda.sch_SourcePrimitiveComponent.add({ ...ctx, libraryUuid: SYS, name: 'STM32F405RGT6', x: 400, y, designator: DSG, subPartName: sub });
  } catch (e) { rec.err = e.message; out.parts.push(rec); continue; }
  if (!r || !r.ok) { rec.err = JSON.stringify(r && r.error); out.parts.push(rec); continue; }
  const pid = r.value.primitiveId;
  rec.pid = pid;
  const g = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: pid });
  const pins = (g && g.value) || [];
  rec.pinCount = pins.length;
  rec.pins = pins.map(p => ({ n: p.pinNumber, x: p.x, y: p.y, side: p.side }));
  let wired = 0;
  for (const p of pins) {
    const horiz = p.side === 'left' || p.side === 'right';
    const dx = p.side === 'left' ? -40 : p.side === 'right' ? 40 : 0;
    const dy = p.side === 'top' ? 40 : p.side === 'bottom' ? -40 : 0;
    try {
      const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[p.x, p.y], [p.x + dx, p.y + dy]], net: 'P' + p.pinNumber });
      if (w && w.ok) wired++;
    } catch (e) { /* ignore */ }
  }
  rec.wired = wired;
  const got = await eda.sch_SourcePrimitiveComponent.get({ ...ctx, designator: DSG });
  rec.after = got && got.ok ? got.value.subPartName : null;
  out.parts.push(rec);
}

await eda.sch_SourceDocument.waitForPersistReady({ projectId: out.projectId });
const opened = await eda.dmt_EditorControl.openDocument(sch.page.length ? sch.page[0].uuid : undefined);
try { await eda.dmt_EditorControl.waitForDocumentReady(opened); } catch (e) { out.errors.push('ready:' + e.message); }
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { }

try {
  const nl = await eda.sch_Netlist.getNetlist('Protel2');
  out.netlistLen = typeof nl === 'string' ? nl.length : -1;
  if (typeof nl === 'string' && nl.length) {
    const pins = nl.match(/^U9-\d+\b/gm) || [];
    out.u9PinCount = pins.length;
    out.u9Pins = pins.map(s => s.replace('U9-', '')).sort((a, b) => Number(a) - Number(b));
  }
} catch (e) { out.errors.push('netlist:' + e.message); }
return out;
