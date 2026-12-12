const proj = '204b4ca4a0220958e5c47d627d00d6366cefd968542e399eca95add774ca98ca';
const out = {};
await eda.dmt_Project.openProject(proj);
await eda.dmt_Project.waitForReady();
const schs = await eda.dmt_Schematic.getAllSchematicsInfo();
const sch = schs.find(s => s.name === 'Schematic1');
const pages = (await eda.dmt_Schematic.getAllSchematicPagesInfo()).filter(p => p.parentSchematicUuid === sch.uuid);
const p1 = pages.find(p => p.name === 'P1');
const ctx = { projectId: proj, schematicName: sch.name, pageName: p1.name };
const notes = [
  '警告: 本符号 (C15742) 的 9 个电源引脚 (1 VBAT / 12 VSSA / 13 VDDA / 18,63 VSS / 19,32,48,64 VDD) 为库内隐藏引脚，EasyEDA 不把它们导出到网表。',
  '本页仍按 3V3 / 3V3A / GND 在这些引脚上绘制了引出线并标注网络，但网表与 PCB 不会体现，见 issue-002。layout 前必须更换电源引脚可见的符号或手工补网络。',
  '去耦要求: VDD 每脚 100 nF + 10 uF 体电容; VDDA 100 nF + 1 uF; VBAT 100 nF; VCAP1/VCAP2 各 2.2 uF。'
];
let i = 0;
for (const t of notes) {
  const r = await eda.sch_SourcePrimitiveText.add({ ...ctx, text: t, x: 150, y: 232 - i * 20 });
  out['t' + i] = r && r.ok ? 'ok' : JSON.stringify(r);
  i++;
}
await eda.sch_SourceDocument.waitForPersistReady({ projectId: proj });
return out;