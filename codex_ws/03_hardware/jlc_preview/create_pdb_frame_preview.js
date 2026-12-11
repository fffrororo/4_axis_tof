const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const stamp = Date.now();
const friendlyName = `4 AXIS TOF PDB FRAME PREVIEW ${stamp}`;
const projectName = `4-axis-tof-pdb-frame-preview-${stamp}`;
const projectUuid = await eda.dmt_Project.createProject(
  friendlyName,
  projectName,
  undefined,
  undefined,
  "Concept render: 90 mm square integrated PDB frame for GF3018 and four 0.6 g ESCs.",
  undefined,
  "eprj3",
);

if (!projectUuid) throw new Error("Failed to create preview project");

await sleep(800);
if (!(await eda.dmt_Project.openProject(projectUuid))) {
  throw new Error("Failed to open preview project");
}
if (!(await eda.dmt_Project.waitForReady(projectUuid, 60000))) {
  throw new Error(`Project tree not ready: ${projectUuid}`);
}

const boardName = await eda.dmt_Board.createBoard();
if (!boardName) throw new Error("Failed to create board");

await sleep(1500);
await eda.dmt_Project.waitForReady(projectUuid, 60000);
const pcbs = await eda.dmt_Pcb.getAllPcbsInfo();
const pcb = pcbs.find((item) => item.parentBoardName === boardName);
if (!pcb) throw new Error("Created PCB was not found");

const tabId = await eda.dmt_EditorControl.openDocument(pcb.uuid);
if (!tabId || !(await eda.dmt_EditorControl.waitForDocumentReady(tabId))) {
  throw new Error("PCB document not ready");
}

const milPerMm = 39.37007874015748;
const mm = (value) => value * milPerMm;
const x0 = 1000;
const y0 = 1000;
const boardSize = mm(90);
const cx = x0 + boardSize / 2;
const cy = y0 + boardSize / 2;

const outlinePolygon = eda.pcb_MathPolygon.createPolygon([
  "R",
  x0,
  y0,
  boardSize,
  boardSize,
  0,
  mm(4),
]);
await eda.pcb_PrimitivePolyline.create("", 11, outlinePolygon, 10, false);

const line = async (layer, x1, y1, x2, y2, width = 6, net = "") => {
  await eda.pcb_PrimitiveLine.create(net, layer, x1, y1, x2, y2, width, false);
};

const fillRect = async (layer, x, y, w, h, net = "") => {
  const polygon = eda.pcb_MathPolygon.createPolygon(["R", x, y, w, h, 0, 0]);
  await eda.pcb_PrimitiveFill.create(layer, polygon, net, 0, 6, false);
};

const text = async (layer, x, y, content, size = 55, align = 5) => {
  await eda.pcb_PrimitiveString.create(
    layer,
    x,
    y,
    content,
    "default",
    size,
    Math.max(5, size / 8),
    align,
    0,
    false,
    0,
    false,
    false,
  );
};

const pad = async (
  layer,
  number,
  x,
  y,
  shape,
  hole = null,
  metallization = false,
  net = "",
) => {
  await eda.pcb_PrimitivePad.create(
    layer,
    number,
    x,
    y,
    0,
    shape,
    net,
    hole,
    0,
    0,
    0,
    metallization,
    0,
  );
};

// Copper power spine: central battery input to four ESC corner groups.
await fillRect(1, cx - mm(11), cy - mm(11), mm(22), mm(22), "VBAT");
for (const [sx, sy] of [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
]) {
  const ex = cx + sx * mm(30);
  const ey = cy + sy * mm(30);
  await line(1, cx, cy, ex, ey, mm(4.2), "VBAT");
  await line(2, cx, cy, ex, ey, mm(4.2), "GND");
}

// Bottom ground field and a few thermal-relief style openings.
await fillRect(2, x0 + mm(4), y0 + mm(4), boardSize - mm(8), boardSize - mm(8), "GND");
for (let i = -3; i <= 3; i++) {
  await line(2, cx - mm(22), cy + i * mm(4), cx + mm(22), cy + i * mm(4), mm(1.2), "GND");
}

// Battery input pads at the left edge.
await pad(1, "BAT+", x0 + mm(4), cy + mm(7), ["RECT", mm(9), mm(7), 35], null, false, "VBAT");
await pad(1, "BAT-", x0 + mm(4), cy - mm(7), ["RECT", mm(9), mm(7), 35], null, false, "GND");
await text(3, x0 + mm(4), cy + mm(13), "XT30", 48, 5);

// Four 1104 motor centers and M1.4 mounting patterns.
const motorCenters = [
  [cx - mm(32.5), cy + mm(32.5)],
  [cx + mm(32.5), cy + mm(32.5)],
  [cx - mm(32.5), cy - mm(32.5)],
  [cx + mm(32.5), cy - mm(32.5)],
];

for (let i = 0; i < motorCenters.length; i++) {
  const [mx, my] = motorCenters[i];
  await pad(12, `M${i + 1}`, mx, my, ["ELLIPSE", mm(4.2), mm(4.2)], ["ROUND", mm(1.5)], false, "");
  const offsets = [
    [-mm(4.25), -mm(4.25)],
    [-mm(4.25), mm(4.25)],
    [mm(4.25), -mm(4.25)],
    [mm(4.25), mm(4.25)],
  ];
  for (let j = 0; j < offsets.length; j++) {
    const [dx, dy] = offsets[j];
    await pad(
      12,
      `M${i + 1}-${j + 1}`,
      mx + dx,
      my + dy,
      ["ELLIPSE", mm(2.0), mm(2.0)],
      ["ROUND", mm(1.4)],
      false,
      "",
    );
  }

  // 76.2 mm GF3018 swept diameter shown as a silkscreen clearance circle.
  const propCircle = eda.pcb_MathPolygon.createPolygon(["CIRCLE", mx, my, mm(38.1)]);
  await eda.pcb_PrimitivePolyline.create("", 3, propCircle, 6, false);
  await text(3, mx, my - mm(11), `M${i + 1} 1104 / GF3018`, 38, 5);
}

// Four tiny ESC locations, one near each motor.
const escCenters = [
  [cx - mm(22), cy + mm(22)],
  [cx + mm(22), cy + mm(22)],
  [cx - mm(22), cy - mm(22)],
  [cx + mm(22), cy - mm(22)],
];

for (let i = 0; i < escCenters.length; i++) {
  const [ex, ey] = escCenters[i];
  await line(3, ex - mm(5), ey - mm(3.5), ex + mm(5), ey - mm(3.5), 5);
  await line(3, ex + mm(5), ey - mm(3.5), ex + mm(5), ey + mm(3.5), 5);
  await line(3, ex + mm(5), ey + mm(3.5), ex - mm(5), ey + mm(3.5), 5);
  await line(3, ex - mm(5), ey + mm(3.5), ex - mm(5), ey - mm(3.5), 5);
  await text(3, ex, ey, `ESC${i + 1} 0.6g`, 34, 5);

  for (const yOff of [-mm(2), 0, mm(2)]) {
    await pad(1, `E${i + 1}-${yOff}`, ex - mm(4), ey + yOff, ["RECT", mm(2.2), mm(1.2), 25], null, false, "VBAT");
    await pad(1, `O${i + 1}-${yOff}`, ex + mm(4), ey + yOff, ["RECT", mm(2.2), mm(1.2), 25], null, false, "");
  }
}

// Central power and sensing electronics, represented by pad groups and labels.
const componentBlocks = [
  [cx - mm(6), cy + mm(8), mm(9), mm(7), "INA226"],
  [cx + mm(6), cy + mm(8), mm(11), mm(8), "6A BUCK"],
  [cx, cy + mm(1), mm(8), mm(6), "3x EFUSE"],
  [cx, cy - mm(8), mm(13), mm(7), "H743 FC IF"],
];

for (const [x, y, w, h, label] of componentBlocks) {
  await line(3, x - w / 2, y - h / 2, x + w / 2, y - h / 2, 6);
  await line(3, x + w / 2, y - h / 2, x + w / 2, y + h / 2, 6);
  await line(3, x + w / 2, y + h / 2, x - w / 2, y + h / 2, 6);
  await line(3, x - w / 2, y + h / 2, x - w / 2, y - h / 2, 6);
  await text(3, x, y, label, 34, 5);
}

// FC interface pads, I2C and current sense header.
for (let i = 0; i < 6; i++) {
  await pad(1, `FC${i + 1}`, cx - mm(7.5) + i * mm(3), cy - mm(8), ["RECT", mm(1.8), mm(2.6), 20], null, false, "");
}

// Mounting holes at four corners.
for (const [sx, sy] of [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
]) {
  const hx = cx + sx * mm(38);
  const hy = cy + sy * mm(38);
  await pad(12, `H${sx}${sy}`, hx, hy, ["ELLIPSE", mm(4.2), mm(4.2)], ["ROUND", mm(2.2)], false, "");
}

// Brand and concept markings.
await text(3, cx, y0 + mm(7), "4 AXIS TOF / PDB FRAME", 68, 5);
await text(3, cx, y0 + mm(3.8), "90 x 90 CONCEPT - GF3018 - 4 x 0.6g ESC", 34, 5);
await text(3, cx, y0 + mm(1.2), "JLC CLI PREVIEW - NOT FOR ORDER", 28, 5);

// Save in EasyEDA project data, then export visual snapshots to the workspace.
await eda.pcb_Document.save();
await eda.pcb_Document.zoomToBoardOutline();
await sleep(1200);

let canvasSaved = false;
let raySaved = false;
let rayError = "";
const canvasImage = await eda.dmt_EditorControl.getCurrentRenderedAreaImage(tabId);
if (canvasImage) {
  canvasSaved = await eda.sys_FileSystem.saveFileToFileSystem(
    "D:/4_axis_tof_ws/codex_ws/03_hardware/jlc_preview/PDB_FRAME_EDITOR_PREVIEW_v0.1.png",
    canvasImage,
  );
}

try {
  await eda.pcb_RayTracerEngine.init();
  await sleep(5000);
  const rayImage = await eda.pcb_RayTracerEngine.exportImage();
  if (rayImage) {
    raySaved = await eda.sys_FileSystem.saveFileToFileSystem(
      "D:/4_axis_tof_ws/codex_ws/03_hardware/jlc_preview/PDB_FRAME_RAYTRACE_PREVIEW_v0.1.png",
      rayImage,
    );
  }
} catch (error) {
  rayError = String(error);
}

return {
  ok: canvasSaved || raySaved,
  projectUuid,
  friendlyName,
  projectName,
  boardName,
  pcbUuid: pcb.uuid,
  pcbName: pcb.name,
  tabId,
  canvasSaved,
  raySaved,
  rayError,
};
