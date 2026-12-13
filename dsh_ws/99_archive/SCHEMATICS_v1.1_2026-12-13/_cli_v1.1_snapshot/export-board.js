// Export a board's schematic: netlist, PDF, 3200px PNG zip. Opens the first page first.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [], steps: [] };
async function step(label, fn) {
  try { const v = await fn(); out.steps.push(label); return v; }
  catch (e) { out.errors.push(label + ': ' + (e && (e.message || JSON.stringify(e)))); return undefined; }
}

const info = await step('info', () => eda.dmt_Project.getCurrentProjectInfo());
out.projectId = info && info.uuid;
const sch = (info.data || []).find(d => d.itemType === 'Schematic');
out.schematic = sch && sch.name;
const page = (sch.page || [])[0];
out.firstPage = page && page.name;

const opened = await step('open', () => eda.dmt_EditorControl.openDocument(page.uuid));
await step('ready', () => eda.dmt_EditorControl.waitForDocumentReady(opened));
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { out.errors.push('consistent:' + e.message); }

// netlist -> file
let nlFile = await step('netlistFile', () => eda.sch_ManufactureData.getNetlistFile('Protel2', a.prefix + '_SCH_' + a.version));
if (nlFile) {
  out.netFile = { name: nlFile.name, size: nlFile.size };
  out.netSaved = await step('saveNet', () => eda.sys_FileSystem.saveFileToFileSystem(a.outDir + '/' + a.prefix + '_SCHEMATIC_' + a.version + '.net', nlFile));
}
// fallback: netlist string
if (!nlFile) {
  const nl = await step('netlistStr', () => eda.sch_Netlist.getNetlist('Protel2'));
  if (typeof nl === 'string' && nl.length) {
    out.netlistLength = nl.length;
    try {
      const blob = new Blob([nl], { type: 'text/plain' });
      out.netSaved = await eda.sys_FileSystem.saveFileToFileSystem(a.outDir + '/' + a.prefix + '_SCHEMATIC_' + a.version + '.net', blob, a.prefix + '_SCHEMATIC_' + a.version + '.net');
    } catch (e) { out.errors.push('blob:' + e.message); }
  }
}

// PDF
const pdf = await step('pdf', () => eda.sch_ManufactureData.getExportDocumentFile(a.prefix + '_SCHEMATIC_' + a.version, 'PDF', undefined, 'Current Schematic'));
if (pdf) {
  out.pdf = { name: pdf.name, size: pdf.size };
  out.pdfSaved = await step('savePdf', () => eda.sys_FileSystem.saveFileToFileSystem(a.outDir + '/' + a.prefix + '_SCHEMATIC_' + a.version + '.pdf', pdf));
}

// PNG (3200 px wide; multi-page => zip)
const png = await step('png', () => eda.sch_ManufactureData.getPngFile(a.prefix + '_PNG_' + a.version, { width: 3200 }));
if (png) {
  out.png = { name: png.name, size: png.size };
  out.pngSaved = await step('savePng', () => eda.sys_FileSystem.saveFileToFileSystem(a.outDir + '/' + a.prefix + '_PNG_export_' + a.version + '.bin', png));
}
return out;
