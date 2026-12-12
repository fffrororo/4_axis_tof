// Test: copy the system symbol into the project library, then round-trip its source.
const out = { probes: [] };
const SYM = 'd9ee25e2d5114abe8890511ef4d452f2';
const SYSLIB = '0819f05c4eef4c71ace90d822a990e87';
const NAME = 'STM32F405RGT6_FC_ALLPINS_COPY';

async function probe(label, fn) {
  const r = { label };
  try { r.value = await fn(); r.ok = true; } catch (e) { r.ok = false; r.error = (e && e.message) || String(e); }
  out.probes.push(r);
  return r.value;
}
const libs = await probe('allLibs', () => eda.lib_LibrariesList.getAllLibrariesList());
out.libs = libs;
const proj = await probe('projLib', () => eda.lib_LibrariesList.getProjectLibraryUuid());
out.projectLib = proj;

let copied = await probe('copy', () => eda.lib_Symbol.copy(SYM, SYSLIB, proj, [], NAME));
out.copied = copied;
if (!copied) {
  const found = await probe('searchCopy', () => eda.lib_Symbol.search(NAME, proj, [], undefined, 20, 1));
  copied = (found || []).find(s => s.name === NAME);
  out.copied = copied && copied.uuid;
}
if (!copied) return out;
const uuid = typeof copied === 'string' ? copied : copied.uuid;
out.uuid = uuid;

const meta = await probe('get', () => eda.lib_Symbol.get(uuid, proj));
out.meta = meta ? { libraryUuid: meta.libraryUuid, subPartNames: meta.subPartNames, type: meta.type } : null;

const src = await probe('src', () => eda.lib_Symbol.getDocumentSource(uuid, proj));
out.srcLen = typeof src === 'string' ? src.length : null;

if (typeof src === 'string' && src.length) {
  await probe('roundTrip', () => eda.lib_Symbol.updateDocumentSource(uuid, proj, src));
  // now try a modified source: bump a pin name
  const mod = src.replace('"PA1"', '"PA1_MOD"');
  out.modChanged = mod !== src;
  await probe('modWrite', () => eda.lib_Symbol.updateDocumentSource(uuid, proj, mod));
  const back = await probe('readBack', () => eda.lib_Symbol.getDocumentSource(uuid, proj));
  out.backLen = typeof back === 'string' ? back.length : null;
  out.backHasMod = typeof back === 'string' ? back.includes('PA1_MOD') : null;
  const g = await probe('geo', () => eda.lib_Symbol.getGeometry(uuid, proj));
  out.geoPins = g && g.pins ? g.pins.length : null;
}
return out;
