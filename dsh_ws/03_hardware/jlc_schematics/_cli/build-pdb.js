const TARGET = { project: 'fea104ff8182038e3782c031fd830b95f5cca722f04e04aede23505b4aacbac1', schematic: 'Schematic1' };
// ===== PDB (100 mm 一体分电板) reference schematic data — 4 pages =====


const PAGES = [
  // ---------------- P1: input protection + current sense ----------------
  {
    name: 'P1',
    texts: [
      { t: '100mm 一体分电板 P1  2S 输入保护 / 反接保护 / 电流检测', x: 70, y: 806 },
      { t: '注: TVS 置于反接保护 (PROT) 之后；分流电阻为 0.25 mΩ Kelvin 取样。', x: 70, y: 782 },
      { t: '注: PDB 侧 I2C 上拉 R7/R8 为 DNP（禁止装配），仅保留 22 Ω 串阻与 ESD。', x: 70, y: 760 },
      { t: '注: INA226 地址 0x40 (A1=A0=GND)，ALERT 为开漏，上拉在 FC 侧 3.3 V。', x: 70, y: 738 },
      { t: 'TBD: F1 25A 保险与 Q1 20A 级反接保护器件未冻结；Q1 用 AO4407 符号占位，不得据此下单。', x: 70, y: 716 }
    ],
    blocks: [
      {
        y: 610, x0: 70, title: '输入 / 反接保护 / 分流', titleDy: 58,
        items: [
          { ref: 'J1', part: 'XT30PW-M36', val: 'XT30PW-M36', w: 80, stub: 30, pins: { '+': 'VBAT_RAW', '-': 'GND' } },
          { ref: 'F1', part: 'FUSE', val: '25A TBD', w: 80, stub: 30, pins: { '1': 'VBAT_RAW', '2': 'VIN_F' } },
          { ref: 'Q1', part: 'AO4407', val: '20A 级反接保护 TBD', w: 120, stub: 34, pins: { 'S': 'VIN_F', 'D': 'PROT', 'G': 'FET_GATE' } },
          { ref: 'R1', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': 'FET_GATE', '2': 'GND' } },
          { ref: 'D1', part: 'SMBJ12A', val: 'SMBJ12A', w: 60, stub: 30, pins: { 'K': 'PROT', 'A': 'GND' } },
          { ref: 'R2', part: 'HoLRS2512-3W-0.25mR-1%', val: '0.25mR', w: 90, stub: 30, pins: { '1': 'PROT', '2': 'VBAT' } }
        ]
      },
      {
        y: 455, x0: 70, title: 'INA226 电流 / 电压监测 + VBAT_SENSE 分压', titleDy: 80,
        items: [
          { ref: 'U1', part: 'INA226AIDGSR', val: 'INA226AIDGSR', w: 190, stub: 34, pins: {
            'A1': 'GND', 'A0': 'GND', 'Alert': 'INA226_ALERT', 'SDA': 'I2C_SDA_IC', 'SCL': 'I2C_SCL_IC',
            'VS+': '5V', 'GND': 'GND', 'VBUS': 'VBAT', 'VIN-': 'VBAT', 'VIN+': 'PROT' } },
          { ref: 'R3', part: 'R0603', val: '75k', w: 60, stub: 30, pins: { '1': 'VBAT', '2': 'VBAT_SENSE' } },
          { ref: 'R4', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': 'VBAT_SENSE', '2': 'GND' } },
          { ref: 'C1', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': 'VBAT_SENSE', '2': 'GND' } }
        ]
      },
      {
        y: 320, x0: 70, title: 'I2C 串阻 / ESD', titleDy: 60,
        items: [
          { ref: 'R5', part: 'R0603', val: '22R', w: 60, stub: 30, pins: { '1': 'I2C_SDA', '2': 'I2C_SDA_IC' } },
          { ref: 'R6', part: 'R0603', val: '22R', w: 60, stub: 30, pins: { '1': 'I2C_SCL', '2': 'I2C_SCL_IC' } },
          { ref: 'D2', part: 'TPD4E05U06DQAR_C125795', val: 'TPD4E05U06', w: 130, stub: 30, pins: {
            'D1+': 'I2C_SDA', 'D1-': 'GND', 'D2+': 'I2C_SCL', 'D2-': 'GND', 'GND': 'GND', 'NC': 'NC' } },
          { ref: 'R7', part: 'R0603', val: '2.2k DNP', w: 75, stub: 30, pins: { '1': 'I2C_SDA', '2': '5V' } },
          { ref: 'R8', part: 'R0603', val: '2.2k DNP', w: 75, stub: 30, pins: { '1': 'I2C_SCL', '2': '5V' } }
        ]
      },
      {
        y: 200, x0: 70, title: 'P1 测试点', titleDy: 50,
        items: [
          { ref: 'TP1', part: 'TP-红色测试点', val: 'VBAT', w: 55, stub: 25, pins: { '1': 'VBAT' } },
          { ref: 'TP2', part: 'TP-红色测试点', val: 'PROT', w: 55, stub: 25, pins: { '1': 'PROT' } },
          { ref: 'TP3', part: 'TP-红色测试点', val: 'GND', w: 55, stub: 25, pins: { '1': 'GND' } },
          { ref: 'TP4', part: 'TP-红色测试点', val: 'SDA', w: 55, stub: 25, pins: { '1': 'I2C_SDA' } },
          { ref: 'TP5', part: 'TP-红色测试点', val: 'SCL', w: 55, stub: 25, pins: { '1': 'I2C_SCL' } },
          { ref: 'TP6', part: 'TP-红色测试点', val: 'ALERT', w: 55, stub: 25, pins: { '1': 'INA226_ALERT' } },
          { ref: 'TP7', part: 'TP-红色测试点', val: 'VBAT_SENSE', w: 55, stub: 25, pins: { '1': 'VBAT_SENSE' } }
        ]
      }
    ],
    flags: [
      { type: 'Power', net: 'VBAT', x: 1100, y: 700 },
      { type: 'Power', net: '5V', x: 1100, y: 620 },
      { type: 'Ground', net: 'GND', x: 1100, y: 540 }
    ]
  },

  // ---------------- P2: 6A buck ----------------
  {
    name: 'P2',
    texts: [
      { t: '100mm 一体分电板 P2  TPS54620 6A 同步 BUCK（VBAT → 5V）', x: 70, y: 806 },
      { t: '注: R10/R11 将 VSENSE 设为 5.0 V；R12/C8 为 COMP 补偿；R9 设定开关频率；C9 为软启动。', x: 70, y: 782 },
      { t: '注: 输入 VBAT 直接来自 0.25 mΩ 分流电阻之后；BUCK 的 PWRGD 作为 PDB_PG 送 FC。', x: 70, y: 760 },
      { t: 'TBD: L1/C5/C6 的电流与封装等级须按 6A 输出复核后冻结（当前为符号占位）。', x: 70, y: 738 }
    ],
    blocks: [
      {
        y: 585, x0: 70, title: 'U2 功率级（VBAT / SW / BOOT / 输出去耦）', titleDy: 108,
        items: [
          { ref: 'U2', part: 'TPS54620RHLR', val: 'TPS54620RHLR', w: 250, stub: 38, pins: {
            'PVIN': 'VBAT', 'VIN': 'VBAT', 'EN': 'VBAT', 'RT/CLK': 'BUCK_RT', 'VSENSE': 'BUCK_FB',
            'COMP': 'BUCK_COMP', 'SS/TR': 'BUCK_SS', 'BOOT': 'BUCK_BOOT', 'PH': 'BUCK_SW',
            'PWRGD': 'PDB_PG', 'GND': 'GND', 'EP': 'GND' } },
          { ref: 'L1', part: '2.2uH', val: '2.2uH', w: 80, stub: 30, pins: { '1': 'BUCK_SW', '2': '5V' } },
          { ref: 'C2', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': 'BUCK_BOOT', '2': 'BUCK_SW' } }
        ]
      },
      {
        y: 470, x0: 70, title: '输入 / 输出电容', titleDy: 60,
        items: [
          { ref: 'C3', part: 'C0603', val: '10uF', w: 60, stub: 30, pins: { '1': 'VBAT', '2': 'GND' } },
          { ref: 'C4', part: 'C0603', val: '10uF', w: 60, stub: 30, pins: { '1': 'VBAT', '2': 'GND' } },
          { ref: 'C7', part: 'C0603', val: '1uF', w: 60, stub: 30, pins: { '1': 'VBAT', '2': 'GND' } },
          { ref: 'C5', part: 'C0603', val: '22uF', w: 60, stub: 30, pins: { '1': '5V', '2': 'GND' } },
          { ref: 'C6', part: 'C0603', val: '22uF', w: 60, stub: 30, pins: { '1': '5V', '2': 'GND' } }
        ]
      },
      {
        y: 330, x0: 70, title: 'BUCK 设定 / 补偿 / 软启动', titleDy: 60,
        items: [
          { ref: 'R9', part: 'R0603', val: '100k', w: 60, stub: 30, pins: { '1': 'BUCK_RT', '2': 'GND' } },
          { ref: 'R10', part: 'R0603', val: '52.3k', w: 60, stub: 30, pins: { '1': '5V', '2': 'BUCK_FB' } },
          { ref: 'R11', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': 'BUCK_FB', '2': 'GND' } },
          { ref: 'R12', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': 'BUCK_COMP', '2': 'BUCK_COMP_C' } },
          { ref: 'C8', part: 'C0603', val: '10nF', w: 60, stub: 30, pins: { '1': 'BUCK_COMP_C', '2': 'GND' } },
          { ref: 'C9', part: 'C0603', val: '10nF', w: 60, stub: 30, pins: { '1': 'BUCK_SS', '2': 'GND' } }
        ]
      },
      {
        y: 200, x0: 70, title: 'P2 测试点', titleDy: 50,
        items: [
          { ref: 'TP8', part: 'TP-红色测试点', val: '5V', w: 55, stub: 25, pins: { '1': '5V' } },
          { ref: 'TP11', part: 'TP-红色测试点', val: 'PDB_PG', w: 55, stub: 25, pins: { '1': 'PDB_PG' } }
        ]
      }
    ],
    flags: [
      { type: 'Power', net: 'VBAT', x: 1100, y: 700 },
      { type: 'Power', net: '5V', x: 1100, y: 620 },
      { type: 'Ground', net: 'GND', x: 1100, y: 540 }
    ]
  },

  // ---------------- P3: eFuses + board-to-board ----------------
  {
    name: 'P3',
    texts: [
      { t: '100mm 一体分电板 P3  FC 5V 1.5A eFuse / 伴飞 5V 2.5A eFuse / 板间接口', x: 70, y: 806 },
      { t: '注: U3 输出 FC_5V 供飞控；U4 输出 CP_5V 供伴飞。U4 的 EN = COMP_EN，R15 默认下拉，FC 未上电时伴飞断电。', x: 70, y: 782 },
      { t: '注: PDB→FC 8-pin 定义：1 GND / 2 GND / 3 SDA / 4 SCL / 5 INA226_ALERT / 6 VBAT_SENSE / 7 PDB_PG / 8 COMP_EN。', x: 70, y: 760 },
      { t: 'TBD: R13/R14 为 eFuse 限流设定电阻，数值必须按 TPS2595xx 数据手册 ILIM 表校核后填入。', x: 70, y: 738 },
      { t: 'TBD: J2/J3/J4 接插件系列仅作参考，按结构件最终冻结。', x: 70, y: 716 }
    ],
    blocks: [
      {
        y: 595, x0: 70, title: 'U3 TPS259540  FC 5V 1.5A eFuse', titleDy: 80,
        items: [
          { ref: 'U3', part: 'TPS259540DSGR', val: 'TPS259540 1.5A', w: 220, stub: 34, pins: {
            'IN': '5V', 'OUT': 'FC_5V', 'EN/UVLO': '5V', 'dVdt': 'EF1_DVDT', 'ILM': 'EF1_ILIM', 'FLT#': 'NC', 'GND': 'GND' } },
          { ref: 'R13', part: 'R0603', val: 'ILIM TBD 1.5A', w: 90, stub: 30, pins: { '1': 'EF1_ILIM', '2': 'GND' } },
          { ref: 'C10', part: 'C0603', val: '10nF', w: 60, stub: 30, pins: { '1': 'EF1_DVDT', '2': 'GND' } },
          { ref: 'C11', part: 'C0603', val: '22uF', w: 60, stub: 30, pins: { '1': 'FC_5V', '2': 'GND' } }
        ]
      },
      {
        y: 455, x0: 70, title: 'U4 TPS259540  伴飞 5V 2.5A eFuse（EN=COMP_EN）', titleDy: 80,
        items: [
          { ref: 'U4', part: 'TPS259540DSGR', val: 'TPS259540 2.5A', w: 220, stub: 34, pins: {
            'IN': '5V', 'OUT': 'CP_5V', 'EN/UVLO': 'COMP_EN', 'dVdt': 'EF2_DVDT', 'ILM': 'EF2_ILIM', 'FLT#': 'NC', 'GND': 'GND' } },
          { ref: 'R14', part: 'R0603', val: 'ILIM TBD 2.5A', w: 90, stub: 30, pins: { '1': 'EF2_ILIM', '2': 'GND' } },
          { ref: 'C12', part: 'C0603', val: '10nF', w: 60, stub: 30, pins: { '1': 'EF2_DVDT', '2': 'GND' } },
          { ref: 'C13', part: 'C0603', val: '22uF', w: 60, stub: 30, pins: { '1': 'CP_5V', '2': 'GND' } },
          { ref: 'R15', part: 'R0603', val: '100k', w: 60, stub: 30, pins: { '1': 'COMP_EN', '2': 'GND' } }
        ]
      },
      {
        y: 320, x0: 70, title: '板间接口：PDB→FC 8-pin / 伴飞 5V 2-pin / FC 5V 2-pin', titleDy: 60,
        items: [
          { ref: 'J2', part: 'HX-1.25-8AWB', val: 'PDB→FC 8P TBD', w: 180, stub: 30, pins: {
            '1': 'GND', '2': 'GND', '3': 'I2C_SDA', '4': 'I2C_SCL', '5': 'INA226_ALERT',
            '6': 'VBAT_SENSE', '7': 'PDB_PG', '8': 'COMP_EN', '9': 'NC', '10': 'NC' } },
          { ref: 'J3', part: 'XT30PW-M36', val: '伴飞 5V 2P TBD', w: 90, stub: 30, pins: { '+': 'CP_5V', '-': 'GND' } },
          { ref: 'J4', part: 'HX-1.25-2AWB', val: 'FC 5V 2P TBD', w: 110, stub: 30, pins: { '1': 'FC_5V', '2': 'GND', '3': 'NC', '4': 'NC' } }
        ]
      },
      {
        y: 200, x0: 70, title: 'P3 测试点', titleDy: 50,
        items: [
          { ref: 'TP9', part: 'TP-红色测试点', val: 'FC_5V', w: 55, stub: 25, pins: { '1': 'FC_5V' } },
          { ref: 'TP10', part: 'TP-红色测试点', val: 'CP_5V', w: 55, stub: 25, pins: { '1': 'CP_5V' } },
          { ref: 'TP12', part: 'TP-红色测试点', val: 'COMP_EN', w: 55, stub: 25, pins: { '1': 'COMP_EN' } }
        ]
      }
    ],
    flags: [
      { type: 'Power', net: '5V', x: 1100, y: 700 },
      { type: 'Power', net: 'FC_5V', x: 1100, y: 620 },
      { type: 'Power', net: 'CP_5V', x: 1100, y: 540 },
      { type: 'Ground', net: 'GND', x: 1100, y: 460 }
    ]
  },

  // ---------------- P4: ESC ----------------
  {
    name: 'P4',
    texts: [
      { t: '100mm 一体分电板 P4  4 路 ESC 电源 / PWM 信号扇出 / 信号地', x: 70, y: 806 },
      { t: '注: 每路 ESC 以 7 个功能点表示：B+ / B- / S / LED / U / V / W；电调本体为外部 0.6 g 模块 (TBD)。', x: 70, y: 782 },
      { t: '注: ESC_PWMx 由 FC 经独立 2-pin 信号线束送入本板 J9–J12，再扇出至对应 ESC 的 S 焊盘。', x: 70, y: 760 },
      { t: '注: 33–100 Ω 串阻与测试点按 F4 BOM 放在 FC 侧（源端串阻），本板只做扇出与信号地。', x: 70, y: 738 }
    ],
    blocks: [
      {
        y: 610, x0: 70, title: 'ESC1–ESC4 模块焊盘（7 点，TBD）', titleDy: 62,
        items: [
          { ref: 'J5', part: 'PZ2.54-1X7P-ZW', val: 'ESC1 7P TBD', w: 150, stub: 30, pins: {
            '1': 'VBAT', '2': 'GND', '3': 'ESC_PWM1', '4': 'ESC_LED1', '5': 'MOT1_U', '6': 'MOT1_V', '7': 'MOT1_W' } },
          { ref: 'J6', part: 'PZ2.54-1X7P-ZW', val: 'ESC2 7P TBD', w: 150, stub: 30, pins: {
            '1': 'VBAT', '2': 'GND', '3': 'ESC_PWM2', '4': 'ESC_LED2', '5': 'MOT2_U', '6': 'MOT2_V', '7': 'MOT2_W' } },
          { ref: 'J7', part: 'PZ2.54-1X7P-ZW', val: 'ESC3 7P TBD', w: 150, stub: 30, pins: {
            '1': 'VBAT', '2': 'GND', '3': 'ESC_PWM3', '4': 'ESC_LED3', '5': 'MOT3_U', '6': 'MOT3_V', '7': 'MOT3_W' } },
          { ref: 'J8', part: 'PZ2.54-1X7P-ZW', val: 'ESC4 7P TBD', w: 150, stub: 30, pins: {
            '1': 'VBAT', '2': 'GND', '3': 'ESC_PWM4', '4': 'ESC_LED4', '5': 'MOT4_U', '6': 'MOT4_V', '7': 'MOT4_W' } }
        ]
      },
      {
        y: 470, x0: 70, title: 'FC→PDB PWM 输入（独立 2-pin 线束）', titleDy: 60,
        items: [
          { ref: 'J9', part: 'HX-1.25-2AWB', val: 'PWM1 IN', w: 110, stub: 30, pins: { '1': 'ESC_PWM1', '2': 'GND', '3': 'NC', '4': 'NC' } },
          { ref: 'J10', part: 'HX-1.25-2AWB', val: 'PWM2 IN', w: 110, stub: 30, pins: { '1': 'ESC_PWM2', '2': 'GND', '3': 'NC', '4': 'NC' } },
          { ref: 'J11', part: 'HX-1.25-2AWB', val: 'PWM3 IN', w: 110, stub: 30, pins: { '1': 'ESC_PWM3', '2': 'GND', '3': 'NC', '4': 'NC' } },
          { ref: 'J12', part: 'HX-1.25-2AWB', val: 'PWM4 IN', w: 110, stub: 30, pins: { '1': 'ESC_PWM4', '2': 'GND', '3': 'NC', '4': 'NC' } }
        ]
      },
      {
        y: 340, x0: 70, title: 'ESC LED 测试点', titleDy: 50,
        items: [
          { ref: 'TP13', part: 'TP-红色测试点', val: 'ESC_LED1', w: 65, stub: 25, pins: { '1': 'ESC_LED1' } },
          { ref: 'TP14', part: 'TP-红色测试点', val: 'ESC_LED2', w: 65, stub: 25, pins: { '1': 'ESC_LED2' } },
          { ref: 'TP15', part: 'TP-红色测试点', val: 'ESC_LED3', w: 65, stub: 25, pins: { '1': 'ESC_LED3' } },
          { ref: 'TP16', part: 'TP-红色测试点', val: 'ESC_LED4', w: 65, stub: 25, pins: { '1': 'ESC_LED4' } }
        ]
      }
    ],
    flags: [
      { type: 'Power', net: 'VBAT', x: 1100, y: 700 },
      { type: 'Ground', net: 'GND', x: 1100, y: 630 }
    ]
  }
];

// ===== DSH schematic builder engine (JLC EDA Pro CLI / Source API) =====
const LIB = '0819f05c4eef4c71ace90d822a990e87';
const LOG = { placed: 0, wires: 0, nc: 0, texts: 0, flags: 0, errors: [], unmatchedKeys: [], ncPins: [], comps: [] };
const CTX = (p) => ({ projectId: TARGET.project, schematicName: TARGET.schematic, pageName: p });

function cands(name) {
  const s = String(name == null ? '' : name);
  const out = [s];
  const i = s.indexOf('(');
  if (i > 0) out.push(s.slice(0, i));
  const m = s.match(/\(([^)]+)\)/);
  if (m) out.push(m[1]);
  const dash = s.split('-')[0];
  if (dash) out.push(dash);
  return out.map(x => x.trim().toUpperCase()).filter(Boolean);
}

async function setNC(ctx, pid, pinId) {
  try {
    const r = await eda.sch_SourcePin.setNoConnect({ ...ctx, primitiveId: pid, pinId, noConnect: true });
    if (r && r.ok) LOG.nc++; else LOG.errors.push('NC ' + pinId + ' ' + JSON.stringify(r));
  } catch (e) { LOG.errors.push('NC ' + pinId + ' ' + e.message); }
}

async function placeItem(pageName, item, cx, cy) {
  const ctx = CTX(pageName);
  const props = {};
  if (item.val != null) props.Value = String(item.val);
  if (item.note != null) props['Description'] = String(item.note);
  const addOpts = { ...ctx, libraryUuid: LIB, name: item.part, x: cx, y: cy, designator: item.ref };
  if (Object.keys(props).length) addOpts.properties = props;
  if (item.rot) addOpts.rotation = item.rot;
  if (item.mirror) addOpts.mirror = true;
  const r = await eda.sch_SourcePrimitiveComponent.add(addOpts);
  if (!r || !r.ok) { LOG.errors.push(item.ref + ':ADD:' + JSON.stringify(r)); return; }
  const pid = r.value.primitiveId;
  const geo = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: pid });
  if (!geo || !geo.ok) { LOG.errors.push(item.ref + ':GEO:' + JSON.stringify(geo)); return; }
  LOG.placed++;
  LOG.comps.push({ page: pageName, ref: item.ref, part: item.part, val: item.val || '', x: cx, y: cy });

  const assign = item.pins || {};
  const A = {};
  for (const k of Object.keys(assign)) A[k.toUpperCase()] = assign[k];
  const used = new Set();
  const L = item.stub == null ? 30 : item.stub;

  // stagger stub lengths per side so net-name labels of adjacent pins do not overlap
  const lenOf = {};
  const bySide = {};
  for (const p of geo.value) { const s = p.side || 'unknown'; (bySide[s] = bySide[s] || []).push(p); }
  for (const s of Object.keys(bySide)) {
    const horiz = (s === 'left' || s === 'right');
    bySide[s].sort((a, b) => horiz ? a.y - b.y : a.x - b.x);
    bySide[s].forEach((p, i) => { lenOf[p.pinId] = L + (i % 3) * 50; });
  }

  for (const p of geo.value) {
    let net;
    const cs = cands(p.pinName);
    for (const c of cs) { if (Object.prototype.hasOwnProperty.call(A, c)) { net = A[c]; used.add(c); break; } }
    if (net === undefined) {
      LOG.unmatchedKeys.push(item.ref + ' #' + p.pinNumber + ' ' + p.pinName + ' (unassigned -> NC)');
      await setNC(ctx, pid, p.pinId);
      continue;
    }
    if (net === null || net === 'NC') { LOG.ncPins.push(item.ref + '#' + p.pinNumber); await setNC(ctx, pid, p.pinId); continue; }

    const b = p.bodyBBox;
    const Lp = lenOf[p.pinId] == null ? L : lenOf[p.pinId];
    let dx = 0, dy = 0;
    if (p.side === 'left') dx = -Lp;
    else if (p.side === 'right') dx = Lp;
    else if (p.side === 'top') dy = Lp;
    else if (p.side === 'bottom') dy = -Lp;
    else if (p.x > b.maxX + 0.4) dx = Lp;
    else if (p.x < b.minX - 0.4) dx = -Lp;
    else if (p.y > b.maxY + 0.4) dy = Lp;
    else dy = -Lp;

    try {
      const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[p.x, p.y], [p.x + dx, p.y + dy]], net: String(net) });
      if (w && w.ok) LOG.wires++; else LOG.errors.push(item.ref + '#' + p.pinNumber + ':WIRE:' + JSON.stringify(w));
    } catch (e) { LOG.errors.push(item.ref + '#' + p.pinNumber + ':WIRE:' + e.message); }
  }
  for (const k of Object.keys(assign)) if (!used.has(k.toUpperCase())) LOG.unmatchedKeys.push(item.ref + ' ASSIGN-KEY-NOT-FOUND: ' + k);
}

async function buildPage(page) {
  const ctx = CTX(page.name);
  for (const t of (page.texts || [])) {
    const r = await eda.sch_SourcePrimitiveText.add({ ...ctx, text: t.t, x: t.x, y: t.y });
    if (r && r.ok) LOG.texts++; else LOG.errors.push('TEXT:' + JSON.stringify(r));
  }
  for (const blk of (page.blocks || [])) {
    let x = blk.x0 == null ? 70 : blk.x0;
    const y = blk.y;
    if (blk.title) {
      const r = await eda.sch_SourcePrimitiveText.add({ ...ctx, text: blk.title, x: x, y: y + (blk.titleDy == null ? 58 : blk.titleDy) });
      if (r && r.ok) LOG.texts++; else LOG.errors.push('TITLE:' + JSON.stringify(r));
    }
    for (const item of (blk.items || [])) {
      const w = item.w == null ? 80 : item.w;
      const cx = item.x == null ? x + w / 2 : item.x;
      const cy = item.y == null ? y : item.y;
      await placeItem(page.name, item, cx, cy);
      x += w + (item.gap == null ? blk.gap == null ? 40 : blk.gap : item.gap);
    }
  }
  for (const f of (page.flags || [])) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.addNetFlag({ ...ctx, type: f.type, net: f.net, x: f.x, y: f.y, rotation: f.rot == null ? 0 : f.rot });
      if (r && r.ok) LOG.flags++; else LOG.errors.push('FLAG:' + JSON.stringify(r));
    } catch (e) { LOG.errors.push('FLAG:' + e.message); }
  }
}

for (const page of PAGES) { await buildPage(page); }
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: TARGET.project }); } catch (e) { LOG.errors.push('PERSIST:' + e.message); }
LOG.ok = LOG.errors.length === 0 && LOG.unmatchedKeys.length === 0;
return LOG;
