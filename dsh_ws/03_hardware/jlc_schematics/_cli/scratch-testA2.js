// Test A2: correct schematic/page naming; place rulers + wires with net names.
const out = { errors: [], steps: [] };
async function step(label, fn) {
  try { const v = await fn(); out.steps.push(label); return v; }
  catch (e) { out.errors.push(label + ': ' + (e && (e.message || JSON.stringify(e)))); return undefined; }
}
const info = await step('info', () => eda.dmt_Project.getCurrentProjectInfo());
out.projectId = info && info.uuid;
const schs = (info && info.data || []).filter(d => d.itemType === 'Schematic');
out.schematics = schs.map(s => ({ name: s.name, uuid: s.uuid, pages: (s.page || []).map(p => p.name) }));
if (!schs.length) return out;
const sch = schs[0];
const schematicName = sch.name;
const pageName = (sch.page && sch.page[0] && sch.page[0].name) || 'P1';
out.used = { schematicName, pageName };
const ctx = { projectId: out.projectId, schematicName, pageName };

for (const [x, label] of [[100, 'RX0100'], [400, 'RX0400'], [700, 'RX0700'], [1000, 'RX1000']]) {
  await step('text' + x, () => eda.sch_SourcePrimitiveText.add({ ...ctx, text: label, x, y: 770 }));
}
await step('w1', () => eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[300, 700], [520, 700]], net: 'HORIZ_WIRE_AAA' }));
await step('w2', () => eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[300, 620], [420, 620]], net: 'HORIZ_WIRE_B' }));
await step('w3', () => eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[820, 700], [820, 520]], net: 'VERT_WIRE_CCC' }));
out.nl = await step('nl', () => eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: 'NETLABEL_PROBE', x: 520, y: 700, rotation: 0 }));
await step('persist', () => eda.sch_SourceDocument.waitForPersistReady({ projectId: out.projectId }));

// read back what the page源 data contains
const g = await step('wireGeo', () => eda.sch_SourcePrimitiveWire.get({ ...ctx }));
out.wireGeoSample = g && g.ok ? (Array.isArray(g.value) ? g.value.length : 'object') : g;
return out;
