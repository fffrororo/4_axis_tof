// Isolate the cause of INCONPARTATTR: toggle the No-Connect marks of U1:1 and re-run DRC.
// Restores the original NC state at the end.
const out = { errors: [], steps: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const pid = info.uuid;
const schName = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).name;
const pageName = 'P1';
const NC_PINS = ['3', '4', '14', '28', '55', '62'];

const els = await eda.sch_Document.getElementsInRegion({
  projectId: pid, schematicName: schName, pageName,
  region: { minX: -10000, minY: -10000, maxX: 10000, maxY: 10000 }, types: ['Component'],
});
const u1 = (els.value || []).find(c => c.designator === 'U1');
const g = await eda.sch_SourcePin.getGeometry({ projectId: pid, schematicName: schName, pageName, primitiveId: u1.primitiveId });
const byNum = new Map((g.value || []).map(p => [String(p.pinNumber), p.pinId]));

const drcRules = async () => {
  try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { }
  await new Promise(r => setTimeout(r, 800));
  const list = await eda.sch_Drc.check(true, false, true);
  return (Array.isArray(list) ? list : []).map(v => v.rule);
};

out.before = await drcRules();

// clear NC
for (const n of NC_PINS) {
  const pinId = byNum.get(n);
  if (!pinId) { out.errors.push('no pin ' + n); continue; }
  const r = await eda.sch_SourcePin.setNoConnect({ projectId: pid, schematicName: schName, pageName, primitiveId: u1.primitiveId, pinId, noConnect: false });
  out.steps.push({ clear: n, ok: r && r.ok });
}
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: pid }); } catch (e) { }
out.afterClear = await drcRules();

// restore NC
for (const n of NC_PINS) {
  const pinId = byNum.get(n);
  if (!pinId) continue;
  await eda.sch_SourcePin.setNoConnect({ projectId: pid, schematicName: schName, pageName, primitiveId: u1.primitiveId, pinId, noConnect: true });
}
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: pid }); } catch (e) { }
out.afterRestore = await drcRules();
return out;
