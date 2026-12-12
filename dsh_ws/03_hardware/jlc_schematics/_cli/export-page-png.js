// Export PNG of one page after opening it (export path requires an active document).
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [], steps: [] };
async function step(label, fn) {
  try { const v = await fn(); out.steps.push(label); return v; }
  catch (e) { out.errors.push(label + ': ' + (e && e.message || e)); return undefined; }
}
const info = await step('info', () => eda.dmt_Project.getCurrentProjectInfo());
out.projectId = info && info.uuid;
const schs = ((info && info.data) || []).filter(d => d.itemType === 'Schematic');
const sch = schs.filter(s => s.name === (a.schematic || s.name))[0];
out.schematic = sch && sch.name;
const pages = (sch && sch.page) || [];
const page = pages.find(p => p.name === a.page) || pages[0];
out.page = page && page.name;

const opened = await step('open', () => eda.dmt_EditorControl.openDocument(page.uuid));
out.opened = opened;
await step('ready', () => eda.dmt_EditorControl.waitForDocumentReady(opened));

const f = await step('png', () => eda.sch_ManufactureData.getPngFile(a.name || 'page', { width: a.width || 3200 }));
out.file = f ? { name: f.name, size: f.size } : null;
if (f) {
  out.saved = await step('save', () => eda.sys_FileSystem.saveFileToFileSystem(a.outPath, f));
}
return out;
