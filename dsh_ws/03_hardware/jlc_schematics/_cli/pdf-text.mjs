// Extract text runs with positions from a JLC EDA schematic PDF.
// Usage: node pdf-text.mjs <file.pdf> [--json out.json]
import fs from 'node:fs';
import zlib from 'node:zlib';

const file = process.argv[2];
const jsonIdx = process.argv.indexOf('--json');
const outJson = jsonIdx > 0 ? process.argv[jsonIdx + 1] : null;

const buf = fs.readFileSync(file);
const latin = buf.toString('latin1');

// --- split objects ---
const objs = new Map();
const objRe = /(\d+)\s+(\d+)\s+obj\b/g;
let m;
const starts = [];
while ((m = objRe.exec(latin))) starts.push({ num: +m[1], idx: m.index, hdrEnd: objRe.lastIndex });
for (let i = 0; i < starts.length; i++) {
  const s = starts[i];
  const end = i + 1 < starts.length ? starts[i + 1].idx : latin.length;
  objs.set(s.num, { start: s.hdrEnd, end });
}

function objBody(num) {
  const o = objs.get(num);
  if (!o) return null;
  return latin.slice(o.start, o.end);
}

function streamOf(num) {
  const body = objBody(num);
  if (!body) return null;
  const sIdx = body.indexOf('stream');
  if (sIdx < 0) return null;
  let dataStart = sIdx + 6;
  if (body[dataStart] === '\r') dataStart++;
  if (body[dataStart] === '\n') dataStart++;
  const eIdx = body.indexOf('endstream', dataStart);
  if (eIdx < 0) return null;
  let raw = buf.subarray(startOf(num) + dataStart, startOf(num) + eIdx);
  const dict = body.slice(0, sIdx);
  if (/FlateDecode/.test(dict)) {
    try { raw = zlib.inflateSync(raw); } catch (e) { try { raw = zlib.inflateRawSync(raw); } catch { return null; } }
  }
  return { dict, data: raw.toString('latin1') };
}
function startOf(num) { const o = objs.get(num); return o ? o.start : 0; }

// find pages: objects with /Type /Page
const pages = [];
for (const [num] of objs) {
  const b = objBody(num) || '';
  if (/\/Type\s*\/Page[^s]/.test(b)) {
    const cm = b.match(/\/Contents\s+(\d+)\s+\d+\s+R/);
    const mb = b.match(/\/MediaBox\s*\[([^\]]+)\]/);
    pages.push({ num, contents: cm ? +cm[1] : null, mediaBox: mb ? mb[1].trim().split(/\s+/).map(Number) : null });
  }
}
pages.sort((a, b) => a.num - b.num);

// font widths: parse /Widths arrays keyed by font resource name is complex; use size-based estimate.
function parseContent(txt) {
  const runs = [];
  const lines = txt.split(/\r?\n/);
  let tm = [1, 0, 0, 1, 0, 0];
  let tlm = [1, 0, 0, 1, 0, 0];
  let fontSize = 10;
  let leading = 0;
  let curScale = 1;
  const stack = [];
  const nums = [];
  function mul(a, b) {
    return [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3],
      a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3],
      a[4] * b[0] + a[5] * b[2] + b[4], a[4] * b[1] + a[5] * b[3] + b[5]];
  }
  function strsIn(st) { return st.filter(x => typeof x === 'string' && x !== '[' && x !== ']' && x !== 'ARRAY'); }
  function emit(s) {
    if (!s) return;
    runs.push({ x: tm[4], y: tm[5], size: fontSize * Math.hypot(tm[2], tm[3]), text: s, scale: Math.hypot(tm[0], tm[1]) });
  }
  const tokRe = /\((?:[^()\\]|\\.)*\)|<[0-9A-Fa-f\s]*>|\[|\]|\/[^\s/\[\]()<>]+|[-+]?\d*\.?\d+|[A-Za-z'"*]+/g;
  let t;
  while ((t = tokRe.exec(txt))) {
    const tok = t[0];
    if (/^[-+]?\d*\.?\d+$/.test(tok)) { nums.push(parseFloat(tok)); continue; }
    if (tok === '[') { stack.push('ARRAY'); continue; }
    if (tok === ']') { stack.push('ARRAY'); continue; }
    if (tok === ')' ) continue;
    // string literal
    const isStr = tok.startsWith('(');
    if (isStr) {
      const raw = tok.slice(1, -1).replace(/\\([()\\])/g, '$1').replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\t/g, '\t');
      stack.push(raw);
      continue;
    }
    switch (tok) {
      case 'BT': tm = [1, 0, 0, 1, 0, 0]; tlm = [1, 0, 0, 1, 0, 0]; nums.length = 0; break;
      case 'ET': nums.length = 0; stack.length = 0; break;
      case 'Tf': fontSize = nums[nums.length - 1]; nums.length = 0; break;
      case 'TL': leading = nums[nums.length - 1]; nums.length = 0; break;
      case 'Td': {
        const tx = nums[nums.length - 2], ty = nums[nums.length - 1];
        tlm = mul([1, 0, 0, 1, tx, ty], tlm); tm = tlm.slice(); nums.length = 0; break;
      }
      case 'TD': {
        const tx = nums[nums.length - 2], ty = nums[nums.length - 1];
        leading = -ty; tlm = mul([1, 0, 0, 1, tx, ty], tlm); tm = tlm.slice(); nums.length = 0; break;
      }
      case 'Tm': {
        const a = nums.slice(-6); if (a.length === 6) { tlm = a.slice(); tm = a.slice(); } nums.length = 0; break;
      }
      case 'T*': tlm = mul([1, 0, 0, 1, 0, -leading], tlm); tm = tlm.slice(); nums.length = 0; break;
      case 'Tj': { const s = strsIn(stack).pop(); emit(s); nums.length = 0; break; }
      case 'TJ': { emit(strsIn(stack).join('')); nums.length = 0; break; }
      case "'": { tlm = mul([1, 0, 0, 1, 0, -leading], tlm); tm = tlm.slice(); emit(strsIn(stack).pop()); nums.length = 0; break; }
      case '"': { tlm = mul([1, 0, 0, 1, 0, -leading], tlm); tm = tlm.slice(); emit(strsIn(stack).pop()); nums.length = 0; break; }
      case 'cm': { const a = nums.slice(-6); if (a.length === 6 && stack.length && stack[0] === '[') { } nums.length = 0; break; }
      default: nums.length = 0; break;
    }
  }
  return runs;
}

const result = { file, pageCount: pages.length, pages: [] };
for (let i = 0; i < pages.length; i++) {
  const p = pages[i];
  if (!p.contents) { result.pages.push({ page: i + 1, runs: [] }); continue; }
  const st = streamOf(p.contents);
  const runs = st ? parseContent(st.data) : [];
  result.pages.push({ page: i + 1, mediaBox: p.mediaBox, runCount: runs.length, runs });
}
if (outJson) fs.writeFileSync(outJson, JSON.stringify(result, null, 1), 'utf8');
console.log('pages:', result.pageCount);
for (const p of result.pages) {
  console.log('page', p.page, 'runs', p.runCount, 'mediaBox', JSON.stringify(p.mediaBox));
  for (const r of (p.runs || []).slice(0, 8)) console.log('   ', JSON.stringify(r));
}
