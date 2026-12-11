const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const pcbUuid = "ca6d9149f89bc566";

const docTab = await eda.dmt_EditorControl.openDocument(pcbUuid);
if (!docTab || !(await eda.dmt_EditorControl.waitForDocumentReady(docTab))) {
  throw new Error("PCB document not ready");
}

const previewTab = await eda.dmt_EditorControl.openPcb3DPreview(docTab);
if (!previewTab || !(await eda.dmt_EditorControl.waitForDocumentReady(previewTab))) {
  throw new Error("3D preview not ready");
}

await eda.pcb_3DPreview.setCamera({
  position: { x: 2771.653564453125, y: -7856.828129386864, z: 7116.666497520652 },
  target: { x: 2771.653564453125, y: -771.6535491943359, z: 31.491917328124995 },
  up: { x: 0, y: 0.7071067811865475, z: 0.7071067811865476 },
  scale: 0.4266191648812602,
  isOrth: false,
});
await sleep(5000);

const image = await eda.dmt_EditorControl.getCurrentRenderedAreaImage(previewTab);
if (!image) throw new Error("No 3D preview image");

const saved = await eda.sys_FileSystem.saveFileToFileSystem(
  "D:/4_axis_tof_ws/codex_ws/03_hardware/jlc_preview/PDB_FRAME_3D_PREVIEW_v0.2.png",
  image,
);

return {
  ok: saved,
  pcbUuid,
  previewTab,
  engineInfo: await eda.pcb_3DPreview.getEngineInfo(),
  camera: await eda.pcb_3DPreview.getCamera(),
};
