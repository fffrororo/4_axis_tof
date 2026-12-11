const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const pcbUuid = "ca6d9149f89bc566";

const docTab = await eda.dmt_EditorControl.openDocument(pcbUuid);
if (!docTab || !(await eda.dmt_EditorControl.waitForDocumentReady(docTab))) {
  throw new Error("PCB document not ready");
}

await eda.pcb_Layer.selectLayer(1);
await eda.pcb_Layer.setInactiveLayerDisplayMode(0);
await eda.pcb_Layer.setLayerVisible();
await eda.pcb_Document.zoomToBoardOutline();
await sleep(500);

const previewTab = await eda.dmt_EditorControl.openPcb2DPreview(docTab);
if (!previewTab || !(await eda.dmt_EditorControl.waitForDocumentReady(previewTab))) {
  throw new Error("2D preview not ready");
}
await sleep(1500);

const image = await eda.dmt_EditorControl.getCurrentRenderedAreaImage(previewTab);
if (!image) throw new Error("No 2D preview image");

const saved = await eda.sys_FileSystem.saveFileToFileSystem(
  "D:/4_axis_tof_ws/codex_ws/03_hardware/jlc_preview/PDB_FRAME_2D_PREVIEW_v0.1.png",
  image,
);

return {
  ok: saved,
  pcbUuid,
  docTab,
  previewTab,
  currentLayer: await eda.pcb_Layer.getCurrentLayer(),
};
