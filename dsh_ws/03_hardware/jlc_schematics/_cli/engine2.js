// ===== DSH schematic layout engine v1.2 (JLC EDA Pro CLI Source API) =====
// v1.2 changes over v1.1 (task TASK-20261213-016):
//  1. VISIBLE PIN FILTER: a multi-part symbol returns the geometry of *every* part from
//     sch_SourcePin.getGeometry. Only pins the placed sub-part actually draws may be wired,
//     No-Connected or given a net name. Items carry an explicit `visiblePins` list.
//  2. GRID ALIGNMENT: component anchors and wire/label anchors snap to the 10-unit (10 mil)
//     schematic grid, so no object is off-grid (DRC NETOBJECTONGRID) and no jog is needed.
//  3. DATASHEET attribute: `item.datasheet` is written into the component business
//     properties as `Datasheet` (display off by default -> no extra text on the sheet).
//  4. EVIDENCE: LOG.components records the visible pin set actually routed per part.
const SYS = '0819f05c4eef4c71ace90d822a990e87';
const GRID = 10;
const LOG = {
  engine: 'v1.2', pages: [], placed: 0, wires: 0, nc: 0, nets: 0, texts: 0,
  errors: [], unmatched: [], gridAdjusted: [], components: [],
};
const T = PAYLOAD.target;
const snap = (v) => Math.round(Number(v) / GRID) * GRID;

// resolve the real schematic/page names created by the reset step (by index)
{
  const schs = (await eda.dmt_Schematic.getAllSchematicsInfo()) || [];
  const sch = schs.find(s => !T.schematic || s.name === T.schematic) || schs[0];
  if (!sch) throw new Error('no schematic in project');
  T.schematic = sch.name;
  const pages = ((await eda.dmt_Schematic.getAllSchematicPagesInfo()) || [])
    .filter(p => p.parentSchematicUuid === sch.uuid)
    .sort((a, b) => (parseInt(String(a.name).replace(/\D/g, ''), 10) || 0) - (parseInt(String(b.name).replace(/\D/g, ''), 10) || 0));
  PAYLOAD.pages.forEach((p, i) => { if (pages[i]) p.name = pages[i].name; });
  LOG.pageOrder = pages.map(p => p.name);
}
const ctxOf = (page) => ({ projectId: T.project, schematicName: T.schematic, pageName: page.name });

function cands(name) {
  const s = String(name == null ? '' : name);
  const out = [s];
  const m = s.match(/\(([^)]+)\)/);
  if (m) out.push(m[1]);
  const i = s.indexOf('(');
  if (i > 0) out.push(s.slice(0, i));
  const dash = s.split('-')[0];
  if (dash) out.push(dash);
  return out.map(x => x.trim().toUpperCase()).filter(Boolean);
}

// approximate rendered width of a label (units); CJK ~1em, latin ~0.55em, size 10
function textWidth(s) {
  let w = 0;
  for (const ch of String(s)) {
    const c = ch.codePointAt(0);
    w += (c >= 0x2e80 && c <= 0x9fff) || (c >= 0xff00 && c <= 0xffef) ? 10 : 5.5;
  }
  return w;
}

async function addText(ctx, text, x, y) {
  const r = await eda.sch_SourcePrimitiveText.add({ ...ctx, text, x, y });
  if (r && r.ok) LOG.texts++; else LOG.errors.push('TEXT:' + JSON.stringify(r && r.error));
}

async function setNC(ctx, pid, pinId) {
  try {
    const r = await eda.sch_SourcePin.setNoConnect({ ...ctx, primitiveId: pid, pinId, noConnect: true });
    if (r && r.ok) LOG.nc++; else LOG.errors.push('NC:' + JSON.stringify(r && r.error));
  } catch (e) { LOG.errors.push('NC:' + e.message); }
}

async function placeComponent(ctx, item) {
  const lib = item.lib || SYS;
  const x = snap(item.x), y = snap(item.y);
  if (x !== item.x || y !== item.y) LOG.gridAdjusted.push(item.ref + ':' + item.x + ',' + item.y + '->' + x + ',' + y);
  const props = { Value: String(item.val == null ? '' : item.val) };
  if (item.datasheet) props.Datasheet = String(item.datasheet);
  const opts = {
    ...ctx, libraryUuid: lib, name: item.part, x, y,
    designator: item.designator || item.ref, properties: props,
  };
  if (item.subPart) opts.subPartName = item.subPart;
  if (item.rot) opts.rotation = item.rot;
  const r = await eda.sch_SourcePrimitiveComponent.add(opts);
  if (!r || !r.ok) { LOG.errors.push(item.ref + ':ADD:' + JSON.stringify(r && r.error)); return null; }
  LOG.placed++;
  return { pid: r.value.primitiveId, subPartName: r.value.subPartName, x, y };
}

// Keep only the pins the placed sub-part actually draws. For a single-part device the
// whole geometry is visible; for a multi-part device `visiblePins` is mandatory because
// getGeometry returns every part's pins.
function filterVisible(item, pins) {
  if (Array.isArray(item.visiblePins) && item.visiblePins.length) {
    const want = new Set(item.visiblePins.map(String));
    const kept = pins.filter(p => want.has(String(p.pinNumber)));
    const have = new Set(kept.map(p => String(p.pinNumber)));
    const missing = [...want].filter(n => !have.has(n));
    if (missing.length) LOG.errors.push(item.ref + ':VISIBLE-PIN-MISSING:' + missing.join(','));
    return { pins: kept, declared: [...want], dropped: pins.length - kept.length };
  }
  if (item.subPart) LOG.errors.push(item.ref + ':MULTIPART-WITHOUT-VISIBLE-PINS:' + item.subPart);
  return { pins, declared: null, dropped: 0 };
}

async function positionAttrs(ctx, pid, item, bbox) {
  // designator above the part, value below it: both left-aligned on the cell, with clearance
  const top = bbox ? bbox.maxY : item.y + 40;
  const x = bbox ? bbox.minX : item.x - 50;
  const sets = [
    { key: 'Designator', x, y: top + 30, visible: true },
    { key: 'Value', x, y: top + 16, visible: true },
  ];
  for (const s of sets) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.updateAttribute({
        ...ctx, primitiveId: pid, key: s.key, x: s.x, y: s.y, valueVisible: s.visible, keyVisible: false,
      });
      if (!r || !r.ok) LOG.errors.push(item.ref + ':' + s.key + ':' + JSON.stringify(r && r.error));
    } catch (e) { LOG.errors.push(item.ref + ':' + s.key + ':' + e.message); }
  }
  // hide Name/Description value text so it does not add clutter
  for (const key of ['Name', 'Description']) {
    try { await eda.sch_SourcePrimitiveComponent.updateAttribute({ ...ctx, primitiveId: pid, key, valueVisible: false }); } catch (e) { }
  }
}

// One horizontal stub from the pin to the net-label anchor, plus the label on the anchor.
// Both endpoints sit on the schematic grid, so no riser/jog is ever required.
async function routePin(ctx, pin, anchorX, anchorY, net, ref) {
  const pts = [[pin.x, pin.y], [anchorX, anchorY]];
  const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: pts, net: String(net) });
  if (!w || !w.ok) { LOG.errors.push('WIRE:' + ref + '#' + pin.pinNumber + ':' + net + ':' + JSON.stringify(w && w.error)); return false; }
  LOG.wires++;
  const l = await eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: String(net), x: anchorX, y: anchorY, rotation: 0 });
  if (!l || !l.ok) { LOG.errors.push('LABEL:' + ref + '#' + pin.pinNumber + ':' + net + ':' + JSON.stringify(l && l.error)); return false; }
  LOG.nets++;
  return true;
}

async function routePins(ctx, item, pid, pins, netOf) {
  const groups = { left: [], right: [] };
  const ncPins = [];
  for (const p of pins) {
    const net = netOf(p);
    if (net === undefined) {
      if (item.skipUnmapped) continue;
      await setNC(ctx, pid, p.pinId);
      ncPins.push(String(p.pinNumber));
      LOG.unmatched.push(item.ref + '#' + p.pinNumber + ' ' + p.pinName);
      continue;
    }
    if (net === null || net === 'NC' || net === '') { await setNC(ctx, pid, p.pinId); ncPins.push(String(p.pinNumber)); continue; }
    const side = p.side === 'right' ? 'right' : p.side === 'left' ? 'left' : (p.x < item.x ? 'left' : 'right');
    (groups[side] || groups.left).push({ ...p, net });
  }
  const routed = [];
  for (const side of ['left', 'right']) {
    const list = groups[side];
    if (!list.length) continue;
    list.sort((a, b) => b.y - a.y);
    const left = side === 'left';
    for (const p of list) {
      const w = textWidth(p.net);
      // 30 units of clearance, then snap the anchor to the grid
      const anchorX = snap(left ? p.x - 30 - w : p.x + 30);
      if (left && anchorX < 30) { LOG.errors.push('ANCHOR-OFFSHEET:' + item.ref + '#' + p.pinNumber + ':' + p.net); continue; }
      if (!left && anchorX + w > 1140) { LOG.errors.push('ANCHOR-OFFSHEET:' + item.ref + '#' + p.pinNumber + ':' + p.net); continue; }
      const ok = await routePin(ctx, p, anchorX, p.y, p.net, item.ref);
      if (ok) routed.push({ pin: String(p.pinNumber), net: String(p.net) });
    }
  }
  return { routed, ncPins };
}

async function buildPage(page) {
  const ctx = ctxOf(page);
  const rec = { name: page.name, items: 0, nets: 0 };
  await addText(ctx, page.title, 60, 806);
  (page.notes || []).forEach((t, i) => addText(ctx, t, 60, 786 - i * 20));
  for (const block of page.blocks) {
    if (block.title) await addText(ctx, block.title, block.x, block.y + 34);
    for (const item of block.items) {
      const placed = await placeComponent(ctx, item);
      if (!placed) continue;
      rec.items++;
      const geo = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: placed.pid });
      const all = (geo && geo.value) || [];
      if (!all.length) { LOG.errors.push(item.ref + ':NO-GEOMETRY'); continue; }
      const vis = filterVisible(item, all);
      const pins = vis.pins;
      if (!pins.length) { LOG.errors.push(item.ref + ':NO-VISIBLE-PIN'); continue; }
      const xs = pins.map(p => p.x), ys = pins.map(p => p.y);
      const bbox = { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
      await positionAttrs(ctx, placed.pid, item, bbox);

      const A = {};
      for (const k of Object.keys(item.pins || {})) A[k.toUpperCase()] = item.pins[k];
      const netOf = (p) => {
        for (const c of cands(p.pinName)) if (Object.prototype.hasOwnProperty.call(A, c)) return A[c];
        if (Object.prototype.hasOwnProperty.call(A, String(p.pinNumber))) return A[String(p.pinNumber)];
        return undefined;
      };
      const before = LOG.nets;
      const { routed, ncPins } = await routePins(ctx, item, placed.pid, pins, netOf);
      rec.nets += LOG.nets - before;
      LOG.components.push({
        ref: item.ref, part: item.part, subPart: item.subPart || null, page: page.name,
        x: placed.x, y: placed.y, geometryPins: all.length, visiblePins: pins.length,
        declared: vis.declared, dropped: vis.dropped, routed, nc: ncPins,
      });
    }
  }
  // page-level power symbols
  for (const f of (page.flags || [])) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.addNetFlag({ ...ctx, type: f.type, net: f.net, x: snap(f.x), y: snap(f.y), rotation: 0 });
      if (!r || !r.ok) LOG.errors.push('FLAG:' + JSON.stringify(r && r.error));
    } catch (e) { LOG.errors.push('FLAG:' + e.message); }
  }
  LOG.pages.push(rec);
}

for (let pi = 0; pi < PAYLOAD.pages.length; pi++) await buildPage(PAYLOAD.pages[pi]);
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: T.project }); } catch (e) { LOG.errors.push('PERSIST:' + e.message); }
LOG.ok = LOG.errors.length === 0 && LOG.unmatched.length === 0;
return LOG;
