# 嘉立创 CLI 两块 PCB 参考原理图绘制计划

> 任务编号：TASK-20261212-014_JLC_REFERENCE_SCHEMATICS  
> 版本：v1.0  
> 状态：APPROVED  
> 计划负责人：Codex  
> 创建日期：2026-12-12  
> 批准人：用户  
> 批准依据：用户要求由 DSH 使用嘉立创 CLI 绘制两块参考原理图，不进行 layout；允许操作嘉立创目录，不允许采购下单

## 1. 任务目标

在嘉立创 EDA 专业版中创建两个独立 eprj3 工程，并完成：

1. 100 mm 分电板兼机架参考原理图。
2. STM32F405 飞控板参考原理图。

本任务只绘制原理图、网络、器件标注、测试点和接口。不得开展 PCB layout、Gerber、BOM 下单或采购。

## 2. 工程位置

允许 DSH 写入：

- `D:/嘉立创EDA/file/4_axis_tof_pdb`
- `D:/嘉立创EDA/file/4_axis_tof_f4_fc`

DSH 执行产物、导出预览和报告写入：

- `dsh_ws/03_hardware/jlc_schematics/`
- `dsh_ws/00_management/reports/`

不得修改 `codex_ws`、批准计划或最终生产文件。

## 3. 输入

| 输入 | 路径 |
| --- | --- |
| 工作区规则 | `WORKSPACE.md` |
| 分电板 BOM | `codex_ws/03_hardware/POWER_DISTRIBUTION_BOARD_BOM_v0.3_DRAFT.md` |
| 飞控架构 | `codex_ws/02_architecture/FC_ARCHITECTURE_v1.1.md` |
| F405 引脚表 | `codex_ws/03_hardware/F4_PINMAP_v0.2.md` |
| F405 BOM | `codex_ws/03_hardware/F4_FC_BOM_v0.2_DRAFT.md` |
| VL53 配置 | `codex_ws/03_hardware/VL53_I2C_SENSOR_SET_v0.1.md` |
| VL53 商城选项 | `codex_ws/03_hardware/VL53_MARKET_OPTIONS_v0.1.md` |
| 电调选型 | `codex_ws/03_hardware/ESC_SELECTION_v0.2.md` |
| 电调引脚图 | `codex_ws/01_requirements/references/esc-micro-0.6g-pinout.png` |

## 4. 已确认约束

- 两块板使用两个独立工程。
- 嘉立创页面使用默认模板和默认页幅。
- 电调为 PWM 输入，外部模块；引脚为 `+B`、`-B`、`S`、`LED`、`U`、`V`、`W`。
- VL53 模块料号暂不冻结；六路接口统一 6-pin 并标 `TBD`。
- 分电板原理图由 Codex/DSH 提供，最终 layout 由用户完成。
- 允许 DSH 在立创系统库中选择满足参数且可用的替代器件，必须记录替代原因。
- 不允许采购、加入购物车、提交订单、打板、导出 Gerber 或生成生产包。
- H743 已不再使用，本任务飞控 MCU 为 STM32F405RGT6。

## 5. 分电板原理图要求

### 5.1 功能块

- 2S XT30 输入。
- 25A 级输入保险。
- 20A 级反接保护。
- TVS 放在反接保护之后。
- 0.25 mΩ Kelvin 分流 + INA226。
- 6A 同步 BUCK。
- FC 5V 1.5A eFuse。
- Companion 5V 2.5A eFuse，EN 默认关断。
- 伴飞 5V 独立 2-pin 电源输出。
- 4 路 ESC 电源、PWM 信号扇出和信号地。
- PDB→FC 8-pin 接口。
- 测试点：VBAT、PROT、5V、FC_5V、CP_5V、GND、SDA、SCL、ALERT、VBAT_SENSE、PDB_PG、COMP_EN。

### 5.2 ESC 连接

每个电调模块按 7 个功能点表示：

| 焊盘 | 网络/说明 |
| --- | --- |
| B+ | VBAT |
| B- | GND |
| S | ESC_PWMx |
| LED | TP_ESCLEDx 或测试点 |
| U/V/W | MOTx_U/V/W |

电调本体可以不放入分电板原理图，只画外部模块连接器和焊盘；必须标 `TBD`。

### 5.3 PDB→FC 8-pin

| Pin | 信号 |
| ---: | --- |
| 1 | GND |
| 2 | GND |
| 3 | I2C_SDA |
| 4 | I2C_SCL |
| 5 | INA226_ALERT |
| 6 | VBAT_SENSE |
| 7 | PDB_PG |
| 8 | COMP_EN |

## 6. F405 飞控原理图要求

### 6.1 MCU 与最小系统

- STM32F405RGT6 LQFP-64。
- 8 MHz HSE、NRST、BOOT0 下拉和跳线、SWD。
- VCAP1/VCAP2、VDDA/VREF+、全部 VDD 去耦。
- USB-C、USB ESD、VBUS 分压。
- USB/PDB 5V ORing。
- 5V→3.3V/2A、IMU/Baro LDO。

### 6.2 外设

- ICM-42688-P SPI1。
- BMP390 I2C1，0x76。
- W25Q128 SPI2。
- INA226 0x40。
- TCA9548A 0x70。
- 六路 ToF 6-pin，CH0–CH5。
- USART1 DEBUG。
- USART2 ELRS。
- UART5 Companion。
- TIM8 四路电机 PWM/DShot 预留。
- 伴飞 EN/SYNC/RESET。

### 6.3 ToF 连接器

每个 6-pin：

| Pin | 信号 |
| ---: | --- |
| 1 | 3V3_TOFx |
| 2 | GND |
| 3 | SDA |
| 4 | SCL |
| 5 | XSHUTx |
| 6 | INTx |

L1X INT 只连测试点，不接 MCU。L5CX INT 接 PB4。

## 7. 嘉立创 CLI 执行步骤

1. 用 `lceda-pro doctor`、`--help` 和 `doc` 确认版本与 API。
2. 创建或打开两个独立 eprj3 工程。
3. 使用 Source API 创建默认页幅原理图页。
4. 放置器件符号、通用连接器、电源符号、测试点和文字备注。
5. 按功能块分区布线；跨区网络可加清晰网络标签。
6. 为所有关键器件设置 RefDes、Value、LCSC/物料备注。
7. VL53 和电调模块必须标 `TBD`，不得虚构料号。
8. 检查连接、网络名、隐藏引脚和电源标志。
9. 每个工程保存并关闭临时会话。
10. 导出 PDF 和 PNG 预览到 `dsh_ws/03_hardware/jlc_schematics/`。

若 CLI API 无法完成库元件放置或导出，只能标为阻塞；不得直接手改 `.eprj3` 二进制/记录文件伪造完成。

## 8. 交付物

| 交付物 | 路径 |
| --- | --- |
| 分电板 eprj3 | `D:/嘉立创EDA/file/4_axis_tof_pdb` |
| F405 eprj3 | `D:/嘉立创EDA/file/4_axis_tof_f4_fc` |
| 分电板 PDF/PNG | `dsh_ws/03_hardware/jlc_schematics/` |
| 飞控 PDF/PNG | `dsh_ws/03_hardware/jlc_schematics/` |
| 网络与连接检查表 | `dsh_ws/03_hardware/jlc_schematics/SCHEMATIC_NET_CHECK_v1.0.md` |
| 执行报告 | `dsh_ws/00_management/reports/TASK-20261212-014_JLC_REFERENCE_SCHEMATICS_execution-report.md` |

## 9. 验收标准

| 编号 | 验收项 | 通过条件 |
| --- | --- | --- |
| AC-001 | 两工程 | 两个独立 eprj3 存在且可重新打开 |
| AC-002 | 默认页面 | 原理图使用默认模板/页幅 |
| AC-003 | 分电板原理图 | 电源链、INA226、BUCK、eFuse、ESC、8-pin 接口完整 |
| AC-004 | F405 原理图 | MCU、IMU、Baro、Flash、USB、SWD、六路 ToF、接收机、伴飞接口完整 |
| AC-005 | 网络检查 | 关键网络逐项检查并有表格 |
| AC-006 | 预览导出 | 两工程都有可打开的 PDF/PNG |
| AC-007 | 无 layout | 不进行布局布线、Gerber、打板 |
| AC-008 | TBD 标注 | VL53/电调未冻结处明确标注 |
| AC-009 | 采购限制 | 无购物车、订单、报价或采购动作 |
| AC-010 | 安全声明 | 未修改 codex_ws/计划，未上电或烧录 |

## 10. 停止条件

- 嘉立创 CLI 无法创建或保存原理图。
- 必须使用 GUI-only 操作而 CLI 无对应 API。
- 器件库无所需符号且不能使用通用符号。
- 需要采购、下单或真实硬件动作。
- 发现输入接口冲突或无法按本计划连线。

## 11. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-12 | 建立两块参考原理图的 DSH/JLC CLI 执行计划 | Codex |
