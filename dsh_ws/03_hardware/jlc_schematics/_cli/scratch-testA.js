// Test A: wires with net names + ruler texts only (no addNetLabel).
const out = { errors: [], steps: [] };
async function step(label, fn) {
  try { const v = await fn(); out.steps.push(label); return v; }
  catch (e) { out.errors.push(label + ': ' + (e && (e.message || JSON.stringify(e)))); return undefined; }
}
const info = await step('info', () => eda.dmt_Project.getCurrentProjectInfo());
out.projectId = info && info.uuid;
const pages = await step('pages', () => eda.dmt_Schematic.getAllSchematicPagesInfo());
out.pages = (pages || []).map(p => ({ name: p.name, parent: p.parentSchematicUuid }));
if (!pages || !pages.length) return out;
const pageName = 'P1';
const schematicName = pages[0].parentSchematicUuid;
const ctx = { projectId: out.projectId, schematicName, pageName };

for (const [x, label] of [[100, 'RX0100'], [400, 'RX0400'], [700, 'RX0700'], [1000, 'RX1000']]) {
  await step('text' + x, () => eda.sch_SourcePrimitiveText.add({ ...ctx, text: label, x, y: 770 }));
}
// horizontal wire, net name -> check where the label renders
await step('w1', () => eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[300, 700], [520, 700]], net: 'HORIZ_WIRE_AAA' }));
await step('w2', () => eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[300, 620], [420, 620]], net: 'HORIZ_WIRE_B' }));
// vertical wire, net name rotated
await step('w3', () => eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[820, 700], [820, 520]], net: 'VERT_WIRE_CCC' }));
// one explicit net label on a wire endpoint (probe whether it hangs)
out.nl = await step('nl', () => eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: 'NETLABEL_PROBE', x: 520, y: 700, rotation: 0 }));

await step('persist', () => eda.sch_SourceDocument.waitForPersistReady({ projectId: out.projectId }));
return out;
