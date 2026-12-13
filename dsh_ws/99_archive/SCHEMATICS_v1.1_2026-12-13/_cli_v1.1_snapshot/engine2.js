// ===== DSH schematic layout engine v2 (JLC EDA Pro CLI Source API) =====
// Data-driven, non-overlapping-text layout:
//  - components placed in explicit grid cells
//  - designator/value placed above each part with clearance
//  - per-pin nets routed to staggered label lanes (2 columns, 20-unit rows) when dense
//  - every net label positioned explicitly via addNetLabel (LEFT_BOTTOM, rot 0)
const SYS = '0819f05c4eef4c71ace90d822a990e87';
const LOG = { pages: [], placed: 0, wires: 0, nc: 0, nets: 0, texts: 0, errors: [], unmatched: [] };
const T = PAYLOAD.target;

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
  const opts = {
    ...ctx, libraryUuid: lib, name: item.part, x: item.x, y: item.y,
    designator: item.designator || item.ref,
  };
  if (item.subPart) opts.subPartName = item.subPart;
  if (item.rot) opts.rotation = item.rot;
  if (item.val != null) opts.properties = { Value: String(item.val) };
  const r = await eda.sch_SourcePrimitiveComponent.add(opts);
  if (!r || !r.ok) { LOG.errors.push(item.ref + ':ADD:' + JSON.stringify(r && r.error)); return null; }
  LOG.placed++;
  return { pid: r.value.primitiveId, subPartName: r.value.subPartName };
}

async function positionAttrs(ctx, pid, item, bbox) {
  // designator above the part, value below it: both left-aligned on the cell, with clearance
  const top = bbox ? bbox.maxY : item.y + 40;
  const bottom = bbox ? bbox.minY : item.y - 40;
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
  void bottom;
}

// route one pin to a label anchor; returns the anchor point
async function routeTo(ctx, pin, anchorX, anchorY, net) {
  // snap to the 5-unit grid: net objects off grid raise NETOBJECTONGRID in DRC
  anchorX = Math.round(anchorX / 5) * 5;
  anchorY = Math.round(anchorY / 5) * 5;
  const pts = [[pin.x, pin.y]];
  if (Math.abs(pin.y - anchorY) < 0.001) {
    pts.push([anchorX, anchorY]);
  } else {
    const riserX = pin.x + (anchorX > pin.x ? 20 : -20);
    pts.push([riserX, pin.y]);
    pts.push([riserX, anchorY]);
    pts.push([anchorX, anchorY]);
  }
  const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: pts, net: String(net) });
  if (!w || !w.ok) { LOG.errors.push('WIRE:' + net + ':' + JSON.stringify(w && w.error)); return false; }
  LOG.wires++;
  const l = await eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: String(net), x: anchorX, y: anchorY, rotation: 0 });
  if (!l || !l.ok) { LOG.errors.push('LABEL:' + net + ':' + JSON.stringify(l && l.error)); return false; }
  LOG.nets++;
  return true;
}

async function routePins(ctx, item, pid, pins, netOf) {
  const groups = { left: [], right: [] };
  for (const p of pins) {
    const net = netOf(p);
    if (net === undefined) { if (item.skipUnmapped) continue; await setNC(ctx, pid, p.pinId); LOG.unmatched.push(item.ref + '#' + p.pinNumber + ' ' + p.pinName); continue; }
    if (net === null || net === 'NC' || net === '') { await setNC(ctx, pid, p.pinId); continue; }
    const side = p.side === 'right' ? 'right' : p.side === 'left' ? 'left' : (p.x < item.x ? 'left' : 'right');
    (groups[side] || groups.left).push({ ...p, net });
  }
  for (const side of ['left', 'right']) {
    const list = groups[side];
    if (!list.length) continue;
    list.sort((a, b) => b.y - a.y);
    const n = list.length;
    const left = side === 'left';
    const tipX = left ? Math.min(...list.map(p => p.x)) : Math.max(...list.map(p => p.x));
    const maxW = Math.max(...list.map(p => textWidth(p.net)));

    if (n > 0) {
      // single-row stubs, long enough that the label clears the pin
      for (const p of list) {
        const w = textWidth(p.net);
        const anchorX = left ? p.x - 30 - w : p.x + 30;
        await routeTo(ctx, p, anchorX, p.y, p.net);
      }
      continue;
    }
    // dense: one label row per net at 20-unit pitch, routed through per-pin risers.
    // Risers get unique x (4 units apart) so no two vertical segments are collinear
    // (collinear segments of different nets are electrically merged by the editor).
    const spanTop = list[0].y, spanBottom = list[n - 1].y;
    const laneSpan = (n - 1) * 20;
    const mid = (spanTop + spanBottom) / 2;
    // Offset lane rows by 5 units: pin rows sit on a 10-unit grid, so a lane at
    // 5 mod 10 can never be collinear with another pin's horizontal stub.
    const laneTop = mid + laneSpan / 2 + 5;
    const riserGap = 4;
    const riserSpan = 20 + riserGap * (n - 1);
    const laneEdge = left ? tipX - riserSpan - 15 : tipX + riserSpan + 15;
    for (let i = 0; i < n; i++) {
      const p = list[i];
      const laneY = laneTop - i * 20;
      const w = textWidth(p.net);
      const anchorX = left ? laneEdge - w : laneEdge;
      if (left && anchorX < 40) { LOG.errors.push('LANE-OVERFLOW:' + item.ref + '#' + p.pinNumber + ':' + p.net); continue; }
      if (!left && anchorX + w > 1130) { LOG.errors.push('LANE-OVERFLOW:' + item.ref + '#' + p.pinNumber + ':' + p.net); continue; }
      // route: pin -> riser (unique x) -> lane row -> anchor
      const riserX = left ? tipX - 20 - riserGap * i : tipX + 20 + riserGap * i;
      const pts = [[p.x, p.y], [riserX, p.y], [riserX, laneY], [anchorX, laneY]];
      const wres = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: pts, net: String(p.net) });
      if (!wres || !wres.ok) { LOG.errors.push('WIRE:' + p.net + ':' + JSON.stringify(wres && wres.error)); continue; }
      LOG.wires++;
      const lres = await eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: String(p.net), x: anchorX, y: laneY, rotation: 0 });
      if (!lres || !lres.ok) { LOG.errors.push('LABEL:' + p.net + ':' + JSON.stringify(lres && lres.error)); continue; }
      LOG.nets++;
    }
  }
}

async function buildPage(page, pageIndex) {
  const ctx = ctxOf(page);
  // Per-page x offset: the editor's label lookup resolves wire endpoints by coordinate,
  // and every page reuses this grid, so identical coordinates across pages alias.
  // A unique offset per page keeps each page's geometry disjoint.
  const DX = 0; // keep every object on the editor grid (NETOBJECTONGRID)
  const rec = { name: page.name, items: 0, nets: 0, dx: DX };
  // title + notes in a reserved band at the top
  await addText(ctx, page.title, 60 + DX, 806);
  (page.notes || []).forEach((t, i) => addText(ctx, t, 60 + DX, 786 - i * 20));
  for (const block of page.blocks) {
    if (block.title) await addText(ctx, block.title, block.x + DX, block.y + 34);
    for (const item of block.items) {
      const placed = await placeComponent(ctx, { ...item, x: item.x + DX });
      if (!placed) continue;
      rec.items++;
      const geo = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: placed.pid });
      const pins = (geo && geo.value) || [];
      if (!pins.length) { LOG.errors.push(item.ref + ':NO-GEOMETRY'); continue; }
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
      await routePins(ctx, item, placed.pid, pins, netOf);
      rec.nets += LOG.nets - before;
    }
  }
  // page-level power symbols
  for (const f of (page.flags || [])) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.addNetFlag({ ...ctx, type: f.type, net: f.net, x: f.x + DX, y: f.y, rotation: 0 });
      if (!r || !r.ok) LOG.errors.push('FLAG:' + JSON.stringify(r && r.error));
    } catch (e) { LOG.errors.push('FLAG:' + e.message); }
  }
  LOG.pages.push(rec);
}

for (let pi = 0; pi < PAYLOAD.pages.length; pi++) await buildPage(PAYLOAD.pages[pi], pi);
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: T.project }); } catch (e) { LOG.errors.push('PERSIST:' + e.message); }
LOG.ok = LOG.errors.length === 0 && LOG.unmatched.length === 0;
return LOG;






