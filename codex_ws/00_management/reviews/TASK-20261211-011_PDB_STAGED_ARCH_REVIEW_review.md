# 方形分电板与分阶段计算架构评审结论

> 文档编号：REV-20261211-011  
> 任务编号：TASK-20261211-011_PDB_STAGED_ARCH_REVIEW  
> 版本：v1.0  
> 状态：PASS_WITH_ACTIONS  
> 评审人：Codex  
> 更新日期：2026-12-11

## 1. 结论

接受 DSH 的独立评审。任务 6/6 验收项覆盖，输入文件未被修改，未执行采购、EDA、打板、上电或飞行。

用户提出的“分电板统一供电、H743 先行、算力不足再上伴飞板”方向成立。v0.1 不能进入原理图，但问题可以在不改路线的前提下修正。本轮已生成 v0.7 架构、v0.2 分电板 BOM 和 v0.4 质量预算。

## 2. 已采纳的阻塞

| 原编号 | 问题 | 本轮处理 |
| --- | --- | --- |
| PDB-PWR-001 | 5A buck 热余量不足 | 改 6A 同步 buck 候选 TPS54620，热设计列原理图门 |
| PDB-PWR-002 | 电池短路无清除路径 | 增加 25A 输入保险 |
| PDB-PWR-003 | TVS 位置可能造成反接短路 | 固定 F1 -> Q1 -> TVS -> 分流 |
| PDB-PWR-004 | USB 与 PDB 5V 反灌 | 飞控增加 USB/PDB power mux/ORing |
| PDB-MECH-001 | 70mm/2mm 承力板与 25g 冲突 | 改为 60–62mm 中央板，不承担机臂主承力 |
| PDB-BOM-001 | buck 外围缺料 | 反馈、补偿、自举、电感与热焊盘列入 BOM |
| PDB-BOM-002 | INA LDO 输入不明 | 固定取 buck 后 5V |
| PDB-BOM-003 | 反接保护无型号 | 保留原理图前阻塞 |
| PDB-BOM-004 | TPS22965 无限流 | 改三路可调限流 eFuse |

质量修正：60 mm 分电板本体约 19.3 g，加入约 2 g 输入保险后按 21.3 g 预算；62 mm 含保险约 22.3 g。Stage 1 基线约 149.5 g，Stage 2 约 162.5 g。

## 3. 阶段预留

Stage 1 必须完成：

- FC/ToF/Companion 三路 5V 均贴装 eFuse、输出电容和测试点。
- 飞控预留伴飞 UART、EN、SYNC、RESET 和安装孔。
- ToF 5V 增加 FC/CP 焊桥。
- 分电板同时兼容 4 独立和 4 合 1 电调。
- VBAT_SENSE 作为独立线进入飞控 ADC。
- USB 和 PDB 5V 具备反灌阻断。

## 4. 仍阻塞原理图冻结

1. 60–62 mm 实际板框与孔位。
2. TPS54620 手册、JLC 封装和热计算。
3. 20A 反接保护器件。
4. 25A 保险封装和更换方式。
5. 三路 eFuse 实际料号和 ILIM。
6. INA226 地址、校准和 PX4 驱动。
7. I2C 掉电反灌隔离。
8. TOFSense-M 官方资料和六路 UART 引脚。
9. 功率 QFN/DFN 的装配路线，建议只对功率器件使用嘉立创 SMT。

## 5. 证据

- `dsh_ws/03_hardware/PDB_STAGED_ARCH_REVIEW_v0.1.md`
- `dsh_ws/00_management/reports/TASK-20261211-011_PDB_STAGED_ARCH_REVIEW_execution-report.md`
- `dsh_ws/03_hardware/calc/TASK-20261211-011_pdb_stage_calc.ps1`
- `codex_ws/02_architecture/FC_ARCHITECTURE_v0.7.md`
- `codex_ws/03_hardware/POWER_DISTRIBUTION_BOARD_BOM_v0.2_DRAFT.md`
- `codex_ws/03_hardware/SYSTEM_MASS_BUDGET_v0.4.md`

## 6. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-11 | 完成分电板评审复核并生成 v0.7/v0.2/v0.4 | Codex |
