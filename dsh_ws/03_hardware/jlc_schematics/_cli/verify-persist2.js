// Persistence check: page count, component count, net count, and PCB object count
// as seen by a freshly opened session. Documents AC-010 / AC-110 (v1.2).
const out = { errors: [] };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function retry(label, fn, tries = 30, delay = 400) {
  for (let i = 0; i < tries; i++) {
    try { const v = await fn(); if (v !== undefined && v !== null) return v; } catch (e) { }
    await sleep(delay);
  }
  throw new Error('retry exhausted: ' + label);
}
const info = await retry('info', async () => {
  const i = await eda.dmt_Project.getCurrentProjectInfo();
  return i && i.uuid && (i.data || []).length ? i : null;
});
out.project = info.friendlyName;
out.projectId = info.uuid;
const schs = (info.data || []).filter(d => d.itemType === 'Schematic');
out.schematics = schs.map(s => ({ name: s.name, pages: (s.page || []).length }));
out.pcbDocs = (info.data || []).filter(d => d.itemType === 'Pcb').map(p => p.name);

const sch = schs[0];
const first = await retry('openDoc', async () => {
  const t = await eda.dmt_EditorControl.openDocument(sch.page[0].uuid);
  if (!t) return null;
  await eda.dmt_EditorControl.waitForDocumentReady(t);
  return t;
});
void first;
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { out.errors.push('consistent:' + e.message); }

const nl = await eda.sch_Netlist.getNetlist('Protel2');
out.netlistLength = typeof nl === 'string' ? nl.length : -1;
out.netCount = typeof nl === 'string' ? (nl.match(/^\(/gm) || []).length : -1;
out.componentCount = typeof nl === 'string' ? (nl.match(/^DESIGNATOR$/gm) || []).length : -1;

// page-level sanity: every page must be non-empty
out.pages = [];
for (const p of sch.page) {
  const els = await eda.sch_Document.getElementsInRegion({
    projectId: info.uuid, schematicName: sch.name, pageName: p.name,
    region: { minX: -10000, minY: -10000, maxX: 10000, maxY: 10000 },
  });
  const v = (els && els.value) || [];
  out.pages.push({ page: p.name, components: v.filter(e => e.type === 'Component').length, wires: v.filter(e => e.type === 'Wire').length });
}
out.emptyPages = out.pages.filter(p => p.components === 0 && p.wires === 0).map(p => p.page);
return out;
