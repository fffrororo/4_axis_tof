// Export a board's v1.2 deliverables in one pass: netlist, PDF, and ONE PNG zip that
// contains every page (getPngFile renders the whole schematic, not just the open page).
// The project tree loads asynchronously after `lceda-pro open`, so every read is retried.
// args: { prefix, version, outDir }
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [] };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function retry(label, fn, tries = 30, delay = 400) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try { const v = await fn(); if (v !== undefined && v !== null) return v; }
    catch (e) { lastErr = e; }
    await sleep(delay);
  }
  throw new Error('retry exhausted: ' + label + (lastErr ? ' (' + lastErr.message + ')' : ''));
}

const info = await retry('projectInfo', async () => {
  const i = await eda.dmt_Project.getCurrentProjectInfo();
  return i && i.uuid ? i : null;
});
out.projectId = info.uuid;
out.project = info.friendlyName;
const sch = await retry('schematic', async () => {
  const i = await eda.dmt_Project.getCurrentProjectInfo();
  const s = (i.data || []).find(d => d.itemType === 'Schematic');
  return s && (s.page || []).length ? s : null;
});
out.schematic = sch.name;
const pages = sch.page;
out.pageCount = pages.length;
const base = a.prefix + '_SCHEMATIC_' + a.version;

const first = await retry('openDoc', async () => {
  const t = await eda.dmt_EditorControl.openDocument(pages[0].uuid);
  if (!t) return null;
  await eda.dmt_EditorControl.waitForDocumentReady(t);
  return t;
});
void first;
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { out.errors.push('consistent:' + e.message); }

try {
  const nl = await eda.sch_Netlist.getNetlist('Protel2');
  if (typeof nl === 'string' && nl.length) {
    const blob = new Blob([nl], { type: 'text/plain' });
    out.net = { length: nl.length, saved: await eda.sys_FileSystem.saveFileToFileSystem(a.outDir + '/' + base + '.net', blob, base + '.net') };
  } else out.errors.push('netlist-empty');
} catch (e) { out.errors.push('netlist:' + e.message); }

try {
  const pdf = await eda.sch_ManufactureData.getExportDocumentFile(base, 'PDF', undefined, 'Current Schematic');
  if (pdf) out.pdf = { size: pdf.size, saved: await eda.sys_FileSystem.saveFileToFileSystem(a.outDir + '/' + base + '.pdf', pdf) };
  else out.errors.push('pdf-null');
} catch (e) { out.errors.push('pdf:' + e.message); }

try {
  const png = await eda.sch_ManufactureData.getPngFile(a.prefix + '_PNG_export_' + a.version, { width: a.width || 3200 });
  if (png) out.png = { size: png.size, saved: await eda.sys_FileSystem.saveFileToFileSystem(a.outDir + '/' + a.prefix + '_PNG_export_' + a.version + '.bin', png) };
  else out.errors.push('png-null');
} catch (e) { out.errors.push('png:' + e.message); }

return out;
