# 原理图全页接线与 Datasheet 可追溯性修订计划

> 任务编号：TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT  
> 版本：v1.0  
> 状态：APPROVED  
> 计划负责人：Codex  
> 创建日期：2026-12-13  
> 批准人：用户  
> 批准依据：用户发现 FC P1 存在错位/悬空接线，要求检查全部图页、修复所有同类问题，并补齐芯片、阻容及连接器的参考数据手册

## 1. 问题定义

用户在 `FC_SCHEMATIC_v1.1_P1.png` 中发现 `PD2`、`PH0/PH1` 附近出现不属于当前信号引脚的 `GND` 短线和网络名。

Codex 定位到的直接原因：

- `STM32F405RGT6` 是双部件符号。
- 嘉立创 `sch_SourcePin.getGeometry` 对 `U1:1` 实例会返回该符号的全部 64 个几何引脚。
- v1.1 在 `U1:1` 页面没有过滤第二部件的 9 个电源脚，因此绘图引擎为不可见电源脚也创建了引出线。
- 同一 9 个电源脚又在 `U1:2` 电源页正确绘制，造成“视觉上有错位短线、网表中实际仍连通”的现象。

本任务不能只修截图中的一处。必须把“只对当前部件实际可见的引脚布线”固化为引擎规则，并在全部 28 页执行连接端点审计。

## 2. 任务目标

1. 修复 `U1:1` 和所有多部件器件的可见引脚过滤，禁止为不可见子部件引脚画线或设 NC。
2. 对 PDB 10 页、FC 18 页逐页检查所有导线、网络名、No-Connect、电源符号和器件引脚。
3. 修复所有错位、悬空、跨网重叠、不同网络共点或标签未落在导线端点的问题。
4. 为全部器件建立 Datasheet/参考资料追溯字段。
5. 生成 v1.2 PDF、PNG、网表、连接审计、Datasheet 清单和最终报告。

## 3. 版本与范围

允许 DSH 写入：

- `D:/嘉立创EDA/file/4_axis_tof_pdb`
- `D:/嘉立创EDA/file/4_axis_tof_f4_fc`
- `dsh_ws/03_hardware/jlc_schematics/`
- `dsh_ws/00_management/{reports,issues,logs}/`
- `dsh_ws/99_archive/`

版本规则：

- 新导出文件统一使用 `v1.2`。
- v1.1 导出物复制到 `dsh_ws/99_archive/SCHEMATICS_v1.1_2026-12-13/` 后再生成 v1.2。
- 不得修改 `codex_ws`、批准计划或 `WORKSPACE.md`。

非范围：

- 不做 PCB layout、Gerber、坐标文件、打板、采购或真实硬件操作。
- 不在本任务中冻结所有 BOM 料号；但必须明确区分“精确料号 Datasheet”与“通用系列参考”。

## 4. 必须修复的 MCU 问题

### 4.1 可见引脚集合

信号页 `U1:1` 只能绘制以下 55 个信号脚：

- 排除电源脚编号：1、12、13、18、19、32、48、63、64。
- 设置 `skipUnmapped: true`，但仅作为第二层保护。
- 引擎必须按引脚编号白名单/黑名单过滤，不能依赖返回的 64 个几何引脚全部遍历。

电源页 `U1:2` 只能绘制以下 9 个电源脚：

- 1 VBAT
- 12 VSSA
- 13 VDDA
- 18 VSS
- 19 VDD
- 32 VDD
- 48 VDD
- 63 VSS
- 64 VDD

验收硬门：

- FC P1 图中不再出现任何由电源脚产生的 `GND`、`3V3`、`3V3A` 短线。
- `PD2` 行只保留 `UART5_RX`，不得出现 `GND`。
- `PH0/PH1` 行只保留 `HSE_IN/HSE_OUT`，不得出现 `GND`。
- U1 网表仍为 64 脚，9 个电源脚仍进入正确网络。

### 4.2 多部件通用规则

对所有器件的放置数据增加明确的 `visiblePins` 或等价集合：

- 单部件器件：使用该部件的全部可见电气引脚。
- 多部件器件：只使用当前 `subPartName` 实际绘制出的引脚。
- `sch_SourcePin.getGeometry` 返回未被当前部件绘制的几何引脚时，不得布线、不得设 NC、不得生成网络名。

## 5. 全页连接审计

DSH 必须新增机器检查脚本，例如 `_cli/audit-connectivity.mjs`。至少检查：

### 5.1 导线端点

对每个 `WIRE`/`LINE` 组：

- 每条导线组必须至少有一个端点与当前页实际绘制引脚重合，或与电源符号/显式网络标签重合。
- 自由端必须落在该导线组的网络名锚点上。
- 不允许出现无网络名的导线组。
- 不允许端点悬空且既无引脚、无其他导线、也无网络标签。

### 5.2 不同网络交叉

- 不同网络名的导线不得共享端点。
- 不同网络名的水平/垂直线段不得共线重叠。
- T 型连接必须由端点落在另一导线端点或拆分点产生，不能因中间穿越误连。

### 5.3 引脚覆盖

- 每个实际可见的器件引脚必须满足：已连接或显式 No-Connect。
- 不可见子部件引脚不得出现在本页审计清单。
- 任一位号+引脚号不得同时属于两个网络。

### 5.4 标签和 NC

- 每个网络名锚点必须落在其所属导线组上。
- No-Connect 必须有“叉号”语义，`yes` 值文本不得显示。
- No-Connect 文字、位号、器件值不得相互重叠。

### 5.5 DRC

- 执行 `sch_Drc.check(true, false, true)`。
- `error`/`fatalError` 必须为 0。
- 报告每个 warning 的规则、页码、对象、坐标和解释。
- `SHOWDANDLING`、`NETOBJECTONGRID`、`ATTRMATCHCODE` 不得只写“已解释”；能自动修的必须修。

## 6. Datasheet 与参考资料要求

### 6.1 全部器件必须有追溯条目

生成 `DATASHEET_INDEX_v1.2.md`，每个位号一行，至少包含：

- RefDes
- 类别
- Value
- 厂商
- 厂商型号/系列
- LCSC/Supplier Part
- Datasheet URL 或本地资料路径
- 状态：
  - `EXACT`
  - `FAMILY_REFERENCE`
  - `TBD_BOM_FREEZE`

同时在嘉立创器件属性中补写 `Datasheet` 字段：

- 精确器件优先使用系统库或厂商原厂 Datasheet。
- 通用阻容允许使用明确厂商系列的家族 Datasheet，但必须同时标 `FAMILY_REFERENCE`，不得伪装成精确 MPN。
- 没有可靠厂商/系列的器件，必须写 `TBD_BOM_FREEZE`，并在报告里明确列出。

### 6.2 芯片和模块

以下必须有精确 Datasheet：

- STM32F405RGT6
- ICM-42688-P
- BMP390
- W25Q128JVSIQ
- TPS6282533
- TPS7A2033
- TPS22918
- TCA9548A
- TPS54620
- INA226
- TPS259540
- USBLC6-2SC6
- TPD4E05U06
- 8 MHz 晶振
- USB Type-C 连接器
- WS2812B
- 蜂鸣器
- 电调，若仍为 TBD，则其条目必须标 `TBD_BOM_FREEZE`
- 六路 VL53 模块，若仍为 TBD，则必须标 `TBD_BOM_FREEZE`

### 6.3 电阻、电容、电感、连接器

- 当前通用 `R0603`、`C0603`、`2.2uH`、`1uH` 不得继续空白。
- 可以选择明确的可替换系列作为 `FAMILY_REFERENCE`，例如统一 0603 电阻系列、0603/0805 陶瓷电容系列；但必须记录其仅用于原理图参考。
- 连接器必须记录 HX-1.25、PZ2.54、XT30、Type-C、测试点等对应系列资料；没有最终系列时标 `TBD_BOM_FREEZE`。
- 电阻、电容的精确 MPN 在 BOM 冻结时仍需按阻值、容值、耐压、精度、温漂和封装逐项替换。

### 6.4 Datasheet 可见性

- Datasheet 字段写入器件属性，但默认不在图面上显示，避免增加叠字。
- 追溯信息通过 `DATASHEET_INDEX_v1.2.md` 和网表属性复核。

## 7. 执行步骤

1. 读取本计划、v1.1 执行报告、目检记录、网表和用户截图问题记录。
2. 归档 v1.1 导出物并生成 SHA256。
3. 修改 `engine2.js` 和 `paginate.mjs`，为 U1:1 设置精确 55 信号脚集合，U1:2 保持 9 电源脚集合。
4. 重建 FC，确认截图中的 `GND` 短线消失。
5. 编写并运行全页连接审计，逐页列出所有异常并修复。
6. 修复 PDB P7、FC P5、FC P17 等已知文字叠压。
7. 审计全部器件 Datasheet 字段，补写能可靠获得的精确或系列资料。
8. 生成 `DATASHEET_INDEX_v1.2.md`，逐位号注明 `EXACT`、`FAMILY_REFERENCE` 或 `TBD_BOM_FREEZE`。
9. 重建 PDB/FC，导出 v1.2 PDF、PNG、网表和证据。
10. 重新打开两个 eprj3，复核页数、器件、网络和 PCB 0 图元。
11. 运行网表断言、连接审计、DRC、文字重叠检查和逐页目检。
12. 写执行报告、问题报告、评审输入和 SHA256。

## 8. 交付物

| 交付物 | 路径 |
| --- | --- |
| PDB v1.2 PDF | `dsh_ws/03_hardware/jlc_schematics/PDB_SCHEMATIC_v1.2.pdf` |
| FC v1.2 PDF | `dsh_ws/03_hardware/jlc_schematics/FC_SCHEMATIC_v1.2.pdf` |
| PDB/FC v1.2 网表 | `PDB_SCHEMATIC_v1.2.net`、`FC_SCHEMATIC_v1.2.net` |
| 逐页 PNG | `PDB_SCHEMATIC_v1.2_P*.png`、`FC_SCHEMATIC_v1.2_P*.png` |
| 连接审计 | `CONNECTIVITY_AUDIT_v1.2.md` |
| Datasheet 清单 | `DATASHEET_INDEX_v1.2.md` |
| 网表检查 | `SCHEMATIC_NET_CHECK_v1.2.md` |
| 目检记录 | `VISUAL_REVIEW_v1.2.md` |
| 原始检查脚本 | `_cli/audit-connectivity.mjs` 等 |
| 执行报告 | `dsh_ws/00_management/reports/TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT_execution-report.md` |

## 9. 验收标准

| 编号 | 验收项 | 通过条件 |
| --- | --- | --- |
| AC-001 | 截图问题修复 | FC P1 的 PD2/PH0/PH1 附近无电源脚短线 |
| AC-002 | 多部件规则 | 所有器件只绘制当前子部件的实际引脚 |
| AC-003 | 全页连接审计 | 28 页无悬空导线、无不同网络共点、无未覆盖引脚 |
| AC-004 | MCU 网表 | U1 仍为 64 脚，9 个电源脚正确 |
| AC-005 | 电气保持 | 所有既有网络与引脚不丢失，不新增错误网 |
| AC-006 | Datasheet 完整 | 每个位号都在索引中；芯片/模块为 `EXACT` 或无歧义动作项 |
| AC-007 | 阻容追溯 | 每个阻容都有系列参考或明确 `TBD_BOM_FREEZE` |
| AC-008 | DRC | 0 error；warning 清零或逐项有对象和动作 |
| AC-009 | 文字重叠 | 机器检查 0；逐页目检 0 |
| AC-010 | 导出与持久化 | PDF/PNG/网表可打开；两工程新会话重开正常 |
| AC-011 | 无 layout/采购 | PCB 0 图元；无 Gerber、订单、购物车 |

## 10. 停止与升级条件

- 必须 GUI 才能完成的符号/属性操作，写入问题报告并明确列出用户操作。
- 找不到精确 Datasheet 时，不得编造；记录 `TBD_BOM_FREEZE` 或 `FAMILY_REFERENCE`。
- 发现原理图功能冲突时停止受影响页，先报告，不擅自改电气定义。

## 11. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-13 | 根据用户发现的 MCU 悬空短线，建立全页连接和 Datasheet 审计任务 | Codex |
