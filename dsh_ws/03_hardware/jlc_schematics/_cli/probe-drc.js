// Diagnose specific DRC warnings: locate a primitive by id, compare multi-part attributes.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [], pages: [], located: null, comps: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const pid = info.uuid;
const schName = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).name;
const pages = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).page || [];
out.pages = pages.map(p => ({ name: p.name, uuid: p.uuid }));

const wantSheet = a.sheet;
const wantPrim = a.primitiveId;
for (const p of pages) {
  if (wantSheet && p.uuid !== wantSheet) continue;
  const els = await eda.sch_Document.getElementsInRegion({
    projectId: pid, schematicName: schName, pageName: p.name,
    region: { minX: -10000, minY: -10000, maxX: 10000, maxY: 10000 },
  });
  for (const e of (els && els.value) || []) {
    if (wantPrim && e.primitiveId === wantPrim) out.located = { page: p.name, ...e };
  }
  if (!wantSheet) continue;
  out.pageDump = { page: p.name, byType: {}, items: [] };
  for (const e of (els && els.value) || []) {
    out.pageDump.byType[e.type] = (out.pageDump.byType[e.type] || 0) + 1;
    out.pageDump.items.push({ id: e.primitiveId, type: e.type, net: e.net, text: e.text, x: e.x, y: e.y, designator: e.designator });
  }
}

// compare U1 part attributes across its pages
for (const spec of (a.compares || [])) {
  try {
    const r = await eda.sch_SourcePrimitiveComponent.get({ projectId: pid, schematicName: schName, pageName: spec.page, designator: spec.designator });
    const v = (r && r.value) || {};
    out.comps.push({ page: spec.page, ref: spec.designator, subPartName: v.subPartName, properties: v.properties, x: v.x, y: v.y });
  } catch (e) { out.errors.push(spec.page + ':' + spec.designator + ':' + e.message); }
}
return out;
