// Clear all schematics and create a single schematic with N pages; return ids for the build step.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const need = a.pages || 1;
const out = { steps: [], errors: [] };

const info = await eda.dmt_Project.getCurrentProjectInfo();
out.projectId = info.uuid;
out.friendlyName = info.friendlyName;

let schs = (await eda.dmt_Schematic.getAllSchematicsInfo()) || [];
for (const s of schs) {
  const pages = ((await eda.dmt_Schematic.getAllSchematicPagesInfo()) || []).filter(p => p.parentSchematicUuid === s.uuid);
  for (const p of pages.slice().reverse()) {
    try { await eda.dmt_Schematic.deleteSchematicPage(p.uuid); } catch (e) { out.errors.push('delPage:' + e.message); }
    await eda.dmt_Project.waitForReady();
  }
  try { await eda.dmt_Schematic.deleteSchematic(s.uuid); } catch (e) { out.errors.push('delSch:' + e.message); }
  await eda.dmt_Project.waitForReady();
}

const schUuid = await eda.dmt_Schematic.createSchematic();
if (!schUuid) throw new Error('createSchematic failed');
await eda.dmt_Project.waitForReady();
const si = await eda.dmt_Schematic.getSchematicInfo(schUuid);
out.schematic = si.name;
for (let i = (si.page || []).length; i < need; i++) {
  const p = await eda.dmt_Schematic.createSchematicPage(schUuid);
  if (!p) throw new Error('createSchematicPage failed at ' + i);
  await eda.dmt_Project.waitForReady();
}
const all = ((await eda.dmt_Schematic.getAllSchematicPagesInfo()) || []).filter(p => p.parentSchematicUuid === schUuid);
out.pages = all.map(p => p.name);
await eda.sch_SourceDocument.waitForPersistReady({ projectId: out.projectId });
return out;
