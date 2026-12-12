// Probe the opened FC project: libraries, project info, component attrs.
const out = { errors: [] };
async function t(label, fn) { try { out[label] = await fn(); } catch (e) { out.errors.push(label + ': ' + e.message); } }

await t('allLibraries', () => eda.lib_LibrariesList.getAllLibrariesList());
await t('personal', () => eda.lib_LibrariesList.getPersonalLibraryUuid());
await t('project', () => eda.lib_LibrariesList.getProjectLibraryUuid());
await t('system', () => eda.lib_LibrariesList.getSystemLibraryUuid());
await t('projectInfo', () => eda.dmt_Project.getCurrentProjectInfo());
await t('schematics', () => eda.dmt_Schematic.getAllSchematicPagesInfo());

// embedded symbol docs inside a page?
await t('pageInfo', () => eda.dmt_Schematic.getSchematicPageInfo('P1'));

// U1 component details
await t('u1', async () => {
  const r = await eda.sch_SourcePrimitiveComponent.get({ projectId: (await eda.dmt_Project.getCurrentProjectInfo()).uuid, schematicName: 'Schematic1', pageName: 'P1', designator: 'U1' });
  return r;
});
return out;
