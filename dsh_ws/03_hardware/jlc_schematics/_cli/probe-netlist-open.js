// Open the first page, wait for readiness, then generate the netlist.
const out = { errors: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const schs = ((info && info.data) || []).filter(d => d.itemType === 'Schematic');
const sch = schs[0];
out.schematic = sch.name;
const pageUuid = sch.page[0].uuid;
out.page = sch.page[0].name;

try {
  const opened = await eda.dmt_EditorControl.openDocument(pageUuid);
  out.opened = opened;
  try { out.ready = await eda.dmt_EditorControl.waitForDocumentReady(opened); } catch (e) { out.errors.push('ready:' + e.message); }
} catch (e) { out.errors.push('open:' + e.message); }

try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { out.errors.push('consistent:' + e.message); }

try {
  const nl = await eda.sch_Netlist.getNetlist('Protel2');
  out.len = typeof nl === 'string' ? nl.length : -1;
  if (typeof nl === 'string' && nl.length) {
    out.head = nl.slice(0, 260);
    const pins = nl.match(/^U1-\d+\b/gm) || [];
    out.u1PinCount = pins.length;
  }
} catch (e) { out.errors.push('netlist:' + e.message); }

try {
  const f = await eda.sch_ManufactureData.getNetlistFile('Protel2', 'probe');
  out.file = f ? { name: f.name, size: f.size } : null;
} catch (e) { out.errors.push('netlistFile:' + e.message); }
return out;
