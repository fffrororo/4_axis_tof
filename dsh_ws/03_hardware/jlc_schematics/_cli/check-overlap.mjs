// Geometric text-overlap checker for JLC EDA .esch2 pages.
// Models every visible text run (TEXT, Designator/Value/other ATTR, NET label) as a box
// and reports intersecting pairs. Calibrated on the 3200 px renders (see README notes).
// Usage: node check-overlap.mjs <page.esch2> [more pages...] [--json out.json]
import fs from 'node:fs';
import path from 'node:path';

const CH_W = 0.55;   // average glyph advance, in units per unit of font size
const DEF_SIZE = 10; // default schematic text size in units (0.01 inch)

const args = process.argv.slice(2);
const jsonIdx = args.indexOf('--json');
const outJson = jsonIdx >= 0 ? args[jsonIdx + 1] : null;
const files = args.filter((a, i) => !a.startsWith('--') && (jsonIdx < 0 || i !== jsonIdx + 1));

function parse(file) {
  const recs = [];
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const i = line.indexOf('||');
    if (i < 0) continue;
    const h = JSON.parse(line.slice(0, i));
    let b = null;
    try { b = JSON.parse(line.slice(i + 2).replace(/\|$/, '')); } catch { b = null; }
    recs.push({ h, b });
  }
  return recs;
}

function textWidth(s, size) {
  // width in units; CJK glyphs are ~1 em, latin ~0.55 em
  let w = 0;
  for (const ch of String(s)) {
    const code = ch.codePointAt(0);
    w += (code >= 0x2e80 && code <= 0x9fff) || (code >= 0xff00 && code <= 0xffef) ? 1.0 * size : CH_W * size;
  }
  return w;
}

function box(r, body) {
  if (!Number.isFinite(body.x) || !Number.isFinite(body.y)) return null; // auto-placed, unknown position
  const size = body.fontSize || DEF_SIZE;
  const text = String(body.value ?? body.text ?? '');
  if (!text) return null;
  const w = textWidth(text, size);
  const h = size;
  const align = body.align || 'LEFT_BOTTOM';
  let x0 = body.x, y0 = body.y, y1;
  // rotation 90 => vertical text (net labels on vertical wires)
  const rot = ((body.rotation || 0) % 360 + 360) % 360;
  if (rot === 90 || rot === 270) {
    // treat as a vertical column of the same extent
    return { x0, x1: x0 + h, y0: y0 - w, y1: y0, rot, text, kind: r };
  }
  if (rot === 180) return { x0: x0 - w, x1: x0, y0, y1: y0 + h, rot, text, kind: r };
  // rotation 0
  if (align.startsWith('LEFT')) { /* x is left edge */ }
  else if (align.startsWith('RIGHT')) { x0 = x0 - w; }
  else if (align.startsWith('CENTER')) { x0 = x0 - w / 2; }
  // vertical: BOTTOM => text sits above y; TOP => below; MIDDLE => centered
  if (align.endsWith('BOTTOM')) { y0 = y0; y1 = y0 + h; }
  else if (align.endsWith('TOP')) { y0 = y0 - h; y1 = y0; }
  else { y0 = y0 - h / 2; y1 = y0 + h / 2; }
  return { x0, x1: x0 + w, y0, y1, rot, text };
}

function collect(file) {
  const recs = [];
  let inPage = false;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const i = line.indexOf('||');
    if (i < 0) continue;
    const h = JSON.parse(line.slice(0, i));
    if (h.type === 'DOCHEAD') {
      let dt = '';
      try { dt = JSON.parse(line.slice(i + 2).replace(/\|$/, '')).docType || ''; } catch { }
      inPage = dt === 'SCH_PAGE';
      continue;
    }
    if (!inPage) continue; // embedded SYMBOL / FOOTPRINT / DEVICE documents are not page content
    let b = null;
    try { b = JSON.parse(line.slice(i + 2).replace(/\|$/, '')); } catch { b = null; }
    recs.push({ h, b });
  }
  const items = [];
  for (const r of recs) {
    if (!r.b) continue;
    if (r.h.type === 'TEXT') {
      const b = box(r.h.type, { ...r.b, x: r.b.x, y: r.b.y, align: r.b.align || 'LEFT_BOTTOM' });
      if (b) { b.source = 'TEXT'; b.owner = null; items.push(b); }
    } else if (r.h.type === 'ATTR' && r.b.valueVisible) {
      const b = box(r.h.type, r.b);
      if (b) { b.source = 'ATTR:' + r.b.key; b.owner = r.b.parentId; b.ownerId = r.h.id; items.push(b); }
    }
  }
  return { recs, items };
}

function overlap(a, b) {
  const ix = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0);
  const iy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
  if (ix <= 0 || iy <= 0) return 0;
  return ix * iy;
}

const report = { files: [], total: 0, titleBlockHits: 0 };
for (const f of files) {
  const { recs, items } = collect(f);
  // The drawing frame's title block lives in the page document as a TABLE atom; text that
  // lands inside it is a cosmetic defect (the frame is drawn on top of / under it).
  let tb = null;
  for (const r of recs) {
    if (r.h.type !== 'TABLE' || !r.b) continue;
    const w = (r.b.colSizes || []).reduce((a, c) => a + c, 0);
    const h = (r.b.rowSizes || []).reduce((a, c) => a + c, 0);
    if (!w || !h) continue;
    tb = { x0: r.b.startX, x1: r.b.startX + w, y0: r.b.startY, y1: r.b.startY + h };
    break;
  }
  const hits = [];
  const tbHits = [];
  for (let i = 0; i < items.length; i++) {
    if (tb) {
      const a = items[i];
      const ix = Math.min(a.x1, tb.x1) - Math.max(a.x0, tb.x0);
      const iy = Math.min(a.y1, tb.y1) - Math.max(a.y0, tb.y0);
      if (ix > 0 && iy > 0) {
        const area = (a.x1 - a.x0) * (a.y1 - a.y0);
        if (ix * iy / area >= 0.12) tbHits.push({ text: a.text, src: a.source, box: [a.x0, a.y0, a.x1, a.y1].map(n => Number(n.toFixed(1))) });
      }
    }
    for (let j = i + 1; j < items.length; j++) {
      // ignore self-pairs (same owner = same pin's name/number)
      const o = overlap(items[i], items[j]);
      if (o > 0) {
        // skip tiny touches (< 12% of the smaller box) to avoid false positives on kerning
        const ai = (items[i].x1 - items[i].x0) * (items[i].y1 - items[i].y0);
        const aj = (items[j].x1 - items[j].x0) * (items[j].y1 - items[j].y0);
        const ratio = o / Math.min(ai, aj);
        if (ratio < 0.12) continue;
        hits.push({
          ratio: Number(ratio.toFixed(2)),
          a: { text: items[i].text, src: items[i].source, box: [items[i].x0, items[i].y0, items[i].x1, items[i].y1].map(n => Number(n.toFixed(1))) },
          b: { text: items[j].text, src: items[j].source, box: [items[j].x0, items[j].y0, items[j].x1, items[j].y1].map(n => Number(n.toFixed(1))) },
        });
      }
    }
  }
  const rec = { file: path.basename(f), texts: items.length, overlaps: hits.length, hits: hits.slice(0, 60), titleBlock: tb, titleBlockHits: tbHits.length, titleBlockItems: tbHits.slice(0, 20) };
  report.files.push(rec);
  report.total += hits.length;
  report.titleBlockHits += tbHits.length;
  console.log(`${path.basename(f)}: texts=${items.length} overlaps=${hits.length} titleBlockHits=${tbHits.length}`);
  for (const h of hits.slice(0, 12)) {
    console.log(`   [${h.ratio}] "${h.a.text}" (${h.a.src}) x "${h.b.text}" (${h.b.src})  @${JSON.stringify(h.a.box)} / ${JSON.stringify(h.b.box)}`);
  }
  for (const h of tbHits.slice(0, 4)) console.log(`   TB "${h.text}" (${h.src}) @${JSON.stringify(h.box)}`);
}
if (outJson) fs.writeFileSync(outJson, JSON.stringify(report, null, 1), 'utf8');
console.log('TOTAL overlaps', report.total, 'titleBlockHits', report.titleBlockHits);
