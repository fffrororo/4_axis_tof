// Probe project state: schematics, pages, and the property table of up to N components.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
out.projectId = info && info.uuid;
out.friendlyName = info && info.friendlyName;
out.schematics = (info.data || []).filter(d => d.itemType === 'Schematic').map(s => ({
  name: s.name, uuid: s.uuid,
  pages: (s.page || []).map(p => ({ name: p.name, uuid: p.uuid })),
}));
out.pcb = (info.data || []).filter(d => d.itemType === 'Pcb' || d.itemType === 'PCB').map(p => p.name);

const schName = (out.schematics[0] || {}).name;
const pages = (out.schematics[0] || {}).pages || [];
out.samples = [];
for (const pg of pages.slice(0, a.pages || 3)) {
  try {
    const comps = await eda.sch_SourcePrimitive.getAll({ projectId: out.projectId, schematicName: schName, pageName: pg.name });
    out.samples.push({ page: pg.name, primitives: comps && comps.value ? (comps.value.length || 'obj') : 'none', raw: JSON.stringify(comps).slice(0, 400) });
  } catch (e) { out.errors.push(pg.name + ':' + e.message); }
}
return out;
