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

await sleep(6000);

let engineInfo = null;
let engineError = "";
try {
  engineInfo = await eda.pcb_3DPreview.getEngineInfo();
} catch (error) {
  engineError = String(error);
}

const camera = await eda.pcb_3DPreview.getCamera();
return {
  ok: true,
  docTab,
  previewTab,
  engineInfo,
  engineError,
  camera,
};
