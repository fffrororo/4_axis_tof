// Netlist assertions for the v1.1 schematics.
// Usage: node assert-net.mjs <board:fc|pdb> <v1.1 .net> <v1.0 baseline .net> [--json out.json]
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const [, , board, netV11, netV10, jsonFlag, jsonOut] = process.argv;

function parse(file) {
  const out = path.join('dsh_ws/03_hardware/jlc_schematics/_cli/evidence', `_parsed_${path.basename(file)}.json`);
  execFileSync(process.execPath, ['dsh_ws/03_hardware/jlc_schematics/_cli/parse-net.mjs', file, '--json', out], { stdio: 'ignore' });
  return JSON.parse(fs.readFileSync(out, 'utf8'));
}

const A = parse(netV10);
const B = parse(netV11);
const pinNet = (net) => net.pins;
const netOfPin = (data, pin) => {
  const hits = data.nets.filter(n => n.pins.includes(pin)).map(n => n.name);
  return hits.length ? hits : [];
};

const results = [];
function check(id, desc, pass, detail) { results.push({ id, desc, pass, detail }); }

// ---------- AC-001: MCU has all 64 pins ----------
const MCU_POWER = { '1': '3V3', '13': '3V3A', '19': '3V3', '32': '3V3', '48': '3V3', '64': '3V3', '12': 'GND', '18': 'GND', '63': 'GND' };
const mcuPins = new Set();
for (const n of B.nets) for (const p of n.pins) {
  const m = p.match(/^U1-(\d+)$/);
  if (m) mcuPins.add(m[1]);
}
if (board === 'fc') {
  const NC_PINS = ['3', '4', '14', '28', '55', '62'];
  const missing = [...Array(64)].map((_, i) => String(i + 1)).filter(n => !mcuPins.has(n));
  const ncMissing = missing.filter(n => NC_PINS.includes(n));
  check('AC-001.1', 'U1 total 64 pins = connected in netlist + explicit No-Connect', missing.length === ncMissing.length,
    { connected: mcuPins.size, noConnect: ncMissing, total: mcuPins.size + ncMissing.length, expectedNc: NC_PINS });
  check('AC-001.2', 'U1 pins 1..64 each appear exactly once (connected or No-Connect)', [...new Set([...mcuPins, ...ncMissing])].length === 64,
    { distinctTotal: new Set([...mcuPins, ...ncMissing]).size, missing: [...Array(64)].map((_, i) => String(i + 1)).filter(n => !mcuPins.has(n) && !ncMissing.includes(n)) });

  // ---------- AC-002: 9 power pins on correct nets ----------
  const powerDetail = {};
  let powerOk = true;
  for (const [pin, want] of Object.entries(MCU_POWER)) {
    const got = netOfPin(B, `U1-${pin}`);
    powerDetail[pin] = { want, got };
    if (!got.includes(want)) powerOk = false;
  }
  check('AC-002.1', 'U1 power pins on the correct nets (3V3 / 3V3A / GND)', powerOk, powerDetail);
  const dupes = [...mcuPins].filter(p => netOfPin(B, `U1-${p}`).length > 1);
  check('AC-002.2', 'No U1 pin belongs to more than one net', dupes.length === 0, { offending: dupes });
}

// ---------- AC-003: electrical content preserved vs v1.0 ----------
const mapA = new Map(A.nets.map(n => [n.name, new Set(n.pins)]));
const mapB = new Map(B.nets.map(n => [n.name, new Set(n.pins)]));
const allowedAdds = new Set(['3V3', '3V3A', 'GND']);
const diffs = [];
for (const [name, pinsA] of mapA) {
  const pinsB = mapB.get(name);
  if (!pinsB) { diffs.push({ net: name, issue: 'missing in v1.1' }); continue; }
  const added = [...pinsB].filter(p => !pinsA.has(p));
  const removed = [...pinsA].filter(p => !pinsB.has(p));
  if (removed.length) diffs.push({ net: name, issue: 'pins removed', removed });
  const unexpected = added.filter(p => !(allowedAdds.has(name) && /^U1-(\d+)$/.test(p)));
  if (unexpected.length) diffs.push({ net: name, issue: 'unexpected pins added', added: unexpected });
}
for (const name of mapB.keys()) if (!mapA.has(name)) diffs.push({ net: name, issue: 'new net in v1.1' });
check('AC-003.1', 'Every v1.0 net still exists with no pins removed', !diffs.some(d => d.issue === 'missing in v1.1' || d.issue === 'pins removed'), diffs.filter(d => d.issue === 'missing in v1.1' || d.issue === 'pins removed'));
check('AC-003.2', 'Only U1 power pins were added (to 3V3 / 3V3A / GND)', !diffs.some(d => d.issue === 'unexpected pins added'), diffs.filter(d => d.issue === 'unexpected pins added'));

// ---------- AC-006: key interfaces present ----------
if (board === 'pdb') {
  const need = {
    'VBAT_RAW': ['J1'], 'VIN_F': ['F1'], 'PROT': ['R2'], 'VBAT': ['R2'],
    'INA226_ALERT': ['U1'], 'I2C_SDA': ['J2'], 'I2C_SCL': ['J2'], 'PDB_PG': ['J2'], 'COMP_EN': ['J2'],
    'FC_5V': ['U3', 'J4'], 'CP_5V': ['U4', 'J3'], '5V': ['L1', 'U3'],
    'ESC_PWM1': ['J5', 'J9'], 'ESC_PWM2': ['J6', 'J10'], 'ESC_PWM3': ['J7', 'J11'], 'ESC_PWM4': ['J8', 'J12'],
  };
  for (const [net, comps] of Object.entries(need)) {
    const n = mapB.get(net);
    const ok = !!n && comps.every(c => [...n].some(p => p.startsWith(c + '-')));
    check('AC-006.' + net, `net ${net} connects ${comps.join(' + ')}`, ok, n ? [...n] : null);
  }
  // 8-pin mapping
  const j2 = {};
  for (const [name, pins] of mapB) for (const p of pins) { const m = p.match(/^J2-(\d+)$/); if (m) j2[m[1]] = name; }
  const want8 = { '1': 'GND', '2': 'GND', '3': 'I2C_SDA', '4': 'I2C_SCL', '5': 'INA226_ALERT', '6': 'VBAT_SENSE', '7': 'PDB_PG', '8': 'COMP_EN' };
  check('AC-006.8pin', 'PDB→FC J2 8-pin mapping matches the frozen definition',
    Object.entries(want8).every(([k, v]) => j2[k] === v), { got: j2, want: want8 });
} else {
  const need = {
    'I2C1_SCL': ['U1', 'U5'], 'I2C1_SDA': ['U1', 'U5'], 'TCA_RESET': ['U1', 'U5'],
    'USB_DM': ['U1', 'U9'], 'USB_DP': ['U1', 'U9'], 'SWDIO': ['U1'], 'SWCLK': ['U1'],
    'SPI1_SCK': ['U1', 'U6'], 'SPI1_MISO': ['U1', 'U6'], 'SPI1_MOSI': ['U1', 'U6'], 'SPI1_NSS': ['U1', 'U6'],
    'SPI2_SCK': ['U1', 'U8'], 'SPI2_MISO': ['U1', 'U8'], 'SPI2_MOSI': ['U1', 'U8'], 'FLASH_CS': ['U1', 'U8'],
    'USART1_TX': ['U1'], 'USART1_RX': ['U1'], 'USART2_TX': ['U1'], 'USART2_RX': ['U1'],
    'UART5_TX': ['U1'], 'UART5_RX': ['U1'],
    'ESC_PWM1_MCU': ['U1'], 'ESC_PWM2_MCU': ['U1'], 'ESC_PWM3_MCU': ['U1'], 'ESC_PWM4_MCU': ['U1'],
    'TOF_XSHUT_F': ['U1'], 'TOF_XSHUT_B': ['U1'], 'TOF_XSHUT_L': ['U1'], 'TOF_XSHUT_R': ['U1'], 'TOF_XSHUT_U': ['U1'], 'TOF_XSHUT_D': ['U1'],
    'TOF_INT_F': ['U1'], 'PDB_PG': ['U1'], 'COMP_EN': ['U1'], 'INA226_ALERT': ['U1'], 'VBAT_SENSE': ['U1'],
    'HSE_IN': ['U1', 'Y1'], 'HSE_OUT': ['U1', 'Y1'], 'NRST': ['U1', 'R1'], 'BOOT0': ['U1', 'R2'],
    'VCAP1': ['U1', 'C4'], 'VCAP2': ['U1', 'C5'],
  };
  for (const [net, comps] of Object.entries(need)) {
    const n = mapB.get(net);
    const ok = !!n && comps.every(c => [...n].some(p => p.startsWith(c + '-')));
    check('AC-006.' + net, `net ${net} connects ${comps.join(' + ')}`, ok, n ? [...n] : null);
  }
  // six ToF channels present
  const ch = [0, 1, 2, 3, 4, 5];
  const chOk = ch.every(i => mapB.has('I2C_CH' + i + '_SDA') && mapB.has('I2C_CH' + i + '_SCL') && mapB.has('3V3_TOF' + i));
  check('AC-006.tof', 'six ToF channels have SDA/SCL/3V3_TOF nets', chOk,
    { missing: ch.filter(i => !(mapB.has('I2C_CH' + i + '_SDA') && mapB.has('I2C_CH' + i + '_SCL') && mapB.has('3V3_TOF' + i))) });
  const xshut = ['F', 'B', 'L', 'R', 'U', 'D'].filter(s => mapB.has('TOF_XSHUT_' + s));
  check('AC-006.xshut', 'six ToF XSHUT nets present', xshut.length === 6, { found: xshut });
}

// ---------- summary ----------
const failed = results.filter(r => !r.pass);
const summary = { board, checks: results.length, passed: results.length - failed.length, failed: failed.length, generatedAt: new Date().toISOString() };
if (jsonFlag === '--json' && jsonOut) fs.writeFileSync(jsonOut, JSON.stringify({ summary, results }, null, 1), 'utf8');
console.log(`board=${board} checks=${summary.checks} passed=${summary.passed} failed=${summary.failed}`);
for (const r of results) console.log(`${r.pass ? 'PASS' : 'FAIL'} ${r.id} ${r.desc}${r.pass ? '' : ' :: ' + JSON.stringify(r.detail)}`);
process.exit(failed.length ? 1 : 0);




