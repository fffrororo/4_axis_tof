// Export only the Protel2 netlist to a file (fast path used during auditing).
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
out.projectId = info.uuid;
const sch = (info.data || []).find(d => d.itemType === 'Schematic');
const page = (sch.page || [])[0];
const opened = await eda.dmt_EditorControl.openDocument(page.uuid);
try { await eda.dmt_EditorControl.waitForDocumentReady(opened); } catch (e) { }
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { out.errors.push('consistent:' + e.message); }

const nl = await eda.sch_Netlist.getNetlist('Protel2');
out.netlistLength = typeof nl === 'string' ? nl.length : -1;
if (typeof nl === 'string' && nl.length) {
  const blob = new Blob([nl], { type: 'text/plain' });
  out.saved = await eda.sys_FileSystem.saveFileToFileSystem(a.outPath, blob, a.name || 'netlist.net');
}
return out;
