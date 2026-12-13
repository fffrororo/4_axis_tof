// Export a board's v1.2 deliverables: netlist, PDF, and one 3200 px PNG per page.
// args: { prefix, version, outDir }
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [], pages: [], net: null, pdf: null };
const info = await eda.dmt_Project.getCurrentProjectInfo();
out.projectId = info.uuid;
out.project = info.friendlyName;
const sch = (info.data || []).find(d => d.itemType === 'Schematic');
out.schematic = sch && sch.name;
const pages = (sch && sch.page) || [];

const base = a.prefix + '_SCHEMATIC_' + a.version;

// open the first page so the manufacture APIs have an active document
const first = await eda.dmt_EditorControl.openDocument(pages[0].uuid);
try { await eda.dmt_EditorControl.waitForDocumentReady(first); } catch (e) { out.errors.push('ready:' + e.message); }
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { out.errors.push('consistent:' + e.message); }

// netlist
try {
  const nl = await eda.sch_Netlist.getNetlist('Protel2');
  if (typeof nl === 'string' && nl.length) {
    out.net = { length: nl.length };
    const blob = new Blob([nl], { type: 'text/plain' });
    out.net.saved = await eda.sys_FileSystem.saveFileToFileSystem(a.outDir + '/' + base + '.net', blob, base + '.net');
  } else out.errors.push('netlist-empty');
} catch (e) { out.errors.push('netlist:' + e.message); }

// PDF
try {
  const pdf = await eda.sch_ManufactureData.getExportDocumentFile(base, 'PDF', undefined, 'Current Schematic');
  if (pdf) {
    out.pdf = { name: pdf.name, size: pdf.size };
    out.pdf.saved = await eda.sys_FileSystem.saveFileToFileSystem(a.outDir + '/' + base + '.pdf', pdf);
  } else out.errors.push('pdf-null');
} catch (e) { out.errors.push('pdf:' + e.message); }

// one PNG per page
for (const p of pages) {
  const rec = { page: p.name };
  try {
    const tab = await eda.dmt_EditorControl.openDocument(p.uuid);
    await eda.dmt_EditorControl.waitForDocumentReady(tab);
    await eda.sch_Document.waitForAllDocsConsistent();
    const f = await eda.sch_ManufactureData.getPngFile(base + '_' + p.name, { width: a.width || 3200 });
    if (!f) { rec.error = 'png-null'; out.errors.push(p.name + ':png-null'); }
    else {
      rec.size = f.size;
      rec.saved = await eda.sys_FileSystem.saveFileToFileSystem(a.outDir + '/' + base + '_' + p.name + '.png', f);
      if (!rec.saved) out.errors.push(p.name + ':save-failed');
    }
  } catch (e) { rec.error = e.message; out.errors.push(p.name + ':' + e.message); }
  out.pages.push(rec);
}
return out;
