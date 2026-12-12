// Run schematic DRC and classify violations.
const out = { errors: [], violations: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
out.project = info && info.friendlyName;
const sch = (info.data || []).find(d => d.itemType === 'Schematic');
const page = (sch.page || [])[0];
const tabId = await eda.dmt_EditorControl.openDocument(page.uuid);
try { await eda.dmt_EditorControl.waitForDocumentReady(tabId); } catch (e) { out.errors.push('ready:' + e.message); }
try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { }
await new Promise(r => setTimeout(r, 1500));

let list;
try { list = await eda.sch_Drc.check(true, false, true); }
catch (e) { out.errors.push('drc:' + (e && e.message)); return out; }
out.raw = Array.isArray(list) ? list.length : typeof list;
const arr = Array.isArray(list) ? list : [];
const byType = {};
for (const v of arr) {
  const t = (v && (v.type || v.severity)) || 'unknown';
  byType[t] = (byType[t] || 0) + 1;
}
out.byType = byType;
out.violations = arr.slice(0, 40).map(v => {
  if (typeof v === 'string') return { text: v };
  return {
    type: v.type, code: v.code, message: v.message || v.msg || v.description,
    page: v.pageName || v.page, ref: v.designator || v.primitiveId,
  };
});
try { out.boolGate = await eda.sch_Drc.check(true, false, false); } catch (e) { out.errors.push('bool:' + e.message); }
return out;
