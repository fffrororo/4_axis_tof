const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const pcbUuid = await eda.dmt_Pcb.createPcb();
if (!pcbUuid) throw new Error("Failed to create clean preview PCB");
await eda.dmt_Project.waitForReady(undefined, 60000);

const docTab = await eda.dmt_EditorControl.openDocument(pcbUuid);
if (!docTab || !(await eda.dmt_EditorControl.waitForDocumentReady(docTab))) {
  throw new Error("Clean preview document not ready");
}

const MIL = 39.37007874015748;
const mm = (v) => v * MIL;
const x0 = 1000;
const y0 = 1000;
const W = mm(90);
const H = mm(90);
const cx = x0 + W / 2;
const cy = y0 + H / 2;
let padNo = 1;

async function fill(layer, x, y, w, h, net = "") {
  const p = eda.pcb_MathPolygon.createPolygon(["R", x, y, w, h, 0, 0]);
  return eda.pcb_PrimitiveFill.create(layer, p, net, 0, 6, false);
}
async function line(layer, x1, y1, x2, y2, width = 6, net = "") {
  return eda.pcb_PrimitiveLine.create(net, layer, x1, y1, x2, y2, width, false);
}
async function pad(layer, x, y, shape, hole = null, metal = false, net = "") {
  return eda.pcb_PrimitivePad.create(
    layer,
    `P${padNo++}`,
    x,
    y,
    0,
    shape,
    net,
    hole,
    0,
    0,
    0,
    metal,
    0,
  );
}
async function text(layer, x, y, value, size = 40) {
  return eda.pcb_PrimitiveString.create(
    layer,
    x,
    y,
    value,
    "default",
    size,
    Math.max(5, size / 8),
    5,
    0,
    false,
    0,
    false,
    false,
  );
}

const outline = eda.pcb_MathPolygon.createPolygon(["R", x0, y0, W, H, 0, mm(4)]);
await eda.pcb_PrimitivePolyline.create("", 11, outline, 10, false);

// Top-side power plane and spokes only.
await fill(1, cx - mm(13), cy - mm(13), mm(26), mm(26), "VBAT");
const motors = [
  [cx - mm(32.5), cy + mm(32.5)],
  [cx + mm(32.5), cy + mm(32.5)],
  [cx - mm(32.5), cy - mm(32.5)],
  [cx + mm(32.5), cy - mm(32.5)],
];
for (let i = 0; i < 4; i++) {
  await line(1, cx, cy, motors[i][0], motors[i][1], mm(4), "VBAT");
}

// XT30 pads.
await pad(1, x0 + mm(5), cy + mm(7), ["RECT", mm(9), mm(7), 40], null, false, "VBAT");
await pad(1, x0 + mm(5), cy - mm(7), ["RECT", mm(9), mm(7), 40], null, false, "GND");
await text(3, x0 + mm(5), cy + mm(13), "XT30 2S", 40);

// Motor pads and mount holes.
for (let i = 0; i < 4; i++) {
  const [mx, my] = motors[i];
  await pad(12, mx, my, ["ELLIPSE", mm(4.4), mm(4.4)], ["ROUND", mm(1.5)], false);
  for (const [dx, dy] of [
    [-mm(4.25), -mm(4.25)],
    [-mm(4.25), mm(4.25)],
    [mm(4.25), -mm(4.25)],
    [mm(4.25), mm(4.25)],
  ]) {
    await pad(12, mx + dx, my + dy, ["ELLIPSE", mm(2), mm(2)], ["ROUND", mm(1.4)], false);
  }
  await text(3, mx, my - mm(10), `M${i + 1} 1104`, 32);
  const circle = eda.pcb_MathPolygon.createPolygon(["CIRCLE", mx, my, mm(38.1)]);
  await eda.pcb_PrimitivePolyline.create("", 14, circle, 5, false);
}

// Four tiny ESCs.
const escs = [
  [cx - mm(22), cy + mm(22)],
  [cx + mm(22), cy + mm(22)],
  [cx - mm(22), cy - mm(22)],
  [cx + mm(22), cy - mm(22)],
];
for (let i = 0; i < 4; i++) {
  const [ex, ey] = escs[i];
  await fill(1, ex - mm(5), ey - mm(3.5), mm(10), mm(7), "");
  await text(3, ex, ey, `ESC${i + 1} 0.6g`, 28);
  for (let j = 0; j < 3; j++) {
    const py = ey + (j - 1) * mm(2);
    await pad(1, ex - mm(4), py, ["RECT", mm(2.2), mm(1.2), 20]);
    await pad(1, ex + mm(4), py, ["RECT", mm(2.2), mm(1.2), 20]);
  }
}

// Central power blocks shown as copper keeps.
await fill(1, cx - mm(10.5), cy + mm(5), mm(9), mm(6), "");
await fill(1, cx + mm(0.5), cy + mm(4.5), mm(11), mm(7), "");
await fill(1, cx - mm(4.5), cy - mm(3), mm(9), mm(6), "");
await fill(1, cx - mm(6.5), cy - mm(11.5), mm(13), mm(7), "");
await text(3, cx - mm(6), cy + mm(8), "INA226", 28);
await text(3, cx + mm(6), cy + mm(8), "6A BUCK", 28);
await text(3, cx, cy, "3x EFUSE", 28);
await text(3, cx, cy - mm(8), "H743 FC IF", 28);

// Six-pin FC connector.
for (let i = 0; i < 6; i++) {
  await pad(1, cx - mm(7.5) + i * mm(3), cy - mm(8), ["RECT", mm(1.8), mm(2.6), 20]);
}

// Four corner mounting holes.
for (const [sx, sy] of [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
]) {
  await pad(
    12,
    cx + sx * mm(38),
    cy + sy * mm(38),
    ["ELLIPSE", mm(4.4), mm(4.4)],
    ["ROUND", mm(2.2)],
    false,
  );
}

await text(3, cx, y0 + mm(7), "4 AXIS TOF / PDB FRAME", 64);
await text(3, cx, y0 + mm(4.2), "90 x 90 - GF3018 - 4 x 0.6g ESC", 32);
await text(3, cx, y0 + mm(1.8), "JLC CLI CONCEPT - NOT FOR ORDER", 26);

await eda.pcb_Document.zoomToBoardOutline();
await eda.pcb_Layer.selectLayer(1);
await eda.pcb_Layer.setInactiveLayerDisplayMode(0);
await eda.pcb_Layer.setLayerVisible();
await sleep(1000);
await eda.pcb_Document.save();

const previewTab = await eda.dmt_EditorControl.openPcb2DPreview(docTab);
if (!previewTab || !(await eda.dmt_EditorControl.waitForDocumentReady(previewTab))) {
  throw new Error("2D preview not ready");
}
await sleep(1500);
const image = await eda.dmt_EditorControl.getCurrentRenderedAreaImage(previewTab);
if (!image) throw new Error("No clean preview image");
const saved = await eda.sys_FileSystem.saveFileToFileSystem(
  "D:/4_axis_tof_ws/codex_ws/03_hardware/jlc_preview/PDB_FRAME_CLEAN_PREVIEW_v0.1.png",
  image,
);

return {
  ok: saved,
  pcbUuid,
  docTab,
  previewTab,
};
