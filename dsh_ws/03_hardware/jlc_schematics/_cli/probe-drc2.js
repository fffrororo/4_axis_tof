// Run DRC and resolve every violation primitive to a page element (type / net / designator).
const out = { errors: [], pages: {}, violations: [] };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const pid = info.uuid;
const schName = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).name;
const pages = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).page || [];

// index every page element by primitive id
const byId = {};
for (const p of pages) {
  const els = await eda.sch_Document.getElementsInRegion({
    projectId: pid, schematicName: schName, pageName: p.name,
    region: { minX: -10000, minY: -10000, maxX: 10000, maxY: 10000 },
  });
  out.pages[p.name] = p.uuid;
  for (const e of (els && els.value) || []) {
    byId[e.primitiveId] = { page: p.name, type: e.type, net: e.net, designator: e.designator, x: e.x, y: e.y, text: e.text, line: e.line };
  }
}

try { await eda.sch_Document.waitForAllDocsConsistent(); } catch (e) { out.errors.push('consistent:' + e.message); }
await new Promise(r => setTimeout(r, 1200));

const list = await eda.sch_Drc.check(true, false, true);
const arr = Array.isArray(list) ? list : [];
for (const v of arr) {
  const prims = ((v && v.primitives) || []).map(pr => ({
    id: pr.primitiveId, name: pr.name, sheet: pr.sheet,
    page: Object.keys(out.pages).find(k => out.pages[k] === pr.sheet) || null,
    el: byId[pr.primitiveId] || null,
  }));
  out.violations.push({ rule: v && v.rule, type: v && v.type, prims });
}
out.count = arr.length;
return out;
