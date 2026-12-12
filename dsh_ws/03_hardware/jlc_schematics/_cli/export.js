const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const schUuid = a.schUuid;
const prefix = a.prefix;
const outDir = a.outDir;
const out = { errors: [], files: [] };

const pages = (await eda.dmt_Schematic.getAllSchematicPagesInfo() || []).filter(p => p.parentSchematicUuid === schUuid);
out.pages = pages.map(p => p.name);

// open the first page so the schematic is the active document
if (pages.length) {
  const opened = await eda.dmt_EditorControl.openDocument(pages[0].uuid);
  try { await eda.dmt_EditorControl.waitForDocumentReady(opened); } catch (e) { out.errors.push('ready:' + e.message); }
}

// PNG: one call exports every page (zip when multi-page)
try {
  const png = await eda.sch_ManufactureData.getPngFile(prefix + '_PNG', { width: 2600 });
  if (png) {
    const target = outDir + '/' + prefix + '_PNG_export.bin';
    const ok = await eda.sys_FileSystem.saveFileToFileSystem(target, png);
    out.pngExport = { file: target, bytes: png.size, saved: ok, reportedName: png.name };
  } else out.errors.push('png-null');
} catch (e) { out.errors.push('png:' + e.message); }

// PDF: whole schematic, merged
try {
  const pdf = await eda.sch_ManufactureData.getExportDocumentFile(prefix + '_SCHEMATIC_v1.0', 'PDF', undefined, 'Current Schematic');
  if (pdf) {
    const target = outDir + '/' + prefix + '_SCHEMATIC_v1.0.pdf';
    const ok = await eda.sys_FileSystem.saveFileToFileSystem(target, pdf);
    out.pdf = { file: target, bytes: pdf.size, saved: ok, reportedName: pdf.name };
  } else out.errors.push('pdf-null');
} catch (e) { out.errors.push('pdf:' + e.message); }

// netlist (whole schematic)
try { out.netlist = (await eda.sch_Netlist.getNetlist('Protel2')) || ''; } catch (e) { out.errors.push('netlist:' + e.message); }

return out;
