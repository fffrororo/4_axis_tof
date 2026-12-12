// Try each eSym source variant against updateDocumentSource and report acceptance.
const out = { results: [], errors: [] };
const LIB = 'project';
const NAME = 'STM32F405RGT6_FC_ALLPINS';

const info = await eda.dmt_Project.getCurrentProjectInfo();
out.projectId = info && info.uuid;

let sym = null;
try {
  const found = await eda.lib_Symbol.search(NAME, LIB, [], undefined, 20, 1);
  sym = (found || []).find(s => s.name === NAME) || null;
} catch (e) { out.errors.push('search:' + e.message); }
if (!sym) { out.errors.push('symbol missing'); return out; }
out.symbolUuid = sym.uuid;

for (const [name, srcRaw] of Object.entries(PAYLOAD)) {
  const src = srcRaw.replace(/__UUID__/g, sym.uuid);
  let ok = null, err = null;
  try { ok = await eda.lib_Symbol.updateDocumentSource(sym.uuid, LIB, src); }
  catch (e) { err = (e && e.message) || String(e); }
  let pinCount = null, body = null;
  try {
    const g = await eda.lib_Symbol.getGeometry(sym.uuid, LIB);
    pinCount = g && g.pins ? g.pins.length : null;
    body = g && g.bodyBBox ? g.bodyBBox : null;
  } catch (e) { err = (err || '') + ' geo:' + e.message; }
  out.results.push({ name, bytes: src.length, accepted: ok, err, pinCount, body });
}
return out;
