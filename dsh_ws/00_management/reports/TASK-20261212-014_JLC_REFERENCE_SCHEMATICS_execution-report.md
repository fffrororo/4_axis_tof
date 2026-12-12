# 执行报告：嘉立创 CLI 两块 PCB 参考原理图

> 文档编号：RPT-20261212-014  
> 任务编号：TASK-20261212-014_JLC_REFERENCE_SCHEMATICS  
> 版本：v1.0  
> 状态：REVIEW  
> 负责人：DSH  
> 更新日期：2026-12-12  
> 关联计划：`dsh_ws/00_management/inbox/TASK-20261212-014_JLC_REFERENCE_SCHEMATICS/plan.md` v1.0（APPROVED）  
> 前次执行：本任务曾因文件沙箱与 Electron 无法启动而 BLOCKED（报告已归档为
> `dsh_ws/99_archive/TASK-20261212-014_JLC_REFERENCE_SCHEMATICS_execution-report_v0.1_BLOCKED_2026-12-12.md`，
> 问题记录见 `…_issue-001_JLC_CLI_SANDBOX_BLOCKED.md`）。本次在 `danger-full-access` 环境下重跑，该阻塞已消除。

## 1. 结论摘要

计划 §7 的 10 个步骤**全部执行**，两块独立 eprj3 工程已生成并可重新打开：

| 工程 | 路径 | 原理图 | 图页 |
| --- | --- | --- | --- |
| 分电板 | `D:/嘉立创EDA/file/4_axis_tof_pdb` | `Schematic1` | P1–P4（4 页，默认 A4） |
| 飞控板 | `D:/嘉立创EDA/file/4_axis_tof_f4_fc` | `Schematic1` | P1–P6（6 页，默认 A4） |

- 分电板：**65** 个器件、**48** 个网络、**183** 个连接点、183 条带网络名的引出线、18 个显式 No-Connect。
- 飞控板：**124** 个器件、**92** 个网络、**392** 个连接点、401 条带网络名的引出线、60 个显式 No-Connect。
- 网络核对：分电板 19/19 项断言通过；飞控板 50 项断言中 47 项通过、**3 项未通过**，全部源于 MCU 符号的隐藏电源引脚（`issue-002`），已按计划停止该部分验证并提交问题报告。
- 未进行任何 layout、Gerber、BOM 下单、报价、购物车、打板、上电或烧录。

## 2. 执行环境与工具

| 项目 | 值 | 取证方式 |
| --- | --- | --- |
| 操作系统 | Windows，用户 `asus` | 会话环境 |
| 本会话文件策略 | `danger-full-access`（审批提示关闭） | 运行时上下文 |
| 嘉立创 EDA 专业版 | `JLCEDA Pro 4.1.128.eafc08c2` | `lceda-pro --help` 首行 |
| CLI 可执行文件 | `D:\嘉立创EDA\lceda-pro\lceda-pro.exe`（4.1.128.0） | `Get-Command lceda-pro` |
| 运行模式 | `HALF_OFFLINE` | `lceda-pro mode query` |
| Node.js（仅用于网表核对脚本） | v24.15.0 | `node --version` |
| PowerShell | 7.x（pwsh） | 会话运行时 |

命令发现与 API 取证（计划 §7-1）：

```
lceda-pro --help
lceda-pro doctor            -> {"ok":true,"value":{"endpoint":"JLCEDAPro783d9722",...}}
lceda-pro doc api
lceda-pro doc api --class-name SCH_SourcePrimitiveComponent --method-name add
lceda-pro doc api --class-name ISCH_SourcePrimitiveWireAddOptions
lceda-pro doc format        （已查阅，未使用）
```

## 3. 实际执行步骤与证据

| # | 计划步骤 | 实际做法 | 证据 |
| ---: | --- | --- | --- |
| 1 | 用 `doctor`/`--help`/`doc` 确认版本与 API | 全部执行；命令列表与 8 个关键类/方法签名均取自 `--help` 与 `doc`，未凭记忆 | `_cli/doc-api-all.json`、`_cli/pin-survey.json` |
| 2 | 创建/打开两个独立 eprj3 | `eda.dmt_Project.createProject(..., 'eprj3')` + `openProject`，各自 `createSchematic` | 两工程目录存在且可重开（AC-001） |
| 3 | 用 Source API 创建默认页幅原理图页 | `dmt_Schematic.createSchematic` + `createSchematicPage`×N；默认 A4（1170×825，10 mil 单位） | `getSchematicPageInfo` 返回 `Page Size: A4` |
| 4 | 放置器件符号、连接器、电源符号、测试点、文字备注 | `sch_SourcePrimitiveComponent.add` / `addNetFlag` / `sch_SourcePrimitiveText.add`；**逐引脚**用 `sch_SourcePrimitiveWire.add` 画引出线并写入网络名 | `_cli/build-pdb-result.json`、`_cli/build-fc-result.json`（placed/wires/texts/flags，errors=0，unmatched=0） |
| 5 | 按功能块分区布线；跨区网络加网络标签 | 每页按功能块分行；跨块连接统一用带网络名的导线（即网络标签） | 各页 PNG |
| 6 | 为关键器件设置 RefDes、Value、LCSC/物料备注 | 位号由 `designator` 指定；Value 经 `properties.Value` 写入；LCSC 由所选库器件自带 `Supplier Part` | 网表每个器件块含 `Supplier Part`（如 U1 `C15742`） |
| 7 | VL53 与电调标 TBD，不虚构料号 | 六路 ToF `Value = TOF_CHx … TBD`；四路 ESC `ESCn 7P TBD`；PDB 连接器/保险/PMOS/ILIM 均标 TBD | 各页 PNG + 网表 `Value` 字段 |
| 8 | 检查连接、网络名、隐藏引脚和电源标志 | 导出 `Protel2` 网表，用独立脚本逐项断言；**发现并报告** MCU 隐藏电源引脚问题 | `_cli/verify.mjs` → `_cli/netlist-verify.json`；`SCHEMATIC_NET_CHECK_v1.0.md` |
| 9 | 每个工程保存并关闭临时会话 | `sch_SourceDocument.waitForPersistReady` 后逐页导出；三个会话均 `session close` | §8 会话列表 |
| 10 | 导出 PDF 和 PNG 预览 | `getExportDocumentFile(...,'PDF',...,'Current Schematic')` + `getPngFile(...,{width:2600})`；多页 PNG 以 ZIP 返回，解包为逐页 PNG | `*_SCHEMATIC_v1.0.pdf`、`*_P1..Pn.png` |

### 3.1 生成方式（可重跑）

原理图**不是手工拼装的 `.eprj3` 文本**，而是由 CLI 在编辑器内调用 Source API 生成。源数据与生成脚本保留在
`dsh_ws/03_hardware/jlc_schematics/_cli/`：

| 文件 | 作用 |
| --- | --- |
| `engine.js` | 通用绘图引擎：放置器件、按引脚方向与错位长度画引出线、写网络名、No-Connect、文字与电源符号，并回报错误 |
| `pdb-data.js` | 分电板 4 页的器件/网络/版式数据 |
| `fc-data.js` | 飞控板 6 页的器件/网络/版式数据（含 MCU 64 脚映射表） |
| `boot.js` / `reset.js` | 建工程、建/清图页 |
| `build-pdb.js` / `build-fc.js` | 由 `TARGET + data + engine` 拼装的实际执行体 |
| `export.js` | 导出 PDF/PNG 与网表 |
| `verify.mjs` / `gen-netcheck.mjs` | 网表独立核对、生成网络检查表 |
| `library-search.json`、`library-search2.json`、`pin-survey.json` | 器件搜索与引脚名调查原始记录 |

重跑顺序：

```powershell
lceda-pro open --headless true                                  # 取 sessionId
lceda-pro invoke --session <id> --code-file _cli/boot.js --args '{"friendly":"4_axis_tof_pdb","short":"4-axis-tof-pdb","pages":4}'
lceda-pro invoke --session <id> --code-file _cli/build-pdb.js
lceda-pro invoke --session <id> --code-file _cli/export.js --args '{"schUuid":"<uuid>","prefix":"PDB","outDir":"D:/4_axis_tof_ws/dsh_ws/03_hardware/jlc_schematics"}'
node _cli/verify.mjs
node _cli/gen-netcheck.mjs
```

## 4. 交付物

| 交付物 | 路径 | 大小 |
| --- | --- | ---: |
| 分电板 eprj3 | `D:/嘉立创EDA/file/4_axis_tof_pdb/4_axis_tof_pdb.eprj3` | 3 156 B |
| 飞控 eprj3 | `D:/嘉立创EDA/file/4_axis_tof_f4_fc/4_axis_tof_f4_fc.eprj3` | 3 664 B |
| 分电板 PDF | `…/jlc_schematics/PDB_SCHEMATIC_v1.0.pdf` | 349 591 B |
| 飞控 PDF | `…/jlc_schematics/FC_SCHEMATIC_v1.0.pdf` | 539 148 B |
| 分电板 PNG | `…/PDB_SCHEMATIC_v1.0_P1..P4.png` | 678 921 / 599 244 / 687 332 / 587 030 B |
| 飞控 PNG | `…/FC_SCHEMATIC_v1.0_P1..P6.png` | 967 426 / 693 677 / 598 121 / 681 669 / 743 638 / 775 204 B |
| 网表（原始） | `…/PDB_SCHEMATIC_v1.0.net`、`…/FC_SCHEMATIC_v1.0.net` | 57 074 / 111 015 B |
| 网络检查表 | `…/jlc_schematics/SCHEMATIC_NET_CHECK_v1.0.md` | 12 303 字符 |
| 问题报告 | `dsh_ws/00_management/issues/…_issue-002_MCU_HIDDEN_POWER_PINS.md` | — |

工程内部结构（可复核）：

```
4_axis_tof_pdb.eprj3                     (索引：boards[], profile.schematics/sheets)
sch/Schematic1/P1.esch2 … P4.esch2       (4 页原理图源)
pcb/PCB1.epcb2                           (仅 DOCHEAD+META，0 图元)
panel/Panel1.epan2                       (空面板，0 图元)
```

## 5. 验收标准逐项结果

| 编号 | 验收项 | 结果 | 证据 |
| --- | --- | --- | --- |
| AC-001 | 两个独立 eprj3 存在且可重新打开 | **通过** | 两目录存在；`lceda-pro open --path <eprj3> --headless true` 分别重开成功（sessionId `b9562cef…`、`5576df43…`），在**新会话**内回读：PDB `Schematic1/P1–P4`、FC `Schematic1/P1–P6`，随后 `session close` 均返回 `status: closed` |
| AC-002 | 原理图使用默认模板/页幅 | **通过** | `getSchematicPageInfo` 返回 `Page Size = A4`、`Width 1170 / Height 825`、标题栏 `Drawing-Symbol_A4`；未修改页幅或模板 |
| AC-003 | 分电板：电源链、INA226、BUCK、eFuse、ESC、8-pin 接口完整 | **通过** | 网表核对命中：`VBAT_RAW→VIN_F→PROT→VBAT` 链路、INA226（U1）10 脚、TPS54620 BUCK（U2）+L1+补偿、U3/U4 两路 eFuse、4×ESC 7 点、J2 8-pin；见网络检查表 §3 |
| AC-004 | 飞控：MCU、IMU、Baro、Flash、USB、SWD、六路 ToF、接收机、伴飞接口完整 | **通过（附 1 项限制）** | 网表核对 47/50；ICM/BMP390/Flash/USB-C+ESD/SWD/6×(ToF 6-pin)/USART1/2/UART5 伴飞/PDB 8-pin 均确认；**MCU 9 个电源脚因符号隐藏引脚无法由网表确认**，见 `issue-002` |
| AC-005 | 关键网络逐项检查并有表格 | **部分通过** | `SCHEMATIC_NET_CHECK_v1.0.md` 含 19+50 项断言表、8-pin/ToF/ESC/MCU 映射表；PDB 19/19、FC 47/50，未通过的 3 项即 MCU 电源网络（不计为通过） |
| AC-006 | 两工程都有可打开的 PDF/PNG | **通过** | 2 个 PDF（`%PDF-1.4` 头，349/539 KB）+ 10 张逐页 PNG（2600 px 宽）；多页 PNG 由 `getPngFile` 的 ZIP 解包得到 |
| AC-007 | 不进行布局布线、Gerber、打板 | **通过** | 两工程 `pcb/PCB1.epcb2` 仅含 `DOCHEAD`+`META`，0 图元（无板框/铜箔/走线）；未调用任何 Gerber/制造文件接口 |
| AC-008 | VL53/电调未冻结处明确标注 | **通过** | 六路 ToF `TBD`、四路 ESC `TBD`、PDB 连接器/保险/PMOS/ILIM 均含 `TBD`；图面另有 TBD 文字说明 |
| AC-009 | 无购物车、订单、报价或采购动作 | **通过** | 未调用 `placeComponentsOrder` / `placeSmtComponentsOrder` / `getComponentsOrderUrl`；仅 `lib_Device.search` 只读检索 |
| AC-010 | 未修改 codex_ws/计划，未上电或烧录 | **通过** | 写入仅限计划允许的两处 JLC 工程目录、`dsh_ws/03_hardware/jlc_schematics`、`dsh_ws/00_management/{reports,issues,99_archive}`；未触碰 `codex_ws`、未改 `plan.md`；无硬件动作 |

## 6. 与计划的偏差、解释与替代

### 6.1 结构解释（不改变计划约束，但需 Codex 复核）

| 编号 | 事项 | 处理 | 理由 |
| --- | --- | --- | --- |
| I-1 | 计划 §6.2 把 `INA226 0x40` 列在飞控外设下，但 §5.1 与分电板 BOM 把 INA226 放在分电板，FC BOM v0.2 无此器件 | INA226 只放在**分电板**；飞控侧只放 8-pin 接口并标注 `INA226_ALERT`/`I2C_SDA`/`I2C_SCL` | 同一地址 0x40 不能两块板各一颗；BOM 与架构 §3 均指向分电板 |
| I-2 | 8-pin 只含信号、无 5V，但飞控需要 5V，且计划要求 PDB 有「FC 5V 1.5A eFuse」 | PDB 增设 2-pin `FC_5V` 输出（J4），FC 增设 2-pin `5V IN`（J2） | 8-pin 由计划固定为 8 个信号，5V 需另有物理通路 |
| I-3 | PDB 要求「PWM 信号扇出」、FC 要求「TIM8 四路 PWM」，但 8-pin 无 PWM 引脚 | FC 4×2-pin（J15–J18）经 33 Ω 输出 `ESC_PWMn`；PDB 4×2-pin（J9–J12）接收并扇出到 ESC 的 S 脚 | 与分电板 BOM「与 FC 信号一一对应」一致，且不改 8-pin 定义 |
| I-4 | 计划 §5.2 要求 ESC 画 7 个功能点（含 U/V/W） | 每路 ESC 用 1 个 7-pin 连接器表示，`MOTn_U/V/W` 仅在该连接器出现 | 电调为外部模块，三相焊盘在电调本体；本板只作表示 |
| I-5 | 分电板 BOM 要求 PDB 串 33–100 Ω，FC BOM 也要求串阻 | 串阻只放 **FC 侧**（R21–R24，33 Ω），PDB 只做扇出 | 避免双端叠加（66–200 Ω）影响 DShot 上升沿；源端串阻为常规做法 |
| I-6 | 主 I2C 上拉：VL53 文档 2.2 kΩ，架构 v1.1 / F4_PINMAP 1.5 kΩ | 采用 **FC 1.5 kΩ**（R6/R7）；PDB 侧上拉标 DNP | 架构与引脚表更新且已批准；2.2 kΩ 仅作 DNP 备选 |
| I-7 | F1 25 A 保险、Q1 20 A 反接保护未冻结 | `FUSE` 通用符号 + AO4407 符号占位，Value 标 TBD，图面写明「不得据此下单」 | 计划未给型号，避免虚构料号 |
| I-8 | 无源件与部分器件用通用符号 | 电阻/电容用 `R0603`/`C0603` 通用器件并写 Value；10 µF/22 µF 仍以 0603 符号占位 | 嘉立创通用器件的封装是占位（`R0603` 的 footprint 实为 SOD-523），**BOM 冻结时必须换具体料号**；已写入 O-3 |

### 6.2 器件替代记录（均取自立创系统库，含 LCSC 编号）

| 位号/用途 | 采用器件 | LCSC | 说明 |
| --- | --- | --- | --- |
| U1 分电板 | INA226AIDGSR | C49851 | 与 BOM 一致 |
| R2 分流 | HoLRS2512-3W-0.25mR-1% | C5127850 | 0.25 mΩ Kelvin |
| U2 BUCK | TPS54620RHLR | C263274 | 6 A 同步 BUCK（BOM 仅写「6A 同步候选」） |
| U3/U4 eFuse | TPS259540DSGR | C2155771 | 0.5–4 A 可调限流，覆盖 1.5 A / 2.5 A |
| D1 TVS | SMBJ12A | C356757 | 12 V 档，需按 2S 复核（O-6） |
| U1 飞控 | STM32F405RGT6 | C15742 | 与 BOM 一致；隐藏电源引脚见 `issue-002` |
| U6 IMU | ICM-42688-P | C1850418 | 与 BOM 一致 |
| U7 气压计 | BMP390 | C9900016584 | 与 BOM 一致 |
| U8 Flash | W25Q128JVSIQ | C97521 | 与 BOM 完全一致（SOIC-8） |
| U2 3V3 BUCK | TPS6282533DMQR | C3189971 | 与 BOM 一致 |
| U3 LDO | TPS7A2033PDBV | C2802576 | BOM 写 PDBVR（编带），PDBV 为同型号管装 |
| U4 ToF 开关 | TPS22918DBVR | C131941 | 与 BOM 一致 |
| U5 mux | TCA9548APWR | C130026 | 与 BOM 一致 |
| U9 USB ESD | USBLC6-2SC6 | C2687116 | 与 BOM 一致 |
| U10 接口 ESD | TPD4E05U06DQAR | C125795 | 与 BOM 一致（库名带 `_C125795` 后缀） |
| Q1 ORing | SS54 ×2 | C9900023219 | 计划写「USB/PDB 5V ORing」且 Q1 待冻结；以双肖特基二极管 ORing 表示 |
| 晶振 | 8MHz 5032 18pF | C9900016364 | 对应 8 MHz HSE |
| USB-C | TypeC-16PIN | C9900016187 | 16 pin，含 CC1/CC2/D±/VBUS |
| 连接器 | HX-1.25 2/4/6/8P、PZ2.54-1×7P | C52016406/01/10/12、C2838018 | 具体系列 TBD，按结构件冻结 |
| 测试点 | TP-红色测试点 | C9900007423 | 1 脚测试点 |

## 7. 未完成 / 未通过项、风险与建议

| 编号 | 事项 | 状态 | 建议 |
| --- | --- | --- | --- |
| O-1 | MCU 9 个电源引脚为库内隐藏引脚，网表不导出 | **未通过（AC-005 部分）** | 按 `issue-002` 选项 A：GUI 内复制符号到工程库、取消隐藏后替换 U1，再由 DSH 重跑核对 |
| O-2 | 图面可读性：密集区相邻引脚网络名标签有重叠（MCU 两侧、ToF 每路 6 脚、ESC 每路 7 脚） | 已知限制 | 不影响网表与连通性；若需给非设计人员阅读，建议 layout 冻结前手工拉开间距或局部放大 |
| O-3 | 通用无源器件封装/料号为占位（`R0603` 实际 footprint 为 SOD-523） | 已披露 | BOM 冻结时逐项换具体料号与正确封装 |
| O-4 | `3V3_PG`（TPS6282533 PG）为单引脚网络，未接出 | 已知 | 如需监测电源良好，加 1 个测试点 |
| O-5 | 分电板 I2C 上拉 R7/R8 接 5 V 且 DNP | 已标 DNP | 若将来装配必须改到 3.3 V 域（网络检查表 D-1） |
| O-6 | TVS 取 12 V 档，2S 满电 8.4 V 下余量偏紧 | 待复核 | 建议改 15–18 V 档并按钳位电压复核 |
| O-7 | eFuse 限流电阻 R13/R14 数值未定 | TBD | 按 TPS2595xx 数据手册 ILIM 表填入 |
| O-8 | 两工程内有 auto-created 空 `PCB1` 与 `Panel1` 文档 | 已披露 | 均为 0 图元（仅 DOCHEAD+META）；是否删除由 Codex 决定 |

## 8. 安全与合规声明

- **未触真实硬件**：未上电、未烧录、未连接飞控/电调/ToF、未驱动电机、未安装螺旋桨。
- **未产生费用**：未加入购物车、未询价、未提交订单、未提交打板、未生成 Gerber/BOM 生产包。
- **未做 layout**：PCB 文档 0 图元；未创建板框、未布线、未铺铜。
- **未越权**：未修改 `codex_ws`、未修改批准计划、未修改 `WORKSPACE.md`；写入仅限
  `D:/嘉立创EDA/file/4_axis_tof_pdb`、`D:/嘉立创EDA/file/4_axis_tof_f4_fc`、
  `dsh_ws/03_hardware/jlc_schematics/`、`dsh_ws/00_management/{reports,issues,99_archive}/`。
- **清理**：探测用临时工程 `D:\嘉立创EDA\file\DSH SCRATCH 1797047049585` 在确认由本会话创建
  （`content = "DSH scratch project for CLI API probing"`，创建于 11:44:09）后删除；`%TEMP%` 下解包目录为临时文件。
- **会话**：本次共创建 3 个会话，均已 `session close`：`9d872726-7820-40b1-ba0a-e968f46ec2ea`（主）、
  `b9562cef-e367-41e2-8207-8b02a5272529`（PDB 重开验证）、`5576df43-c282-4c1a-bcf7-ecbad34d93e7`（FC 重开验证）。

## 9. 下一步建议

1. 由用户/Codex 决策 `issue-002`；若采纳选项 A，DSH 可在同一工程替换符号并重跑 `verify.mjs` 闭环。
2. 冻结 25 A 保险、20 A 反接保护、TVS 档位、eFuse 限流与连接器系列后，更新 `pdb-data.js`/`fc-data.js` 重生成。
3. BOM 冻结时把通用无源件换成具体料号与封装（O-3），否则 PCB 封装会不正确。
4. 若需更易读的图面，可在 layout 前按功能块继续分页（当前 4 + 6 页已按功能分区）。

## 附录 A：交付物 SHA256 清单

| 文件 | SHA256 |
| --- | --- |
| `PDB_SCHEMATIC_v1.0.pdf` | `BA832E63F24392BA4C2C4266BBB2C1D1ABFD00BF477864A631A8D7479D7B6F49` |
| `PDB_SCHEMATIC_v1.0.net` | `F270B8894E9234C5A2307C68DF744371F84561E6C5BA3DE8E39D4130CA30D62C` |
| `PDB_SCHEMATIC_v1.0_P1.png` | `98EDA4DF137FAD77836283C1EC5E2FB50F54B03E064A0859906C5036D8666F5F` |
| `PDB_SCHEMATIC_v1.0_P2.png` | `4F84444CC619F79AD0A4F07ADE0BA277BF5D248549A6F700451E77685294A3B7` |
| `PDB_SCHEMATIC_v1.0_P3.png` | `BACBAA398A1804F3563FC6604C764AEF4C6F985DEDF6E566849A70FFDCC2B47D` |
| `PDB_SCHEMATIC_v1.0_P4.png` | `EE92D1AC048A9F4319E13BE5735DC5CBE075E2CDC9414C5AFBAF198B35C8B5C3` |
| `FC_SCHEMATIC_v1.0.pdf` | `7D399CEF7A01753E699E8F9173407126A4C51AF4F4AC3B0EB79787C8C4256F68` |
| `FC_SCHEMATIC_v1.0.net` | `9F94FD07B7E871A8752EB99A4F8FCF4DBBCD5607F55E51A2AF478590C8990424` |
| `FC_SCHEMATIC_v1.0_P1.png` | `5133BA74E83218781005DD57481B276B5FAA24DC9F31AADFA5D769F1EA17F88F` |
| `FC_SCHEMATIC_v1.0_P2.png` | `ED846F9EB9C0CA83E7967009ECAEAEC199DC1958BB23F443DB276F6C25E9DA42` |
| `FC_SCHEMATIC_v1.0_P3.png` | `5FBCE6B74ABB004C53975AEED148E8F265A96BAAB7467183940E431E0E2A7DF7` |
| `FC_SCHEMATIC_v1.0_P4.png` | `8EA7E02E1AC9BA2C2D15D021191DA18E5714E6876E8EF0578949750ECC08082B` |
| `FC_SCHEMATIC_v1.0_P5.png` | `5D6B6E787630A0BA8622FB3823C955A14D34F609F44928543CC4C21CB5F6543A` |
| `FC_SCHEMATIC_v1.0_P6.png` | `76DDA6F7B97603F264778FA8D234AAA3615CE41204EAB90DC1235BAD199CF1AE` |
| `SCHEMATIC_NET_CHECK_v1.0.md` | `5D386A6A440290F558D8E4A00DECC0EB6146CC1A70627ACFCBAED331DCBEF23E` |

注：`PDB_PNG_export.bin` / `FC_PNG_export.bin` 是 `getPngFile` 对多页原理图返回的 ZIP 原始包，
逐页 PNG 由它解包得到（保留以便复核导出链路）。
