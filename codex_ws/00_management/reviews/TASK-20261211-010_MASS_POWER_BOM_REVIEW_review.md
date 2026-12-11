# 整机质量、动力与 v0.4 BOM 评审结论

> 文档编号：REV-20261211-010  
> 任务编号：TASK-20261211-010_MASS_POWER_BOM_REVIEW  
> 版本：v1.0  
> 状态：PASS_WITH_ACTIONS  
> 评审人：Codex  
> 更新日期：2026-12-11

## 1. 结论

接受 DSH 的执行报告和技术评审。计划内 7/7 步骤完成，6/6 验收标准通过，输入文件未被修改，未执行采购、EDA、打板、上电或飞行。

DSH 发现的质量、电源和接口问题成立，本轮任务按 `PASS_WITH_ACTIONS` 关闭。行动已转写到 v0.5 架构、v0.5 BOM 和 v0.2 质量预算；尚未关闭的采购与选型项进入下一阶段。

## 2. 已采纳的阻塞项

| 原编号 | 问题 | 本轮处理 | 状态 |
| --- | --- | --- | --- |
| BLK-01 | 电流分流与“电机电流不进板”矛盾 | v0.5 改为电池总电流经过板上 0.5 mΩ 分流 | 设计已修正，待原理图核对 |
| BLK-02 | 5V 3A 与 TPS22918 2A 余量不足 | v0.5 改为 5V/5A buck + 6A 伴飞开关 + 本地 2A ToF 开关 | 器件料号待核对 |
| BLK-03 | 六路 ToF 加飞控链路需要至少 7 路 UART | v0.5 增加 UART 数量门和 SC16IS762 扩展备选 | 采购前阻塞 |
| BLK-04 | USB/电池 ORing 未冻结 | 保留为原理图前阻塞项 | 未关闭 |
| BLK-05 | VBAT 分压等最小系统件缺失 | v0.5 增加 VBAT、VBUS、BOOT0、NRST、VREF+ | BOM 已修正 |
| BLK-06 | TOFSense-M 官方规格与质量未证实 | 建立官方数据手册/称重采购门 | 采购前阻塞 |

## 3. 已采纳的口径修正

- v0.1 账面基线 145.8 g 被错误写成 146.0 g，已修正。
- 吸收 6 g/电机、桨固定件、H743 连接器后，v0.2 基线改为 149.7 g。
- 160 g 对 3030 只对应台架 2.075:1，不得作为自由飞行上限。
- 3030 台架 2.1:1 最大质量为 158.1 g；按 k=0.93 装机修正仅对应 147.0 g。
- GF3018 提升推力余量，列为首版主测试桨；仍需四机同架实测。

## 4. 未关闭行动

1. 取得 TOFSense-M 官方数据手册、重量、供电、UART 电平和连接器。
2. 冻结 LicheeRV Nano 型号、RAM 版本、可用 UART 数和峰值电流。
3. 若 UART 不足，选择 SC16IS762 扩展或更合适的伴飞平台。
4. 冻结 USB/电池 ORing 与 20A 主母线反接保护器件。
5. 核对 TPS54560、TPS22965N、TPS6282533 的订购号、封装和 JLC 可用性。
6. 用户决定首版是否使用 GF3018、无图传和板上总电流检测。
7. 采购后完成 G1 干重与四机同架推力测试。

## 5. 证据

- `dsh_ws/00_management/reports/TASK-20261211-010_MASS_POWER_BOM_REVIEW_execution-report.md`
- `dsh_ws/03_hardware/MASS_POWER_BOM_REVIEW_v0.1.md`
- `dsh_ws/03_hardware/calc/TASK-20261211-010_mass_power_calc.ps1`
- `codex_ws/03_hardware/SYSTEM_MASS_BUDGET_v0.2.md`
- `codex_ws/02_architecture/FC_ARCHITECTURE_v0.5.md`
- `codex_ws/03_hardware/FC_BOM_v0.5_DRAFT.md`

## 6. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-11 | 完成 DSH 评审复核，接受六项阻塞并生成 v0.5 行动 | Codex |
