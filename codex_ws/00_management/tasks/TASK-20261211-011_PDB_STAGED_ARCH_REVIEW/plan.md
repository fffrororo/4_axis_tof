# 方形分电板与分阶段计算架构评审计划

> 任务编号：TASK-20261211-011_PDB_STAGED_ARCH_REVIEW  
> 版本：v1.0  
> 状态：APPROVED  
> 计划负责人：Codex  
> 创建日期：2026-12-11  
> 批准人：用户  
> 批准依据：用户提出方形分电板统一供电与“H743 先行、算力不足再加文献伴飞板”的方案，并要求评审

## 1. 目标

独立评审方形分电板、总电流检测、5V 电源分配和 H743 到伴飞板的阶段升级方案，找出结构、电流测量、电源、热设计和接口阻塞。

## 2. 输入

| 输入 | 路径 | 版本 |
| --- | --- | --- |
| 工作区规则 | `WORKSPACE.md` | v2.1 |
| 方案评审 | `codex_ws/02_architecture/PDB_STAGED_COMPUTE_ASSESSMENT_v0.1.md` | v0.1 |
| 系统架构 | `codex_ws/02_architecture/FC_ARCHITECTURE_v0.6.md` | v0.6 |
| 分电板 BOM | `codex_ws/03_hardware/POWER_DISTRIBUTION_BOARD_BOM_v0.1_DRAFT.md` | v0.1 |
| 质量预算 | `codex_ws/03_hardware/SYSTEM_MASS_BUDGET_v0.3.md` | v0.3 |
| 上一轮评审 | `dsh_ws/03_hardware/MASS_POWER_BOM_REVIEW_v0.1.md` | v0.1 |

## 3. 范围

- 评审 2S、GF3018、20A 瞬态母线和 4 路 ESC 分配。
- 评审 INA226 + 0.25 mΩ 的总电流/电压检测。
- 评审 5V/5A buck、飞控 3A 支路和伴飞 3A 支路。
- 评审方形分电板作为中央底板的机械风险。
- 评审 H743 Stage 1 与 LicheeRV Nano Stage 2 的接口延续性。
- 审计 BOM 的缺料、热设计、连接器和保护器件。

## 4. 非范围

- 不绘制原理图或 layout。
- 不锁定分电板外形和孔位。
- 不采购、打板、上电或飞行。
- 不修改 `codex_ws`。
- 不替用户决定是否将 FR4 作为主要承力结构。

## 5. 交付物

- `dsh_ws/03_hardware/PDB_STAGED_ARCH_REVIEW_v0.1.md`
- `dsh_ws/00_management/reports/TASK-20261211-011_PDB_STAGED_ARCH_REVIEW_execution-report.md`

## 6. 验收标准

| 编号 | 验收项 | 通过条件 |
| --- | --- | --- |
| AC-001 | 电源拓扑 | 逐项核对 20A 母线、5V 5A 和两路 3A 分支 |
| AC-002 | 电流检测 | 核对分流、INA226、I2C、PX4 接口和线束 |
| AC-003 | 结构风险 | 明确指出 PCB 承力、板框和重量的阻塞 |
| AC-004 | 阶段升级 | 给出 Stage 1 到 Stage 2 的必要预留和变更清单 |
| AC-005 | BOM 审计 | 找出至少 5 个器件/热/连接器复核项 |
| AC-006 | 安全声明 | 未采购、打板、上电或修改 codex_ws |

## 7. 停止条件

- 输入缺失或版本不一致。
- 需要实际 EDA、采购或硬件操作。
- 分电板承力要求无法在缺少尺寸时判断，应标记待确认而非猜测。

## 8. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-11 | 基于用户的方形分电板与阶段计算方案建立评审任务 | Codex |
