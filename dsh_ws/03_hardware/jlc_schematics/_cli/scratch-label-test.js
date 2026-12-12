// Scratch test: determine net-label anchor/direction and text metrics.
// Creates (or reuses) a scratch project with one page and known markers.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [], steps: [] };
const FRIENDLY = 'DSH LABEL GEOMETRY SCRATCH';

async function step(label, fn) {
  try { const v = await fn(); out.steps.push(label); return v; }
  catch (e) { out.errors.push(label + ': ' + (e && e.message || e)); return undefined; }
}

// find or create scratch project
let proj = null;
const list = await step('listProjects', () => eda.dmt_Project.getAllProjectsInfo());
if (Array.isArray(list)) proj = list.find(p => p.friendlyName === FRIENDLY) || null;
out.projectFound = proj ? proj.uuid : null;

if (!proj) {
  const created = await step('createProject', () => eda.dmt_Project.createProject(FRIENDLY, 'dsh-label-geom', undefined, undefined, 'scratch for label geometry', undefined, 'eprj3'));
  out.created = created;
  proj = created;
}
if (!proj) return out;

await step('openProject', () => eda.dmt_Project.openProject(proj));
await step('waitForReady', () => eda.dmt_Project.waitForReady());

const info = await step('getProjectInfo', () => eda.dmt_Project.getCurrentProjectInfo());
out.projectId = info && info.uuid;

let schName = null, pageName = null;
const pages0 = await step('pages0', () => eda.dmt_Schematic.getAllSchematicPagesInfo());
out.pagesAfterCreate = pages0 ? pages0.map(p => ({ name: p.name, parent: p.parentSchematicUuid })) : null;
if (pages0 && pages0.length) { pageName = pages0[0].name; }
if (!pageName) {
  const schUuid = await step('createSchematic', () => eda.dmt_Schematic.createSchematic());
  await step('ready2', () => eda.dmt_Project.waitForReady());
  const si = await step('schInfo', () => eda.dmt_Schematic.getSchematicInfo(schUuid));
  out.schInfo = si ? { name: si.name, pages: (si.page || []).map(p => p.name) } : null;
  const pages1 = await step('pages1', () => eda.dmt_Schematic.getAllSchematicPagesInfo());
  out.pagesAfterCreate2 = pages1 ? pages1.map(p => ({ name: p.name, parent: p.parentSchematicUuid })) : null;
  const mine = (pages1 || []).filter(p => !schUuid || p.parentSchematicUuid === schUuid);
  pageName = mine.length ? mine[0].name : (pages1 && pages1.length ? pages1[0].name : null);
  schName = si ? si.name : null;
} else {
  schName = 'Schematic1';
}
out.schematicName = schName;
out.pageName = pageName;
if (!schName || !pageName) return out;

const ctx = { projectId: out.projectId, schematicName: schName, pageName };

// ruler texts at known x
for (const [x, label] of [[100, 'RX0100'], [400, 'RX0400'], [700, 'RX0700'], [1000, 'RX1000']]) {
  await step('text' + x, () => eda.sch_SourcePrimitiveText.add({ ...ctx, text: label, x, y: 700 }));
}
// horizontal wire + net name (attribute form)
await step('wire', () => eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[300, 600], [500, 600]], net: 'WIRE_NET_AAA' }));
// vertical wire + net name
await step('wireV', () => eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[800, 550], [800, 450]], net: 'WIRE_NET_VBB' }));
// explicit net labels at known anchors
await step('nl1', () => eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: 'NL_LONG_NAME_1', x: 200, y: 500, rotation: 0 }));
await step('nl2', () => eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: 'NL2', x: 200, y: 420, rotation: 0 }));
await step('nl3', () => eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: 'NL_ROT90', x: 600, y: 420, rotation: 90 }));
await step('nl4', () => eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: 'NL_ROT180', x: 900, y: 300, rotation: 180 }));

await step('persist', () => eda.sch_SourceDocument.waitForPersistReady({ projectId: out.projectId }));
return out;
