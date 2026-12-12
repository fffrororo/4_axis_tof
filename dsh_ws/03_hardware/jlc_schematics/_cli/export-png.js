// Export a PNG of the current schematic for label geometry measurement.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [] };
try {
  const f = await eda.sch_ManufactureData.getPngFile(a.name || 'scratch', { width: a.width || 1400 });
  out.file = f ? { name: f.name, size: f.size } : null;
  if (f) {
    const target = (a.outDir || 'D:/4_axis_tof_ws/dsh_ws/03_hardware/jlc_schematics/_cli/evidence') + '/' + (a.outName || 'scratch.png');
    out.saved = await eda.sys_FileSystem.saveFileToFileSystem(target, f);
    out.target = target;
  }
} catch (e) { out.errors.push('png:' + (e && e.message || e)); }
return out;
