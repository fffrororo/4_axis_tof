// Diagnose library write APIs: full error detail + alternative entry points.
const out = { probes: [] };
const LIB = 'project';
const NAME = 'STM32F405RGT6_FC_ALLPINS';

function detail(e) {
  if (e == null) return { kind: String(e) };
  const d = { kind: typeof e, ctor: e.constructor && e.constructor.name, message: e.message, code: e.code, name: e.name };
  try { d.tags = []; for (const k in e) d.tags.push(k); } catch { }
  try { d.json = JSON.stringify(e, Object.getOwnPropertyNames(e)); } catch (x) { d.json = 'unserializable:' + x.message; }
  try { d.str = String(e); } catch { }
  return d;
}
async function probe(label, fn) {
  const rec = { label };
  try { rec.value = await fn(); rec.ok = true; } catch (e) { rec.ok = false; rec.error = detail(e); }
  out.probes.push(rec);
  return rec.value;
}

const found = await probe('search', () => eda.lib_Symbol.search(NAME, LIB, [], undefined, 20, 1));
const sym = (found || []).find(s => s.name === NAME);
out.symbolUuid = sym && sym.uuid;
if (sym) {
  await probe('openInEditor', () => eda.lib_Symbol.openInEditor(sym.uuid, LIB));
  await probe('openInEditor_rev', () => eda.lib_Symbol.openInEditor(LIB, sym.uuid));
  await probe('get', () => eda.lib_Symbol.get(sym.uuid, LIB));
  const cur = await probe('getDocumentSource', () => eda.lib_Symbol.getDocumentSource(sym.uuid, LIB));
  out.currentSourceLength = typeof cur === 'string' ? cur.length : null;
  out.currentSource = typeof cur === 'string' ? cur.slice(0, 300) : null;
  if (typeof cur === 'string' && cur.length) {
    await probe('roundTripWrite', () => eda.lib_Symbol.updateDocumentSource(sym.uuid, LIB, cur));
  }
  await probe('modify', () => eda.lib_Symbol.modify(sym.uuid, LIB, { description: 'probe write' }));
  await probe('getGeometry', () => eda.lib_Symbol.getGeometry(sym.uuid, LIB));
}
// is the system library writable at all (expect false)?
await probe('updateSystem', () => eda.lib_Symbol.updateDocumentSource('d9ee25e2d5114abe8890511ef4d452f2', '0819f05c4eef4c71ace90d822a990e87', 'x'));
// project library identity
await probe('projectLibUuid', () => eda.lib_LibrariesList.getProjectLibraryUuid());
return out;
