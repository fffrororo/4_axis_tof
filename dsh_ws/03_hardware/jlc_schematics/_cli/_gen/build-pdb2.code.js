// AUTO-GENERATED build bundle (board=pdb)
const PAYLOAD = {"target":{"project":"fea104ff8182038e3782c031fd830b95f5cca722f04e04aede23505b4aacbac1","schematic":"Schematic1"},"pages":[{"title":"100mm 一体分电板 v1.1 P1  2S 输入保护 / 反接保护 / 电流检测","notes":["本页: XT30 / F1 / Q1 反接保护 / D1 TVS / R2 分流 / INA226 / VBAT_SENSE 分压 / VBAT 测试点。","PDB 侧 I2C 上拉 R7/R8 为 DNP（禁止装配）；上拉在 FC 侧 3.3 V。","TBD: F1 25A 保险与 Q1 20A 级反接保护未冻结, Q1 用 AO4407 符号占位, 不得据此下单。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J1","part":"XT30PW-M36","val":"XT30PW-M36","w":80,"stub":30,"pins":{"+":"VBAT_RAW","-":"GND"},"x":220,"y":700,"cellW":360,"cellH":96},{"ref":"F1","part":"FUSE","val":"25A TBD","w":80,"stub":30,"pins":{"1":"VBAT_RAW","2":"VIN_F"},"x":580,"y":700,"cellW":360,"cellH":96},{"ref":"Q1","part":"AO4407","val":"20A 级反接保护 TBD","w":120,"stub":34,"pins":{"S":"VIN_F","D":"PROT","G":"FET_GATE"},"x":940,"y":700,"cellW":360,"cellH":96},{"ref":"R1","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"FET_GATE","2":"GND"},"x":220,"y":604,"cellW":360,"cellH":96},{"ref":"D1","part":"SMBJ12A","val":"SMBJ12A","w":60,"stub":30,"pins":{"K":"PROT","A":"GND"},"x":580,"y":604,"cellW":360,"cellH":96},{"ref":"R2","part":"HoLRS2512-3W-0.25mR-1%","val":"0.25mR","w":90,"stub":30,"pins":{"1":"PROT","2":"VBAT"},"x":940,"y":604,"cellW":360,"cellH":96},{"ref":"U1","part":"INA226AIDGSR","val":"INA226AIDGSR","w":190,"stub":34,"pins":{"A1":"GND","A0":"GND","Alert":"INA226_ALERT","SDA":"I2C_SDA_IC","SCL":"I2C_SCL_IC","VS+":"5V","GND":"GND","VBUS":"VBAT","VIN-":"VBAT","VIN+":"PROT"},"x":585,"y":418,"cellW":1090,"cellH":190},{"ref":"R3","part":"R0603","val":"75k","w":60,"stub":30,"pins":{"1":"VBAT","2":"VBAT_SENSE"},"x":220,"y":318,"cellW":360,"cellH":96},{"ref":"R4","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"VBAT_SENSE","2":"GND"},"x":580,"y":318,"cellW":360,"cellH":96},{"ref":"C1","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"VBAT_SENSE","2":"GND"},"x":940,"y":318,"cellW":360,"cellH":96},{"ref":"TP1","part":"TP-红色测试点","val":"VBAT","w":55,"stub":25,"pins":{"1":"VBAT"},"x":220,"y":222,"cellW":360,"cellH":96},{"ref":"TP2","part":"TP-红色测试点","val":"PROT","w":55,"stub":25,"pins":{"1":"PROT"},"x":580,"y":222,"cellW":360,"cellH":96},{"ref":"TP3","part":"TP-红色测试点","val":"GND","w":55,"stub":25,"pins":{"1":"GND"},"x":940,"y":222,"cellW":360,"cellH":96}],"h":604}],"flags":[{"type":"Power","net":"VBAT","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P1"},{"title":"100mm 一体分电板 v1.1 P2  2S 输入保护 / 反接保护 / 电流检测","notes":["本页: XT30 / F1 / Q1 反接保护 / D1 TVS / R2 分流 / INA226 / VBAT_SENSE 分压 / VBAT 测试点。","PDB 侧 I2C 上拉 R7/R8 为 DNP（禁止装配）；上拉在 FC 侧 3.3 V。","TBD: F1 25A 保险与 Q1 20A 级反接保护未冻结, Q1 用 AO4407 符号占位, 不得据此下单。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"TP7","part":"TP-红色测试点","val":"VBAT_SENSE","w":55,"stub":25,"pins":{"1":"VBAT_SENSE"},"x":220,"y":700,"cellW":360,"cellH":96}],"h":126}],"flags":[{"type":"Power","net":"VBAT","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P2"},{"title":"100mm 一体分电板 v1.1 P3  TPS54620 6A 同步 BUCK（VBAT → 5V）","notes":["本页: U2 功率级 / L1 / 输入输出电容 / 设定与补偿 / PWRGD → PDB_PG。","TBD: L1/C5/C6 的电流与封装等级须按 6A 输出复核后冻结。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"U2","part":"TPS54620RHLR","val":"TPS54620RHLR","w":250,"stub":38,"pins":{"PVIN":"VBAT","VIN":"VBAT","EN":"VBAT","RT/CLK":"BUCK_RT","VSENSE":"BUCK_FB","COMP":"BUCK_COMP","SS/TR":"BUCK_SS","BOOT":"BUCK_BOOT","PH":"BUCK_SW","PWRGD":"PDB_PG","GND":"GND","EP":"GND"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"L1","part":"2.2uH","val":"2.2uH","w":80,"stub":30,"pins":{"1":"BUCK_SW","2":"5V"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"C2","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"BUCK_BOOT","2":"BUCK_SW"},"x":580,"y":510,"cellW":360,"cellH":96},{"ref":"C3","part":"C0603","val":"10uF","w":60,"stub":30,"pins":{"1":"VBAT","2":"GND"},"x":940,"y":510,"cellW":360,"cellH":96},{"ref":"C4","part":"C0603","val":"10uF","w":60,"stub":30,"pins":{"1":"VBAT","2":"GND"},"x":220,"y":414,"cellW":360,"cellH":96},{"ref":"C7","part":"C0603","val":"1uF","w":60,"stub":30,"pins":{"1":"VBAT","2":"GND"},"x":580,"y":414,"cellW":360,"cellH":96},{"ref":"C5","part":"C0603","val":"22uF","w":60,"stub":30,"pins":{"1":"5V","2":"GND"},"x":940,"y":414,"cellW":360,"cellH":96},{"ref":"C6","part":"C0603","val":"22uF","w":60,"stub":30,"pins":{"1":"5V","2":"GND"},"x":220,"y":318,"cellW":360,"cellH":96},{"ref":"R9","part":"R0603","val":"100k","w":60,"stub":30,"pins":{"1":"BUCK_RT","2":"GND"},"x":580,"y":318,"cellW":360,"cellH":96},{"ref":"R10","part":"R0603","val":"52.3k","w":60,"stub":30,"pins":{"1":"5V","2":"BUCK_FB"},"x":940,"y":318,"cellW":360,"cellH":96},{"ref":"R11","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"BUCK_FB","2":"GND"},"x":220,"y":222,"cellW":360,"cellH":96},{"ref":"R12","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"BUCK_COMP","2":"BUCK_COMP_C"},"x":580,"y":222,"cellW":360,"cellH":96},{"ref":"C8","part":"C0603","val":"10nF","w":60,"stub":30,"pins":{"1":"BUCK_COMP_C","2":"GND"},"x":940,"y":222,"cellW":360,"cellH":96}],"h":604}],"flags":[{"type":"Power","net":"VBAT","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P3"},{"title":"100mm 一体分电板 v1.1 P4  TPS54620 6A 同步 BUCK（VBAT → 5V）","notes":["本页: U2 功率级 / L1 / 输入输出电容 / 设定与补偿 / PWRGD → PDB_PG。","TBD: L1/C5/C6 的电流与封装等级须按 6A 输出复核后冻结。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"C9","part":"C0603","val":"10nF","w":60,"stub":30,"pins":{"1":"BUCK_SS","2":"GND"},"x":220,"y":700,"cellW":360,"cellH":96},{"ref":"TP8","part":"TP-红色测试点","val":"5V","w":55,"stub":25,"pins":{"1":"5V"},"x":580,"y":700,"cellW":360,"cellH":96},{"ref":"TP11","part":"TP-红色测试点","val":"PDB_PG","w":55,"stub":25,"pins":{"1":"PDB_PG"},"x":940,"y":700,"cellW":360,"cellH":96}],"h":126}],"flags":[{"type":"Power","net":"VBAT","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P4"},{"title":"100mm 一体分电板 v1.1 P5  FC 5V 1.5A / 伴飞 5V 2.5A eFuse","notes":["本页: U3 FC_5V 1.5A eFuse / U4 CP_5V 2.5A eFuse（EN = COMP_EN, R15 默认下拉）。","TBD: R13/R14 为 eFuse 限流设定电阻, 数值须按 TPS2595xx 数据手册 ILIM 表校核后填入。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"U3","part":"TPS259540DSGR","val":"TPS259540 1.5A","w":220,"stub":34,"pins":{"IN":"5V","OUT":"FC_5V","EN/UVLO":"5V","dVdt":"EF1_DVDT","ILM":"EF1_ILIM","FLT#":"NC","GND":"GND"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"R13","part":"R0603","val":"ILIM TBD 1.5A","w":90,"stub":30,"pins":{"1":"EF1_ILIM","2":"GND"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"C10","part":"C0603","val":"10nF","w":60,"stub":30,"pins":{"1":"EF1_DVDT","2":"GND"},"x":580,"y":510,"cellW":360,"cellH":96},{"ref":"C11","part":"C0603","val":"22uF","w":60,"stub":30,"pins":{"1":"FC_5V","2":"GND"},"x":940,"y":510,"cellW":360,"cellH":96},{"ref":"U4","part":"TPS259540DSGR","val":"TPS259540 2.5A","w":220,"stub":34,"pins":{"IN":"5V","OUT":"CP_5V","EN/UVLO":"COMP_EN","dVdt":"EF2_DVDT","ILM":"EF2_ILIM","FLT#":"NC","GND":"GND"},"x":585,"y":324,"cellW":1090,"cellH":190},{"ref":"R14","part":"R0603","val":"ILIM TBD 2.5A","w":90,"stub":30,"pins":{"1":"EF2_ILIM","2":"GND"},"x":220,"y":224,"cellW":360,"cellH":96},{"ref":"C12","part":"C0603","val":"10nF","w":60,"stub":30,"pins":{"1":"EF2_DVDT","2":"GND"},"x":580,"y":224,"cellW":360,"cellH":96},{"ref":"C13","part":"C0603","val":"22uF","w":60,"stub":30,"pins":{"1":"CP_5V","2":"GND"},"x":940,"y":224,"cellW":360,"cellH":96}],"h":602}],"flags":[{"type":"Power","net":"VBAT","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P5"},{"title":"100mm 一体分电板 v1.1 P6  FC 5V 1.5A / 伴飞 5V 2.5A eFuse","notes":["本页: U3 FC_5V 1.5A eFuse / U4 CP_5V 2.5A eFuse（EN = COMP_EN, R15 默认下拉）。","TBD: R13/R14 为 eFuse 限流设定电阻, 数值须按 TPS2595xx 数据手册 ILIM 表校核后填入。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"R15","part":"R0603","val":"100k","w":60,"stub":30,"pins":{"1":"COMP_EN","2":"GND"},"x":220,"y":700,"cellW":360,"cellH":96}],"h":126}],"flags":[{"type":"Power","net":"VBAT","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P6"},{"title":"100mm 一体分电板 v1.1 P7  板间接口 / I2C 串阻与 ESD / 测试点","notes":["PDB→FC 8-pin: 1 GND / 2 GND / 3 SDA / 4 SCL / 5 INA226_ALERT / 6 VBAT_SENSE / 7 PDB_PG / 8 COMP_EN。","J3 = 伴飞 5V 2P, J4 = FC 5V 2P；I2C 串阻 22 Ω 在 PDB 侧, 上拉 DNP。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J2","part":"HX-1.25-8AWB","val":"PDB→FC 8P TBD","w":180,"stub":30,"pins":{"1":"GND","2":"GND","3":"I2C_SDA","4":"I2C_SCL","5":"INA226_ALERT","6":"VBAT_SENSE","7":"PDB_PG","8":"COMP_EN","9":"NC","10":"NC"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"J3","part":"XT30PW-M36","val":"伴飞 5V 2P TBD","w":90,"stub":30,"pins":{"+":"CP_5V","-":"GND"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"J4","part":"HX-1.25-2AWB","val":"FC 5V 2P TBD","w":110,"stub":30,"pins":{"1":"FC_5V","2":"GND","3":"NC","4":"NC"},"x":580,"y":510,"cellW":360,"cellH":96},{"ref":"R5","part":"R0603","val":"22R","w":60,"stub":30,"pins":{"1":"I2C_SDA","2":"I2C_SDA_IC"},"x":940,"y":510,"cellW":360,"cellH":96},{"ref":"R6","part":"R0603","val":"22R","w":60,"stub":30,"pins":{"1":"I2C_SCL","2":"I2C_SCL_IC"},"x":220,"y":414,"cellW":360,"cellH":96},{"ref":"D2","part":"TPD4E05U06DQAR_C125795","val":"TPD4E05U06","w":130,"stub":30,"pins":{"D1+":"I2C_SDA","D1-":"GND","D2+":"I2C_SCL","D2-":"GND","GND":"GND","NC":"NC"},"x":585,"y":228,"cellW":1090,"cellH":190},{"ref":"R7","part":"R0603","val":"2.2k DNP","w":75,"stub":30,"pins":{"1":"I2C_SDA","2":"5V"},"x":220,"y":128,"cellW":360,"cellH":96},{"ref":"R8","part":"R0603","val":"2.2k DNP","w":75,"stub":30,"pins":{"1":"I2C_SCL","2":"5V"},"x":580,"y":128,"cellW":360,"cellH":96}],"h":698}],"flags":[{"type":"Power","net":"VBAT","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P7"},{"title":"100mm 一体分电板 v1.1 P8  板间接口 / I2C 串阻与 ESD / 测试点","notes":["PDB→FC 8-pin: 1 GND / 2 GND / 3 SDA / 4 SCL / 5 INA226_ALERT / 6 VBAT_SENSE / 7 PDB_PG / 8 COMP_EN。","J3 = 伴飞 5V 2P, J4 = FC 5V 2P；I2C 串阻 22 Ω 在 PDB 侧, 上拉 DNP。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"TP4","part":"TP-红色测试点","val":"SDA","w":55,"stub":25,"pins":{"1":"I2C_SDA"},"x":220,"y":700,"cellW":360,"cellH":96},{"ref":"TP5","part":"TP-红色测试点","val":"SCL","w":55,"stub":25,"pins":{"1":"I2C_SCL"},"x":580,"y":700,"cellW":360,"cellH":96},{"ref":"TP6","part":"TP-红色测试点","val":"ALERT","w":55,"stub":25,"pins":{"1":"INA226_ALERT"},"x":940,"y":700,"cellW":360,"cellH":96},{"ref":"TP9","part":"TP-红色测试点","val":"FC_5V","w":55,"stub":25,"pins":{"1":"FC_5V"},"x":220,"y":604,"cellW":360,"cellH":96},{"ref":"TP10","part":"TP-红色测试点","val":"CP_5V","w":55,"stub":25,"pins":{"1":"CP_5V"},"x":580,"y":604,"cellW":360,"cellH":96},{"ref":"TP12","part":"TP-红色测试点","val":"COMP_EN","w":55,"stub":25,"pins":{"1":"COMP_EN"},"x":940,"y":604,"cellW":360,"cellH":96}],"h":222}],"flags":[{"type":"Power","net":"VBAT","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P8"},{"title":"100mm 一体分电板 v1.1 P9  ESC1–ESC2 电源与 PWM 输入","notes":["每路 ESC 以 7 个功能点表示: B+ / B- / S / LED / U / V / W；电调本体为外部 0.6 g 模块 (TBD)。","ESC_PWMx 由 FC 经独立 2-pin 线束送入本板, 再扇出至对应 ESC 的 S 焊盘。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J5","part":"PZ2.54-1X7P-ZW","val":"ESC1 7P TBD","w":150,"stub":30,"pins":{"1":"VBAT","2":"GND","3":"ESC_PWM1","4":"ESC_LED1","5":"MOT1_U","6":"MOT1_V","7":"MOT1_W"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"J6","part":"PZ2.54-1X7P-ZW","val":"ESC2 7P TBD","w":150,"stub":30,"pins":{"1":"VBAT","2":"GND","3":"ESC_PWM2","4":"ESC_LED2","5":"MOT2_U","6":"MOT2_V","7":"MOT2_W"},"x":585,"y":420,"cellW":1090,"cellH":190},{"ref":"J9","part":"HX-1.25-2AWB","val":"PWM1 IN","w":110,"stub":30,"pins":{"1":"ESC_PWM1","2":"GND","3":"NC","4":"NC"},"x":220,"y":320,"cellW":360,"cellH":96},{"ref":"J10","part":"HX-1.25-2AWB","val":"PWM2 IN","w":110,"stub":30,"pins":{"1":"ESC_PWM2","2":"GND","3":"NC","4":"NC"},"x":580,"y":320,"cellW":360,"cellH":96},{"ref":"TP13","part":"TP-红色测试点","val":"ESC_LED1","w":65,"stub":25,"pins":{"1":"ESC_LED1"},"x":940,"y":320,"cellW":360,"cellH":96},{"ref":"TP14","part":"TP-红色测试点","val":"ESC_LED2","w":65,"stub":25,"pins":{"1":"ESC_LED2"},"x":220,"y":224,"cellW":360,"cellH":96}],"h":602}],"flags":[{"type":"Power","net":"VBAT","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P9"},{"title":"100mm 一体分电板 v1.1 P10  ESC3–ESC4 电源与 PWM 输入","notes":["每路 ESC 以 7 个功能点表示: B+ / B- / S / LED / U / V / W；电调本体为外部 0.6 g 模块 (TBD)。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J7","part":"PZ2.54-1X7P-ZW","val":"ESC3 7P TBD","w":150,"stub":30,"pins":{"1":"VBAT","2":"GND","3":"ESC_PWM3","4":"ESC_LED3","5":"MOT3_U","6":"MOT3_V","7":"MOT3_W"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"J8","part":"PZ2.54-1X7P-ZW","val":"ESC4 7P TBD","w":150,"stub":30,"pins":{"1":"VBAT","2":"GND","3":"ESC_PWM4","4":"ESC_LED4","5":"MOT4_U","6":"MOT4_V","7":"MOT4_W"},"x":585,"y":420,"cellW":1090,"cellH":190},{"ref":"J11","part":"HX-1.25-2AWB","val":"PWM3 IN","w":110,"stub":30,"pins":{"1":"ESC_PWM3","2":"GND","3":"NC","4":"NC"},"x":220,"y":320,"cellW":360,"cellH":96},{"ref":"J12","part":"HX-1.25-2AWB","val":"PWM4 IN","w":110,"stub":30,"pins":{"1":"ESC_PWM4","2":"GND","3":"NC","4":"NC"},"x":580,"y":320,"cellW":360,"cellH":96},{"ref":"TP15","part":"TP-红色测试点","val":"ESC_LED3","w":65,"stub":25,"pins":{"1":"ESC_LED3"},"x":940,"y":320,"cellW":360,"cellH":96},{"ref":"TP16","part":"TP-红色测试点","val":"ESC_LED4","w":65,"stub":25,"pins":{"1":"ESC_LED4"},"x":220,"y":224,"cellW":360,"cellH":96}],"h":602}],"flags":[{"type":"Power","net":"VBAT","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P10"}]};
// ===== DSH schematic layout engine v2 (JLC EDA Pro CLI Source API) =====
// Data-driven, non-overlapping-text layout:
//  - components placed in explicit grid cells
//  - designator/value placed above each part with clearance
//  - per-pin nets routed to staggered label lanes (2 columns, 20-unit rows) when dense
//  - every net label positioned explicitly via addNetLabel (LEFT_BOTTOM, rot 0)
const SYS = '0819f05c4eef4c71ace90d822a990e87';
const LOG = { pages: [], placed: 0, wires: 0, nc: 0, nets: 0, texts: 0, errors: [], unmatched: [] };
const T = PAYLOAD.target;

// resolve the real schematic/page names created by the reset step (by index)
{
  const schs = (await eda.dmt_Schematic.getAllSchematicsInfo()) || [];
  const sch = schs.find(s => !T.schematic || s.name === T.schematic) || schs[0];
  if (!sch) throw new Error('no schematic in project');
  T.schematic = sch.name;
  const pages = ((await eda.dmt_Schematic.getAllSchematicPagesInfo()) || [])
    .filter(p => p.parentSchematicUuid === sch.uuid)
    .sort((a, b) => (parseInt(String(a.name).replace(/\D/g, ''), 10) || 0) - (parseInt(String(b.name).replace(/\D/g, ''), 10) || 0));
  PAYLOAD.pages.forEach((p, i) => { if (pages[i]) p.name = pages[i].name; });
  LOG.pageOrder = pages.map(p => p.name);
}
const ctxOf = (page) => ({ projectId: T.project, schematicName: T.schematic, pageName: page.name });

function cands(name) {
  const s = String(name == null ? '' : name);
  const out = [s];
  const m = s.match(/\(([^)]+)\)/);
  if (m) out.push(m[1]);
  const i = s.indexOf('(');
  if (i > 0) out.push(s.slice(0, i));
  const dash = s.split('-')[0];
  if (dash) out.push(dash);
  return out.map(x => x.trim().toUpperCase()).filter(Boolean);
}

// approximate rendered width of a label (units); CJK ~1em, latin ~0.55em, size 10
function textWidth(s) {
  let w = 0;
  for (const ch of String(s)) {
    const c = ch.codePointAt(0);
    w += (c >= 0x2e80 && c <= 0x9fff) || (c >= 0xff00 && c <= 0xffef) ? 10 : 5.5;
  }
  return w;
}

async function addText(ctx, text, x, y) {
  const r = await eda.sch_SourcePrimitiveText.add({ ...ctx, text, x, y });
  if (r && r.ok) LOG.texts++; else LOG.errors.push('TEXT:' + JSON.stringify(r && r.error));
}

async function setNC(ctx, pid, pinId) {
  try {
    const r = await eda.sch_SourcePin.setNoConnect({ ...ctx, primitiveId: pid, pinId, noConnect: true });
    if (r && r.ok) LOG.nc++; else LOG.errors.push('NC:' + JSON.stringify(r && r.error));
  } catch (e) { LOG.errors.push('NC:' + e.message); }
}

async function placeComponent(ctx, item) {
  const lib = item.lib || SYS;
  const opts = {
    ...ctx, libraryUuid: lib, name: item.part, x: item.x, y: item.y,
    designator: item.designator || item.ref,
  };
  if (item.subPart) opts.subPartName = item.subPart;
  if (item.rot) opts.rotation = item.rot;
  if (item.val != null) opts.properties = { Value: String(item.val) };
  const r = await eda.sch_SourcePrimitiveComponent.add(opts);
  if (!r || !r.ok) { LOG.errors.push(item.ref + ':ADD:' + JSON.stringify(r && r.error)); return null; }
  LOG.placed++;
  return { pid: r.value.primitiveId, subPartName: r.value.subPartName };
}

async function positionAttrs(ctx, pid, item, bbox) {
  // designator above the part, value below it: both left-aligned on the cell, with clearance
  const top = bbox ? bbox.maxY : item.y + 40;
  const bottom = bbox ? bbox.minY : item.y - 40;
  const x = bbox ? bbox.minX : item.x - 50;
  const sets = [
    { key: 'Designator', x, y: top + 30, visible: true },
    { key: 'Value', x, y: top + 16, visible: true },
  ];
  for (const s of sets) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.updateAttribute({
        ...ctx, primitiveId: pid, key: s.key, x: s.x, y: s.y, valueVisible: s.visible, keyVisible: false,
      });
      if (!r || !r.ok) LOG.errors.push(item.ref + ':' + s.key + ':' + JSON.stringify(r && r.error));
    } catch (e) { LOG.errors.push(item.ref + ':' + s.key + ':' + e.message); }
  }
  // hide Name/Description value text so it does not add clutter
  for (const key of ['Name', 'Description']) {
    try { await eda.sch_SourcePrimitiveComponent.updateAttribute({ ...ctx, primitiveId: pid, key, valueVisible: false }); } catch (e) { }
  }
  void bottom;
}

// route one pin to a label anchor; returns the anchor point
async function routeTo(ctx, pin, anchorX, anchorY, net) {
  // snap to the 5-unit grid: net objects off grid raise NETOBJECTONGRID in DRC
  anchorX = Math.round(anchorX / 5) * 5;
  anchorY = Math.round(anchorY / 5) * 5;
  const pts = [[pin.x, pin.y]];
  if (Math.abs(pin.y - anchorY) < 0.001) {
    pts.push([anchorX, anchorY]);
  } else {
    const riserX = pin.x + (anchorX > pin.x ? 20 : -20);
    pts.push([riserX, pin.y]);
    pts.push([riserX, anchorY]);
    pts.push([anchorX, anchorY]);
  }
  const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: pts, net: String(net) });
  if (!w || !w.ok) { LOG.errors.push('WIRE:' + net + ':' + JSON.stringify(w && w.error)); return false; }
  LOG.wires++;
  const l = await eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: String(net), x: anchorX, y: anchorY, rotation: 0 });
  if (!l || !l.ok) { LOG.errors.push('LABEL:' + net + ':' + JSON.stringify(l && l.error)); return false; }
  LOG.nets++;
  return true;
}

async function routePins(ctx, item, pid, pins, netOf) {
  const groups = { left: [], right: [] };
  for (const p of pins) {
    const net = netOf(p);
    if (net === undefined) { if (item.skipUnmapped) continue; await setNC(ctx, pid, p.pinId); LOG.unmatched.push(item.ref + '#' + p.pinNumber + ' ' + p.pinName); continue; }
    if (net === null || net === 'NC' || net === '') { await setNC(ctx, pid, p.pinId); continue; }
    const side = p.side === 'right' ? 'right' : p.side === 'left' ? 'left' : (p.x < item.x ? 'left' : 'right');
    (groups[side] || groups.left).push({ ...p, net });
  }
  for (const side of ['left', 'right']) {
    const list = groups[side];
    if (!list.length) continue;
    list.sort((a, b) => b.y - a.y);
    const n = list.length;
    const left = side === 'left';
    const tipX = left ? Math.min(...list.map(p => p.x)) : Math.max(...list.map(p => p.x));
    const maxW = Math.max(...list.map(p => textWidth(p.net)));

    if (n > 0) {
      // single-row stubs, long enough that the label clears the pin
      for (const p of list) {
        const w = textWidth(p.net);
        const anchorX = left ? p.x - 30 - w : p.x + 30;
        await routeTo(ctx, p, anchorX, p.y, p.net);
      }
      continue;
    }
    // dense: one label row per net at 20-unit pitch, routed through per-pin risers.
    // Risers get unique x (4 units apart) so no two vertical segments are collinear
    // (collinear segments of different nets are electrically merged by the editor).
    const spanTop = list[0].y, spanBottom = list[n - 1].y;
    const laneSpan = (n - 1) * 20;
    const mid = (spanTop + spanBottom) / 2;
    // Offset lane rows by 5 units: pin rows sit on a 10-unit grid, so a lane at
    // 5 mod 10 can never be collinear with another pin's horizontal stub.
    const laneTop = mid + laneSpan / 2 + 5;
    const riserGap = 4;
    const riserSpan = 20 + riserGap * (n - 1);
    const laneEdge = left ? tipX - riserSpan - 15 : tipX + riserSpan + 15;
    for (let i = 0; i < n; i++) {
      const p = list[i];
      const laneY = laneTop - i * 20;
      const w = textWidth(p.net);
      const anchorX = left ? laneEdge - w : laneEdge;
      if (left && anchorX < 40) { LOG.errors.push('LANE-OVERFLOW:' + item.ref + '#' + p.pinNumber + ':' + p.net); continue; }
      if (!left && anchorX + w > 1130) { LOG.errors.push('LANE-OVERFLOW:' + item.ref + '#' + p.pinNumber + ':' + p.net); continue; }
      // route: pin -> riser (unique x) -> lane row -> anchor
      const riserX = left ? tipX - 20 - riserGap * i : tipX + 20 + riserGap * i;
      const pts = [[p.x, p.y], [riserX, p.y], [riserX, laneY], [anchorX, laneY]];
      const wres = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: pts, net: String(p.net) });
      if (!wres || !wres.ok) { LOG.errors.push('WIRE:' + p.net + ':' + JSON.stringify(wres && wres.error)); continue; }
      LOG.wires++;
      const lres = await eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: String(p.net), x: anchorX, y: laneY, rotation: 0 });
      if (!lres || !lres.ok) { LOG.errors.push('LABEL:' + p.net + ':' + JSON.stringify(lres && lres.error)); continue; }
      LOG.nets++;
    }
  }
}

async function buildPage(page, pageIndex) {
  const ctx = ctxOf(page);
  // Per-page x offset: the editor's label lookup resolves wire endpoints by coordinate,
  // and every page reuses this grid, so identical coordinates across pages alias.
  // A unique offset per page keeps each page's geometry disjoint.
  const DX = 0; // keep every object on the editor grid (NETOBJECTONGRID)
  const rec = { name: page.name, items: 0, nets: 0, dx: DX };
  // title + notes in a reserved band at the top
  await addText(ctx, page.title, 60 + DX, 806);
  (page.notes || []).forEach((t, i) => addText(ctx, t, 60 + DX, 786 - i * 20));
  for (const block of page.blocks) {
    if (block.title) await addText(ctx, block.title, block.x + DX, block.y + 34);
    for (const item of block.items) {
      const placed = await placeComponent(ctx, { ...item, x: item.x + DX });
      if (!placed) continue;
      rec.items++;
      const geo = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: placed.pid });
      const pins = (geo && geo.value) || [];
      if (!pins.length) { LOG.errors.push(item.ref + ':NO-GEOMETRY'); continue; }
      const xs = pins.map(p => p.x), ys = pins.map(p => p.y);
      const bbox = { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
      await positionAttrs(ctx, placed.pid, item, bbox);

      const A = {};
      for (const k of Object.keys(item.pins || {})) A[k.toUpperCase()] = item.pins[k];
      const netOf = (p) => {
        for (const c of cands(p.pinName)) if (Object.prototype.hasOwnProperty.call(A, c)) return A[c];
        if (Object.prototype.hasOwnProperty.call(A, String(p.pinNumber))) return A[String(p.pinNumber)];
        return undefined;
      };
      const before = LOG.nets;
      await routePins(ctx, item, placed.pid, pins, netOf);
      rec.nets += LOG.nets - before;
    }
  }
  // page-level power symbols
  for (const f of (page.flags || [])) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.addNetFlag({ ...ctx, type: f.type, net: f.net, x: f.x + DX, y: f.y, rotation: 0 });
      if (!r || !r.ok) LOG.errors.push('FLAG:' + JSON.stringify(r && r.error));
    } catch (e) { LOG.errors.push('FLAG:' + e.message); }
  }
  LOG.pages.push(rec);
}

for (let pi = 0; pi < PAYLOAD.pages.length; pi++) await buildPage(PAYLOAD.pages[pi], pi);
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: T.project }); } catch (e) { LOG.errors.push('PERSIST:' + e.message); }
LOG.ok = LOG.errors.length === 0 && LOG.unmatched.length === 0;
return LOG;







