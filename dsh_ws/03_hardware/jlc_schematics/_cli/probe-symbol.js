// Probe: locate STM32F405RGT6 symbol/device/footprint and personal library.
const out = { steps: [], errors: [] };
function log(k, v) { out.steps.push({ k, v }); }

try {
  out.personalLibraryUuid = await eda.lib_LibrariesList.getPersonalLibraryUuid();
} catch (e) { out.errors.push('personalLib:' + e.message); }

// symbols
for (const kw of ['STM32F405RGT6', 'STM32F405']) {
  try {
    const r = await eda.lib_Symbol.search(kw, undefined, [], undefined, 20, 1);
    log('symbols:' + kw, (r || []).map(s => ({
      name: s.name, uuid: s.uuid, libraryUuid: s.libraryUuid,
      classification: s.classification, symbolType: s.symbolType
    })));
  } catch (e) { out.errors.push('symsearch:' + kw + ':' + e.message); }
}

// devices
for (const kw of ['STM32F405RGT6', 'STM32F405']) {
  try {
    const r = await eda.lib_Device.search(kw, undefined, undefined, undefined, 20, 1);
    log('devices:' + kw, (r || []).map(d => ({
      name: d.name, uuid: d.uuid, libraryUuid: d.libraryUuid, supplierId: d.supplierId,
      symbolUuid: d.symbolUuid, footprintUuid: d.footprintUuid, footprintName: d.footprintName
    })));
  } catch (e) { out.errors.push('devsearch:' + kw + ':' + e.message); }
}

// exact by LCSC
try {
  const d = await eda.lib_Device.getByLcscIds(['C15742']);
  log('getByLcscIds:C15742', d);
} catch (e) { out.errors.push('lcsc:' + e.message); }

// footprints
for (const kw of ['LQFP-64', 'LQFP64']) {
  try {
    const r = await eda.lib_Footprint.search(kw, undefined, undefined, 20, 1);
    log('footprints:' + kw, (r || []).map(f => ({
      name: f.name, uuid: f.uuid, libraryUuid: f.libraryUuid
    })));
  } catch (e) { out.errors.push('fpsearch:' + kw + ':' + e.message); }
}

return out;
