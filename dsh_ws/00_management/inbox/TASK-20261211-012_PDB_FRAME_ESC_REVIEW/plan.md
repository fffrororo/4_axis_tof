# 一体分电板与 0.6 g 电调评审计划

> 任务编号：TASK-20261211-012_PDB_FRAME_ESC_REVIEW  
> 版本：v1.0  
> 状态：APPROVED  
> 计划负责人：Codex  
> 创建日期：2026-12-11  
> 批准人：用户  
> 批准依据：用户提供 0.6 g 单电调参数，指定分电板机架一体，并要求先做嘉立创 CLI 效果图

## 1. 目标

评审 90 mm 一体分电板概念、4 × 0.6 g 电调配置、GF3018 电流余量、PCB 承力风险、质量预算和嘉立创 CLI 预览产物，判断是否可以进入真实封装与原理图阶段。

## 2. 输入

- `codex_ws/01_requirements/references/esc-micro-0.6g-1-2s.jpg`
- `codex_ws/03_hardware/ESC_SELECTION_v0.1.md`
- `codex_ws/03_hardware/PDB_FRAME_CONCEPT_v0.1.md`
- `codex_ws/02_architecture/FC_ARCHITECTURE_v0.8.md`
- `codex_ws/03_hardware/SYSTEM_MASS_BUDGET_v0.5.md`
- `codex_ws/03_hardware/jlc_preview/PDB_FRAME_RENDER_v0.1.png`
- `codex_ws/03_hardware/jlc_preview/PDB_FRAME_RENDER_v0.1.svg`

## 3. 范围

- 评审 0.6 g 电调的电流、热、协议和安装风险。
- 评审 90 mm 一体 PCB 的结构、质量和安装孔。
- 复核 Stage 1/2 质量与 GF3018 推重比。
- 审计 JLC CLI 工程与效果图是否足以支持下一步。
- 检查进入真实封装/原理图前还缺什么。

## 4. 非范围

- 不采购、不测试真实电调。
- 不画最终 layout/Panel。
- 不修改 `codex_ws`。
- 不发布 Gerber/BOM 生产包。

## 5. 交付物

- `dsh_ws/03_hardware/PDB_FRAME_ESC_REVIEW_v0.1.md`
- `dsh_ws/00_management/reports/TASK-20261211-012_PDB_FRAME_ESC_REVIEW_execution-report.md`

## 6. 验收标准

| 编号 | 验收项 | 通过条件 |
| --- | --- | --- |
| AC-001 | 电调余量 | 给出 GF3018 下持续/峰值余量和热门 |
| AC-002 | 一体板结构 | 评估 1.6/2.0 mm、衬套、90 mm 外形 |
| AC-003 | 质量预算 | 复算 Stage 1/2 质量和推重比 |
| AC-004 | JLC 预览 | 评审 CLI 工程、效果图和图元完整性 |
| AC-005 | 采购前信息 | 列出至少 5 个缺失参数 |
| AC-006 | 安全声明 | 未采购、打板、上电或修改 codex_ws |

## 7. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-11 | 建立一体分电板与微型电调评审 | Codex |
