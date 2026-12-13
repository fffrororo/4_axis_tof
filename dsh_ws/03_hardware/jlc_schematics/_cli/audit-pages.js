// ===== In-editor connectivity audit (TASK-20261213-016 §5) =====
// Bundled by _cli/make-audit.mjs, which prepends `const DECL = <build LOG components + board>`.
// For every page it pulls the page's real elements (components / wires / net labels / net
// flags), the pin geometry of every placed part, and runs the plan §5 checks:
//   5.1 wire endpoints        -> no net-less wire group, no dangling end, wire must reach a pin
//   5.2 cross-net             -> no shared endpoint / collinear overlap / mid-segment crossing
//   5.3 pin coverage          -> every visible pin wired or No-Connect; invisible pins never wired
//   5.4 net labels / NC       -> label on its own wire, text matches, NC text hidden (disk check)
//   5.5 DRC                   -> sch_Drc.check violation list, joined to page objects
// Results are written to disk (path in args) and a compact summary is returned.

const a = (typeof __CLI__ !== 'undefined' && __CLI__ && __CLI__.args) ? __CLI__.args : {};
const out = { board: (typeof DECL !== 'undefined' && DECL.board) || a.board || '?', pages: [], errors: [], drc: null };
const info = await eda.dmt_Project.getCurrentProjectInfo();
const pid = info.uuid;
const schName = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).name;
const pages = ((info.data || []).find(d => d.itemType === 'Schematic') || {}).page || [];
out.projectId = pid;
out.schematic = schName;

const num = (n) => Math.round(Number(n) * 1000) / 1000;
const key = (p) => num(p.x !== undefined ? p.x : p[0]) + ',' + num(p.y !== undefined ? p.y : p[1]);

// declared build data per page/ref
const BUILD_DECL = (typeof DECL !== 'undefined' && DECL) || { components: [] };
const declByPage = {};
for (const c of (BUILD_DECL.components || [])) (declByPage[c.page] = declByPage[c.page] || []).push(c);

function segs(line) {
  const s = [];
  for (let i = 0; i + 1 < (line || []).length; i += 2) s.push([line[i], line[i + 1]]);
  return s;
}
function onSegmentStrict(pt, seg) {
  const [p, q] = seg;
  const x = num(pt[0]), y = num(pt[1]);
  const x1 = Math.min(num(p[0]), num(q[0])), x2 = Math.max(num(p[0]), num(q[0]));
  const y1 = Math.min(num(p[1]), num(q[1])), y2 = Math.max(num(p[1]), num(q[1]));
  if (x < x1 || x > x2 || y < y1 || y > y2) return false;
  const atEnd = (x === num(p[0]) && y === num(p[1])) || (x === num(q[0]) && y === num(q[1]));
  return !atEnd;
}
function collinearOverlap(s1, s2) {
  const [a1, a2] = s1, [b1, b2] = s2;
  const aHoriz = num(a1[1]) === num(a2[1]), bHoriz = num(b1[1]) === num(b2[1]);
  const aVert = num(a1[0]) === num(a2[0]), bVert = num(b1[0]) === num(b2[0]);
  if (aHoriz && bHoriz && num(a1[1]) === num(b1[1])) {
    const lo = Math.max(Math.min(num(a1[0]), num(a2[0])), Math.min(num(b1[0]), num(b2[0])));
    const hi = Math.min(Math.max(num(a1[0]), num(a2[0])), Math.max(num(b1[0]), num(b2[0])));
    return hi - lo;
  }
  if (aVert && bVert && num(a1[0]) === num(b1[0])) {
    const lo = Math.max(Math.min(num(a1[1]), num(a2[1])), Math.min(num(b1[1]), num(b2[1])));
    const hi = Math.min(Math.max(num(a1[1]), num(a2[1])), Math.max(num(b1[1]), num(b2[1])));
    return hi - lo;
  }
  return 0;
}
const normNet = (s) => String(s == null ? '' : s).replace(/~/g, '').toUpperCase();

const finding = (sev, code, page, detail) => ({ sev, code, page, ...detail });
// primitiveId -> page, filled while walking the pages, so DRC violations can name their sheet
const idPage = new Map();

for (const page of pages) {
  const els = await eda.sch_Document.getElementsInRegion({
    projectId: pid, schematicName: schName, pageName: page.name,
    region: { minX: -10000, minY: -10000, maxX: 10000, maxY: 10000 },
  });
  const all = (els && els.value) || [];
  for (const e of all) idPage.set(e.primitiveId, { page: page.name, type: e.type, net: e.net, designator: e.designator });
  const comps = all.filter(e => e.type === 'Component');
  const wires = all.filter(e => e.type === 'Wire');
  const labels = all.filter(e => e.type === 'NetLabel');
  const flags = all.filter(e => e.type === 'NetFlag');
  const texts = all.filter(e => e.type === 'Text');

  const rec = {
    page: page.name, components: comps.length, wires: wires.length, labels: labels.length,
    flags: flags.length, texts: texts.length, pins: 0, findings: [],
  };
  const F = (sev, code, detail) => rec.findings.push(finding(sev, code, page.name, detail));

  // ---- pin geometry of every placed part
  const pinPoints = new Map();   // "x,y" -> [{ref, n, name}]
  const compPins = new Map();    // designator -> [{n,name,x,y}]
  for (const c of comps) {
    let g;
    try {
      g = await eda.sch_SourcePin.getGeometry({ projectId: pid, schematicName: schName, pageName: page.name, primitiveId: c.primitiveId });
    } catch (e) { out.errors.push(page.name + ':' + c.designator + ':geometry:' + e.message); continue; }
    const pins = (g && g.value) || [];
    compPins.set(c.designator, pins.map(p => ({ n: String(p.pinNumber), name: p.pinName, x: num(p.x), y: num(p.y) })));
    rec.pins += pins.length;
    for (const p of pins) {
      const k = key(p);
      if (!pinPoints.has(k)) pinPoints.set(k, []);
      pinPoints.get(k).push({ ref: c.designator, n: String(p.pinNumber), name: p.pinName });
    }
  }

  const declOf = (designator) => {
    const list = declByPage[page.name] || [];
    // a multi-part instance is declared as "U1:2" but carries designator "U1"
    return list.find(c => c.ref === designator)
      || list.find(c => String(c.ref).split(':')[0] === designator)
      || null;
  };

  // ---- wire endpoint / vertex maps
  const vertNets = new Map();  // "x,y" -> Set(net)
  const wireSegs = [];         // {id, net, segs}
  for (const w of wires) {
    const net = String(w.net == null ? '' : w.net);
    const sg = segs(w.line);
    if (!sg.length || (w.line || []).length % 2 !== 0) F('error', 'WIRE-BAD-GEOMETRY', { wire: w.primitiveId, points: (w.line || []).length });
    if (!net) F('error', 'WIRE-NO-NET', { wire: w.primitiveId, line: w.line });
    wireSegs.push({ id: w.primitiveId, net, segs: sg });
    for (const [p, q] of sg) for (const pt of [p, q]) {
      const k = key(pt);
      if (!vertNets.has(k)) vertNets.set(k, new Set());
      vertNets.get(k).add(net);
    }
  }
  // same endpoint, different nets
  for (const [k, nets] of vertNets) {
    const list = [...nets].filter(Boolean);
    if (list.length > 1) F('error', 'CROSSNET-SHARED-ENDPOINT', { at: k, nets: list });
  }
  // collinear overlap of different nets
  for (let i = 0; i < wireSegs.length; i++) {
    for (let j = i + 1; j < wireSegs.length; j++) {
      const A = wireSegs[i], B = wireSegs[j];
      if (A.net === B.net) continue;
      for (const sa of A.segs) for (const sb of B.segs) {
        const ov = collinearOverlap(sa, sb);
        if (ov > 0.0001) F('error', 'COLLINEAR-OVERLAP', { nets: [A.net, B.net], overlapLength: num(ov), segA: sa, segB: sb, wires: [A.id, B.id] });
      }
    }
  }
  // mid-segment incidences: a pin or another wire's end sitting inside this segment
  for (const A of wireSegs) {
    for (const sa of A.segs) {
      for (const [k, owners] of pinPoints) {
        const pt = k.split(',').map(Number);
        if (onSegmentStrict(pt, sa)) {
          for (const o of owners) {
            const d = declOf(o.ref);
            const netsOfWire = A.net;
            F('error', 'PIN-ON-SEGMENT-MIDSECTION', { ref: o.ref, pin: o.n, at: k, wireNet: netsOfWire, wire: A.id });
            void d;
          }
        }
      }
      for (const B of wireSegs) {
        if (B.id === A.id || B.net === A.net) continue;
        for (const [p] of B.segs) {
          if (onSegmentStrict(p, sa)) F('error', 'WIRE-END-ON-SEGMENT-MIDSECTION', { nets: [A.net, B.net], at: key(p), wires: [A.id, B.id] });
        }
      }
    }
  }

  // ---- wire attachment and dangling ends
  const labelsByWire = new Map();
  for (const l of labels) {
    if (!l.parentId) { F('warn', 'LABEL-FLOATING', { text: l.text, at: [l.x, l.y] }); continue; }
    if (!labelsByWire.has(l.parentId)) labelsByWire.set(l.parentId, []);
    labelsByWire.get(l.parentId).push(l);
  }
  for (const A of wireSegs) {
    const endpoints = A.segs.length === 1 ? A.segs[0] : [A.segs[0][0], A.segs[A.segs.length - 1][1]];
    const verts = new Map();
    for (const [p, q] of A.segs) for (const pt of [p, q]) verts.set(key(pt), (verts.get(key(pt)) || 0) + 1);
    const wires4 = labelsByWire.get(A.id) || [];
    const labelKeys = new Set(wires4.map(l => key({ x: l.x, y: l.y })));
    const touchesPin = [...verts.keys()].some(k => pinPoints.has(k));
    const touchesFlag = flags.some(f => key({ x: f.x, y: f.y }) && verts.has(key({ x: f.x, y: f.y })) && normNet(f.net) === normNet(A.net));
    if (!touchesPin && !touchesFlag) F('error', 'WIRE-NO-PIN-ATTACH', { wire: A.id, net: A.net, at: [...verts.keys()].slice(0, 2) });
    for (const [k, count] of verts) {
      if (count > 1) continue;           // internal junction of this wire
      const isPin = pinPoints.has(k);
      const isFlag = flags.some(f => key({ x: f.x, y: f.y }) === k);
      const isLabel = labelKeys.has(k);
      if (!isPin && !isFlag && !isLabel) F('error', 'WIRE-DANGLING-END', { wire: A.id, net: A.net, at: k });
    }
    // every label must sit on its wire and carry the same net
    for (const l of wires4) {
      const onWire = A.segs.some(([p, q]) => {
        const k2 = key({ x: l.x, y: l.y });
        return k2 === key(p) || k2 === key(q) || onSegmentStrict([l.x, l.y], [p, q]);
      });
      if (!onWire) F('error', 'LABEL-OFF-WIRE', { text: l.text, at: [l.x, l.y], wire: A.id });
      if (normNet(l.text) !== normNet(A.net)) F('warn', 'LABEL-NET-MISMATCH', { text: l.text, wireNet: A.net, wire: A.id });
    }
    void endpoints;
  }
  // net flags must sit on a wire of the same net
  for (const f of flags) {
    const k = key({ x: f.x, y: f.y });
    const hit = wireSegs.some(A => normNet(A.net) === normNet(f.net) && A.segs.some(([p, q]) => key(p) === k || key(q) === k || onSegmentStrict([f.x, f.y], [p, q])));
    if (!hit) F('warn', 'FLAG-DANGLING', { net: f.net, at: [f.x, f.y] });
  }

  // ---- pin coverage against the declared build data
  for (const c of comps) {
    const pins = compPins.get(c.designator) || [];
    const d = declOf(c.designator);
    if (!d) { F('warn', 'COMPONENT-NOT-IN-BUILD-DATA', { ref: c.designator }); continue; }
    const visible = d.declared ? new Set(d.declared.map(String)) : null;
    const routed = new Set((d.routed || []).map(r => String(r.pin)));
    const nc = new Set((d.nc || []).map(String));
    for (const p of pins) {
      const k = key(p);
      const wired = vertNets.has(k);
      const isVisible = visible ? visible.has(p.n) : true;
      if (!isVisible) {
        if (wired) F('error', 'INVISIBLE-PIN-WIRED', { ref: c.designator, pin: p.n, name: p.name, at: k });
        continue;
      }
      if (routed.has(p.n) && !wired) F('error', 'PIN-DECLARED-ROUTED-BUT-NOT-WIRED', { ref: c.designator, pin: p.n, name: p.name, at: k });
      if (nc.has(p.n) && wired) F('error', 'PIN-NC-BUT-WIRED', { ref: c.designator, pin: p.n, name: p.name, at: k });
      if (!routed.has(p.n) && !nc.has(p.n)) F('error', 'PIN-UNCOVERED', { ref: c.designator, pin: p.n, name: p.name, at: k });
      // a pin must resolve to exactly one net
      const nets = vertNets.get(k);
      if (nets && [...nets].filter(Boolean).length > 1) F('error', 'PIN-MULTINET', { ref: c.designator, pin: p.n, nets: [...nets] });
    }
  }
  out.pages.push(rec);
}

// ---- DRC (plan §5.5)
try {
  await eda.sch_Document.waitForAllDocsConsistent();
} catch (e) { out.errors.push('consistent:' + e.message); }
// the canvas needs a beat to settle after a fresh build; a stale read reports
// transient rules (INCONPARTATTR) that disappear once the document is consistent
await new Promise(r => setTimeout(r, 1500));
try {
  const list = await eda.sch_Drc.check(true, false, true);
  const arr = Array.isArray(list) ? list : [];
  const byRule = {};
  const items = arr.map(v => {
    const rule = (v && v.rule) || 'n/a';
    byRule[rule] = (byRule[rule] || 0) + 1;
    const prims = (v && v.primitives) || [];
    return {
      rule, type: v && v.type,
      primitives: prims.map(p => ({
        ...p,
        resolved: idPage.get(p.primitiveId) || null,
      })),
      pages: [...new Set(prims.map(p => (idPage.get(p.primitiveId) || {}).page).filter(Boolean))],
      json: (() => { try { return JSON.stringify(v).slice(0, 300); } catch { return ''; } })(),
    };
  });
  out.drc = { total: arr.length, byRule, items };
} catch (e) { out.drc = { error: e.message }; }

// ---- persist JSON evidence
let saved = false;
if (a.outPath) {
  try {
    const blob = new Blob([JSON.stringify(out, null, 1)], { type: 'application/json' });
    saved = await eda.sys_FileSystem.saveFileToFileSystem(a.outPath, blob);
  } catch (e) { out.errors.push('save:' + e.message); }
}
const totalFindings = out.pages.reduce((n, p) => n + p.findings.length, 0);
const byCode = {};
for (const p of out.pages) for (const f of p.findings) byCode[f.code] = (byCode[f.code] || 0) + 1;
return {
  board: out.board, saved, outPath: a.outPath, pages: out.pages.length,
  findings: totalFindings, byCode, drc: out.drc ? { total: out.drc.total, byRule: out.drc.byRule, error: out.drc.error } : null,
  errors: out.errors,
};

