const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const pagesNeeded = a.pages || 1;
const out = { steps: [] };

let schs = (await eda.dmt_Schematic.getAllSchematicsInfo() || []);
for (const s of schs) {
  const pages = (await eda.dmt_Schematic.getAllSchematicPagesInfo() || []).filter(p => p.parentSchematicUuid === s.uuid);
  for (const p of pages.slice().reverse()) {
    try { out.steps.push('delPage ' + s.name + '/' + p.name + '=' + await eda.dmt_Schematic.deleteSchematicPage(p.uuid)); } catch (e) { out.steps.push('delPage ERR ' + e.message); }
    await eda.dmt_Project.waitForReady();
  }
  try { out.steps.push('delSch ' + s.name + '=' + await eda.dmt_Schematic.deleteSchematic(s.uuid)); } catch (e) { out.steps.push('delSch ERR ' + e.message); }
  await eda.dmt_Project.waitForReady();
}
out.remaining = (await eda.dmt_Schematic.getAllSchematicsInfo() || []).map(s => s.name);

const schUuid = await eda.dmt_Schematic.createSchematic();
if (!schUuid) throw new Error('createSchematic failed');
await eda.dmt_Project.waitForReady();
const info = await eda.dmt_Schematic.getSchematicInfo(schUuid);
out.schematic = info.name;
for (let i = (info.page || []).length; i < pagesNeeded; i++) {
  const p = await eda.dmt_Schematic.createSchematicPage(schUuid);
  if (!p) throw new Error('createSchematicPage failed at ' + i);
  await eda.dmt_Project.waitForReady();
}
const all = (await eda.dmt_Schematic.getAllSchematicPagesInfo() || []).filter(p => p.parentSchematicUuid === schUuid);
out.schUuid = schUuid;
out.pages = all.map(p => p.name);
return out;
