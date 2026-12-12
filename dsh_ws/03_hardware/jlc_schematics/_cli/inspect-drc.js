// Inspect DRC violation structure and classify by code/message.
const out = { errors: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
out.project = info && info.friendlyName;
const sch = (info.data || []).find(d => d.itemType === 'Schematic');
const tabId = await eda.dmt_EditorControl.openDocument(sch.page[0].uuid);
try { await eda.dmt_EditorControl.waitForDocumentReady(tabId); } catch (e) { }
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { }
await new Promise(r => setTimeout(r, 1500));

const list = await eda.sch_Drc.check(true, false, true);
out.count = Array.isArray(list) ? list.length : -1;
if (Array.isArray(list) && list.length) {
  const first = list[0];
  out.sampleKeys = first && typeof first === 'object' ? Object.keys(first) : typeof first;
  try { out.sampleJson = JSON.stringify(first).slice(0, 700); } catch (e) { out.sampleJson = String(first); }
  const byRule = {};
  for (const v of list) byRule[(v && v.rule) || 'n/a'] = (byRule[(v && v.rule) || 'n/a'] || 0) + 1;
  out.byRule = byRule;
  const byCode = {};
  const byKey = {};
  for (const v of list) {
    const code = v && (v.code || v.ruleName || v.errorCode || v.name) || 'n/a';
    byCode[code] = (byCode[code] || 0) + 1;
    for (const k of Object.keys(v || {})) byKey[k] = (byKey[k] || 0) + 1;
  }
  out.byCode = byCode;
  out.keys = byKey;
  out.samples = list.slice(0, 5).map(v => { try { return JSON.stringify(v).slice(0, 300); } catch { return String(v); } });
}
return out;

