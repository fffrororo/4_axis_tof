// Generate DATASHEET_INDEX_v1.2.md: one traceability row per RefDes across both boards.
// Source of truth: _cli/datasheet-map.json (status + verified URL) joined with the build log
// (RefDes -> part -> page) so every placed component appears exactly once.
// Usage: node _cli/gen-datasheet-index.mjs
import fs from 'node:fs';
import path from 'node:path';

const CLI = 'dsh_ws/03_hardware/jlc_schematics/_cli';
const SCH = 'dsh_ws/03_hardware/jlc_schematics';
const map = JSON.parse(fs.readFileSync(path.join(CLI, 'datasheet-map.json'), 'utf8'));

const boards = [
  { id: 'pdb', name: '分电板 PDB' },
  { id: 'fc', name: '飞控板 FC' },
];

// external modules required by plan §6.2 that have no schematic RefDes
const EXTERNAL = [
  {
    ref: 'ESC1–ESC4（外部模块，无原理图位号）', cat: '模块/执行器', value: '0.6 g 独立电调 6A 峰值/4A 持续',
    vendor: 'TBD', mpn: 'TBD', lcsc: 'TBD', status: 'TBD_BOM_FREEZE',
    ds: '', note: '电调型号、协议与数据手册仍未冻结（WORKSPACE.md §10）；PDB 仅以 J5–J8 的 7 点焊盘表示接口',
  },
  {
    ref: 'VL53L5CX / VL53L1X ×6（外部模块，无原理图位号）', cat: '模块/传感器', value: '前向 L5CX + 后/左/右/上/下 L1X',
    vendor: 'ST', mpn: 'TBD', lcsc: 'TBD', status: 'TBD_BOM_FREEZE',
    ds: '', note: '六路 ToF 以通用 6-pin 连接器预留（FC P10–P12）；模块 MPN 与供货仍 TBD',
  },
];

const rows = [];
for (const b of boards) {
  const log = JSON.parse(fs.readFileSync(path.join(CLI, 'evidence', `build-${b.id}3-log.json`), 'utf8'));
  const comps = (log.value || log).components || [];
  for (const c of comps) {
    const e = map[c.part] || { status: 'TBD_BOM_FREEZE', datasheet: '', vendor: '', mpn: '', lcsc: '', note: '未分类' };
    rows.push({
      board: b.name, ref: c.ref, cat: catOf(c.part), value: c.part, page: c.page,
      vendor: e.vendor, mpn: e.mpn, lcsc: e.lcsc, ds: e.datasheet, status: e.status, note: e.note || '',
    });
  }
}
for (const x of EXTERNAL) rows.push({ board: '（两板）', ref: x.ref, cat: x.cat, value: x.value, page: '—', vendor: x.vendor, mpn: x.mpn, lcsc: x.lcsc, ds: x.ds, status: x.status, note: x.note });

function catOf(part) {
  if (/^(STM32|TPS|TCA|INA|ICM|BMP|W25Q|USBLC6|TPD4E|AO4407|SMBJ|SS54|2N7002|0603L)/.test(part)) return '芯片/保护器件';
  if (/^(R0603|C0603)$/.test(part)) return '阻容（通用占位）';
  if (/uH$/.test(part)) return '电感（通用占位）';
  if (/^(HX-1\.25|PZ2|TypeC|XT30)/.test(part)) return '连接器';
  if (/^(TP-|BUTTON)/.test(part)) return '机电/测试点';
  if (/^(8MHz|buzzer|WS2812B|FUSE)/.test(part)) return '其他';
  return '其他';
}

const st = {};
for (const r of rows) st[r.status] = (st[r.status] || 0) + 1;

const L = [];
L.push('# 器件 Datasheet / 参考资料追溯索引 v1.2');
L.push('');
L.push('> 文档编号：DS-IDX-20261213-016  ');
L.push('> 任务编号：TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT  ');
L.push('> 版本：v1.2  ');
L.push('> 状态：REVIEW  ');
L.push('> 负责人：DSH  ');
L.push('> 更新日期：2026-12-13  ');
L.push('> 依据：批准计划 §6（全部器件必须有追溯条目）');
L.push('');
L.push('## 1. 状态定义与统计');
L.push('');
L.push('| 状态 | 含义 | 条目数 |');
L.push('| --- | --- | ---: |');
L.push(`| EXACT | 该精确厂商型号有可复核的 Datasheet（厂商原厂 PDF 或供应商库链接） | ${st.EXACT || 0} |`);
L.push(`| FAMILY_REFERENCE | 仅能识别到厂商系列，未取得可复核直链；**仅供原理图参考**，不得当作精确 MPN 依据 | ${st.FAMILY_REFERENCE || 0} |`);
L.push(`| TBD_BOM_FREEZE | 尚未冻结具体料号，BOM 冻结时必须替换并补 Datasheet | ${st.TBD_BOM_FREEZE || 0} |`);
L.push(`| **合计** | | **${rows.length}** |`);
L.push('');
L.push('URL 复核方式（2026-12-13）：对计划 §6.2 的芯片逐一发起 HTTP 请求，要求 `200` 且响应体以 `%PDF` 开头；');
L.push('供应商库链接指嘉立创系统库为对应 LCSC 料号自带的 Datasheet 字段。未能复核的条目一律留空并标 `FAMILY_REFERENCE`/`TBD_BOM_FREEZE`，未编造链接。');
L.push('');
L.push('## 2. 逐位号清单');
L.push('');
for (const b of boards) {
  L.push(`### 2.${b.id === 'pdb' ? '1' : '2'} ${b.name}`);
  L.push('');
  L.push('| RefDes | 类别 | Value / 型号 | 页 | 厂商 | 厂商型号/系列 | LCSC | Datasheet | 状态 | 备注 |');
  L.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const r of rows.filter(x => x.board === b.name)) {
    L.push(`| ${r.ref} | ${r.cat} | ${r.value} | ${r.page} | ${r.vendor || '—'} | ${r.mpn || '—'} | ${r.lcsc || '—'} | ${r.ds ? `[链接](${r.ds})` : '—'} | ${r.status} | ${r.note} |`);
  }
  L.push('');
}
L.push('### 2.3 无原理图位号的外部模块（计划 §6.2 要求）');
L.push('');
L.push('| RefDes | 类别 | 说明 | 状态 | 备注 |');
L.push('| --- | --- | --- | --- | --- |');
for (const x of EXTERNAL) L.push(`| ${x.ref} | ${x.cat} | ${x.value} | ${x.status} | ${x.note} |`);
L.push('');
L.push('## 3. 必须在 BOM 冻结前关闭的条目');
L.push('');
const tbd = rows.filter(r => r.status !== 'EXACT');
L.push('| RefDes | 板/页 | 状态 | 需要的动作 |');
L.push('| --- | --- | --- | --- |');
for (const r of tbd) {
  let act = '选型并回填厂商原厂 Datasheet';
  if (r.status === 'FAMILY_REFERENCE') act = '确认最终厂商系列后回填原厂 Datasheet';
  if (/^R0603|^C0603/.test(r.value)) act = '按阻值/容值/耐压/精度/温漂选定 MPN 后回填';
  if (/uH$/.test(r.value)) act = '按饱和电流/直流电阻/封装选定 MPN 后回填';
  L.push(`| ${r.ref} | ${r.board} ${r.page} | ${r.status} | ${act} |`);
}
L.push('');
L.push('## 4. 器件属性写入方式');
L.push('');
L.push('`Datasheet` 字段在放置器件时随业务属性写入（`sch_SourcePrimitiveComponent.add` 的 `properties`），');
L.push('默认 `valueVisible=false`，因此不增加图面文字；复核方式为读回器件属性（`sch_SourcePrimitiveComponent.get`）或网表声明的');
L.push('`Datasheet` 属性。v1.2 实测：U1 等器件属性中已带厂商原厂 URL。');
L.push('');
fs.writeFileSync(path.join(SCH, 'DATASHEET_INDEX_v1.2.md'), L.join('\n'), 'utf8');
console.log('wrote DATASHEET_INDEX_v1.2.md rows=', rows.length, JSON.stringify(st));
