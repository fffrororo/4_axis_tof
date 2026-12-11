const pcbUuid = "ca6d9149f89bc566";
const tabId = await eda.dmt_EditorControl.openDocument(pcbUuid);
if (!tabId || !(await eda.dmt_EditorControl.waitForDocumentReady(tabId))) {
  throw new Error("PCB3 not ready");
}

const texts = await eda.pcb_PrimitiveString.getAll();
const pads = await eda.pcb_PrimitivePad.getAll();
const lines = await eda.pcb_PrimitiveLine.getAll();
const fills = await eda.pcb_PrimitiveFill.getAll();
const polylines = await eda.pcb_PrimitivePolyline.getAll();

return {
  texts: texts.slice(0, 6).map((item) => ({
    id: item.getState_PrimitiveId(),
    x: item.getState_X(),
    y: item.getState_Y(),
    layer: item.getState_Layer(),
    text: item.getState_Text(),
    size: item.getState_FontSize(),
  })),
  pads: pads.slice(0, 8).map((item) => ({
    id: item.getState_PrimitiveId(),
    x: item.getState_X(),
    y: item.getState_Y(),
    layer: item.getState_Layer(),
    number: item.getState_PadNumber(),
    pad: item.getState_Pad(),
  })),
  lines: lines.map((item) => ({
    id: item.getState_PrimitiveId(),
    layer: item.getState_Layer(),
    x1: item.getState_StartX(),
    y1: item.getState_StartY(),
    x2: item.getState_EndX(),
    y2: item.getState_EndY(),
    width: item.getState_LineWidth(),
  })),
  fills: fills.map((item) => ({
    id: item.getState_PrimitiveId(),
    layer: item.getState_Layer(),
    net: item.getState_Net(),
    center: item.getState_ComplexPolygon().getCenter(),
  })),
  polylines: polylines.map((item) => ({
    id: item.getState_PrimitiveId(),
    layer: item.getState_Layer(),
    width: item.getState_LineWidth(),
    center: item.getState_Polygon().getCenter(),
  })),
};
