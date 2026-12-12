// Where do the 9 power pins of a placed STM32F405RGT6 instance sit?
const out = { errors: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const schs = ((info && info.data) || []).filter(d => d.itemType === 'Schematic');
const sch = schs[0];
const pageName = 'P2';
const ctx = { projectId: info.uuid, schematicName: sch.name, pageName };
out.page = pageName;
const got = await eda.sch_SourcePrimitiveComponent.get({ ...ctx, designator: 'U9' });
if (!got || !got.ok) { out.errors.push('get:' + JSON.stringify(got && got.error)); return out; }
out.anchor = { x: got.value.x, y: got.value.y, sub: got.value.subPartName, rot: got.value.rotation };
const g = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: got.value.primitiveId });
const pins = (g && g.value) || [];
out.pinCount = pins.length;
out.powerPins = pins.filter(p => ['1', '12', '13', '18', '19', '32', '48', '63', '64'].includes(String(p.pinNumber)))
  .map(p => ({ n: p.pinNumber, name: p.pinName, x: p.x, y: p.y, side: p.side }));
const xs = pins.map(p => p.x), ys = pins.map(p => p.y);
out.bbox = { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
// body bbox from the symbol, for reference
return out;
