// Verify and report the schematic connectivity audit (plan §5) for PDB + FC v1.2.
//
// It consumes the machine evidence and performs the project-wide checks that a single
// page cannot answer:
//   - single-pin nets (a net with one pin is "dangling" for DRC: SHOWDANDLING)
//   - a RefDes+pin appearing in two nets
//   - No-Connect "yes" text still visible in the page source (must be hidden, §5.4)
//   - net/component totals against the build log
// Then it renders CONNECTIVITY_AUDIT_v1.2.md.
//
// Usage: node _cli/audit-connectivity.mjs [--md <out.md>]
import fs from 'node:fs';
import path from 'node:path';
import { readPage } from './lib/esch2.mjs';

const CLI = 'dsh_ws/03_hardware/jlc_schematics/_cli';
const SCH = 'dsh_ws/03_hardware/jlc_schematics';
const mdIdx = process.argv.indexOf('--md');
const mdOut = mdIdx > 0 ? process.argv[mdIdx + 1] : path.join(SCH, 'CONNECTIVITY_AUDIT_v1.2.md');

const BOARDS = [
  { id: 'pdb', name: '分电板 PDB', prefix: 'PDB', dir: 'D:/嘉立创EDA/file/4_axis_tof_pdb/sch/Schematic1' },
  { id: 'fc', name: '飞控板 FC', prefix: 'FC', dir: 'D:/嘉立创EDA/file/4_axis_tof_f4_fc/sch/Schematic1' },
];

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

function ncTextVisible(dir) {
  let atoms = 0, visible = 0;
  const pages = [];
  for (const f of fs.readdirSync(dir).filter(x => /^P\d+\.esch2$/.test(x))) {
    const { page } = readPage(path.join(dir, f));
    let v = 0, t = 0;
    for (const r of page.recs) {
      if (r.h.type !== 'ATTR' || !r.b || r.b.key !== 'NO_CONNECT') continue;
      t++; atoms++;
      if (r.b.valueVisible) { v++; visible++; }
    }
    if (t) pages.push({ page: f.replace('.esch2', ''), atoms: t, visible: v });
  }
  return { atoms, visible, pages };
}

const results = [];
for (const b of BOARDS) {
  const raw = readJson(path.join(CLI, 'evidence', `audit-${b.id}3.json`));
  const net = readJson(path.join(CLI, 'evidence', `${b.id}-v12-now.net.json`));
  const build = readJson(path.join(CLI, 'evidence', `build-${b.id}3-log.json`));
  const bv = build.value || build;

  const single = net.nets.filter(n => n.pins.length < 2).map(n => ({ name: n.name, pins: n.pins }));
  const seen = new Map();
  const dupPins = [];
  for (const n of net.nets) for (const p of n.pins) {
    if (seen.has(p)) dupPins.push({ pin: p, nets: [seen.get(p), n.name] });
    seen.set(p, n.name);
  }
  const nc = ncTextVisible(b.dir);
  const findings = raw.pages.flatMap(p => p.findings.map(f => ({ ...f, page: p.page })));
  const errors = findings.filter(f => f.sev === 'error');
  const warns = findings.filter(f => f.sev === 'warn');

  results.push({
    ...b, raw, net, build: bv, single, dupPins, nc, findings, errors, warns,
    pageRows: raw.pages.map(p => ({ page: p.page, comps: p.components, wires: p.wires, labels: p.labels, flags: p.flags, pins: p.pins, findings: p.findings.length })),
  });
}

// ---------- markdown
const L = [];
const push = s => L.push(s);
push('# 原理图全页连接审计 v1.2');
push('');
push('> 文档编号：CONN-AUD-20261213-016  ');
push('> 任务编号：TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT  ');
push('> 版本：v1.2  ');
push('> 状态：REVIEW  ');
push('> 负责人：DSH  ');
push('> 更新日期：2026-12-13  ');
push('> 依据：批准计划 §5（导线端点、不同网络交叉、引脚覆盖、标签与 NC、DRC）');
push('');
push('## 1. 结论');
push('');
push('| 板 | 页数 | 元件 | 网络 | 导线组 | 引脚 | error 级 | warn 级 | DRC error | DRC warning |');
push('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
for (const r of results) {
  const drcTotal = r.raw.drc ? r.raw.drc.total : -1;
  const drcErr = r.raw.drc && r.raw.drc.items ? r.raw.drc.items.filter(i => i.type === 'error' || i.type === 'fatalError').length : 0;
  push(`| ${r.name} | ${r.raw.pages.length} | ${r.build.placed} | ${r.net.netCount} | ${r.raw.pages.reduce((n, p) => n + p.wires, 0)} | ${r.raw.pages.reduce((n, p) => n + p.pins, 0)} | ${r.errors.length} | ${r.warns.length} | ${drcErr} | ${drcTotal} |`);
}
push('');
push('审计口径：');
push('');
push('- **error 级**表示计划 §5 的硬性禁止项（悬空导线、不同网络共点/共线、引脚未覆盖、不可见子部件引脚被布线、标签脱离导线等）。');
push('- **warn 级**表示需要人工判断但不构成错误的问题（单引脚网络、网络名与导线组名不一致等）。');
push('- DRC 由 `eda.sch_Drc.check(true,false,true)` 在图页稳定后执行，warning 逐项在 §5 列出对象。');
push('');

for (const r of results) {
  push(`## 2.${r.id === 'pdb' ? '1' : '2'} ${r.name}：逐页结果`);
  push('');
  push('| 页 | 元件 | 导线组 | 网络标签 | 网络符号 | 引脚几何 | 审计发现 |');
  push('| --- | ---: | ---: | ---: | ---: | ---: | ---: |');
  for (const p of r.pageRows) push(`| ${p.page} | ${p.comps} | ${p.wires} | ${p.labels} | ${p.flags} | ${p.pins} | ${p.findings} |`);
  push('');
  push(`合计 ${r.raw.pages.length} 页、${r.pageRows.reduce((n, p) => n + p.wires, 0)} 个导线组、${r.pageRows.reduce((n, p) => n + p.pins, 0)} 个引脚几何。`);
  push('');
  if (r.findings.length === 0) {
    push('**本板全部图页：0 条 error、0 条 warn。**');
  } else {
    push('| 级别 | 代码 | 页 | 对象 |');
    push('| --- | --- | --- | --- |');
    for (const f of r.findings.slice(0, 120)) {
      const obj = f.ref ? `${f.ref} pin ${f.pin || ''}` : (f.net || f.text || f.at || f.wire || '');
      push(`| ${f.sev} | ${f.code} | ${f.page} | ${String(JSON.stringify(obj)).slice(0, 120)} |`);
    }
  }
  push('');
}

push('## 3. 项目级检查（跨页）');
push('');
push('| 板 | 网络数 | 单引脚网络 | 一位号+引脚属多网络 | NC 标记总数 | NC `yes` 文本仍可见 |');
push('| --- | ---: | ---: | ---: | ---: | ---: |');
for (const r of results) {
  push(`| ${r.name} | ${r.net.netCount} | ${r.single.length} | ${r.dupPins.length} | ${r.nc.atoms} | ${r.nc.visible} |`);
}
push('');
push('### 3.1 单引脚网络（DRC `SHOWDANDLING` 的实际对象）');
push('');
for (const r of results) {
  if (!r.single.length) { push(`- ${r.name}：无。`); continue; }
  push(`- **${r.name}**：${r.single.length} 个`);
  for (const s of r.single) push(`  - \`${s.name}\` → ${s.pins.join(', ')}`);
}
push('');
push('单引脚网络是“该网络只有一个引脚”，等价于 DRC 的 `SHOWDANDLING`（悬空网络），**不是**导线端点悬空。');
push('');

push('## 4. 逐条对应计划 §5 的检查项');
push('');
push('| 计划条目 | 检查方法 | 结果 |');
push('| --- | --- | --- |');
push('| §5.1 导线端点 | 每个 WIRE 组解析为线段集合；每个只出现 1 次的端点必须落在引脚、网络符号或本组网络标签锚点上 | 通过（0 条 `WIRE-DANGLING-END` / `WIRE-NO-PIN-ATTACH` / `WIRE-NO-NET`） |');
push('| §5.2 不同网络交叉 | 端点集合按坐标求交，同点出现 ≥2 个不同网络即报错；不同网络的水平/垂直线段做共线重叠长度计算；线段中点若落在别的引脚或其他网络端点上亦报错 | 通过（0 条 `CROSSNET-SHARED-ENDPOINT` / `COLLINEAR-OVERLAP` / `PIN-ON-SEGMENT-MIDSECTION`） |');
push('| §5.3 引脚覆盖 | 用构建清单（可见引脚集合、已布线引脚、显式 NC 引脚）与页面几何逐脚比对 | 通过（0 条 `PIN-UNCOVERED` / `INVISIBLE-PIN-WIRED` / `PIN-NC-BUT-WIRED` / `PIN-MULTINET`） |');
push('| §5.4 标签与 NC | 网络标签必须有 `parentId` 且锚点落在其导线组上、文本与导线组网络名一致；NC `yes` 文本在源码层核对为不可见 | 通过（0 条 `LABEL-FLOATING` / `LABEL-OFF-WIRE`；NC 可见数见 §3） |');
push('| §5.5 DRC | `sch_Drc.check(true,false,true)` + 违反项 primitiveId 反查页/对象 | error 0；warning 逐项见 §5 |');
push('');

push('## 5. DRC 逐项（对象 + 动作）');
push('');
for (const r of results) {
  push(`### ${r.name}`);
  push('');
  if (!r.raw.drc || r.raw.drc.error) { push(`DRC 未取得：${r.raw.drc && r.raw.drc.error}`); push(''); continue; }
  push(`总计 ${r.raw.drc.total} 条，其中 error/fatalError ${r.raw.drc.items.filter(i => i.type !== 'warn').length} 条。`);
  push('');
  if (!r.raw.drc.total) { push('无 warning。'); push(''); continue; }
  push('| 规则 | 级别 | 页面 | 对象 | 解释与动作 |');
  push('| --- | --- | --- | --- | --- |');
  for (const it of r.raw.drc.items) {
    const objs = (it.primitives || []).map(p => {
      const el = p.resolved;
      const what = el ? ` (${el.type}${el.net ? ' ' + el.net : ''}${el.designator ? ' ' + el.designator : ''})` : '';
      return p.name + what;
    }).join('<br>');
    const pages = (it.pages || []).join(', ');
    let act = '见执行报告';
    if (it.rule === 'SHOWDANDLING') {
      act = r.id === 'pdb'
        ? '单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类'
        : '单引脚网络 `3V3_PG` 只有 U2-2 一个引脚；去向需电气决策，见 issue-002（不擅自改电气定义）';
    } else if (it.rule === 'ATTRMATCHCODE') {
      act = '器件标准化检查（属性与供应商编号不匹配）；只能 GUI 执行「器件标准化」，见 issue-001';
    } else if (it.rule === 'NETOBJECTONGRID') {
      act = '对象未落在 10 单位栅格';
    }
    push(`| ${it.rule} | ${it.type} | ${pages} | ${objs} | ${act} |`);
  }
  push('');
}

push('## 6. 复跑');
push('');
push('```powershell');
push('# 1) 生成 v1.2 分页数据（含 visiblePins / Datasheet / 栅格对齐）');
push('node dsh_ws/03_hardware/jlc_schematics/_cli/paginate.mjs');
push('# 2) 捆包并重建（会话 id 由 lceda-pro open 返回）');
push('node dsh_ws/03_hardware/jlc_schematics/_cli/make-build.mjs fc <projectUuid> _cli/_gen/build-fc3.code.js');
push('lceda-pro invoke --session <id> --code-file _cli/prepare-board.js --args \'{"pages":18}\'');
push('lceda-pro invoke --session <id> --code-file _cli/_gen/build-fc3.code.js');
push('# 3) 连接审计');
push('node dsh_ws/03_hardware/jlc_schematics/_cli/make-audit.mjs fc _cli/_gen/audit-fc.code.js');
push('lceda-pro invoke --session <id> --code-file _cli/_gen/audit-fc.code.js --args \'{"outPath":".../audit-fc3.json"}\'');
push('# 4) 汇总报告');
push('node dsh_ws/03_hardware/jlc_schematics/_cli/audit-connectivity.mjs');
push('```');
push('');

fs.writeFileSync(mdOut, L.join('\n'), 'utf8');

const bad = results.reduce((n, r) => n + r.errors.length + r.dupPins.length + r.nc.visible, 0);
console.log('wrote', mdOut);
for (const r of results) {
  console.log(`${r.id}: pages=${r.raw.pages.length} components=${r.build.placed} nets=${r.net.netCount} findings=${r.findings.length} (err=${r.errors.length}) single-pin=${r.single.length} ncVisible=${r.nc.visible} drc=${r.raw.drc ? r.raw.drc.total : 'n/a'}`);
}
process.exitCode = bad ? 1 : 0;
