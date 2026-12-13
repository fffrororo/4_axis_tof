// Minimal reader for JLC EDA Pro .esch2 (line-based JSON atoms, '||' separated, trailing '|').
// An .esch2 file is a sequence of embedded documents; each starts with a DOCHEAD atom.
// The schematic page itself is the document whose DOCHEAD.docType === 'SCH_PAGE'.
import fs from 'node:fs';

function parseAtom(line) {
  const i = line.indexOf('||');
  if (i < 0) return null;
  let head;
  try { head = JSON.parse(line.slice(0, i)); } catch { return null; }
  let body = line.slice(i + 2).trim();
  if (body.endsWith('|')) body = body.slice(0, -1);
  let b = null;
  if (body) { try { b = JSON.parse(body); } catch { b = null; } }
  return { h: head, b };
}

export function readSegments(file) {
  const text = fs.readFileSync(file, 'utf8');
  const segs = [];
  let cur = null;
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    const a = parseAtom(line);
    if (!a) continue;
    if (a.h.type === 'DOCHEAD') { cur = { head: a.b, recs: [] }; segs.push(cur); continue; }
    if (cur) cur.recs.push(a);
  }
  return segs;
}

export function readPage(file) {
  const segs = readSegments(file);
  const page = segs.find(s => s.head && s.head.docType === 'SCH_PAGE');
  if (!page) throw new Error('no SCH_PAGE document in ' + file);
  return { segs, page };
}

// index page atoms by primitive type
export function indexPage(pageRecs) {
  const by = {};
  for (const r of pageRecs) {
    const t = r.h.type;
    (by[t] = by[t] || []).push(r);
  }
  return by;
}

export const FILE = import.meta.url;
