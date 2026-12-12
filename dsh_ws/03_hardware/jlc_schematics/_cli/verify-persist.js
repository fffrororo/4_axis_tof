// Reopen-verification: report pages, components, nets, and PCB primitives for the open project.
const out = { errors: [] };
try { await eda.dmt_Project.waitForReady(); } catch (e) { out.errors.push('wait:' + e.message); }
let info = null;
for (let i = 0; i < 20 && !info; i++) { info = await eda.dmt_Project.getCurrentProjectInfo(); if (!info) await new Promise(r => setTimeout(r, 500)); }
if (!info) { out.errors.push('no project info'); return out; }
out.project = info.friendlyName;
out.pcbDocs = (info.data || []).filter(d => d.itemType === 'PCB').map(d => d.name);
const sch = (info.data || []).find(d => d.itemType === 'Schematic');
out.schematic = sch && sch.name;
out.pages = (sch.page || []).map(p => p.name);

// open first page so the netlist computes
const opened = await eda.dmt_EditorControl.openDocument(sch.page[0].uuid);
try { await eda.dmt_EditorControl.waitForDocumentReady(opened); } catch (e) { out.errors.push('ready:' + e.message); }
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { }

try {
  const nl = await eda.sch_Netlist.getNetlist('Protel2');
  out.netlistLen = typeof nl === 'string' ? nl.length : -1;
  if (typeof nl === 'string') {
    out.components = (nl.match(/^DESIGNATOR\r?$/gm) || []).length;
    out.nets = (nl.match(/^\($/gm) || []).length;
  }
} catch (e) { out.errors.push('netlist:' + e.message); }

// PCB primitive count (must stay 0 for AC-009)
try {
  const pcb = (info.data || []).find(d => d.itemType === 'PCB');
  if (pcb) {
    const doc = await eda.dmt_EditorControl.openDocument(pcb.uuid);
    try { const ok = await eda.dmt_EditorControl.waitForDocumentReady(doc); out.pcbReady = !!ok; } catch (e) { out.errors.push('pcbReady:' + e.message); }
    try { const prims = await eda.pcb_PrimitiveDocument.getAllPrimitiveId(); out.pcbPrimitives = Array.isArray(prims) ? prims.length : (prims && prims.value ? prims.value.length : null); }
    catch (e) { out.errors.push('pcbPrims:' + e.message); }
  }
} catch (e) { out.errors.push('pcb:' + e.message); }
return out;

