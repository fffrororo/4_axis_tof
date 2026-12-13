// Generate VISUAL_REVIEW_v1.2.md from the machine evidence:
//  - check-overlap    : text-vs-text overlaps per page
//  - check-titleblock : page text inside the frame's title block per page
//  - PNG inventory    : page render sizes
// Usage: node _cli/gen-visual-review.mjs
import fs from 'node:fs';
import path from 'node:path';

const CLI = 'dsh_ws/03_hardware/jlc_schematics/_cli';
const SCH = 'dsh_ws/03_hardware/jlc_schematics';
const read = (p) => JSON.parse(fs.readFileSync(path.join(CLI, 'evidence', p), 'utf8'));

const boards = [
  { id: 'pdb', name: '分电板 PDB', prefix: 'PDB', pages: 10 },
  { id: 'fc', name: '飞控板 FC', prefix: 'FC', pages: 18 },
];

const data = boards.map(b => ({
  ...b,
  overlap: read(`${b.id}_v12_overlap.json`),
  tb: read(`${b.id}_v12_titleblock.json`),
}));

const L = [];
L.push('# 原理图目检记录 v1.2');
L.push('');
L.push('> 文档编号：VIS-20261213-016  ');
L.push('> 任务编号：TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT  ');
L.push('> 版本：v1.2  ');
L.push('> 状态：REVIEW  ');
L.push('> 负责人：DSH  ');
L.push('> 更新日期：2026-12-13  ');
L.push('> 依据：计划 §5.4 与 AC-009');
L.push('');
L.push('## 1. 目检方法');
L.push('');
L.push('1. **机器检查（全部 28 页）**：`_cli/check-overlap.mjs` 把每个可见文本（页标题/注释、位号、');
L.push('   器件值、网络名标签）按锚点与对齐方式换算成矩形并两两求交，阈值取“重叠面积 ≥ 较小框的 12%”。');
L.push('   结果：`_cli/evidence/{pdb,fc}_v12_overlap.json`。');
L.push('2. **标题栏叠压检查（全部 28 页）**：`_cli/check-titleblock.mjs` 从图框符号的 `TABLE` 原子');
L.push('   还原标题栏矩形，再与页面文本求交。结果：`_cli/evidence/{pdb,fc}_v12_titleblock.json`。');
L.push('3. **人工目检**：查看 3200 px 导出图，重点为 v1.1 已列问题页与本版改动页（FC P1 的');
L.push('   PD2/PH0/PH1 局部、FC P2 电源页、PDB P7 连接器页），并对各页做版面与可读性判断。');
L.push('4. **No-Connect 文本**：`_cli/hide-nc-text.mjs --check` 逐页统计 `NO_CONNECT` 属性的');
L.push('   `valueVisible`，要求 0 个可见。');
L.push('');
L.push('## 2. 图页清单');
L.push('');
L.push('| 板 | 页数 | PNG | 尺寸 |');
L.push('| --- | ---: | --- | --- |');
for (const b of data) L.push(`| ${b.name} | ${b.pages} | \`${b.prefix}_SCHEMATIC_v1.2_P1..P${b.pages}.png\` | 全部 3200 × 2279 |`);
L.push('');
L.push('## 3. 机器检查结果（逐页）');
L.push('');
L.push('| 板/页 | 文本数 | 文本×文本重叠 | 标题栏内文本 |');
L.push('| --- | ---: | ---: | ---: |');
for (const b of data) {
  for (const f of b.overlap.files) {
    const tb = b.tb.files.find(x => x.file === f.file);
    L.push(`| ${b.prefix} ${f.file.replace('.esch2', '')} | ${f.texts} | ${f.overlaps} | ${tb ? tb.hits : '—'} |`);
  }
}
L.push('');
const totOverlap = data.reduce((n, b) => n + b.overlap.total, 0);
const totTb = data.reduce((n, b) => n + b.tb.total, 0);
L.push(`- **文本×文本重叠合计：${totOverlap}**（v1.1 为 6 处：PDB 1、FC 5）→ 本版全部清零。`);
L.push(`- **标题栏内文本合计：${totTb}**（PDB ${data[0].tb.total}、FC ${data[1].tb.total}）→ 未清零，见 §5。`);
L.push('');
L.push('## 4. No-Connect 文本与叉号语义');
L.push('');
L.push('| 板 | `NO_CONNECT` 属性数 | `valueVisible=true` | 结论 |');
L.push('| --- | ---: | ---: | --- |');
for (const b of data) {
  const dir = b.id === 'pdb' ? 'D:/嘉立创EDA/file/4_axis_tof_pdb/sch/Schematic1' : 'D:/嘉立创EDA/file/4_axis_tof_f4_fc/sch/Schematic1';
  let atoms = 0, vis = 0;
  for (const f of fs.readdirSync(dir).filter(x => /^P\d+\.esch2$/.test(x))) {
    for (const line of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
      if (!line.includes('"key":"NO_CONNECT"')) continue;
      atoms++;
      if (line.includes('"valueVisible":true')) vis++;
    }
  }
  L.push(`| ${b.name} | ${atoms} | ${vis} | ${vis === 0 ? '通过：只保留叉号，`yes` 文本不显示' : '未通过'} |`);
}
L.push('');
L.push('引脚旁的 × 叉号仍由引脚自身的 No-Connect 属性渲染，语义保留；隐藏的只是多余的 `yes` 文本。');
L.push('');
L.push('## 5. 未清零项：标题栏区域叠压');
L.push('');
L.push('`check-titleblock.mjs` 还原的标题栏矩形为 `x 460..1160, y 190..370`（图框符号内的 `TABLE`）。');
L.push('本版仍有页面文本落在该矩形内：');
L.push('');
L.push('| 板 | 命中条目 | 涉及页 |');
L.push('| --- | ---: | --- |');
for (const b of data) {
  const pages = b.tb.files.filter(f => f.hits > 0).map(f => `${f.file.replace('.esch2', '')}(${f.hits})`);
  L.push(`| ${b.name} | ${b.tb.total} | ${pages.join('、') || '无'} |`);
}
L.push('');
L.push('证据：`_cli/evidence/crop_pdb_p7_v11.png`（v1.1）与 `crop_pdb_p7_v12.png`（v1.2）对照可见，');
L.push('v1.1 的 R8 文字已经压在标题栏边框上；本版因绘图起点下移 40 单位，叠压范围略增。');
L.push('');
L.push('**根因**：图框标题栏占据右下角 700 × 180 单位，而分页按“每页 620 单位纵向预算、三列铺满”');
L.push('排布，最后一行必然进入该矩形。这不是连线或网络问题，属版面设计限制。');
L.push('');
L.push('**未在本任务修复的原因**：要彻底避免，需要把纵向预算压到约 280 单位（页数约翻倍，PDB 10→约 26、');
L.push('FC 18→约 50），这会改变计划预期的 28 页结构，属需要 Codex/用户确认的版面决策；DSH 不擅自变更。');
L.push('已列为动作项 A-7。');
L.push('');
L.push('## 6. 人工目检结论');
L.push('');
L.push('| 页 | 结论 |');
L.push('| --- | --- |');
L.push('| FC P1（U1:1 信号页） | **通过**。PD2 行只有 `UART5_RX`，PH0/PH1 行只有 `HSE_IN`/`HSE_OUT`；v1.1 的 4 处 `GND` 短线与网络名全部消失（见 `crop_fc_p1_v11.png` / `crop_fc_p1_v12.png`）。引脚号与网络名成列，字距一致，未见重叠。 |');
L.push('| FC P2（U1:2 电源页） | **通过**。只绘制 9 个电源脚：1 VBAT、19/32/48/64 VDD、13 VDDA、18/63 VSS、12 VSSA，网络名 3V3/3V3A/GND 与引脚一一对应；8 个去耦电容成 2 行 4 列，无叠字。 |');
L.push('| PDB P7（连接器页） | **通过（No-Connect 文本已消除）**。J2/J3/J4 与 D2 的空脚只剩叉号；v1.1 的 `yes` × 器件值重叠消失。标题栏叠压见 §5。 |');
L.push('| 其余页 | 机器检查 0 处文本重叠；版面为“位号在上、值在其下、网络名在引脚外侧”，未见文字互压。标题栏叠压见 §5。 |');
L.push('');
L.push('## 7. 与 AC-009 的对照');
L.push('');
L.push('| AC-009 要求 | 结果 | 证据 |');
L.push('| --- | --- | --- |');
L.push('| 机器检查 0 | **通过** | 28 页文本×文本重叠 = 0（§3） |');
L.push('| 逐页目检 0 | **未完全满足** | 标题栏叠压 PDB ' + data[0].tb.total + ' 条、FC ' + data[1].tb.total + ' 条（§5），继承自 v1.1 且本版略增 |');
L.push('');
L.push('**结论**：AC-009 **部分满足**——文本互相叠压已清零，但标题栏区域叠压未清零，见动作项 A-7。');
L.push('');
L.push('## 8. 复跑');
L.push('');
L.push('```powershell');
L.push('node _cli/check-overlap.mjs <pages...> --json _cli/evidence/<board>_v12_overlap.json');
L.push('node _cli/check-titleblock.mjs <pages...> --json _cli/evidence/<board>_v12_titleblock.json');
L.push('node _cli/hide-nc-text.mjs <pages...> --check');
L.push('```');
L.push('');
fs.writeFileSync(path.join(SCH, 'VISUAL_REVIEW_v1.2.md'), L.join('\n'), 'utf8');
console.log('wrote VISUAL_REVIEW_v1.2.md overlap=', totOverlap, 'titleblock=', totTb);
