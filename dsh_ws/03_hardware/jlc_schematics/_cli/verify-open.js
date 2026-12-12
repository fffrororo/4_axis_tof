const out = {};
const schs = await eda.dmt_Schematic.getAllSchematicsInfo();
out.sch = (schs || []).map(s => s.name);
const all = await eda.dmt_Schematic.getAllSchematicPagesInfo();
out.pages = (all || []).map(p => p.name);
const cur = await eda.dmt_Project.getCurrentProjectInfo();
out.project = cur && cur.friendlyName;
return out;