// Probe libraries and system symbol source.
const out = { errors: [] };
async function t(label, fn) {
  try { out[label] = await fn(); } catch (e) { out.errors.push(label + ': ' + e.message); }
}
await t('allLibraries', () => eda.lib_LibrariesList.getAllLibrariesList());
await t('personal', () => eda.lib_LibrariesList.getPersonalLibraryUuid());
await t('system', () => eda.lib_LibrariesList.getSystemLibraryUuid());
await t('project', () => eda.lib_LibrariesList.getProjectLibraryUuid());
await t('favorite', () => eda.lib_LibrariesList.getFavoriteLibraryUuid());
await t('ready', () => eda.lib_LibrariesList.getLibrariesReadyState());

const SYM = 'd9ee25e2d5114abe8890511ef4d452f2';
const SYSLIB = '0819f05c4eef4c71ace90d822a990e87';
await t('sysSymbolSource', () => eda.lib_Symbol.getDocumentSource(SYM, SYSLIB));
await t('sysSymbolGet', () => eda.lib_Symbol.get(SYM, SYSLIB));
await t('sysSymbolGeometry', () => eda.lib_Symbol.getGeometry(SYM, SYSLIB));

const src = out.sysSymbolSource;
if (typeof src === 'string') {
  out.sysSymbolSourceLength = src.length;
  out.sysSymbolSourceHead = src.slice(0, 1500);
  out.sysSymbolSourceTail = src.slice(-800);
  delete out.sysSymbolSource;
}
if (typeof out.sysSymbolGet === 'object' && out.sysSymbolGet) {
  out.sysSymbolGet = JSON.parse(JSON.stringify(out.sysSymbolGet));
}
const geo = out.sysSymbolGeometry;
if (geo && typeof geo === 'object') {
  out.sysSymbolGeometrySummary = Array.isArray(geo) ? { isArray: true, length: geo.length, first: geo[0] } : Object.keys(geo);
}
return out;
