// Generate the eSym 3.0 source for STM32F405RGT6_FC_ALLPINS (single part, 64 visible pins).
// Outputs: evidence/STM32F405RGT6_FC_ALLPINS.esym + evidence/mcu-pinlayout.json
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = process.argv[2] || 'dsh_ws/03_hardware/jlc_schematics/_cli/evidence';
const SYM_UUID = process.argv[3] || '78400081ae322e37';
const NAME = 'STM32F405RGT6_FC_ALLPINS';
const PART_ID = NAME + '.1';

// ---- datasheet pin table (LQFP-64, STM32F405RGT6) ----
const P = {
  1: ['VBAT', 'Power'], 2: ['PC13', 'BI'], 3: ['PC14-OSC32_IN', 'BI'], 4: ['PC15-OSC32_OUT', 'BI'],
  5: ['PH0-OSC_IN', 'BI'], 6: ['PH1-OSC_OUT', 'BI'], 7: ['NRST', 'BI'], 8: ['PC0', 'BI'],
  9: ['PC1', 'BI'], 10: ['PC2', 'BI'], 11: ['PC3', 'BI'], 12: ['VSSA', 'Power'],
  13: ['VDDA', 'Power'], 14: ['PA0-WKUP', 'BI'], 15: ['PA1', 'BI'], 16: ['PA2', 'BI'],
  17: ['PA3', 'BI'], 18: ['VSS', 'Power'], 19: ['VDD', 'Power'], 20: ['PA4', 'BI'],
  21: ['PA5', 'BI'], 22: ['PA6', 'BI'], 23: ['PA7', 'BI'], 24: ['PC4', 'BI'],
  25: ['PC5', 'BI'], 26: ['PB0', 'BI'], 27: ['PB1', 'BI'], 28: ['PB2-BOOT1', 'BI'],
  29: ['PB10', 'BI'], 30: ['PB11', 'BI'], 31: ['VCAP_1', 'Power'], 32: ['VDD', 'Power'],
  33: ['PB12', 'BI'], 34: ['PB13', 'BI'], 35: ['PB14', 'BI'], 36: ['PB15', 'BI'],
  37: ['PC6', 'BI'], 38: ['PC7', 'BI'], 39: ['PC8', 'BI'], 40: ['PC9', 'BI'],
  41: ['PA8', 'BI'], 42: ['PA9', 'BI'], 43: ['PA10', 'BI'], 44: ['PA11', 'BI'],
  45: ['PA12', 'BI'], 46: ['PA13', 'BI'], 47: ['VCAP_2', 'Power'], 48: ['VDD', 'Power'],
  49: ['PA14', 'BI'], 50: ['PA15', 'BI'], 51: ['PC10', 'BI'], 52: ['PC11', 'BI'],
  53: ['PC12', 'BI'], 54: ['PD2', 'BI'], 55: ['PB3-JTDO', 'BI'], 56: ['PB4-NJTRST', 'BI'],
  57: ['PB5', 'BI'], 58: ['PB6', 'BI'], 59: ['PB7', 'BI'], 60: ['BOOT0', 'Undefined'],
  61: ['PB8', 'BI'], 62: ['PB9', 'BI'], 63: ['VSS', 'Power'], 64: ['VDD', 'Power'],
};

// ---- side assignment: 32 left / 32 right, functionally grouped ----
// left groups: PA0..PA15 | PB0..PB15
// right groups: PC0..PC15 | PD2,PH0,PH1,NRST,BOOT0 | VCAP_1,VCAP_2 | power block
const LEFT = [
  [14, 15, 16, 17, 20, 21, 22, 23, 41, 42, 43, 44, 45, 46, 49, 50],
  [26, 27, 28, 29, 30, 33, 34, 35, 36, 55, 56, 57, 58, 59, 61, 62],
];
const RIGHT = [
  [8, 9, 10, 11, 24, 25, 37, 38, 39, 40, 51, 52, 53, 2, 3, 4],
  [54, 5, 6, 7, 60],
  [31, 47],
  [1, 13, 12, 19, 32, 48, 64, 18, 63],
];

const PITCH = 18;      // row pitch (units = 10 mil)
const GROUP_GAP = 18;  // extra gap between functional groups
const PIN_LEN = 20;
const HALF_W = 105;    // body half width
const PIN_X = HALF_W + PIN_LEN;
const NAME_DY = 4.915;   // pin-name baseline offset above pin
const NUM_DY = 0.915;    // pin-number baseline offset above pin

function rowsOf(groups) {
  const rows = [];
  groups.forEach((g, gi) => {
    if (gi > 0) rows.push({ gap: GROUP_GAP });
    g.forEach(n => rows.push({ num: n }));
  });
  return rows;
}

function layoutSide(groups) {
  const rows = rowsOf(groups);
  let y = 0;
  const out = [];
  for (const r of rows) {
    if (r.gap) { y -= r.gap; continue; }
    out.push({ num: r.num, y });
    y -= PITCH;
  }
  return out;
}

const leftRows = layoutSide(LEFT);
const rightRows = layoutSide(RIGHT);
const allY = [...leftRows, ...rightRows].map(r => r.y);
const minY = Math.min(...allY), maxY = Math.max(...allY);
// center the block vertically, then pad the body
const shift = -(minY + maxY) / 2;
for (const r of leftRows) r.y += shift;
for (const r of rightRows) r.y += shift;
const bodyTop = maxY + shift + 14;
const bodyBottom = minY + shift - 14;

// ---- record emitter ----
let ticket = 1;
const lines = [];
const rnd = (() => { let s = 0x2f6e2b1; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s; }; })();
function uid() { return rnd().toString(16).padStart(8, '0') + rnd().toString(16).padStart(8, '0').slice(0, 8); }
function rec(head, body) { lines.push(JSON.stringify(head) + '||' + JSON.stringify(body) + '|'); }

const now = Date.now();
rec({ type: 'DOCHEAD', ticket: ticket++ },
  { docType: 'SYMBOL', uuid: SYM_UUID, updateTime: now, version: String(now), editVersion: '4.1.128', user: {} });
rec({ type: 'META', ticket: ticket++, id: 'META' },
  {
    title: NAME,
    description: 'STM32F405RGT6 / LCSC C15742, LQFP-64. Single-part symbol with all 64 pins visible so that every pin (incl. 9 power pins) enters the netlist. Derived from the JLC system symbol; pin numbers/names per ST datasheet.',
    tags: [], docType: 2, source: '',
  });
rec({ type: 'CANVAS', ticket: ticket++, id: 'CANVAS' }, { originX: 0, originY: 0 });
rec({ type: 'PART', ticket: ticket++, id: PART_ID },
  { BBOX: [-HALF_W, bodyBottom + 1, HALF_W, bodyTop + 1], title: PART_ID });

function symAttr(key, value, z) {
  rec({ type: 'ATTR', ticket: ticket++, id: uid() }, {
    partId: PART_ID, groupId: '', locked: false, zIndex: z, parentId: '',
    key, value, keyVisible: false, valueVisible: false,
    x: null, y: null, rotation: 0, color: null, fillColor: null, fontFamily: null, fontSize: null,
    strikeout: false, underline: false, italic: false, fontWeight: false,
    align: 'LEFT_BOTTOM', version: '2.0',
  });
}
symAttr('Symbol', NAME, 1);
symAttr('Designator', 'U?', 2);

rec({ type: 'RECT', ticket: ticket++, id: uid() }, {
  partId: PART_ID, groupId: '', locked: false, zIndex: 3,
  dotX1: -HALF_W, dotY1: bodyTop, dotX2: HALF_W, dotY2: bodyBottom,
  radiusX: 0, radiusY: 0, rotation: 0,
  strokeColor: null, strokeStyle: null, fillColor: null, strokeWidth: null, fillStyle: null,
});

let z = 4;
const pinLayout = [];
function emitPin(num, y, side) {
  const [name, type] = P[num];
  const isLeft = side === 'left';
  const pinX = isLeft ? -PIN_X : PIN_X;
  const pinId = uid();
  rec({ type: 'PIN', ticket: ticket++, id: pinId }, {
    partId: PART_ID, groupId: '', locked: false, zIndex: z++, display: true,
    x: pinX, y, length: PIN_LEN, rotation: isLeft ? 0 : 180, color: null, pinShape: 'NONE',
  });
  const nameX = isLeft ? pinX + 23 : pinX - 23;
  const numX = isLeft ? pinX + 14 : pinX - 14;
  const attrs = [
    { key: 'Pin Name', value: name, x: nameX, y: y + NAME_DY, align: isLeft ? 'LEFT_BOTTOM' : 'RIGHT_BOTTOM', vis: true },
    { key: 'Pin Number', value: String(num), x: numX, y: y + NUM_DY, align: isLeft ? 'RIGHT_BOTTOM' : 'LEFT_BOTTOM', vis: true },
    { key: 'Pin Type', value: type, x: pinX, y, align: 'LEFT_BOTTOM', vis: false },
  ];
  for (const a of attrs) {
    rec({ type: 'ATTR', ticket: ticket++, id: uid() }, {
      partId: PART_ID, groupId: '', locked: false, zIndex: z++, parentId: pinId,
      key: a.key, value: a.value, keyVisible: false, valueVisible: a.vis,
      x: a.x, y: a.y, rotation: 0, color: null, fillColor: null, fontFamily: null, fontSize: null,
      strikeout: null, underline: null, italic: null, fontWeight: null,
      align: a.align, version: '2.0',
    });
  }
  pinLayout.push({ num, name, type, side, x: pinX, y, nameX, numX });
}

for (const r of leftRows) emitPin(r.num, r.y, 'left');
for (const r of rightRows) emitPin(r.num, r.y, 'right');

const src = lines.join('\n') + '\n';
fs.mkdirSync(OUT_DIR, { recursive: true });
const symPath = path.join(OUT_DIR, NAME + '.esym');
fs.writeFileSync(symPath, src, 'utf8');

const meta = {
  name: NAME, partId: PART_ID, uuid: SYM_UUID,
  body: { halfWidth: HALF_W, top: bodyTop, bottom: bodyBottom, width: HALF_W * 2, height: bodyTop - bodyBottom },
  pinLength: PIN_LEN, pinX: PIN_X, pitch: PITCH, groupGap: GROUP_GAP,
  pins: pinLayout.sort((a, b) => a.num - b.num),
  numbers: pinLayout.map(p => p.num).sort((a, b) => a - b),
};
fs.writeFileSync(path.join(OUT_DIR, 'mcu-pinlayout.json'), JSON.stringify(meta, null, 1), 'utf8');

const nums = meta.numbers;
const unique = new Set(nums);
console.log('records', lines.length);
console.log('pins', pinLayout.length, 'unique numbers', unique.size, 'range', Math.min(...nums), '-', Math.max(...nums));
console.log('missing', [...Array(64)].map((_, i) => i + 1).filter(n => !unique.has(n)));
console.log('left pins', leftRows.length, 'right pins', rightRows.length);
console.log('body', bodyBottom, '..', bodyTop, 'height', bodyTop - bodyBottom);
console.log('wrote', symPath);
