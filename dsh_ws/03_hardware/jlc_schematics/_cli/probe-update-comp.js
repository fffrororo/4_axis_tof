// Generic one-field experiment: patch a component property, re-run DRC, then restore.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { steps: [], errors: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const pid = info.uuid;
const schName = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).name;
const pageName = a.page;
const dsg = a.designator;

const get = async () => {
  const r = await eda.sch_SourcePrimitiveComponent.get({ projectId: pid, schematicName: schName, pageName, designator: dsg });
  return (r && r.value) || {};
};
const drc = async () => {
  try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { }
  await new Promise(r => setTimeout(r, 1200));
  const list = await eda.sch_Drc.check(true, false, true);
  return (Array.isArray(list) ? list : []).map(v => ({ rule: v.rule, prims: (v.primitives || []).map(p => p.name) }));
};

const before = await get();
out.before = { datasheet: before.properties && before.properties.Datasheet };
out.drcBefore = await drc();

const merged = { ...(before.properties || {}), ...(a.set || {}) };
const u = await eda.sch_SourcePrimitiveComponent.update({ projectId: pid, schematicName: schName, pageName, primitiveId: before.primitiveId, properties: merged });
out.steps.push({ update: u && u.ok, err: u && u.error });
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: pid }); } catch (e) { out.errors.push('persist:' + e.message); }
out.after = { datasheet: (await get()).properties.Datasheet };
out.drcAfter = await drc();

if (a.restore) {
  const cur = await get();
  const back = { ...cur.properties, ...a.restore };
  await eda.sch_SourcePrimitiveComponent.update({ projectId: pid, schematicName: schName, pageName, primitiveId: cur.primitiveId, properties: back });
  try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: pid }); } catch (e) { }
  out.drcRestored = await drc();
}
return out;
