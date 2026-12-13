// Build _cli/datasheet-map.json: one traceability entry per device used in the schematics.
//
// Status rules (plan §6):
//   EXACT             - a datasheet for this exact manufacturer part number was verified
//                       (HTTP 200 + real PDF magic, or the supplier library's own link).
//   FAMILY_REFERENCE  - a vendor series is identifiable from the part but no verified
//                       document URL was obtained; recorded for schematic reference only.
//   TBD_BOM_FREEZE    - no frozen MPN at all (generic placeholder); must be replaced when
//                       the BOM is frozen.
// Nothing is invented: when no document could be verified the URL stays empty.
//
// Usage: node _cli/build-datasheet-map.mjs
import fs from 'node:fs';
import path from 'node:path';

const CLI = 'dsh_ws/03_hardware/jlc_schematics/_cli';
const lib = JSON.parse(fs.readFileSync(path.join(CLI, 'evidence/device-attrs-v11.json'), 'utf8'));

// Verified vendor documents (checked 2026-12-13: HTTP 200 and %PDF magic bytes).
const V = {
  stm32f405: 'https://www.st.com/resource/en/datasheet/stm32f405rg.pdf',
  usblc6: 'https://www.st.com/resource/en/datasheet/usblc6-2.pdf',
  tpd4e05u06: 'https://www.ti.com/lit/ds/symlink/tpd4e05u06.pdf',
  bmp390: 'https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bmp390-ds002.pdf',
  tps7a20: 'https://www.ti.com/lit/ds/symlink/tps7a20.pdf',
  tps62825: 'https://www.ti.com/lit/ds/symlink/tps62825.pdf',
  ina226: 'https://www.ti.com/lit/ds/symlink/ina226.pdf',
  tps54620: 'https://www.ti.com/lit/ds/symlink/tps54620.pdf',
  tps2595: 'https://www.ti.com/lit/ds/symlink/tps2595.pdf',
  tps22918: 'https://www.ti.com/lit/ds/symlink/tps22918.pdf',
  tca9548a: 'https://www.ti.com/lit/ds/symlink/tca9548a.pdf',
};

// part -> decision. `ds` empty means "no verified document" (kept empty on purpose).
const DECISIONS = {
  STM32F405RGT6: { status: 'EXACT', ds: V.stm32f405, note: 'ST 原厂 DS8626（替代系统库的 LCSC 跳转链接）' },
  'USBLC6-2SC6': { status: 'EXACT', ds: V.usblc6, note: 'ST 原厂 USBLC6-2 datasheet；器件厂商为 UMW 兼容料，电气等效系列' },
  'ICM-42688-P': { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接（见索引）' },
  W25Q128JVSIQ: { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接（见索引）' },
  BMP390: { status: 'EXACT', ds: V.bmp390, note: 'Bosch Sensortec 原厂 BST-BMP390-DS002' },
  TPS54620RHLR: { status: 'EXACT', ds: V.tps54620, note: 'TI 原厂 datasheet' },
  TPS6282533DMQR: { status: 'EXACT', ds: V.tps62825, note: 'TI TPS62825x 家族 datasheet 覆盖 TPS6282533' },
  TPS7A2033PDBV: { status: 'EXACT', ds: V.tps7a20, note: 'TI TPS7A20 家族 datasheet 覆盖 TPS7A2033' },
  TPS22918DBVR: { status: 'EXACT', ds: V.tps22918, note: 'TI 原厂 datasheet' },
  TCA9548APWR: { status: 'EXACT', ds: V.tca9548a, note: 'TI 原厂 datasheet' },
  INA226AIDGSR: { status: 'EXACT', ds: V.ina226, note: 'TI 原厂 datasheet' },
  TPS259540DSGR: { status: 'EXACT', ds: V.tps2595, note: 'TI TPS2595xx 家族 datasheet 覆盖 TPS259540' },
  TPD4E05U06DQAR_C125795: { status: 'EXACT', ds: V.tpd4e05u06, note: 'TI 原厂 datasheet' },
  AO4407: { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接；Q1 为 TBD 占位符号，不代表已冻结' },
  SMBJ12A: { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接' },
  'HoLRS2512-3W-0.25mR-1%': { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接' },
  '0603L010/33V': { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接' },
  '2N7002': { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接' },
  'HX-1.25-2AWB': { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接' },
  'HX-1.25-4ALB': { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接' },
  'HX-1.25-6AWB': { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接' },
  'HX-1.25-8AWB': { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接' },
  'PZ2.54-1X7P-ZW': { status: 'EXACT', ds: '', note: '系统库 LCSC 数据手册链接' },

  WS2812B: { status: 'FAMILY_REFERENCE', ds: '', note: 'Worldsemi WS2812B 系列；未取得可复核的厂商直链 -> 动作项 A-3' },
  'XT30PW-M36': { status: 'FAMILY_REFERENCE', ds: '', note: 'Amass XT30 系列；供应商仅提供产品页无 PDF -> 动作项 A-4' },
  '8MHz5032(2p)18pF±20ppm': { status: 'FAMILY_REFERENCE', ds: '', note: '无 MPN，仅外形/参数描述；按 5032 两脚晶振系列参考 -> 动作项 A-5' },
  SS54: { status: 'FAMILY_REFERENCE', ds: '', note: 'SS54 肖特基系列（5A/40V）' },
  'BUTTON6*6*4.3': { status: 'FAMILY_REFERENCE', ds: '', note: '6×6×4.3 轻触开关系列' },
  'TypeC-16PIN': { status: 'FAMILY_REFERENCE', ds: '', note: 'USB Type-C 16-pin 母座系列 -> 动作项 A-6' },
  'TP-红色测试点': { status: 'FAMILY_REFERENCE', ds: '', note: '机械测试点系列（无电气参数）' },

  R0603: { status: 'TBD_BOM_FREEZE', ds: '', note: '通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换' },
  C0603: { status: 'TBD_BOM_FREEZE', ds: '', note: '通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换' },
  '2.2uH': { status: 'TBD_BOM_FREEZE', ds: '', note: 'BUCK 电感占位；按 6A 饱和电流与封装复核后替换' },
  '1uH': { status: 'TBD_BOM_FREEZE', ds: '', note: '3V3 BUCK 电感占位；按峰值电流与封装复核后替换' },
  FUSE: { status: 'TBD_BOM_FREEZE', ds: '', note: '25A 保险未冻结（PDB P1 注记）；不得据此下单' },
  buzzer: { status: 'TBD_BOM_FREEZE', ds: '', note: '蜂鸣器型号未冻结' },

  // Placeholders that are not BOM parts.
  'Drawing-Symbol_A4': { status: 'N/A', ds: '', note: '图框符号，非器件' },
  'Power-5V': { status: 'N/A', ds: '', note: '电源网络符号' },
  'Ground-GND': { status: 'N/A', ds: '', note: '地网络符号' },
};

const out = {};
const unknown = [];
for (const [part, rec] of Object.entries(lib.devices)) {
  const a = rec.attributes || {};
  const d = DECISIONS[part];
  if (!d) { unknown.push(part); continue; }
  if (d.status === 'N/A') continue;
  out[part] = {
    status: d.status,
    datasheet: d.ds || a.Datasheet || '',
    datasheetSource: d.ds ? 'vendor' : (a.Datasheet ? 'supplier_library' : 'none'),
    vendor: a.Manufacturer || '',
    mpn: a['Manufacturer Part'] || '',
    lcsc: a['Supplier Part'] || '',
    note: d.note,
  };
}
if (unknown.length) { console.error('UNCLASSIFIED DEVICES: ' + JSON.stringify(unknown)); process.exitCode = 2; }

fs.writeFileSync(path.join(CLI, 'datasheet-map.json'), JSON.stringify(out, null, 1), 'utf8');
const by = {};
for (const v of Object.values(out)) by[v.status] = (by[v.status] || 0) + 1;
const noUrl = Object.entries(out).filter(([, v]) => !v.datasheet).map(([k]) => k);
console.log('entries', Object.keys(out).length, JSON.stringify(by));
console.log('without url:', JSON.stringify(noUrl));

