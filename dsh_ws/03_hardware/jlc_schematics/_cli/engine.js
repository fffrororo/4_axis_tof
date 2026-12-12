// ===== DSH schematic builder engine (JLC EDA Pro CLI / Source API) =====
const LIB = '0819f05c4eef4c71ace90d822a990e87';
const LOG = { placed: 0, wires: 0, nc: 0, texts: 0, flags: 0, errors: [], unmatchedKeys: [], ncPins: [], comps: [] };
const CTX = (p) => ({ projectId: TARGET.project, schematicName: TARGET.schematic, pageName: p });

function cands(name) {
  const s = String(name == null ? '' : name);
  const out = [s];
  const i = s.indexOf('(');
  if (i > 0) out.push(s.slice(0, i));
  const m = s.match(/\(([^)]+)\)/);
  if (m) out.push(m[1]);
  const dash = s.split('-')[0];
  if (dash) out.push(dash);
  return out.map(x => x.trim().toUpperCase()).filter(Boolean);
}

async function setNC(ctx, pid, pinId) {
  try {
    const r = await eda.sch_SourcePin.setNoConnect({ ...ctx, primitiveId: pid, pinId, noConnect: true });
    if (r && r.ok) LOG.nc++; else LOG.errors.push('NC ' + pinId + ' ' + JSON.stringify(r));
  } catch (e) { LOG.errors.push('NC ' + pinId + ' ' + e.message); }
}

async function placeItem(pageName, item, cx, cy) {
  const ctx = CTX(pageName);
  const props = {};
  if (item.val != null) props.Value = String(item.val);
  if (item.note != null) props['Description'] = String(item.note);
  const addOpts = { ...ctx, libraryUuid: LIB, name: item.part, x: cx, y: cy, designator: item.ref };
  if (Object.keys(props).length) addOpts.properties = props;
  if (item.rot) addOpts.rotation = item.rot;
  if (item.mirror) addOpts.mirror = true;
  const r = await eda.sch_SourcePrimitiveComponent.add(addOpts);
  if (!r || !r.ok) { LOG.errors.push(item.ref + ':ADD:' + JSON.stringify(r)); return; }
  const pid = r.value.primitiveId;
  const geo = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: pid });
  if (!geo || !geo.ok) { LOG.errors.push(item.ref + ':GEO:' + JSON.stringify(geo)); return; }
  LOG.placed++;
  LOG.comps.push({ page: pageName, ref: item.ref, part: item.part, val: item.val || '', x: cx, y: cy });

  const assign = item.pins || {};
  const A = {};
  for (const k of Object.keys(assign)) A[k.toUpperCase()] = assign[k];
  const used = new Set();
  const L = item.stub == null ? 30 : item.stub;

  // stagger stub lengths per side so net-name labels of adjacent pins do not overlap
  const lenOf = {};
  const bySide = {};
  for (const p of geo.value) { const s = p.side || 'unknown'; (bySide[s] = bySide[s] || []).push(p); }
  for (const s of Object.keys(bySide)) {
    const horiz = (s === 'left' || s === 'right');
    bySide[s].sort((a, b) => horiz ? a.y - b.y : a.x - b.x);
    bySide[s].forEach((p, i) => { lenOf[p.pinId] = L + (i % 3) * 50; });
  }

  for (const p of geo.value) {
    let net;
    const cs = cands(p.pinName);
    for (const c of cs) { if (Object.prototype.hasOwnProperty.call(A, c)) { net = A[c]; used.add(c); break; } }
    if (net === undefined) {
      LOG.unmatchedKeys.push(item.ref + ' #' + p.pinNumber + ' ' + p.pinName + ' (unassigned -> NC)');
      await setNC(ctx, pid, p.pinId);
      continue;
    }
    if (net === null || net === 'NC') { LOG.ncPins.push(item.ref + '#' + p.pinNumber); await setNC(ctx, pid, p.pinId); continue; }

    const b = p.bodyBBox;
    const Lp = lenOf[p.pinId] == null ? L : lenOf[p.pinId];
    let dx = 0, dy = 0;
    if (p.side === 'left') dx = -Lp;
    else if (p.side === 'right') dx = Lp;
    else if (p.side === 'top') dy = Lp;
    else if (p.side === 'bottom') dy = -Lp;
    else if (p.x > b.maxX + 0.4) dx = Lp;
    else if (p.x < b.minX - 0.4) dx = -Lp;
    else if (p.y > b.maxY + 0.4) dy = Lp;
    else dy = -Lp;

    try {
      const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[p.x, p.y], [p.x + dx, p.y + dy]], net: String(net) });
      if (w && w.ok) LOG.wires++; else LOG.errors.push(item.ref + '#' + p.pinNumber + ':WIRE:' + JSON.stringify(w));
    } catch (e) { LOG.errors.push(item.ref + '#' + p.pinNumber + ':WIRE:' + e.message); }
  }
  for (const k of Object.keys(assign)) if (!used.has(k.toUpperCase())) LOG.unmatchedKeys.push(item.ref + ' ASSIGN-KEY-NOT-FOUND: ' + k);
}

async function buildPage(page) {
  const ctx = CTX(page.name);
  for (const t of (page.texts || [])) {
    const r = await eda.sch_SourcePrimitiveText.add({ ...ctx, text: t.t, x: t.x, y: t.y });
    if (r && r.ok) LOG.texts++; else LOG.errors.push('TEXT:' + JSON.stringify(r));
  }
  for (const blk of (page.blocks || [])) {
    let x = blk.x0 == null ? 70 : blk.x0;
    const y = blk.y;
    if (blk.title) {
      const r = await eda.sch_SourcePrimitiveText.add({ ...ctx, text: blk.title, x: x, y: y + (blk.titleDy == null ? 58 : blk.titleDy) });
      if (r && r.ok) LOG.texts++; else LOG.errors.push('TITLE:' + JSON.stringify(r));
    }
    for (const item of (blk.items || [])) {
      const w = item.w == null ? 80 : item.w;
      const cx = item.x == null ? x + w / 2 : item.x;
      const cy = item.y == null ? y : item.y;
      await placeItem(page.name, item, cx, cy);
      x += w + (item.gap == null ? blk.gap == null ? 40 : blk.gap : item.gap);
    }
  }
  for (const f of (page.flags || [])) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.addNetFlag({ ...ctx, type: f.type, net: f.net, x: f.x, y: f.y, rotation: f.rot == null ? 0 : f.rot });
      if (r && r.ok) LOG.flags++; else LOG.errors.push('FLAG:' + JSON.stringify(r));
    } catch (e) { LOG.errors.push('FLAG:' + e.message); }
  }
}

for (const page of PAGES) { await buildPage(page); }
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: TARGET.project }); } catch (e) { LOG.errors.push('PERSIST:' + e.message); }
LOG.ok = LOG.errors.length === 0 && LOG.unmatchedKeys.length === 0;
return LOG;
