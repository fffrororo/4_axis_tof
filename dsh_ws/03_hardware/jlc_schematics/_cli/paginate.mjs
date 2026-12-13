// Re-paginate the schematic data into v1.2 pages: explicit block rects, capacity-limited rows.
// All components/nets are carried over unchanged (audited by ref count).
//
// v1.2 changes (TASK-20261213-016):
//  - every row pitch is a multiple of 10 so component anchors and pins land on the 10-unit
//    schematic grid (removes DRC NETOBJECTONGRID and the jogged stubs it forced);
//  - multi-part devices declare an explicit `visiblePins` list: U1:1 draws the 55 signal
//    pins only, U1:2 draws the 9 power pins only;
//  - `datasheet` is attached per part from _cli/datasheet-map.json for the device attribute.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const CLI = 'dsh_ws/03_hardware/jlc_schematics/_cli';
const OUT = CLI + '/_gen';
const W = 1170, MARGIN = 40, DRAW_TOP = 660;
const VERSION = 'v1.2';
// grid-safe pitches: 10-unit multiples, so 700 - k*BIG_H - m*SMALL_H stays on the grid
const SMALL_H = 100, BIG_H = 190, BIG_X = 580;

function loadData(file) {
  const ctx = { console };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8') + '\n;__out = { PAGES };', ctx);
  return ctx.__out.PAGES;
}

const pdbPages = loadData(CLI + '/pdb-data.js');
const fcPages = loadData(CLI + '/fc-data.js');

function indexPages(pages) {
  const byRef = new Map();
  const order = [];
  for (const pg of pages) for (const b of pg.blocks) for (const it of b.items) {
    if (byRef.has(it.ref)) throw new Error('duplicate ref ' + it.ref);
    byRef.set(it.ref, it); order.push(it.ref);
  }
  return { byRef, order };
}

function chunk(arr, n) { const out = []; for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; }

function makePage(title, notes, items, cols, cellW) {
  // Height-aware packing: parts with >=5 pins take a full-width row (their label lanes
  // need the room); small passives pack `cols` per row. Both respect a vertical budget.
  const block = { title: "", x: MARGIN, y: DRAW_TOP, w: W - 2 * MARGIN, items: [] };
  const big = it => Object.keys(it.pins || {}).length >= 5;
  let y = block.y;
  let small = [];
  const flushSmall = () => {
    if (!small.length) return;
    small.forEach((it, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      block.items.push({ ...it, x: block.x + c * cellW + cellW / 2, y: y - r * SMALL_H, cellW, cellH: SMALL_H });
    });
    y -= Math.ceil(small.length / cols) * SMALL_H;
    small = [];
  };
  for (const it of items) {
    if (big(it)) {
      flushSmall();
      block.items.push({ ...it, x: BIG_X, y: y - 90, cellW: W - 2 * MARGIN, cellH: BIG_H });
      y -= BIG_H;
    } else {
      small.push(it);
    }
  }
  flushSmall();
  block.h = block.y - y + 30;
  return { title, notes, blocks: [block] };
}

// split an item list into pages that fit the vertical budget
function packPages(title, notes, items, cols, cellW) {
  const big = it => Object.keys(it.pins || {}).length >= 5;
  const BUDGET = 620;
  let y = 0, small = 0, cur = [];
  const pages = [];
  const flush = () => { if (cur.length) { pages.push(cur); cur = []; y = 0; small = 0; } };
  for (const it of items) {
    if (big(it)) {
      const need = BIG_H + (small > 0 ? Math.ceil(small / cols) * SMALL_H : 0);
      if (y > 0 && y + BIG_H > BUDGET) { flush(); }
      cur.push(it); y += BIG_H;
    } else {
      const rowsBefore = Math.ceil(small / cols);
      const rowsAfter = Math.ceil((small + 1) / cols);
      const add = (rowsAfter - rowsBefore) * SMALL_H;
      if (y + add > BUDGET) { flush(); }
      cur.push(it); small++; y += add;
    }
  }
  flush();
  return pages.map(p => makePage(title, notes, p, cols, cellW));
}

// ---------------- PDB v1.2: 5 functional groups (plan §7.2), max 15 items/page ----------------
const pdb = indexPages(pdbPages);
// ---------------- PDB v1.2 functional groups (plan §7.2, rebalanced) ----------------
const pdbGroups = [
  ['100mm 一体分电板 v1.2 P1  2S 输入保护 / 反接保护 / 电流检测', [
    '本页: XT30 / F1 / Q1 反接保护 / D1 TVS / R2 分流 / INA226 / VBAT_SENSE 分压 / VBAT 测试点。',
    'PDB 侧 I2C 上拉 R7/R8 为 DNP（禁止装配）；上拉在 FC 侧 3.3 V。',
    'TBD: F1 25A 保险与 Q1 20A 级反接保护未冻结, Q1 用 AO4407 符号占位, 不得据此下单。',
  ], ['J1', 'F1', 'Q1', 'R1', 'D1', 'R2', 'U1', 'R3', 'R4', 'C1', 'TP1', 'TP2', 'TP3', 'TP7']],
  ['100mm 一体分电板 v1.2 P2  TPS54620 6A 同步 BUCK（VBAT → 5V）', [
    '本页: U2 功率级 / L1 / 输入输出电容 / 设定与补偿 / PWRGD → PDB_PG。',
    'TBD: L1/C5/C6 的电流与封装等级须按 6A 输出复核后冻结。',
  ], ['U2', 'L1', 'C2', 'C3', 'C4', 'C7', 'C5', 'C6', 'R9', 'R10', 'R11', 'R12', 'C8', 'C9', 'TP8', 'TP11']],
  ['100mm 一体分电板 v1.2 P3  FC 5V 1.5A / 伴飞 5V 2.5A eFuse', [
    '本页: U3 FC_5V 1.5A eFuse / U4 CP_5V 2.5A eFuse（EN = COMP_EN, R15 默认下拉）。',
    'TBD: R13/R14 为 eFuse 限流设定电阻, 数值须按 TPS2595xx 数据手册 ILIM 表校核后填入。',
  ], ['U3', 'R13', 'C10', 'C11', 'U4', 'R14', 'C12', 'C13', 'R15']],
  ['100mm 一体分电板 v1.2 P4  板间接口 / I2C 串阻与 ESD / 测试点', [
    'PDB→FC 8-pin: 1 GND / 2 GND / 3 SDA / 4 SCL / 5 INA226_ALERT / 6 VBAT_SENSE / 7 PDB_PG / 8 COMP_EN。',
    'J3 = 伴飞 5V 2P, J4 = FC 5V 2P；I2C 串阻 22 Ω 在 PDB 侧, 上拉 DNP。',
  ], ['J2', 'J3', 'J4', 'R5', 'R6', 'D2', 'R7', 'R8', 'TP4', 'TP5', 'TP6', 'TP9', 'TP10', 'TP12']],
  ['100mm 一体分电板 v1.2 P5  ESC1–ESC2 电源与 PWM 输入', [
    '每路 ESC 以 7 个功能点表示: B+ / B- / S / LED / U / V / W；电调本体为外部 0.6 g 模块 (TBD)。',
    'ESC_PWMx 由 FC 经独立 2-pin 线束送入本板, 再扇出至对应 ESC 的 S 焊盘。',
  ], ['J5', 'J6', 'J9', 'J10', 'TP13', 'TP14']],
  ['100mm 一体分电板 v1.2 P6  ESC3–ESC4 电源与 PWM 输入', [
    '每路 ESC 以 7 个功能点表示: B+ / B- / S / LED / U / V / W；电调本体为外部 0.6 g 模块 (TBD)。',
  ], ['J7', 'J8', 'J11', 'J12', 'TP15', 'TP16']],
];

const pdbOut = { pages: [] };
for (const [title, notes, refs] of pdbGroups) {
  for (const it of refs) if (!pdb.byRef.has(it)) throw new Error('PDB missing ref ' + it);
  { const items = refs.map(r => pdb.byRef.get(r)); for (const pg of packPages(title, notes, items, 3, 360)) {
    pg.flags = [];
    pdbOut.pages.push(pg); } }
}

// ---------------- FC v1.2: MCU page + chunked groups (max 12 items/page) ----------------
const fc = indexPages(fcPages);
const MCU_REF = 'U1';
const fcRest = fc.order.filter(r => r !== MCU_REF);

// Visible pin sets for the vendor two-part STM32F405RGT6 symbol.
// sch_SourcePin.getGeometry returns ALL 64 pins for either part, so each page must declare
// exactly which pins its sub-part actually draws (plan §4.1/§4.2).
const MCU_POWER_PIN_NUMBERS = ['1', '12', '13', '18', '19', '32', '48', '63', '64'];
const MCU_ALL_PIN_NUMBERS = Array.from({ length: 64 }, (_, i) => String(i + 1));
const MCU_SIGNAL_PIN_NUMBERS = MCU_ALL_PIN_NUMBERS.filter(n => !MCU_POWER_PIN_NUMBERS.includes(n));

const fcOut = { pages: [] };
// MCU page
fcOut.pages.push({
  title: 'STM32F405RGT6 飞控板 v1.2 P1  MCU 全部 64 引脚（U1:1 信号 / U1:2 电源）',
  notes: [
    'U1 为厂商多部件符号, 位号同为 U1、网表合并 64 脚: U1:1 只绘制 55 个信号脚, U1:2 只绘制 9 个电源脚。',
    'v1.2 引脚过滤: 本页仅布线 55 个信号脚；电源脚 1/12/13/18/19/32/48/63/64 只在本工程 P2 的 U1:2 绘制。',
    '空置脚 PA0/PB2/PB3/PB9/PC14/PC15 显式 No-Connect；电源分配见 P2；PA15/PB4 关闭 JTAG 仅留 SWD。',
  ],
  blocks: [{
    title: 'U1 STM32F405RGT6 LQFP-64 信号脚', x: 300, y: 680, w: 520, h: 600,
    items: [{
      ...fc.byRef.get(MCU_REF), x: 610, y: 470, cellW: 660, cellH: 620,
      subPart: 'STM32F405RGT6.1', visiblePins: MCU_SIGNAL_PIN_NUMBERS,
    }],
  }],
  flags: [],
});
const fcChunks = [];
const DECOUP = ['C6', 'C7', 'C8', 'C9', 'C10', 'C11', 'C12', 'C13'];
const consumed = new Set([MCU_REF, ...DECOUP]);
for (const oldPage of fcPages) {
  const refs = [];
  for (const b of oldPage.blocks) for (const it of b.items) if (!consumed.has(it.ref)) refs.push(it.ref);
  if (!refs.length) continue;
  const label = (oldPage.texts && oldPage.texts[0] && oldPage.texts[0].t || '').replace(/^.*?P\d+\s*/, '').trim() || oldPage.name;
  fcChunks.push({ refs, label });
}

// P2: MCU power part (U1:2) + VDD/VDDA/VBAT decoupling  — plan §7.3 P2
fcOut.pages.push({
  title: 'STM32F405RGT6 飞控板 v1.2 P2  MCU 电源脚 / VDD-VDDA-VBAT 去耦',
  notes: [
    'U1:2 为同一器件 U1 的电源部件（与 P1 的 U1:1 共用位号, 网表合并为 64 脚）。',
    '电源分配: 1 VBAT / 19,32,48,64 VDD → 3V3 ; 13 VDDA → 3V3A ; 12 VSSA / 18,63 VSS → GND。',
    '去耦: VDD 4 路各 100 nF + 10 µF ; VDDA 100 nF + 1 µF ; VBAT 100 nF。',
  ],
  blocks: [{
    title: 'U1:2 电源部件 + 去耦', x: MARGIN, y: DRAW_TOP, w: W - 2 * MARGIN, items: [],
  }],
  flags: [],
});
{
  const blk = fcOut.pages[fcOut.pages.length - 1].blocks[0];
  const full = fc.byRef.get(MCU_REF);
  // part .2 exposes the whole symbol geometry, so wire only the 9 power pins on this page
  const pw = {};
  for (const k of ['VBAT', 'VDD', 'VSS', 'VDDA', 'VSSA']) pw[k] = full.pins[k];
  const mcu = {
    ...full, ref: 'U1:2', designator: 'U1', subPart: 'STM32F405RGT6.2', pins: pw,
    visiblePins: MCU_POWER_PIN_NUMBERS, x: 230, y: 620, cellW: 380, cellH: 260,
  };
  blk.items.push(mcu);
  DECOUP.forEach((r, i) => {
    const c = i % 4, row = Math.floor(i / 4);
    blk.items.push({ ...fc.byRef.get(r), x: MARGIN + 90 + c * 270, y: 470 - row * 200, cellW: 270, cellH: 200 });
  });
  blk.h = 3 * 200 + 40;
}
fcChunks.forEach(({ refs, label }) => {
  const items = refs.map(r => fc.byRef.get(r));
  for (const pg of packPages(`STM32F405RGT6 飞控板 v1.2 PX  ${label}`, [
    '本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。',
    '未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。',
  ], items, 3, 360)) {
    pg.flags = [];
    fcOut.pages.push(pg);
  }
});

// Attach the Datasheet reference (device attribute) from the reviewed datasheet map.
// Only EXACT / FAMILY_REFERENCE entries carry a URL; TBD_BOM_FREEZE parts stay empty on
// purpose so nothing is invented (plan §6.1, §10).
let DS = {};
try { DS = JSON.parse(fs.readFileSync(path.join(CLI, 'datasheet-map.json'), 'utf8')); }
catch (e) { console.log('WARN: datasheet-map.json missing -> Datasheet attribute will be empty'); }
let dsApplied = 0;
const dsNoUrl = new Set(), dsUnclassified = new Set();
for (const board of [pdbOut, fcOut]) for (const p of board.pages) for (const b of p.blocks) for (const it of b.items) {
  const e = DS[it.part];
  if (!e) { dsUnclassified.add(it.part); continue; }
  it.dsStatus = e.status;
  if (e.datasheet) { it.datasheet = e.datasheet; dsApplied++; } else dsNoUrl.add(it.part);
}
console.log('datasheet urls applied', dsApplied, '| parts with no url', JSON.stringify([...dsNoUrl]), '| unclassified', JSON.stringify([...dsUnclassified]));

fs.mkdirSync(OUT, { recursive: true });
// renumber page titles so the embedded "P<n>" matches the actual page index
for (const board of [pdbOut, fcOut]) {
  board.pages.forEach((p, i) => {
    p.title = p.title.replace(/ P\d+\s/, ` P${i + 1} `);
    p.name = 'P' + (i + 1);
  });
}
fs.writeFileSync(path.join(OUT, 'pdb2.json'), JSON.stringify(pdbOut, null, 1));
fs.writeFileSync(path.join(OUT, 'fc2.json'), JSON.stringify(fcOut, null, 1));

const count = o => o.pages.reduce((n, p) => n + p.blocks.reduce((m, b) => m + b.items.length, 0), 0);
console.log('PDB pages', pdbOut.pages.length, 'items', count(pdbOut), '(expected 65)');
console.log('FC  pages', fcOut.pages.length, 'items', count(fcOut), '(expected 124)');
const pdbRefs = new Set(pdbOut.pages.flatMap(p => p.blocks.flatMap(b => b.items.map(i => i.ref))));
const fcRefs = new Set(fcOut.pages.flatMap(p => p.blocks.flatMap(b => b.items.map(i => i.ref))));
console.log('PDB unique refs', pdbRefs.size, 'FC unique refs', fcRefs.size);
const missingFc = fc.order.filter(r => !fcRefs.has(r));
const missingPdb = pdb.order.filter(r => !pdbRefs.has(r));
console.log('missing FC', JSON.stringify(missingFc), 'missing PDB', JSON.stringify(missingPdb));
for (const p of fcOut.pages) console.log(' FC', p.title.slice(0, 56), '| items', p.blocks[0].items.length);
for (const p of pdbOut.pages) console.log(' PDB', p.title.slice(0, 56), '| items', p.blocks[0].items.length);
