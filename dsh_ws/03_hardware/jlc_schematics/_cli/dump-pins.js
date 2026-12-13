// Dump the full pin table (number/name/type/side/coords) of one designator on one page.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { errors: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const pid = info.uuid;
const schName = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).name;
const pageName = a.page || 'P1';
const designator = a.designator || 'U1';

const els = await eda.sch_Document.getElementsInRegion({
  projectId: pid, schematicName: schName, pageName,
  region: { minX: -5000, minY: -5000, maxX: 5000, maxY: 5000 },
  types: ['Component'],
});
const comps = (els.value || []);
out.components = comps.map(c => c.designator + '@' + c.x + ',' + c.y);
const target = comps.find(c => c.designator === designator);
if (!target) { out.error = 'not found: ' + designator; return out; }
const g = await eda.sch_SourcePin.getGeometry({ projectId: pid, schematicName: schName, pageName, primitiveId: target.primitiveId });
const pins = (g.value || []).map(p => ({ n: p.pinNumber, name: p.pinName, x: p.x, y: p.y, side: p.side, dir: p.direction, len: p.length, keys: Object.keys(p) }));
out.count = pins.length;
out.pins = pins;
const nums = pins.map(p => Number(p.n)).filter(n => Number.isFinite(n)).sort((x, y) => x - y);
out.numbers = nums;
out.missing = [];
for (let i = 1; i <= 64; i++) if (!nums.includes(i)) out.missing.push(i);
return out;
