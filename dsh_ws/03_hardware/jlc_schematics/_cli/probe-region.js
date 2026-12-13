// Probe the shape of getElementsInRegion and pin geometry on one page.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const pid = info.uuid;
const schName = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).name;
const pageName = a.page || 'P1';

const els = await eda.sch_Document.getElementsInRegion({
  projectId: pid, schematicName: schName, pageName,
  region: { minX: -5000, minY: -5000, maxX: 5000, maxY: 5000 },
});
out.ok = els && els.ok;
out.count = els && els.value ? els.value.length : -1;
const byType = {};
for (const e of (els.value || [])) byType[e.type] = (byType[e.type] || 0) + 1;
out.byType = byType;

const pick = t => (els.value || []).filter(e => e.type === t);
out.samples = {
  component: pick('Component').slice(0, 2),
  wire: pick('Wire').slice(0, 3),
  netLabel: pick('NetLabel').slice(0, 3),
  netFlag: pick('NetFlag').slice(0, 2),
  text: pick('Text').slice(0, 2),
};

// pin geometry of the first two components
out.pinGeo = [];
for (const c of pick('Component').slice(0, 3)) {
  try {
    const g = await eda.sch_SourcePin.getGeometry({ projectId: pid, schematicName: schName, pageName, primitiveId: c.primitiveId });
    out.pinGeo.push({ designator: c.designator, ok: g && g.ok, n: g && g.value ? g.value.length : 0, first: (g.value || []).slice(0, 4) });
  } catch (e) { out.errors.push(c.designator + ':' + e.message); }
}
return out;
