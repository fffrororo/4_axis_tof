const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const errors = [];
let padCounter = 1;

async function safe(name, action) {
  try {
    return await action();
  } catch (error) {
    errors.push({ name, error: String(error) });
    return undefined;
  }
}

const pcbUuid = await eda.dmt_Pcb.createPcb();
if (!pcbUuid) throw new Error("Failed to create preview PCB");
await eda.dmt_Project.waitForReady(undefined, 60000);

const tabId = await eda.dmt_EditorControl.openDocument(pcbUuid);
if (!tabId || !(await eda.dmt_EditorControl.waitForDocumentReady(tabId))) {
  throw new Error("Preview PCB document not ready");
}

const milPerMm = 39.37007874015748;
const mm = (value) => value * milPerMm;
const x0 = 1000;
const y0 = 1000;
const width = mm(90);
const height = mm(90);
const cx = x0 + width / 2;
const cy = y0 + height / 2;

const line = (name, layer, x1, y1, x2, y2, lineWidth = 6, net = "") =>
  safe(name, () =>
    eda.pcb_PrimitiveLine.create(net, layer, x1, y1, x2, y2, lineWidth, false),
  );

const fillRect = (name, layer, x, y, w, h, net = "") =>
  safe(name, () => {
    const polygon = eda.pcb_MathPolygon.createPolygon(["R", x, y, w, h, 0, 0]);
    return eda.pcb_PrimitiveFill.create(layer, polygon, net, 0, 6, false);
  });

const text = (name, layer, x, y, content, size = 48, align = 5) =>
  safe(name, () =>
    eda.pcb_PrimitiveString.create(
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
    ),
  );

const pad = (name, layer, x, y, shape, hole = null, metallization = false, net = "") =>
  safe(name, () =>
    eda.pcb_PrimitivePad.create(
      layer,
      `P${padCounter++}`,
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
    ),
  );

// Rounded square outline, 90 x 90 mm.
const outline = eda.pcb_MathPolygon.createPolygon([
  "R",
  x0,
  y0,
  width,
  height,
  0,
  mm(4),
]);
await safe("board-outline", () =>
  eda.pcb_PrimitivePolyline.create("", 11, outline, 10, false),
);

// Bottom ground field.
await fillRect(
  "bottom-ground-field",
  2,
  x0 + mm(4),
  y0 + mm(4),
  width - mm(8),
  height - mm(8),
  "GND",
);

// Central power area and four wide spokes.
await fillRect("central-vbat", 1, cx - mm(12), cy - mm(12), mm(24), mm(24), "VBAT");
const motorCenters = [
  [cx - mm(32.5), cy + mm(32.5)],
  [cx + mm(32.5), cy + mm(32.5)],
  [cx - mm(32.5), cy - mm(32.5)],
  [cx + mm(32.5), cy - mm(32.5)],
];
for (let i = 0; i < motorCenters.length; i++) {
  const [mx, my] = motorCenters[i];
  await line(`vbat-spoke-${i + 1}`, 1, cx, cy, mx, my, mm(4.0), "VBAT");
}

// Battery input.
await pad("xt30-plus", 1, x0 + mm(5), cy + mm(7), ["RECT", mm(9), mm(7), 40], null, false, "VBAT");
await pad("xt30-minus", 1, x0 + mm(5), cy - mm(7), ["RECT", mm(9), mm(7), 40], null, false, "GND");
await text("xt30-label", 3, x0 + mm(5), cy + mm(13), "XT30 2S", 42);

// Motors, mounting holes and prop clearance circles.
for (let i = 0; i < motorCenters.length; i++) {
  const [mx, my] = motorCenters[i];
  await pad(
    `motor-${i + 1}-shaft`,
    12,
    mx,
    my,
    ["ELLIPSE", mm(4.2), mm(4.2)],
    ["ROUND", mm(1.5)],
    false,
    "",
  );

  const mountOffsets = [
    [-mm(4.25), -mm(4.25)],
    [-mm(4.25), mm(4.25)],
    [mm(4.25), -mm(4.25)],
    [mm(4.25), mm(4.25)],
  ];
  for (let j = 0; j < mountOffsets.length; j++) {
    const [dx, dy] = mountOffsets[j];
    await pad(
      `motor-${i + 1}-hole-${j + 1}`,
      12,
      mx + dx,
      my + dy,
      ["ELLIPSE", mm(2.0), mm(2.0)],
      ["ROUND", mm(1.4)],
      false,
      "",
    );
  }

  await safe(`prop-circle-${i + 1}`, () => {
    const circle = eda.pcb_MathPolygon.createPolygon(["CIRCLE", mx, my, mm(38.1)]);
    return eda.pcb_PrimitivePolyline.create("", 3, circle, 5, false);
  });
  await text(`motor-label-${i + 1}`, 3, mx, my - mm(10), `M${i + 1} 1104`, 34);
}

// Four 0.6 g ESC positions and three-phase pads.
const escCenters = [
  [cx - mm(22), cy + mm(22)],
  [cx + mm(22), cy + mm(22)],
  [cx - mm(22), cy - mm(22)],
  [cx + mm(22), cy - mm(22)],
];
for (let i = 0; i < escCenters.length; i++) {
  const [ex, ey] = escCenters[i];
  await line(`esc-${i + 1}-top`, 3, ex - mm(5), ey + mm(3.5), ex + mm(5), ey + mm(3.5), 5);
  await line(`esc-${i + 1}-right`, 3, ex + mm(5), ey + mm(3.5), ex + mm(5), ey - mm(3.5), 5);
  await line(`esc-${i + 1}-bottom`, 3, ex + mm(5), ey - mm(3.5), ex - mm(5), ey - mm(3.5), 5);
  await line(`esc-${i + 1}-left`, 3, ex - mm(5), ey - mm(3.5), ex - mm(5), ey + mm(3.5), 5);
  await text(`esc-${i + 1}-label`, 3, ex, ey, `ESC${i + 1} 0.6g`, 30);

  for (let j = 0; j < 3; j++) {
    const py = ey + (j - 1) * mm(2);
    await pad(
      `esc-${i + 1}-vin-${j + 1}`,
      1,
      ex - mm(4),
      py,
      ["RECT", mm(2.1), mm(1.2), 20],
      null,
      false,
      "VBAT",
    );
    await pad(
      `esc-${i + 1}-phase-${j + 1}`,
      1,
      ex + mm(4),
      py,
      ["RECT", mm(2.1), mm(1.2), 20],
      null,
      false,
      "",
    );
  }
}

// Central power architecture blocks.
const blocks = [
  [cx - mm(6), cy + mm(8), mm(9), mm(6), "INA226"],
  [cx + mm(6), cy + mm(8), mm(11), mm(7), "6A SYNC BUCK"],
  [cx, cy + mm(1), mm(9), mm(6), "3x EFUSE"],
  [cx, cy - mm(8), mm(13), mm(7), "H743 FC IF"],
];
for (let i = 0; i < blocks.length; i++) {
  const [x, y, w, h, label] = blocks[i];
  await line(`block-${i}-top`, 3, x - w / 2, y + h / 2, x + w / 2, y + h / 2, 6);
  await line(`block-${i}-right`, 3, x + w / 2, y + h / 2, x + w / 2, y - h / 2, 6);
  await line(`block-${i}-bottom`, 3, x + w / 2, y - h / 2, x - w / 2, y - h / 2, 6);
  await line(`block-${i}-left`, 3, x - w / 2, y - h / 2, x - w / 2, y + h / 2, 6);
  await text(`block-${i}-label`, 3, x, y, label, 30);
}

// Six-pin PDB-to-FC connector.
for (let i = 0; i < 6; i++) {
  await pad(
    `fc-connector-${i + 1}`,
    1,
    cx - mm(7.5) + i * mm(3),
    cy - mm(8),
    ["RECT", mm(1.8), mm(2.6), 20],
    null,
    false,
    "",
  );
}

// Board corner mounting holes.
for (const [sx, sy] of [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
]) {
  await pad(
    `corner-hole-${sx}-${sy}`,
    12,
    cx + sx * mm(38),
    cy + sy * mm(38),
    ["ELLIPSE", mm(4.2), mm(4.2)],
    ["ROUND", mm(2.2)],
    false,
    "",
  );
}

// Markings.
await text("title", 3, cx, y0 + mm(7), "4 AXIS TOF / PDB FRAME", 68);
await text("subtitle", 3, cx, y0 + mm(4.2), "90 x 90 CONCEPT - GF3018 - 4 x 0.6g ESC", 34);
await text("disclaimer", 3, cx, y0 + mm(1.8), "JLC CLI PREVIEW - NOT FOR ORDER", 28);

await eda.pcb_Document.zoomToBoardOutline();
await sleep(800);
await safe("save-document", () => eda.pcb_Document.save());

let canvasSaved = false;
let raySaved = false;
let rayError = "";
const canvasImage = await safe("canvas-image", () =>
  eda.dmt_EditorControl.getCurrentRenderedAreaImage(tabId),
);
if (canvasImage) {
  canvasSaved = await safe("save-canvas", () =>
    eda.sys_FileSystem.saveFileToFileSystem(
      "D:/4_axis_tof_ws/codex_ws/03_hardware/jlc_preview/PDB_FRAME_EDITOR_PREVIEW_v0.1.png",
      canvasImage,
    ),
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
  ok: Boolean(canvasSaved || raySaved),
  project: await eda.dmt_Project.getCurrentProjectInfo(),
  pcbUuid,
  tabId,
  canvasSaved,
  raySaved,
  rayError,
  errors,
};
