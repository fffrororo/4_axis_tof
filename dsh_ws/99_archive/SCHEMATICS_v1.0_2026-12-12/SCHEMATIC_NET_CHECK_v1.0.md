# 两块 PCB 参考原理图网络检查表 v1.0

> 文档编号：HW-NETCHK-JLC-001  
> 任务编号：TASK-20261212-014_JLC_REFERENCE_SCHEMATICS  
> 版本：v1.0  
> 状态：REVIEW  
> 负责人：DSH  
> 更新日期：2026-12-12  
> 关联计划：`dsh_ws/00_management/inbox/TASK-20261212-014_JLC_REFERENCE_SCHEMATICS/plan.md` v1.0（APPROVED）  
> 关联报告：`dsh_ws/00_management/reports/TASK-20261212-014_JLC_REFERENCE_SCHEMATICS_execution-report.md`

## 1. 目的与方法

本表用于满足计划 §7-8（检查连接、网络名、隐藏引脚和电源标志）与验收项 AC-005（关键网络逐项检查并有表格）。

检查方法为**从工程导出的网表反向核对**，不依赖设计者的自我陈述：

1. 原理图在嘉立创 EDA 专业版 4.1.128（`JLCEDA Pro 4.1.128.eafc08c2`）中由 CLI `invoke` 逐引脚布线生成。
2. 用 `eda.sch_Netlist.getNetlist('Protel2')` 导出网表，落盘为：
   - `PDB_SCHEMATIC_v1.0.net`（48 个网络 / 183 个连接点 / 65 个器件）
   - `FC_SCHEMATIC_v1.0.net`（92 个网络 / 392 个连接点 / 124 个器件）
3. 用独立脚本 `_cli/verify.mjs` 把网表与计划/F4_PINMAP 的要求逐条比对（不是比对设计数据本身），结果写入 `_cli/netlist-verify.json`。
4. 复跑命令：`node dsh_ws/03_hardware/jlc_schematics/_cli/verify.mjs`

## 2. 总览

| 项目 | 分电板 PDB | 飞控板 FC |
| --- | ---: | ---: |
| 器件数（网表内） | 65 | 124 |
| 网络数 | 48 | 92 |
| 连接点（引脚）数 | 183 | 392 |
| 断言检查项 | 19 | 50 |
| 通过 | 19 | 47 |
| 未通过 | 0 | **3（均为 MCU 隐藏电源引脚，见 §9）** |
| 同一引脚出现在多个网络 | 0 | 0 |

「同一引脚出现在多个网络」必须为 0，用于排除短路式误连；两块板均为 0。

## 3. 分电板 PDB 关键网络

| 网络 | 说明 | 成员数 | 主要成员（位号-引脚） | 结论 |
| --- | --- | ---: | --- | --- |
| `VBAT_RAW` | XT30 → 25A 保险 | 2 | J1-1 F1-1 | PASS |
| `VIN_F` | 保险后 → PMOS 源极 | 4 | F1-2 Q1-3 Q1-2 Q1-1 | PASS |
| `PROT` | 反接保护后 + TVS 阴极 + 分流 + INA226 VIN+ | 8 | Q1-8 Q1-7 Q1-6 Q1-5 D1-1 R2-1 U1-10 TP2-1 | PASS |
| `VBAT` | 分流后系统 VBAT（BUCK 输入 / ESC / 分压 / INA226 VBUS） | 16 | R2-2 U1-8 U1-9 R3-1 TP1-1 U2-4 U2-5 U2-6 U2-10 C3-1 …(+6) | PASS |
| `5V` | BUCK 输出 5V | 13 | U1-6 R7-2 R8-2 L1-2 C5-1 C6-1 R10-1 TP8-1 U3-2 U3-3 …(+3) | PASS |
| `FC_5V` | FC 1.5A eFuse 输出 | 4 | U3-5 C11-1 J4-1 TP9-1 | PASS |
| `CP_5V` | 伴飞 2.5A eFuse 输出 | 4 | U4-5 C13-1 J3-1 TP10-1 | PASS |
| `COMP_EN` | 伴飞 eFuse EN，默认下拉 | 4 | U4-2 R15-1 J2-8 TP12-1 | PASS |
| `PDB_PG` | BUCK PWRGD → FC | 3 | U2-14 TP11-1 J2-7 | PASS |
| `VBAT_SENSE` | 75k/10k + RC | 5 | R3-2 R4-1 C1-1 TP7-1 J2-6 | PASS |
| `I2C_SDA` | 连接器侧（22Ω 前） | 5 | R5-1 D2-1 R7-1 TP4-1 J2-3 | PASS |
| `I2C_SDA_IC` | 22Ω 后到 INA226 | 2 | U1-4 R5-2 | PASS |
| `I2C_SCL` | 连接器侧（22Ω 前） | 5 | R6-1 D2-4 R8-1 TP5-1 J2-4 | PASS |
| `I2C_SCL_IC` | 22Ω 后到 INA226 | 2 | U1-5 R6-2 | PASS |
| `INA226_ALERT` | 开漏 ALERT | 3 | U1-3 TP6-1 J2-5 | PASS |
| `ESC_PWM1` | FC 线束 → ESC1 S | 2 | J5-3 J9-1 | PASS |
| `MOT1_U` | ESC1 三相（仅在本连接器出现） | 1 | J5-5 | PASS |
| `MOT4_W` | ESC4 三相 | 1 | J8-7 | PASS |
| `ESC_LED1` | ESC1 LED 测试点 | 2 | J5-4 TP13-1 | PASS |

## 4. 飞控板 FC 关键网络

| 网络 | 说明 | 成员数 | 主要成员（位号-引脚） | 结论 |
| --- | --- | ---: | --- | --- |
| `3V3` | 4×VDD + VBAT；VDDA 不得并入 | 35 | R1-1 JP1-2 C6-1 C7-1 C8-1 C9-1 C10-1 C13-1 J1-1 L1-2 …(+25) | **FAIL** |
| `3V3A` | VDDA + 传感器 LDO 输出 | 9 | C11-1 C12-1 U3-5 C18-1 TP2-1 U6-8 C34-1 U7-10 C36-1 | **FAIL** |
| `GND` | VSSA + VSS | 93 | C1-2 C2-2 C3-2 SW1-2 SW1-4 SW1-6 R2-2 C4-2 C5-2 C6-2 …(+83) | **FAIL** |
| `3V3_TOF` | TPS22918 输出 | 9 | U4-6 C20-1 TP3-1 F1-1 F2-1 F3-1 F4-1 F5-1 F6-1 | PASS |
| `3V3_TOF0` | CH0 供电 + XSHUT 上拉 | 5 | F1-2 C21-1 J4-1 R11-1 C28-1 | PASS |
| `3V3_TOF5` | CH5 供电 | 5 | F6-2 C26-1 J9-1 R16-1 C33-1 | PASS |
| `I2C1_SDA` | PB7 主总线 | 7 | U1-59 U5-23 R6-2 D3-1 TP10-1 U7-4 J14-3 | PASS |
| `I2C1_SCL` | PB6 主总线 | 7 | U1-58 U5-22 R7-2 D3-4 TP11-1 U7-2 J14-4 | PASS |
| `I2C_CH0_SDA` | mux SD0 → CH0 | 2 | U5-4 J4-3 | PASS |
| `I2C_CH5_SCL` | mux SC5 → CH5 | 2 | U5-16 J9-4 | PASS |
| `TCA_RESET` | PC3 | 3 | U1-11 U5-3 R8-2 | PASS |
| `TOF_XSHUT_F` | PA15 | 3 | U1-50 J4-5 R11-2 | PASS |
| `TOF_XSHUT_D` | PB8 | 3 | U1-61 J9-5 R16-2 | PASS |
| `TOF_INT_F` | PB4 (L5CX INT) | 3 | U1-56 TP12-1 J4-6 | PASS |
| `TOF_INT_B` | L1X INT 仅测试点 | 2 | J5-6 TP5-1 | PASS |
| `INA226_ALERT` | PC11 + 上拉 | 3 | U1-52 R9-2 J14-5 | PASS |
| `PDB_PG` | PB5 | 3 | U1-57 R10-2 J14-7 | PASS |
| `VBAT_SENSE` | PC0 | 2 | U1-8 J14-6 | PASS |
| `COMP_EN` | PA1 | 3 | U1-15 J13-7 J14-8 | PASS |
| `HSE_IN` | PH0 | 3 | U1-5 Y1-1 C1-1 | PASS |
| `HSE_OUT` | PH1 | 3 | U1-6 Y1-2 C2-1 | PASS |
| `NRST` | 复位 | 6 | U1-7 R1-2 C3-1 SW1-1 SW1-3 SW1-5 | PASS |
| `BOOT0` | BOOT0 | 3 | U1-60 R2-1 JP1-1 | PASS |
| `SWDIO` | PA13 | 2 | U1-46 J1-2 | PASS |
| `SWCLK` | PA14 | 2 | U1-49 J1-3 | PASS |
| `SPI1_SCK` | PA5 → ICM SCLK | 2 | U1-21 U6-13 | PASS |
| `SPI1_MISO` | PA6 ← ICM SDO | 2 | U1-22 U6-1 | PASS |
| `SPI1_MOSI` | PA7 → ICM SDI | 2 | U1-23 U6-14 | PASS |
| `SPI1_NSS` | PA4 → ICM CS | 2 | U1-20 U6-12 | PASS |
| `SPI2_SCK` | PB13 → Flash CLK | 2 | U1-34 U8-6 | PASS |
| `SPI2_MISO` | PB14 ← Flash DO | 2 | U1-35 U8-2 | PASS |
| `SPI2_MOSI` | PB15 → Flash DI | 2 | U1-36 U8-5 | PASS |
| `FLASH_CS` | PB12 | 2 | U1-33 U8-1 | PASS |
| `USB_DM` | PA11 + ESD | 5 | U1-44 J10-5 J10-7 U9-1 U9-6 | PASS |
| `USB_DP` | PA12 + ESD | 5 | U1-45 J10-6 J10-8 U9-3 U9-4 | PASS |
| `USB_VBUS_SENSE` | PC1 分压 | 4 | U1-9 R19-2 R20-1 C39-1 | PASS |
| `UART5_TX` | PC12 | 2 | U1-53 J13-3 | PASS |
| `UART5_RX` | PD2 | 2 | U1-54 J13-4 | PASS |
| `TIME_SYNC` | PB11 | 2 | U1-30 J13-5 | PASS |
| `COMP_RESET` | PC10 | 2 | U1-51 J13-6 | PASS |
| `USART1_TX` | PA9 | 2 | U1-42 J11-2 | PASS |
| `USART1_RX` | PA10 | 2 | U1-43 J11-3 | PASS |
| `USART2_TX` | PA2 | 2 | U1-16 J12-3 | PASS |
| `USART2_RX` | PA3 | 2 | U1-17 J12-2 | PASS |
| `ESC_PWM1_MCU` | PC6 | 2 | U1-37 R21-1 | PASS |
| `ESC_PWM4` | M4 输出 | 3 | R24-2 J18-1 TP16-1 | PASS |
| `BUZZER_CTL` | PC13 | 2 | U1-2 R25-1 | PASS |
| `WS2812_DIN` | PA8 经 330Ω | 2 | R27-2 LED1-4 | PASS |
| `TOF_PWR_EN` | PC2 | 3 | U1-10 U4-3 R5-1 | PASS |
| `TCA_RESET` | PC3 | 3 | U1-11 U5-3 R8-2 | PASS |

## 5. PDB→FC 8-pin 板间接口（双向核对）

| Pin | 信号 | PDB 侧（J2） | FC 侧（J14） | 结论 |
| ---: | --- | --- | --- | --- |
| 1 | GND | `J2-1` | `J14-1` | PASS |
| 2 | GND | `J2-2` | `J14-2` | PASS |
| 3 | I2C_SDA | `J2-3` → 22 Ω → INA226 | `J14-3` → PB7 / TCA9548A / BMP390 | PASS |
| 4 | I2C_SCL | `J2-4` → 22 Ω → INA226 | `J14-4` → PB6 / TCA9548A / BMP390 | PASS |
| 5 | INA226_ALERT | `J2-5` ← INA226 ALERT（开漏） | `J14-5` → PC11，R9 10 k 上拉 3V3 | PASS |
| 6 | VBAT_SENSE | `J2-6` ← 75 k/10 k + 100 nF | `J14-6` → PC0 | PASS |
| 7 | PDB_PG | `J2-7` ← BUCK PWRGD（开漏） | `J14-7` → PB5，R10 10 k 上拉 3V3 | PASS |
| 8 | COMP_EN | `J2-8` → U4 EN/UVLO，R15 100 k 下拉 | `J14-8` → PA1，并接 J13-7 | PASS |

两端网络名一致（`I2C_SDA`/`I2C_SCL` 为 PDB 侧网名，FC 侧主总线为 `I2C1_SDA`/`I2C1_SCL`，经 8-pin 后同名衔接；见 §9 待确认项 D-2）。

## 6. 六路 ToF 6-pin（FC）

| 通道 | 方向/型号 | 连接器 | 1 3V3 | 2 GND | 3 SDA | 4 SCL | 5 XSHUT | 6 INT |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| CH0 | 前 VL53L5CX | J4 | `3V3_TOF0` | GND | `I2C_CH0_SDA` | `I2C_CH0_SCL` | `TOF_XSHUT_F` (PA15) | `TOF_INT_F` (PB4) |
| CH1 | 后 VL53L1X | J5 | `3V3_TOF1` | GND | `I2C_CH1_SDA` | `I2C_CH1_SCL` | `TOF_XSHUT_B` (PC4) | `TOF_INT_B` → TP5 |
| CH2 | 左 VL53L1X | J6 | `3V3_TOF2` | GND | `I2C_CH2_SDA` | `I2C_CH2_SCL` | `TOF_XSHUT_L` (PC5) | `TOF_INT_L` → TP6 |
| CH3 | 右 VL53L1X | J7 | `3V3_TOF3` | GND | `I2C_CH3_SDA` | `I2C_CH3_SCL` | `TOF_XSHUT_R` (PB0) | `TOF_INT_R` → TP7 |
| CH4 | 上 VL53L1X | J8 | `3V3_TOF4` | GND | `I2C_CH4_SDA` | `I2C_CH4_SCL` | `TOF_XSHUT_U` (PB1) | `TOF_INT_U` → TP8 |
| CH5 | 下 VL53L1X | J9 | `3V3_TOF5` | GND | `I2C_CH5_SDA` | `I2C_CH5_SCL` | `TOF_XSHUT_D` (PB8) | `TOF_INT_D` → TP9 |

- 每路 XSHUT 由 10 k 上拉到**开关后的** 3V3_TOFx（R11–R16），符合 F4_PINMAP §2。
- 每路 3V3_TOFx 由 TPS22918 总开关后串 0603L010（100 mA PPTC），并配 100 nF。
- 每颗模块料号未冻结，连接器 Value 均标 `TBD`。

## 7. ESC 7 点表示（PDB）

| ESC | 连接器 | B+ | B- | S | LED | U | V | W |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | J5 | VBAT | GND | `ESC_PWM1` | `ESC_LED1` → TP13 | `MOT1_U` | `MOT1_V` | `MOT1_W` |
| 2 | J6 | VBAT | GND | `ESC_PWM2` | `ESC_LED2` → TP14 | `MOT2_U` | `MOT2_V` | `MOT2_W` |
| 3 | J7 | VBAT | GND | `ESC_PWM3` | `ESC_LED3` → TP15 | `MOT3_U` | `MOT3_V` | `MOT3_W` |
| 4 | J8 | VBAT | GND | `ESC_PWM4` | `ESC_LED4` → TP16 | `MOT4_U` | `MOT4_V` | `MOT4_W` |

PWM 通路：FC `PC6–PC9` → 33 Ω（R21–R24）→ `ESC_PWMn` → FC J15–J18（2-pin）→ 线束 → PDB J9–J12（2-pin）→ PDB J5–J8 的 S 焊盘。
`MOTn_U/V/W` 为单引脚网络且只在该连接器出现，表示电调到电机的三相焊盘，不与其他网络相连（见 §8）。

## 8. 单引脚网络与 No-Connect

**单引脚网络（有意为之）**

| 板 | 网络 | 说明 |
| --- | --- | --- |
| PDB | `MOT1_U/V/W` … `MOT4_U/V/W`（12 个） | 电调到电机的三相焊盘，只在 ESC 连接器出现 |
| FC | `3V3_PG`（U2-2） | TPS6282533 的 PG 开漏输出，首版未接出；如需监测请加测试点 |

**显式 No-Connect**（PDB 18 个 / FC 60 个引脚）：含 MCU 的 PA0/PB2/PB3/PB9/PC14/PC15、TCA9548A 的 CH6/CH7、ICM-42688-P 的 RESV、连接器机械脚等。未分配网络一律显式设为 No-Connect，不留悬空引脚。

## 9. MCU 引脚映射（FC，U1 STM32F405RGT6）

| 引脚 | 名称 | 网络 | 网表核对 |
| ---: | --- | --- | --- |
| 1 | VBAT | `3V3` | 隐藏引脚，网表不含 |
| 2 | PC13 | `BUZZER_CTL` | 网表已确认 |
| 3 | PC14 | `NC` | No-Connect |
| 4 | PC15 | `NC` | No-Connect |
| 5 | PH0-OSC_IN | `HSE_IN` | 网表已确认 |
| 6 | PH1-OSC_OUT | `HSE_OUT` | 网表已确认 |
| 7 | NRST | `NRST` | 网表已确认 |
| 8 | PC0 | `VBAT_SENSE` | 网表已确认 |
| 9 | PC1 | `USB_VBUS_SENSE` | 网表已确认 |
| 10 | PC2 | `TOF_PWR_EN` | 网表已确认 |
| 11 | PC3 | `TCA_RESET` | 网表已确认 |
| 12 | VSSA | `GND` | 隐藏引脚，网表不含 |
| 13 | VDDA | `3V3A` | 隐藏引脚，网表不含 |
| 14 | PA0 | `NC` | No-Connect |
| 15 | PA1 | `COMP_EN` | 网表已确认 |
| 16 | PA2 | `USART2_TX` | 网表已确认 |
| 17 | PA3 | `USART2_RX` | 网表已确认 |
| 18 | VSS | `GND` | 隐藏引脚，网表不含 |
| 19 | VDD | `3V3` | 隐藏引脚，网表不含 |
| 20 | PA4 | `SPI1_NSS` | 网表已确认 |
| 21 | PA5 | `SPI1_SCK` | 网表已确认 |
| 22 | PA6 | `SPI1_MISO` | 网表已确认 |
| 23 | PA7 | `SPI1_MOSI` | 网表已确认 |
| 24 | PC4 | `TOF_XSHUT_B` | 网表已确认 |
| 25 | PC5 | `TOF_XSHUT_L` | 网表已确认 |
| 26 | PB0 | `TOF_XSHUT_R` | 网表已确认 |
| 27 | PB1 | `TOF_XSHUT_U` | 网表已确认 |
| 28 | PB2-BOOT1 | `NC` | No-Connect |
| 29 | PB10 | `IMU_INT1` | 网表已确认 |
| 30 | PB11 | `TIME_SYNC` | 网表已确认 |
| 31 | VCAP_1 | `VCAP1` | 网表已确认 |
| 32 | VDD | `3V3` | 隐藏引脚，网表不含 |
| 33 | PB12 | `FLASH_CS` | 网表已确认 |
| 34 | PB13 | `SPI2_SCK` | 网表已确认 |
| 35 | PB14 | `SPI2_MISO` | 网表已确认 |
| 36 | PB15 | `SPI2_MOSI` | 网表已确认 |
| 37 | PC6 | `ESC_PWM1_MCU` | 网表已确认 |
| 38 | PC7 | `ESC_PWM2_MCU` | 网表已确认 |
| 39 | PC8 | `ESC_PWM3_MCU` | 网表已确认 |
| 40 | PC9 | `ESC_PWM4_MCU` | 网表已确认 |
| 41 | PA8 | `WS2812_DIN_MCU` | 网表已确认 |
| 42 | PA9 | `USART1_TX` | 网表已确认 |
| 43 | PA10 | `USART1_RX` | 网表已确认 |
| 44 | PA11 | `USB_DM` | 网表已确认 |
| 45 | PA12 | `USB_DP` | 网表已确认 |
| 46 | PA13 | `SWDIO` | 网表已确认 |
| 47 | VCAP_2 | `VCAP2` | 网表已确认 |
| 48 | VDD | `3V3` | 隐藏引脚，网表不含 |
| 49 | PA14 | `SWCLK` | 网表已确认 |
| 50 | PA15 | `TOF_XSHUT_F` | 网表已确认 |
| 51 | PC10 | `COMP_RESET` | 网表已确认 |
| 52 | PC11 | `INA226_ALERT` | 网表已确认 |
| 53 | PC12 | `UART5_TX` | 网表已确认 |
| 54 | PD2 | `UART5_RX` | 网表已确认 |
| 55 | PB3 | `NC` | No-Connect |
| 56 | PB4 | `TOF_INT_F` | 网表已确认 |
| 57 | PB5 | `PDB_PG` | 网表已确认 |
| 58 | PB6 | `I2C1_SCL` | 网表已确认 |
| 59 | PB7 | `I2C1_SDA` | 网表已确认 |
| 60 | BOOT0 | `BOOT0` | 网表已确认 |
| 61 | PB8 | `TOF_XSHUT_D` | 网表已确认 |
| 62 | PB9 | `NC` | No-Connect |
| 63 | VSS | `GND` | 隐藏引脚，网表不含 |
| 64 | VDD | `3V3` | 隐藏引脚，网表不含 |

### 9.1 已知限制：MCU 电源引脚为库内隐藏引脚（**未通过网表验证**）

嘉立创系统库符号 `STM32F405RGT6`（LCSC C15742）把 9 个电源引脚标为**隐藏引脚**：
1 VBAT、12 VSSA、13 VDDA、18 VSS、19 VDD、32 VDD、48 VDD、63 VSS、64 VDD。

嘉立创 EDA 专业版**不把隐藏引脚写入网表**。证据：

- `eda.sch_Netlist.getNetlist('JLCEDA')` 返回的 U1 `pinInfoMap` 只有 **55 个**引脚，缺上述 9 个；其余 55 个引脚均带正确网络。
- 在测试页把 `VDD` 引脚按几何坐标显式连到自建网络（`VVDD`），网表仍不出现该引脚，说明是**隐藏引脚被排除**，不是坐标未对齐。
- `add` 的 `subPartName` 参数对该器件无效（`.1/.2/.3`、`2` 均返回同一套 64 引脚），即该符号不是多部件器件，无法通过放置第二部件暴露电源脚。

影响：本参考原理图在 P1 已按 `3V3` / `3V3A` / `GND` 在这些电源脚上画出引出线并标注网络名，**人工可读**；但网表与 PCB 不会包含这 9 个引脚，直接据此 layout 会导致 MCU 电源未连接。

处理：已按计划停止相关验证并提交问题报告
`dsh_ws/00_management/issues/TASK-20261212-014_JLC_REFERENCE_SCHEMATICS_issue-002_MCU_HIDDEN_POWER_PINS.md`，
并在 P1 图面加了醒目告警文字。**AC-005 对 MCU 电源网络的核对结论为「无法由网表验证」，不计为通过。**

## 10. 其他待确认项（不阻塞本次绘制）

| 编号 | 事项 | 现状 | 需要的决定 |
| --- | --- | --- | --- |
| D-1 | PDB 的 I2C 上拉 R7/R8 接 5V 且标 DNP | 已标 DNP，禁止装配；FC 侧 1.5 k 起作用 | 若未来装配，须改为接 3.3V 域，否则会把 5V 拉到 I2C 总线 |
| D-2 | PDB 侧网名 `I2C_SDA/SCL`，FC 侧主总线网名 `I2C1_SDA/SCL` | 8-pin 两端以同名网络衔接，靠线束对应 | 建议统一为一套网名，便于 PCB 与线束核对 |
| D-3 | FC 5V 输入的物理连接 | 计划 §5.1 的 8-pin 不含 5V，另设 2-pin `FC_5V`（PDB J4 / FC J2） | 确认是否接受 8-pin 只传信号 + 独立 2-pin 供电 |
| D-4 | TVS 型号 `SMBJ12A` | 12 V 截止、2S 8.4 V 系统下余量偏紧 | 建议按 8.4 V 上限重新选 15–18 V 档并复核钳位 |
| D-5 | eFuse 限流电阻 R13/R14 | Value 标 `ILIM TBD` | 按 TPS2595xx 数据手册 ILIM 表填入 |
| D-6 | 25 A 保险 F1、20 A 反接保护 Q1 | 用 `FUSE` 通用符号与 AO4407 占位 | 冻结实际器件与封装 |

## 11. 结论

- 分电板 48 个网络、飞控板 92 个网络已逐项核对，除 §9.1 的 9 个隐藏电源引脚外**全部通过**。
- 板间 8-pin、六路 ToF 6-pin、ESC 7 点、PWM 线束两侧定义一致。
- 无引脚跨网络、无意外短路式连接。
- §9.1 与 §10 的待确认项需要 Codex/用户决策后修订，本表随后续版本更新。
