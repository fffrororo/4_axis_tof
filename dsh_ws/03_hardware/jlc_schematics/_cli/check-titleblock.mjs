// Measure page text that lands inside the drawing frame's title block.
// The frame is an embedded SYMBOL document in the .esch2; its title block is a TABLE atom
// whose rect is startX/startY + sum(colSizes)/sum(rowSizes). Page TEXT and visible ATTR
// (designator / value / net label) boxes are computed with the same model as check-overlap.
// Usage: node _cli/check-titleblock.mjs <page.esch2...> [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
import { readSegments } from './lib/esch2.mjs';

const CH_W = 0.55, DEF_SIZE = 10;
const args = process.argv.slice(2);
const jsonIdx = args.indexOf('--json');
const outJson = jsonIdx >= 0 ? args[jsonIdx + 1] : null;
const files = args.filter((a, i) => !a.startsWith('--') && (jsonIdx < 0 || i !== jsonIdx + 1));

function textWidth(s, size) {
  let w = 0;
  for (const ch of String(s)) {
    const c = ch.codePointAt(0);
    w += (c >= 0x2e80 && c <= 0x9fff) || (c >= 0xff00 && c <= 0xffef) ? 1.0 * size : CH_W * size;
  }
  return w;
}
function box(body, kind) {
  if (!Number.isFinite(body.x) || !Number.isFinite(body.y)) return null;
  const size = body.fontSize || DEF_SIZE;
  const text = String(body.value ?? body.text ?? '');
  if (!text) return null;
  const w = textWidth(text, size), h = size;
  const align = body.align || 'LEFT_BOTTOM';
  let x0 = body.x, y0 = body.y;
  if (align.startsWith('RIGHT')) x0 = body.x - w;
  else if (align.startsWith('CENTER')) x0 = body.x - w / 2;
  let y1;
  if (align.endsWith('BOTTOM')) y1 = y0 + h;
  else if (align.endsWith('TOP')) { y0 = y0 - h; y1 = y0 + h; }
  else { y0 = y0 - h / 2; y1 = y0 + h / 2; }
  return { x0, x1: x0 + w, y0, y1, text, kind };
}

const report = { files: [], total: 0 };
for (const f of files) {
  const segs = readSegments(f);
  // title block from the frame symbol (the segment that carries a TABLE)
  let tb = null, frame = null;
  for (const s of segs) {
    for (const r of s.recs) {
      if (r.h.type !== 'TABLE' || !r.b) continue;
      const w = (r.b.colSizes || []).reduce((a, c) => a + c, 0);
      const h = (r.b.rowSizes || []).reduce((a, c) => a + c, 0);
      if (!w || !h) continue;
      tb = { x0: r.b.startX, x1: r.b.startX + w, y0: r.b.startY, y1: r.b.startY + h };
      frame = s.head && s.head.title;
      break;
    }
    if (tb) break;
  }
  const pageSeg = segs.find(s => s.head && s.head.docType === 'SCH_PAGE');
  const hits = [];
  if (tb && pageSeg) {
    for (const r of pageSeg.recs) {
      let b = null;
      if (r.h.type === 'TEXT') b = box({ ...r.b, text: r.b.value }, 'TEXT');
      else if (r.h.type === 'ATTR' && r.b && r.b.valueVisible) b = box({ ...r.b, text: r.b.value }, 'ATTR:' + r.b.key);
      if (!b) continue;
      const ix = Math.min(b.x1, tb.x1) - Math.max(b.x0, tb.x0);
      const iy = Math.min(b.y1, tb.y1) - Math.max(b.y0, tb.y0);
      if (ix > 0 && iy > 0) hits.push({ text: b.text, kind: b.kind, box: [b.x0, b.y0, b.x1, b.y1].map(n => Number(n.toFixed(1))) });
    }
  }
  report.files.push({ file: path.basename(f), frame, titleBlock: tb, hits: hits.length, items: hits.slice(0, 12) });
  report.total += hits.length;
  console.log(`${path.basename(f)}: titleBlock=${tb ? `[${tb.x0},${tb.y0},${tb.x1},${tb.y1}]` : 'none'} hits=${hits.length}`);
  for (const h of hits.slice(0, 5)) console.log(`   "${h.text}" (${h.kind}) @${JSON.stringify(h.box)}`);
}
if (outJson) fs.writeFileSync(outJson, JSON.stringify(report, null, 1), 'utf8');
console.log('TOTAL title-block hits', report.total);
