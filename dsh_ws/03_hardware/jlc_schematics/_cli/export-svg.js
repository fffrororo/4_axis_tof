// Export the current schematic as SVG (zip) to disk for text-geometry analysis.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const outDir = a.outDir || 'D:/4_axis_tof_ws/dsh_ws/03_hardware/jlc_schematics/_cli/evidence';
const name = a.name || 'svgtest';
const out = { errors: [] };

const pages = (await eda.dmt_Schematic.getAllSchematicPagesInfo() || []);
out.pages = pages.map(p => p.name);

try {
  const f = await eda.sch_ManufactureData.getSvgFile(name);
  out.file = f ? { name: f.name, size: f.size } : null;
  if (f) {
    const target = outDir + '/' + name + '_svg.zip';
    out.saved = await eda.sys_FileSystem.saveFileToFileSystem(target, f);
    out.target = target;
  }
} catch (e) { out.errors.push('svg:' + e.message); }
return out;
