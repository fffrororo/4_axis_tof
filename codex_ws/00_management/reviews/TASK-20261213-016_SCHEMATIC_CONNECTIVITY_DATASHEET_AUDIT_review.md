# Codex 评审：原理图 v1.2 全页接线与 Datasheet 追溯

> 文档编号：REV-20261213-016
> 任务编号：TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT
> 版本：v1.0
> 状态：CLOSED_WITH_ACTIONS
> 评审人：Codex
> 更新日期：2026-12-13
> 结论：`PASS_WITH_ACTIONS`

## 1. 评审结论

用户截图中的错位短线已完成根因修复，PDB 10 页和 FC 18 页也完成了全页机器连接审计。

- 截图中的 `PD2` 行现在只有 `UART5_RX`。
- `PH0/PH1` 行现在只有 `HSE_IN/HSE_OUT`。
- 28 页连接审计结果为 `0 error / 0 warning`。
- 与 v1.1 相比，PDB 48 个网络、FC 92 个网络的逐网络、逐引脚差异均为 0。
- `U1` 仍为 58 个已连接脚加 6 个显式 NC，合计 64 脚。
- DRC error 为 `0 / 0`；DRC warning 为 PDB 13 条、FC 2 条，均有对象和动作。
- 文本与文本重叠为 `0`。
- 两块 PCB 仍为 0 图元，未进入 layout，未采购、未下单、未上电。

本任务可以按“v1.2 参考原理图基线”关闭，但仍有 3 类动作未完成，因此结论不是无条件 `PASS`。

## 2. 验收复核

| 验收编号 | 结论 | 证据 | 备注 |
| --- | --- | --- | --- |
| AC-001 | PASS | `crop_fc_p1_v12.png`、`VISUAL_REVIEW_v1.2.md` | 截图中错位短线已消失 |
| AC-002 | PASS | `engine2.js`、`build-fc3-log.json` | 多部件符号未声明 `visiblePins` 时直接报错 |
| AC-003 | PASS | `CONNECTIVITY_AUDIT_v1.2.md` | 28 页 `0 error / 0 warning` |
| AC-004 | PASS | `SCHEMATIC_NET_CHECK_v1.2.md` | 58 已连接 + 6 NC = 64；9 个电源脚入网正确 |
| AC-005 | PASS | `netdiff-pdb.json`、`netdiff-fc.json` | 与 v1.1 相比新增/删除网络和引脚均为 0 |
| AC-006 | PASS_WITH_ACTIONS | `DATASHEET_INDEX_v1.2.md` | 全部位号可追溯；精确资料仍需 BOM 冻结时补齐 |
| AC-007 | PASS_WITH_ACTIONS | `DATASHEET_INDEX_v1.2.md` §3 | 通用阻容均有占位和动作，但尚未冻结精确 MPN |
| AC-008 | PASS_WITH_ACTIONS | `CONNECTIVITY_AUDIT_v1.2.md` §5 | 0 error；15 条 warning 均有对象和处置动作 |
| AC-009 | PASS_WITH_ACTIONS | `VISUAL_REVIEW_v1.2.md` | 文本×文本为 0；标题栏区域叠压仍有 211 条 |
| AC-010 | PASS | PDF、PNG、网表、持久化证据 | 28 张 PNG、2 个 PDF、2 个网表均通过复核 |
| AC-011 | PASS | 执行报告 §8、持久化证据 | 未做 layout、Gerber、采购、下单或真实硬件操作 |

## 3. 主要发现

### F-01 `MINOR`：两处器件需要 GUI 标准化

- PDB P1 的 `R2`：`ATTRMATCHCODE`。
- FC P14 的 `J10`：`ATTRMATCHCODE`。

当前 CLI 没有公开的“器件标准化”写接口，需在嘉立创 EDA GUI 处理。该告警不影响本次网表连通性，但应在 layout 或 BOM 冻结前关闭。

### F-02 `MINOR`：FC `3V3_PG` 仍是单引脚网络

`3V3_PG` 只连接 `U2-2`，是 Buck 的 Power-Good 输出。当前没有接 MCU GPIO、测试点或板间连接器，因此 DRC 报 `SHOWDANDLING`。这是电气定义缺失，不应由 DSH 自行猜测。

推荐方案 A：接到一个经引脚表复核的空闲 MCU GPIO 或测试点。若首版不使用 Power-Good，可选择方案 B，显式 No-Connect。

### F-03 `MINOR`：标题栏区域叠压未清零

机器统计为 PDB 64 条、FC 147 条，合计 211 条。它是器件文字进入图框标题栏矩形，不是导线悬空，也不是文本与文本互相覆盖。该问题在 v1.1 已存在。

彻底修复需要改变 A4 页面纵向预算，页数可能从 28 页增加到约 76 页；也可单独立项试验 A3 图幅。当前不应在未确认交付形态时静默重排。

### F-04 `INFO`：Datasheet 覆盖不等于所有料号已冻结

索引共 192 条，覆盖全部 189 个实际位号、`U1:2` 和 2 个外部模块：

- `EXACT`：53 条。
- `FAMILY_REFERENCE`：39 条。
- `TBD_BOM_FREEZE`：100 条。

计划点名的 13 颗核心芯片均为 `EXACT`。但通用 `R0603`、`C0603`、电感、部分连接器、WS2812B、XT30、8 MHz 晶振、USB-C、蜂鸣器、保险、电调和六路 VL53 模块仍未全部取得精确原厂 Datasheet。

因此可以确认“每个位号都有追溯条目”，不能确认“所有器件都已拥有精确原厂 Datasheet”。BOM 冻结前必须逐项关闭。

### F-05 `INFO`：评审期间修正哈希清单自引用

原始 `SHA256SUMS_v1.2.txt` 把清单自身也纳入，导致逐项校验时该条必然不匹配；同时 `paginate.mjs` 末尾有多余空行。评审时删除自引用条目和空行，当前清单为 59 个实际产物，逐项哈希与文件存在性校验通过。该修正只涉及证据完整性，不改变任何电路、网表或导出图。

## 4. 偏差与风险

- 每页悬空电源符号被删除，改由网络标签承载网络名；网表差异为 0。
- No-Connect 的 `yes` 文本通过编辑 `.esch2` 隐藏；格式校验通过，叉号语义保留。
- 标题栏叠压数量比 v1.1 略有增加，原因是绘图起点下移；未发现新增接线错误。
- 当前资料足以继续参考原理图迭代，不足以直接进入生产冻结、layout 完成或打板下单。

## 5. 用户需要完成的动作

| 动作 | 负责人 | 关闭条件 | 关联记录 |
| --- | --- | --- | --- |
| 在 GUI 标准化 PDB `R2`、FC `J10` | 用户，之后由 DSH 复跑 | 两条 `ATTRMATCHCODE` 归零 | issue-001 |
| 决定 `3V3_PG` 去向 | 用户 | 选定 GPIO、测试点或显式 NC | issue-002 |
| 决定标题栏叠压修复方式 | 用户 | 接受现状、A3 试验或增加页数 | issue-003 |
| BOM 冻结时补齐精确料号和 Datasheet | 用户与 DSH | 100 条 `TBD_BOM_FREEZE` 逐项关闭 | Datasheet 索引 §3 |

## 6. 关闭记录

- 是否允许关闭本任务：允许，状态为 `PASS_WITH_ACTIONS`。
- 是否允许进入 layout：不允许，需先关闭本评审动作项。
- 是否允许打板或采购：不允许。
- 是否涉及真实硬件或生产动作：否，本任务未上电、未下单、未生成生产包。
