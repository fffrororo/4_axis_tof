const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const friendly = a.friendly;
const shortName = a.short;
const desc = a.desc || '';
const pageCount = a.pages || 1;
const out = {};

const proj = await eda.dmt_Project.createProject(friendly, shortName, undefined, undefined, desc, undefined, 'eprj3');
out.project = proj;
if (!proj) throw new Error('createProject failed');
out.opened = await eda.dmt_Project.openProject(proj);
await eda.dmt_Project.waitForReady();

const schUuid = await eda.dmt_Schematic.createSchematic();
if (!schUuid) throw new Error('createSchematic failed');
await eda.dmt_Project.waitForReady();
const info = await eda.dmt_Schematic.getSchematicInfo(schUuid);
out.schematic = info.name;
out.pages = (info.page || []).map(p => p.name);

for (let i = out.pages.length; i < pageCount; i++) {
  const p = await eda.dmt_Schematic.createSchematicPage(schUuid);
  if (!p) throw new Error('createSchematicPage failed at ' + i);
  await eda.dmt_Project.waitForReady();
  const pi = await eda.dmt_Schematic.getSchematicPageInfo(p);
  out.pages.push(pi.name);
}
await eda.dmt_Project.waitForReady();
const all = await eda.dmt_Schematic.getCurrentSchematicAllSchematicPagesInfo();
out.pageCheck = (all || []).map(p => p.name);
return out;
