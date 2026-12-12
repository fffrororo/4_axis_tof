// Independent netlist verification for the two JLC schematics.
// Parses Protel2 netlists exported from the board projects and checks the
// pin-to-net assignments required by the approved plan / pinmap.
import fs from 'node:fs';

const base = 'D:/4_axis_tof_ws/dsh_ws/03_hardware/jlc_schematics';

function parseNetlist(text) {
  const nets = new Map();   // net -> [ "REF-PIN" ]
  const pinToNet = new Map();
  const lines = text.split(/\r?\n/);
  let i = 0, cur = null;
  while (i < lines.length) {
    const l = lines[i];
    if (l.trim() === '(') {
      // net block
      i++;
      const name = (lines[i] || '').trim();
      cur = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ')') {
        const tok = (lines[i] || '').trim().split(/\s+/)[0];
        if (tok && tok.includes('-')) cur.push(tok);
        i++;
      }
      if (name) nets.set(name, cur);
      cur = null;
    }
    i++;
  }
  for (const [net, pins] of nets) for (const p of pins) {
    if (!pinToNet.has(p)) pinToNet.set(p, []);
    pinToNet.get(p).push(net);
  }
  return { nets, pinToNet };
}

function splitRefPin(tok) {
  const k = tok.indexOf('-');
  return [tok.slice(0, k), tok.slice(k + 1)];
}

function checkBoard(tag, text, checks) {
  const { nets, pinToNet } = parseNetlist(text);
  const results = [];
  let fail = 0;
  for (const c of checks) {
    const members = (nets.get(c.net) || []).slice();
    const missing = (c.must || []).filter(p => !members.includes(p));
    const forbidden = (c.mustNot || []).filter(p => members.includes(p));
    const ok = missing.length === 0 && forbidden.length === 0;
    if (!ok) fail++;
    results.push({ net: c.net, ok, count: members.length, missing, forbidden, members, note: c.note || '' });
  }
  // structural checks
  const multi = [...pinToNet.entries()].filter(([, v]) => v.length > 1);
  const single = [...nets.entries()].filter(([, v]) => v.length === 1).map(([n, v]) => n + '(' + v[0] + ')');
  const netCount = nets.size;
  const pinCount = [...nets.values()].reduce((a, v) => a + v.length, 0);
  const comps = new Set();
  for (const v of nets.values()) for (const p of v) comps.add(splitRefPin(p)[0]);
  return { tag, netCount, pinCount, comps: [...comps].sort(), multi, single, results, fail };
}

const pdbChecks = [
  { net: 'VBAT_RAW', must: ['J1-1', 'F1-1'], note: 'XT30 → 25A 保险' },
  { net: 'VIN_F', must: ['F1-2', 'Q1-1', 'Q1-2', 'Q1-3'], note: '保险后 → PMOS 源极' },
  { net: 'PROT', must: ['Q1-6', 'Q1-7', 'Q1-8', 'D1-1', 'R2-1', 'U1-10', 'TP2-1'], mustNot: ['D1-2'], note: '反接保护后 + TVS 阴极 + 分流 + INA226 VIN+' },
  { net: 'VBAT', must: ['R2-2', 'U1-8', 'U1-9', 'U2-4', 'U2-5', 'U2-6', 'R3-1', 'J5-1', 'J8-1'], note: '分流后系统 VBAT（BUCK 输入 / ESC / 分压 / INA226 VBUS）' },
  { net: '5V', must: ['L1-2', 'C5-1', 'C6-1', 'U3-3', 'U4-3', 'R10-1', 'U1-6', 'TP8-1'], note: 'BUCK 输出 5V' },
  { net: 'FC_5V', must: ['U3-5', 'C11-1', 'J4-1', 'TP9-1'], note: 'FC 1.5A eFuse 输出' },
  { net: 'CP_5V', must: ['U4-5', 'C13-1', 'J3-1', 'TP10-1'], note: '伴飞 2.5A eFuse 输出' },
  { net: 'COMP_EN', must: ['U4-2', 'R15-1', 'J2-8', 'TP12-1'], note: '伴飞 eFuse EN，默认下拉' },
  { net: 'PDB_PG', must: ['U2-14', 'J2-7', 'TP11-1'], note: 'BUCK PWRGD → FC' },
  { net: 'VBAT_SENSE', must: ['R3-2', 'R4-1', 'C1-1', 'J2-6', 'TP7-1'], note: '75k/10k + RC' },
  { net: 'I2C_SDA', must: ['J2-3', 'R5-1', 'D2-1', 'R7-1', 'TP4-1'], mustNot: ['U1-4'], note: '连接器侧（22Ω 前）' },
  { net: 'I2C_SDA_IC', must: ['R5-2', 'U1-4'], mustNot: ['J2-3'], note: '22Ω 后到 INA226' },
  { net: 'I2C_SCL', must: ['J2-4', 'R6-1', 'D2-4', 'R8-1', 'TP5-1'], mustNot: ['U1-5'], note: '连接器侧（22Ω 前）' },
  { net: 'I2C_SCL_IC', must: ['R6-2', 'U1-5'], mustNot: ['J2-4'], note: '22Ω 后到 INA226' },
  { net: 'INA226_ALERT', must: ['U1-3', 'J2-5', 'TP6-1'], note: '开漏 ALERT' },
  { net: 'ESC_PWM1', must: ['J5-3', 'J9-1'], note: 'FC 线束 → ESC1 S' },
  { net: 'MOT1_U', must: ['J5-5'], note: 'ESC1 三相（仅在本连接器出现）' },
  { net: 'MOT4_W', must: ['J8-7'], note: 'ESC4 三相' },
  { net: 'ESC_LED1', must: ['J5-4', 'TP13-1'], note: 'ESC1 LED 测试点' }
];

const fcChecks = [
  { net: '3V3', must: ['U1-19', 'U1-32', 'U1-48', 'U1-64', 'U1-1'], mustNot: ['U1-13'], note: '4×VDD + VBAT；VDDA 不得并入' },
  { net: '3V3A', must: ['U1-13', 'U3-5', 'C11-1', 'C12-1', 'U6-8', 'U7-10'], mustNot: ['U1-19'], note: 'VDDA + 传感器 LDO 输出' },
  { net: 'GND', must: ['U1-12', 'U1-18', 'U1-63'], note: 'VSSA + VSS' },
  { net: '3V3_TOF', must: ['U4-6', 'C20-1', 'F1-1', 'F2-1', 'F3-1', 'F4-1', 'F5-1', 'F6-1', 'TP3-1'], note: 'TPS22918 输出' },
  { net: '3V3_TOF0', must: ['F1-2', 'C21-1', 'J4-1', 'R11-1', 'C28-1'], note: 'CH0 供电 + XSHUT 上拉' },
  { net: '3V3_TOF5', must: ['F6-2', 'C26-1', 'J9-1', 'R16-1', 'C33-1'], note: 'CH5 供电' },
  { net: 'I2C1_SDA', must: ['U1-59', 'U5-23', 'U7-4', 'R6-2', 'J14-3', 'D3-1', 'TP10-1'], note: 'PB7 主总线' },
  { net: 'I2C1_SCL', must: ['U1-58', 'U5-22', 'U7-2', 'R7-2', 'J14-4', 'D3-4', 'TP11-1'], note: 'PB6 主总线' },
  { net: 'I2C_CH0_SDA', must: ['U5-4', 'J4-3'], mustNot: ['J5-3'], note: 'mux SD0 → CH0' },
  { net: 'I2C_CH5_SCL', must: ['U5-16', 'J9-4'], mustNot: ['J8-4'], note: 'mux SC5 → CH5' },
  { net: 'TCA_RESET', must: ['U1-11', 'U5-3', 'R8-2'], note: 'PC3' },
  { net: 'TOF_XSHUT_F', must: ['U1-50', 'J4-5', 'R11-2'], note: 'PA15' },
  { net: 'TOF_XSHUT_D', must: ['U1-61', 'J9-5', 'R16-2'], note: 'PB8' },
  { net: 'TOF_INT_F', must: ['U1-56', 'J4-6', 'TP12-1'], note: 'PB4 (L5CX INT)' },
  { net: 'TOF_INT_B', must: ['J5-6', 'TP5-1'], mustNot: ['U1-65', 'U1-56'], note: 'L1X INT 仅测试点' },
  { net: 'INA226_ALERT', must: ['U1-52', 'J14-5', 'R9-2'], note: 'PC11 + 上拉' },
  { net: 'PDB_PG', must: ['U1-57', 'J14-7', 'R10-2'], note: 'PB5' },
  { net: 'VBAT_SENSE', must: ['U1-8', 'J14-6'], note: 'PC0' },
  { net: 'COMP_EN', must: ['U1-15', 'J13-7', 'J14-8'], note: 'PA1' },
  { net: 'HSE_IN', must: ['U1-5', 'Y1-1', 'C1-1'], note: 'PH0' },
  { net: 'HSE_OUT', must: ['U1-6', 'Y1-2', 'C2-1'], note: 'PH1' },
  { net: 'NRST', must: ['U1-7', 'R1-2', 'C3-1', 'SW1-1'], note: '复位' },
  { net: 'BOOT0', must: ['U1-60', 'R2-1', 'JP1-1'], note: 'BOOT0' },
  { net: 'SWDIO', must: ['U1-46', 'J1-2'], note: 'PA13' },
  { net: 'SWCLK', must: ['U1-49', 'J1-3'], note: 'PA14' },
  { net: 'SPI1_SCK', must: ['U1-21', 'U6-13'], note: 'PA5 → ICM SCLK' },
  { net: 'SPI1_MISO', must: ['U1-22', 'U6-1'], note: 'PA6 ← ICM SDO' },
  { net: 'SPI1_MOSI', must: ['U1-23', 'U6-14'], note: 'PA7 → ICM SDI' },
  { net: 'SPI1_NSS', must: ['U1-20', 'U6-12'], note: 'PA4 → ICM CS' },
  { net: 'SPI2_SCK', must: ['U1-34', 'U8-6'], note: 'PB13 → Flash CLK' },
  { net: 'SPI2_MISO', must: ['U1-35', 'U8-2'], note: 'PB14 ← Flash DO' },
  { net: 'SPI2_MOSI', must: ['U1-36', 'U8-5'], note: 'PB15 → Flash DI' },
  { net: 'FLASH_CS', must: ['U1-33', 'U8-1'], note: 'PB12' },
  { net: 'USB_DM', must: ['U1-44', 'J10-5', 'J10-7', 'U9-1', 'U9-6'], note: 'PA11 + ESD' },
  { net: 'USB_DP', must: ['U1-45', 'J10-6', 'J10-8', 'U9-3', 'U9-4'], note: 'PA12 + ESD' },
  { net: 'USB_VBUS_SENSE', must: ['U1-9', 'R19-2', 'R20-1', 'C39-1'], note: 'PC1 分压' },
  { net: 'UART5_TX', must: ['U1-53', 'J13-3'], note: 'PC12' },
  { net: 'UART5_RX', must: ['U1-54', 'J13-4'], note: 'PD2' },
  { net: 'TIME_SYNC', must: ['U1-30', 'J13-5'], note: 'PB11' },
  { net: 'COMP_RESET', must: ['U1-51', 'J13-6'], note: 'PC10' },
  { net: 'USART1_TX', must: ['U1-42', 'J11-2'], note: 'PA9' },
  { net: 'USART1_RX', must: ['U1-43', 'J11-3'], note: 'PA10' },
  { net: 'USART2_TX', must: ['U1-16', 'J12-3'], note: 'PA2' },
  { net: 'USART2_RX', must: ['U1-17', 'J12-2'], note: 'PA3' },
  { net: 'ESC_PWM1_MCU', must: ['U1-37', 'R21-1'], note: 'PC6' },
  { net: 'ESC_PWM4', must: ['R24-2', 'J18-1', 'TP16-1'], note: 'M4 输出' },
  { net: 'BUZZER_CTL', must: ['U1-2', 'R25-1'], note: 'PC13' },
  { net: 'WS2812_DIN', must: ['R27-2', 'LED1-4'], note: 'PA8 经 330Ω' },
  { net: 'TOF_PWR_EN', must: ['U1-10', 'U4-3', 'R5-1'], note: 'PC2' },
  { net: 'TCA_RESET', must: ['U1-11', 'U5-3'], note: 'PC3' }
];

const pdb = checkBoard('PDB', fs.readFileSync(base + '/PDB_SCHEMATIC_v1.0.net', 'utf8'), pdbChecks);
const fc = checkBoard('FC', fs.readFileSync(base + '/FC_SCHEMATIC_v1.0.net', 'utf8'), fcChecks);

const out = {
  generated: new Date().toISOString(),
  pdb: { netCount: pdb.netCount, pinCount: pdb.pinCount, compCount: pdb.comps.length, comps: pdb.comps, checks: pdb.results, fail: pdb.fail, multiNetPins: pdb.multi.length, singleNets: pdb.single },
  fc: { netCount: fc.netCount, pinCount: fc.pinCount, compCount: fc.comps.length, comps: fc.comps, checks: fc.results, fail: fc.fail, multiNetPins: fc.multi.length, singleNets: fc.single }
};
fs.writeFileSync(base + '/_cli/netlist-verify.json', JSON.stringify(out, null, 2), 'utf8');

for (const b of [pdb, fc]) {
  console.log('== ' + b.tag + ' ==  nets=' + b.netCount + ' pins=' + b.pinCount + ' comps=' + b.comps.length + ' tailFail=' + b.fail);
  for (const r of b.results) {
    if (!r.ok) console.log('  FAIL ' + r.net + ' missing=[' + r.missing + '] forbidden=[' + r.forbidden + '] got=' + r.members.join(' '));
  }
  console.log('  pinInMultipleNets=' + b.multi.length + ' singlePinNets=' + b.single.length);
  if (b.multi.length) console.log('  MULTI: ' + JSON.stringify(b.multi.slice(0, 10)));
  if (b.single.length) console.log('  SINGLE: ' + b.single.join(', '));
}
console.log('TOTAL FAIL = ' + (pdb.fail + fc.fail));
