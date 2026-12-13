// Clear all schematics and create a single schematic with N pages; return ids for the build step.
// v1.2: the project tree is populated asynchronously right after `lceda-pro open`, so every
// read is retried and validated instead of assuming the first call returns data.
const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const need = a.pages || 1;
const out = { steps: [], errors: [], retries: 0 };

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function retry(label, fn, tries = 25, delay = 400) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const v = await fn();
      if (v !== undefined && v !== null) { if (i) out.retries++; return v; }
    } catch (e) { lastErr = e; }
    out.retries++;
    await sleep(delay);
  }
  throw new Error('retry exhausted: ' + label + (lastErr ? ' (' + lastErr.message + ')' : ''));
}

const info = await retry('projectInfo', async () => {
  const i = await eda.dmt_Project.getCurrentProjectInfo();
  return i && i.uuid ? i : null;
});
out.projectId = info.uuid;
out.friendlyName = info.friendlyName;

const schList = async () => await retry('schematics', async () => {
  const s = await eda.dmt_Schematic.getAllSchematicsInfo();
  return Array.isArray(s) ? s : null;
});

let schs = await schList();
for (const s of schs) {
  const pages = (await eda.dmt_Schematic.getAllSchematicPagesInfo()) || [];
  for (const p of pages.filter(p => p.parentSchematicUuid === s.uuid).slice().reverse()) {
    try { await eda.dmt_Schematic.deleteSchematicPage(p.uuid); } catch (e) { out.errors.push('delPage:' + e.message); }
    await eda.dmt_Project.waitForReady().catch(() => false);
  }
  try { await eda.dmt_Schematic.deleteSchematic(s.uuid); } catch (e) { out.errors.push('delSch:' + e.message); }
  await eda.dmt_Project.waitForReady().catch(() => false);
}
out.steps.push('cleared');

// verify the project tree is really empty before creating the new schematic
schs = await schList();
if (schs.length) {
  for (const s of schs) { try { await eda.dmt_Schematic.deleteSchematic(s.uuid); } catch (e) { out.errors.push('delSch2:' + e.message); } }
  await eda.dmt_Project.waitForReady().catch(() => false);
}

const schUuid = await retry('createSchematic', async () => {
  const u = await eda.dmt_Schematic.createSchematic();
  return u || null;
});
await eda.dmt_Project.waitForReady().catch(() => false);

const si = await retry('schematicInfo', async () => {
  const s = await eda.dmt_Schematic.getSchematicInfo(schUuid);
  return s && s.name ? s : null;
});
out.schematic = si.name;

for (let i = (si.page || []).length; i < need; i++) {
  const p = await retry('createPage' + i, async () => (await eda.dmt_Schematic.createSchematicPage(schUuid)) || null);
  void p;
  await eda.dmt_Project.waitForReady().catch(() => false);
}

const all = await retry('pages', async () => {
  const list = await eda.dmt_Schematic.getAllSchematicPagesInfo();
  const mine = (list || []).filter(p => p.parentSchematicUuid === schUuid);
  return mine.length >= need ? mine : null;
});
out.pages = all.map(p => p.name);
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: out.projectId }); } catch (e) { out.errors.push('persist:' + e.message); }
out.ok = out.pages.length >= need && out.errors.length === 0;
return out;
