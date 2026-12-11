const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const pcbUuid = "ca6d9149f89bc566";

const tabId = await eda.dmt_EditorControl.openDocument(pcbUuid);
if (!tabId || !(await eda.dmt_EditorControl.waitForDocumentReady(tabId))) {
  throw new Error("PCB3 not ready");
}

await eda.pcb_Layer.selectLayer(1);
await eda.pcb_Layer.setInactiveLayerDisplayMode(0);
await eda.pcb_Layer.setLayerVisible();
await eda.pcb_Document.zoomToBoardOutline();
await sleep(1200);

const counts = {
  lines: (await eda.pcb_PrimitiveLine.getAllPrimitiveId()).length,
  fills: (await eda.pcb_PrimitiveFill.getAllPrimitiveId()).length,
  pads: (await eda.pcb_PrimitivePad.getAllPrimitiveId()).length,
  texts: (await eda.pcb_PrimitiveString.getAllPrimitiveId()).length,
  polylines: (await eda.pcb_PrimitivePolyline.getAllPrimitiveId()).length,
};

await eda.pcb_Document.save();
const image = await eda.dmt_EditorControl.getCurrentRenderedAreaImage(tabId);
if (!image) throw new Error("No rendered image");

const saved = await eda.sys_FileSystem.saveFileToFileSystem(
  "D:/4_axis_tof_ws/codex_ws/03_hardware/jlc_preview/PDB_FRAME_TOP_PREVIEW_v0.2.png",
  image,
);

return {
  ok: saved,
  pcbUuid,
  tabId,
  currentLayer: await eda.pcb_Layer.getCurrentLayer(),
  counts,
};
