// Experiment: make both sub-parts of a multi-part device share one Unique ID and see
// whether the INCONPARTATTR warning disappears. Reversible: postUid restores the old value.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { steps: [], errors: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const pid = info.uuid;
const schName = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).name;
const pages = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).page || [];
const [pA, pB] = a.pages || ['P1', 'P2'];
const dsg = a.designator || 'U1';

async function propsOf(pageName) {
  const r = await eda.sch_SourcePrimitiveComponent.get({ projectId: pid, schematicName: schName, pageName, designator: dsg });
  const v = (r && r.value) || {};
  return { primitiveId: v.primitiveId, props: v.properties || {} };
}
const A = await propsOf(pA);
const B = await propsOf(pB);
out.before = { [pA]: A.props['Unique ID'], [pB]: B.props['Unique ID'] };
out.ids = { [pA]: A.primitiveId, [pB]: B.primitiveId };

if (!a.dryRun && A.props['Unique ID'] !== B.props['Unique ID']) {
  const merged = { ...B.props, 'Unique ID': A.props['Unique ID'] };
  const r = await eda.sch_SourcePrimitiveComponent.update({
    projectId: pid, schematicName: schName, pageName: pB,
    primitiveId: B.primitiveId, properties: merged,
  });
  out.steps.push({ update: r && r.ok, err: r && r.error });
  try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: pid }); } catch (e) { out.errors.push('persist:' + e.message); }
  try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { out.errors.push('consistent:' + e.message); }
  const B2 = await propsOf(pB);
  out.after = { [pB]: B2.props['Unique ID'], sameAsA: B2.props['Unique ID'] === A.props['Unique ID'], keyCount: Object.keys(B2.props).length };
  const list = await eda.sch_Drc.check(true, false, true);
  out.drcAfter = Array.isArray(list) ? list.map(v => ({ rule: v.rule, type: v.type })) : list;
}
return out;
