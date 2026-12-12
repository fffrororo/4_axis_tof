// Baseline: netlist API on the real FC project (v1.0 content).
const out = { errors: [] };
try {
  const nl = await eda.sch_Netlist.getNetlist('Protel2');
  out.len = typeof nl === 'string' ? nl.length : -1;
  if (typeof nl === 'string') {
    out.head = nl.slice(0, 300);
    const pins = nl.match(/^U1-\d+\b/gm) || [];
    out.u1PinCount = pins.length;
    out.has3V3 = /\b3V3\b/.test(nl);
  }
} catch (e) { out.errors.push('netlist:' + e.message); }
try { out.netlistFormats = await eda.sch_Netlist.getNetlistSupportFormat(); } catch (e) { out.errors.push('fmt:' + e.message); }
return out;
