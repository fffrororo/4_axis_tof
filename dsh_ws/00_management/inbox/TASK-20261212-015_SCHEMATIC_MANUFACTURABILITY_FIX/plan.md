# 两块 PCB 原理图可制造性修订计划

> 任务编号：TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX  
> 版本：v1.0  
> 状态：APPROVED  
> 计划负责人：Codex  
> 创建日期：2026-12-12  
> 批准人：用户  
> 批准依据：用户已要求由 DSH 使用嘉立创 CLI 完成两块参考原理图，且允许操作嘉立创目录；本任务只修复上一版发现的阻塞，不采购、不下单、不做 layout

## 1. 修订原因

`TASK-20261212-014_JLC_REFERENCE_SCHEMATICS` 已生成两块 eprj3、PDF、PNG 和网表，但 Codex 目视复核发现两个不能直接接受的问题：

1. `STM32F405RGT6` 系统库符号的 9 个电源引脚未进入网表。当前工程只能人工读出电源连接，不能由 PCB 继承，直接 layout 会造成 MCU 供电焊盘未连接。
2. 多个图页的器件值、网络名、连接器引脚和测试点文字互相覆盖，尤其是 FC P1、P2、P4、P5 和 PDB P4。图面不适合人工复核，也不满足“可制造性参考原理图”的质量要求。

本任务必须修复上述问题，并保留可追溯的旧版本。不得以“网表通过但图不可读”或“图上连了但网表没有”作为完成标准。

## 2. 任务目标

在原有两个嘉立创 EDA 专业版 eprj3 工程上完成原理图 v1.1：

1. 建立并验证一个包含 STM32F405RGT6 全部 64 个引脚的本地符号/器件，使 9 个电源脚可进入网表并保留 LQFP-64 封装关联。
2. 替换飞控工程中的 U1，重新完成 MCU 与所有外设的连接。
3. 重排两块原理图，消除文字、网络名、器件值和连接器引脚的可见重叠。
4. 重新导出 PDF、逐页 PNG、网表和网络检查表。
5. 完成 ERC/DRC 或工具的等价检查，并逐页人工目检。

## 3. 工程与版本

允许 DSH 写入：

- `D:/嘉立创EDA/file/4_axis_tof_pdb`
- `D:/嘉立创EDA/file/4_axis_tof_f4_fc`
- `dsh_ws/03_hardware/jlc_schematics/`
- `dsh_ws/00_management/{reports,issues,logs}/`
- `dsh_ws/99_archive/`

版本规则：

- 新原理图导出文件名统一为 `*_v1.1.*`。
- 现有 `*_v1.0.*` 不原地覆盖；在确认 v1.1 文件存在后，将 v1.0 导出物复制到 `dsh_ws/99_archive/SCHEMATICS_v1.0_2026-12-12/`。
- eprj3 工程路径保持不变，但保存前后必须记录工程哈希或等价的可追溯证据。
- 不得修改 `codex_ws`、本计划或 `WORKSPACE.md`。

## 4. 输入

| 输入 | 用途 |
| --- | --- |
| `WORKSPACE.md` | 工作区权限、安全和交付规则 |
| `codex_ws/02_architecture/FC_ARCHITECTURE_v1.1.md` | 飞控功能块和接口 |
| `codex_ws/03_hardware/F4_PINMAP_v0.2.md` | F405 引脚定义 |
| `codex_ws/03_hardware/F4_FC_BOM_v0.2_DRAFT.md` | 飞控器件与未冻结项 |
| `codex_ws/03_hardware/POWER_DISTRIBUTION_BOARD_BOM_v0.3_DRAFT.md` | 分电板器件与限流结构 |
| `dsh_ws/03_hardware/jlc_schematics/_cli/` | 上一版生成与网表核对脚本 |
| `dsh_ws/03_hardware/jlc_schematics/SCHEMATIC_NET_CHECK_v1.0.md` | 上一版网表与已知限制 |
| `dsh_ws/00_management/issues/TASK-20261212-014_JLC_REFERENCE_SCHEMATICS_issue-002_MCU_HIDDEN_POWER_PINS.md` | MCU 电源脚问题记录 |

旧问题报告中的根因只作为线索。DSH 必须用嘉立创 CLI 的新证据确认根因，不得直接把旧结论当作事实。

## 5. 范围与非范围

### 5.1 范围内

- 修复 MCU 符号、器件关联、引脚和网表。
- 重排原理图页、网络标签、器件位号、器件值和测试点。
- 保持原有电气功能与接口定义。
- 新增页数，只要仍使用嘉立创默认 A4 模板。
- 导出 PDF/PNG/网表并重新核对。
- 执行原理图 ERC/DRC 或可用等价检查。

### 5.2 非范围

- 不创建或修改 PCB 板框、布局、走线、铜皮、Gerber、坐标文件或生产包。
- 不采购、不进购物车、不询价、不下单、不提交打板。
- 不冻结 VL53、电调、保险、PMOS、TVS、eFuse 限流电阻和接插件最终料号。
- 不上电、不烧录、不连接真实硬件。
- 不改变 PDB→FC 8-pin、六路 ToF、PWM 和伴飞接口的既定定义。

## 6. MCU 符号修复要求

### 6.1 根因验证

DSH 必须先完成以下调查并记录原始证据：

1. 用 `LIB_Symbol.search` / `LIB_Device.search` 取得 `STM32F405RGT6`（C15742）的符号、器件和封装 UUID。
2. 将系统库符号复制到嘉立创个人库，命名包含 `STM32F405RGT6_FC_ALLPINS`。
3. 在符号编辑器中打开副本，读取 `LIB_Symbol.getDocumentSource` 或 `SYS_FileManager.getDocumentSource`。
4. 解析 eSym 3.0 源码，定位 `VDD`、`VSS`、`VDDA`、`VSSA`、`VBAT` 引脚及其 hidden/visible 属性。
5. 用 `LIB_Symbol.getGeometry` 证明副本包含 64 个引脚，且引脚编号 1–64 各出现一次。

如果复制符号的源码仍为空，DSH 应使用符号向导或 eSym 源码模板新建一个 64 脚 LQFP 符号；不得退回“在图上人工连了但网表没有”的旧方案。

### 6.2 符号与器件

新符号必须满足：

- 符号名：`STM32F405RGT6_FC_ALLPINS` 或带版本后缀的清晰名称。
- 64 个电气引脚全部可见、可连线、可导出到网表。
- 引脚编号、引脚名和 STM32F405RGT6 LQFP-64 数据手册一致。
- 9 个电源引脚：
  - 1 VBAT
  - 12 VSSA
  - 13 VDDA
  - 18 VSS
  - 19 VDD
  - 32 VDD
  - 48 VDD
  - 63 VSS
  - 64 VDD
- 关联原器件的 LQFP-64 封装；不得使用封装未知的通用 64-pin 连接器。
- 保留供应商型号、LCSC `C15742` 和必要属性，或在 Value/Description 中记录。

允许通过 `LIB_Symbol.copy`、`LIB_Symbol.updateDocumentSource`、`LIB_Device.create` 或等价 CLI API 完成。不得手改 `.eprj3` 记录文件伪造网表。

### 6.3 替换与网表门

U1 替换后，FC 网表必须同时满足：

- U1 的 `pinInfoMap` 为 64 个引脚。
- U1-1、U1-13、U1-19、U1-32、U1-48、U1-64 位于 `3V3` 或 `3V3A` 的正确网络。
- U1-12、U1-18、U1-63 位于 `GND`。
- U1 没有任何引脚同时出现在两个网络。
- 其余 55 个引脚的编号和网络与 F4_PINMAP v0.2 一致。
- PCB 文档仍为 0 图元。

未通过本门时，任务状态只能是 `BLOCKED` 或 `PASS_WITH_ACTIONS`，不能宣称 MCU 修复完成。

## 7. 可读性重排要求

### 7.1 通用版式

- 继续使用嘉立创默认 A4 模板。
- 每个功能块四周至少留一个字符高度的空白。
- 器件位号、器件值、引脚名、网络名不得互相覆盖。
- 不同网络名的文字不得压在同一条导线或同一个连接器引脚上。
- 连接器每个引脚必须有清晰网络名；引脚间距不足时增加页数或采用横向分页，不得强行压缩。
- 局部连接优先使用真实导线；跨页或跨功能块才使用同名网络端口/标签。
- 所有未使用引脚显式 No-Connect。
- 每页标题、说明和告警放在单独注释区，不覆盖器件。

“PNG 放大后能读”不算通过；在 3200 px 宽导出图上，默认缩放目检也必须能区分功能块和主要网络。

### 7.2 分电板建议分页

允许按以下方式拆分，实际页数由 DSH 根据可读性决定：

| 页 | 内容 |
| --- | --- |
| P1 | XT30、保险、反接保护、TVS、INA226、VBAT_SENSE |
| P2 | TPS54620 BUCK、输入输出电容、补偿、PWRGD |
| P3 | FC/伴飞两路 eFuse、PDB→FC 8-pin、FC 5V、伴飞 5V |
| P4 | ESC1–ESC2、7 点焊盘、PWM 输入和 LED 测试点 |
| P5 | ESC3–ESC4、7 点焊盘、PWM 输入和 LED 测试点 |

如果 P4 仍拥挤，可以改为每个 ESC 一页。

### 7.3 飞控建议分页

允许按以下方式拆分：

| 页 | 内容 |
| --- | --- |
| P1 | MCU 最小系统、HSE、NRST、BOOT0、VCAP、SWD |
| P2 | MCU 电源脚、VDD/VDDA/VBAT 去耦和测试点 |
| P3 | 5V 输入、USB/PDB ORing、3.3V BUCK、传感器 LDO |
| P4 | ToF 总开关、六路 PPTC 与 ToF 电源分配 |
| P5 | I2C1、TCA9548A、上拉、ESD |
| P6 | ToF CH0–CH1 |
| P7 | ToF CH2–CH3 |
| P8 | ToF CH4–CH5 |
| P9 | ICM-42688-P、BMP390、W25Q128 |
| P10 | USB-C、ESD、VBUS 检测 |
| P11 | USART1/2、UART5、伴飞接口、PWM 输出、蜂鸣器、WS2812 |

如果任意 ToF 页仍有重叠，必须改为每个 ToF 通道独立一页。不得通过缩小字体或把多个连接器叠在同一行来通过目检。

## 8. 执行的 DSH 步骤

1. 读取 `WORKSPACE.md`、本计划、上一版报告、网表检查表和问题报告。
2. 用 `lceda-pro doctor`、`doc api` 确认当前版本和 API；记录工具版本。
3. 归档 v1.0 导出物并计算 SHA256。
4. 复制/创建 MCU 全引脚符号，建立关联器件和封装，逐项验证 64 脚几何。
5. 打开飞控工程，替换 U1，重画 MCU 电源和信号连接。
6. 按 §7 重排两块工程；保留原有器件和网络。
7. 对每一页执行可读性自检；发现重叠立即加页或调整坐标。
8. 保存并关闭临时会话，再重新打开两个 eprj3 验证持久化。
9. 导出 v1.1 PDF、3200 px PNG、Protel2/JLCEDA 网表。
10. 运行网表断言、MCU 64 脚断言、单引脚/多网络短路检查。
11. 执行嘉立创原理图 ERC/DRC；若 API 不可用，记录等价检查方法和证据。
12. 生成执行报告、v1.1 网络检查表、目检清单和 SHA256 清单。

## 9. 交付物

| 交付物 | 路径或命名 |
| --- | --- |
| 分电板 eprj3 | `D:/嘉立创EDA/file/4_axis_tof_pdb` |
| 飞控 eprj3 | `D:/嘉立创EDA/file/4_axis_tof_f4_fc` |
| PDB PDF | `dsh_ws/03_hardware/jlc_schematics/PDB_SCHEMATIC_v1.1.pdf` |
| FC PDF | `dsh_ws/03_hardware/jlc_schematics/FC_SCHEMATIC_v1.1.pdf` |
| PDB PNG | `PDB_SCHEMATIC_v1.1_P*.png` |
| FC PNG | `FC_SCHEMATIC_v1.1_P*.png` |
| 网表 | `PDB_SCHEMATIC_v1.1.net`、`FC_SCHEMATIC_v1.1.net` |
| 网络检查 | `dsh_ws/03_hardware/jlc_schematics/SCHEMATIC_NET_CHECK_v1.1.md` |
| 目检记录 | `dsh_ws/03_hardware/jlc_schematics/VISUAL_REVIEW_v1.1.md` |
| 执行报告 | `dsh_ws/00_management/reports/TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX_execution-report.md` |
| 原始脚本与证据 | `dsh_ws/03_hardware/jlc_schematics/_cli/` |

## 10. 验收标准

| 编号 | 验收项 | 通过条件 |
| --- | --- | --- |
| AC-001 | MCU 全引脚 | 新符号和 U1 网表均为 64 个引脚，引脚 1–64 唯一 |
| AC-002 | MCU 电源网络 | 9 个电源脚全部进入正确网表网络 |
| AC-003 | 电气功能保持 | PDB/FC 的既定接口和关键网络仍全部通过 |
| AC-004 | 可读性 | 所有 v1.1 PNG 逐页目检无位号、值、引脚名、网络名重叠 |
| AC-005 | 持久化 | 两个 eprj3 在新会话中可重新打开且页数、器件、网络完整 |
| AC-006 | 网表证据 | 64 脚、板间接口、ToF、ESC、USB、SWD、SPI、UART 均有断言记录 |
| AC-007 | ERC/DRC | 执行原理图 ERC/DRC；错误为 0，警告逐条解释或修复 |
| AC-008 | 导出 | PDF 可打开；PNG 宽 3200 px；v1.1 网表存在 |
| AC-009 | 无 layout | PCB 文档 0 图元；无 Gerber、坐标文件或生产包 |
| AC-010 | 采购限制 | 无购物车、报价、订单或打板动作 |
| AC-011 | TBD 保持 | 未冻结器件仍明确标 `TBD` |
| AC-012 | 可追溯 | v1.0 已归档，v1.1 有 SHA256 和重跑说明 |

## 11. 停止条件

出现下列任一情况时，DSH 必须停止受影响步骤并写问题报告：

- 无法建立包含 64 个可网表引脚的 MCU 符号。
- 无法为该符号关联正确的 LQFP-64 封装。
- 替换 U1 会丢失既定引脚或网络，且无法从输入资料唯一确定修复方式。
- 嘉立创 CLI 只能靠 GUI 操作完成，且没有可复核的替代路径。
- 可读性重排后仍出现不可接受的文字重叠。
- 任何步骤需要采购、下单、打板或真实硬件操作。

## 12. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-12 | 根据 v1.0 原理图评审，增加 MCU 全引脚和可读性修订门 | Codex |
