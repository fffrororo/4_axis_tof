// Capability probe: can a pin-level NO_CONNECT attribute be hidden through
// sch_SourcePrimitiveComponent.updateAttribute by passing the pin id as primitiveId?
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { attempts: [], errors: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const pid = info.uuid;
const schName = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).name;
const pageName = a.page || 'P7';

const els = await eda.sch_Document.getElementsInRegion({
  projectId: pid, schematicName: schName, pageName,
  region: { minX: -5000, minY: -5000, maxX: 5000, maxY: 5000 },
  types: ['Component'],
});
const compId = a.componentId;
const comp = (els.value || []).find(c => c.primitiveId === compId) || (els.value || [])[0];
out.component = comp && { id: comp.primitiveId, designator: comp.designator, x: comp.x, y: comp.y };

const g = await eda.sch_SourcePin.getGeometry({ projectId: pid, schematicName: schName, pageName, primitiveId: comp.primitiveId });
out.pinIds = (g.value || []).map(p => p.pinId + ':' + p.pinNumber + ':' + p.pinName);

// 1) try updateAttribute against the pin id
const pinId = a.pinId || (g.value && g.value[0] && g.value[0].pinId);
for (const target of [pinId, comp.primitiveId]) {
  try {
    const r = await eda.sch_SourcePrimitiveComponent.updateAttribute({
      projectId: pid, schematicName: schName, pageName,
      primitiveId: target, key: 'NO_CONNECT', valueVisible: false, keyVisible: false,
    });
    out.attempts.push({ target, ok: r && r.ok, res: JSON.stringify(r).slice(0, 300) });
  } catch (e) { out.attempts.push({ target, threw: e.message }); }
}
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: pid }); } catch (e) { out.errors.push('persist:' + e.message); }
return out;
