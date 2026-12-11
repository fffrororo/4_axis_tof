const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const results = [];

async function step(name, action) {
  try {
    const value = await action();
    results.push({ name, ok: true, valueType: typeof value });
    return value;
  } catch (error) {
    results.push({ name, ok: false, error: String(error) });
    throw error;
  }
}

const pcbUuid = await step("createPcb", () => eda.dmt_Pcb.createPcb());
if (!(await step("waitForProject", () => eda.dmt_Project.waitForReady(undefined, 60000)))) {
  throw new Error("project not ready");
}

const tabId = await step("openDocument", () => eda.dmt_EditorControl.openDocument(pcbUuid));
if (!tabId || !(await step("waitForDocument", () => eda.dmt_EditorControl.waitForDocumentReady(tabId)))) {
  throw new Error("document not ready");
}

const polygon = eda.pcb_MathPolygon.createPolygon(["R", 1000, 1000, 2000, 2000, 0, 100]);
await step("outline", () => eda.pcb_PrimitivePolyline.create("", 11, polygon, 10, false));
await step("fill", () => eda.pcb_PrimitiveFill.create(1, polygon, "", 0, 6, false));
await step("line", () => eda.pcb_PrimitiveLine.create("", 1, 1500, 1500, 2500, 1500, 20, false));
await step("pad", () =>
  eda.pcb_PrimitivePad.create(
    1,
    "1",
    2000,
    2000,
    0,
    ["RECT", 100, 60, 30],
    "",
    null,
    0,
    0,
    0,
    false,
    0,
  ),
);
await step("text", () =>
  eda.pcb_PrimitiveString.create(
    3,
    2000,
    1500,
    "PDB FRAME TEST",
    "default",
    40,
    6,
    5,
    0,
    false,
    0,
    false,
    false,
  ),
);

await eda.pcb_Document.zoomToBoardOutline();
await sleep(500);
await eda.pcb_Document.save();

return {
  ok: true,
  pcbUuid,
  tabId,
  results,
};
