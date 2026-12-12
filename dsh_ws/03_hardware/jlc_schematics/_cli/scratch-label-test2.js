// Place label-geometry probes on Schematic1/P1 of the scratch project and export a PNG.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [], steps: [] };
async function step(label, fn) {
  try { const v = await fn(); out.steps.push(label); return v; }
  catch (e) { out.errors.push(label + ': ' + (e && (e.message || JSON.stringify(e)))); return undefined; }
}
const info = await step('info', () => eda.dmt_Project.getCurrentProjectInfo());
out.projectId = info && info.uuid;
const pages = await step('pages', () => eda.dmt_Schematic.getAllSchematicPagesInfo());
out.pages = (pages || []).map(p => ({ name: p.name, parent: p.parentSchematicUuid }));
if (!pages || !pages.length) return out;
const pageName = pages[0].name;
const schematicName = pages[0].parentSchematicUuid;
out.pageName = pageName; out.schematicName = schematicName;
const ctx = { projectId: out.projectId, schematicName, pageName };

// ruler marks (TEXT) at known x, same y
for (const [x, label] of [[100, 'RX0100'], [400, 'RX0400'], [700, 'RX0700'], [1000, 'RX1000']]) {
  await step('text' + x, () => eda.sch_SourcePrimitiveText.add({ ...ctx, text: label, x, y: 760 }));
}
// horizontal wire carrying a net name (attribute lands at first-segment midpoint)
out.wire = await step('wire', () => eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[300, 640], [520, 640]], net: 'WIRENET_AAAAAA' }));
// vertical wire carrying a net name (rotated 90)
out.wireV = await step('wireV', () => eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[820, 600], [820, 480]], net: 'WIRENET_VBBBBB' }));
// explicit net labels at known anchors
await step('nl0', () => eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: 'NL_LONG_NAME_1', x: 200, y: 540, rotation: 0 }));
await step('nl2', () => eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: 'NL2', x: 200, y: 460, rotation: 0 }));
await step('nl90', () => eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: 'NL_ROT90', x: 600, y: 460, rotation: 90 }));
await step('nl180', () => eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: 'NL_ROT180', x: 900, y: 380, rotation: 180 }));

await step('persist', () => eda.sch_SourceDocument.waitForPersistReady({ projectId: out.projectId }));

const png = await step('png', () => eda.sch_ManufactureData.getPngFile('scratch', { width: 1400 }));
if (png) {
  out.png = { name: png.name, size: png.size };
  const target = (a.outDir || 'D:/4_axis_tof_ws/dsh_ws/03_hardware/jlc_schematics/_cli/evidence') + '/scratch_label_test.png';
  out.saved = await eda.sys_FileSystem.saveFileToFileSystem(target, png);
  out.target = target;
}
return out;
