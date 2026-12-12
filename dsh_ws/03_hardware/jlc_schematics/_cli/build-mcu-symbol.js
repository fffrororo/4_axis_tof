// Step-isolated probe of symbol creation in the project library.
const out = { errors: [], steps: [] };
const NAME = 'STM32F405RGT6_FC_ALLPINS';
async function step(label, fn) {
  try { const v = await fn(); out.steps.push({ label, ok: true, v }); return v; }
  catch (e) { out.steps.push({ label, ok: false, err: String(e && e.message || e), name: e && e.name }); return undefined; }
}

const libUuid = await step('getProjectLibraryUuid', () => eda.lib_LibrariesList.getProjectLibraryUuid());
out.libraryUuid = libUuid;

const found = await step('searchExisting', () => eda.lib_Symbol.search(NAME, libUuid, [], undefined, 20, 1));
out.found = (found || []).map(s => ({ name: s.name, uuid: s.uuid }));
const existing = (found || []).find(s => s.name === NAME);

let symbolUuid = existing && existing.uuid;
if (!symbolUuid) {
  symbolUuid = await step('createSymbol', () => eda.lib_Symbol.create(libUuid, NAME, [], 2, 'STM32F405RGT6 LQFP-64 all-pins single-part symbol for 4_axis_tof FC.'));
}
out.symbolUuid = symbolUuid;
if (!symbolUuid) return out;

const tabId = await step('openInEditor', () => eda.lib_Symbol.openInEditor(symbolUuid, libUuid));
out.tabId = tabId;
if (tabId) await step('waitForDocumentReady', () => eda.dmt_EditorControl.waitForDocumentReady(tabId));

const wizard = await step('generateSymbolByWizard', () => eda.lib_Symbol.generateSymbolByWizard({
  type: 'QFP', pinsOnLeft: 32, pinsOnRight: 32, pinsOnTop: 0, pinsOnBottom: 0,
  pinDistance: 16, pinLength: 20, originType: 'CENTER'
}));
out.wizard = wizard;

const geo = await step('getGeometry', () => eda.lib_Symbol.getGeometry(symbolUuid, libUuid));
if (geo) out.geometry = { bodyBBox: geo.bodyBBox, fullBBox: geo.fullBBox, pins: (geo.pins || []).length, subPartName: geo.subPartName };

const src = await step('getDocumentSource', () => eda.lib_Symbol.getDocumentSource(symbolUuid, libUuid));
out.sourceLength = typeof src === 'string' ? src.length : 0;
out.source = src;
return out;
