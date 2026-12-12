// Decisive test: place part .1 and part .2 as U7 on a fresh page, wire ONLY each part's own pins.
const out = { errors: [], steps: [] };
const SYS = '0819f05c4eef4c71ace90d822a990e87';
const DSG = 'U7';
const POWER = ['1', '12', '13', '18', '19', '32', '48', '63', '64'];

const info = await eda.dmt_Project.getCurrentProjectInfo();
const schs = ((info && info.data) || []).filter(d => d.itemType === 'Schematic');
const sch = schs[0];
let pageName = null;
try {
  await eda.dmt_Schematic.createSchematicPage(sch.uuid);
  await eda.dmt_Project.waitForReady();
  const all = await eda.dmt_Schematic.getAllSchematicPagesInfo();
  const mine = (all || []).filter(x => x.parentSchematicUuid === sch.uuid);
  pageName = mine[mine.length - 1].name;
} catch (e) { out.errors.push('page:' + e.message); return out; }
const ctx = { projectId: info.uuid, schematicName: sch.name, pageName };
out.page = pageName;

const parts = [];
for (const [sub, y, wantPower] of [['STM32F405RGT6.1', 520, false], ['STM32F405RGT6.2', 200, true]]) {
  const r = await eda.sch_SourcePrimitiveComponent.add({ ...ctx, libraryUuid: SYS, name: 'STM32F405RGT6', x: 400, y, designator: DSG, subPartName: sub });
  if (!r || !r.ok) { out.errors.push('add:' + sub + ':' + JSON.stringify(r && r.error)); continue; }
  const pid = r.value.primitiveId;
  const g = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: pid });
  const pins = ((g && g.value) || []).filter(p => POWER.includes(String(p.pinNumber)) === wantPower);
  let wired = 0;
  for (const p of pins) {
    const dx = p.side === 'left' ? -40 : p.side === 'right' ? 40 : 0;
    const dy = p.side === 'top' ? 40 : p.side === 'bottom' ? -40 : 0;
    const net = wantPower ? 'PW' + p.pinNumber : 'S' + p.pinNumber;
    const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[p.x, p.y], [p.x + dx, p.y + dy]], net });
    if (w && w.ok) wired++;
  }
  parts.push({ sub, pid, drawnPins: pins.length, wired });
}
out.parts = parts;

await eda.sch_SourceDocument.waitForPersistReady({ projectId: info.uuid });
const opened = await eda.dmt_EditorControl.openDocument(sch.page[0].uuid);
try { await eda.dmt_EditorControl.waitForDocumentReady(opened); } catch (e) { }
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { }

const nl = await eda.sch_Netlist.getNetlist('Protel2');
out.netlistLen = typeof nl === 'string' ? nl.length : -1;
if (typeof nl === 'string' && nl.length) {
  const pins = nl.match(/^U7-\d+\b/gm) || [];
  out.u7PinCount = pins.length;
  // map pin -> net by scanning net blocks
  const blocks = nl.split(/\r?\n\r?\n/);
  const pinNet = {};
  for (const b of blocks) {
    const lines = b.split(/\r?\n/);
    const netName = (lines[0] || '').trim();
    for (const ln of lines) {
      const m = ln.match(/^U7-(\d+)\b/);
      if (m) pinNet[m[1]] = netName;
    }
  }
  out.pinNet = pinNet;
  out.powerPinNets = Object.fromEntries(POWER.map(n => [n, pinNet[n] ?? null]));
  out.signalSample = Object.fromEntries(['14', '15', '41', '60'].map(n => [n, pinNet[n] ?? null]));
}
return out;
