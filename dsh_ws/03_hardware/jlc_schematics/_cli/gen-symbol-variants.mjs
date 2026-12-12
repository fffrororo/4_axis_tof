// Emit progressively larger eSym source variants to bisect what updateDocumentSource accepts.
import fs from 'node:fs';

const OUT = process.argv[2] || 'dsh_ws/03_hardware/jlc_schematics/_cli/evidence';
const full = fs.readFileSync(OUT + '/STM32F405RGT6_FC_ALLPINS.esym', 'utf8').split('\n').filter(l => l.trim());
const now = Date.now();
const head = `{"type":"DOCHEAD","ticket":1}||{"docType":"SYMBOL","uuid":"__UUID__","updateTime":${now},"version":"${now}","editVersion":"4.1.128","user":{}}|`;
const meta = `{"type":"META","ticket":2,"id":"META"}||{"title":"STM32F405RGT6_FC_ALLPINS","description":"all-pins MCU symbol","tags":[],"docType":2,"source":""}|`;

// classify the full source lines
const kinds = full.map(l => {
  const h = JSON.parse(l.slice(0, l.indexOf('||')));
  return { l, type: h.type, head: h };
});
const canvas = kinds.find(k => k.type === 'CANVAS').l;
const part = kinds.find(k => k.type === 'PART').l;
const rect = kinds.find(k => k.type === 'RECT').l;
const symAttrs = kinds.filter(k => k.type === 'ATTR').slice(0, 2).map(k => k.l);
const pinGroup = [];
{
  const lines = kinds.filter(k => ['PIN', 'ATTR'].includes(k.type)).map(k => k.l);
  // take the first PIN and the 3 following ATTRs
  const pinIdx = lines.findIndex(l => l.includes('"type":"PIN"'));
  pinGroup.push(...lines.slice(pinIdx, pinIdx + 4));
}

const V = {
  V1_minimal: [head, meta],
  V2_part: [head, meta, canvas, part, ...symAttrs, rect],
  V3_onePin: [head, meta, canvas, part, ...symAttrs, rect, ...pinGroup],
  V4_full: [head, meta, canvas, part, ...symAttrs, rect, ...full.filter(l => {
    const t = JSON.parse(l.slice(0, l.indexOf('||'))).type;
    return ['PIN', 'ATTR'].includes(t) && !symAttrs.includes(l);
  })],
};

const out = {};
for (const [k, arr] of Object.entries(V)) out[k] = arr.join('\n') + '\n';
fs.writeFileSync(OUT + '/symbol-variants.json', JSON.stringify(out), 'utf8');
for (const [k, v] of Object.entries(out)) console.log(k, v.length, 'records', v.split('\n').filter(Boolean).length);
