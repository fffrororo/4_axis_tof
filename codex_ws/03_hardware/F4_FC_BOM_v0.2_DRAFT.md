# STM32F405 自建飞控板预算与 BOM v0.2

> 文档编号：HW-BOM-F4-001  
> 版本：v0.2-draft  
> 状态：PROPOSED / PRE_SCHEMATIC  
> 负责人：Codex  
> 更新日期：2026-12-12

## 1. 关键变化

- L1X INT 改为测试点，不占 MCU。
- L5CX INT 使用 PB4。
- 增加 USART1 DEBUG。
- 增加 INA226 ALERT、PDB_PG、COMP_EN。
- PDB→FC 改 8-pin。
- 伴飞 5V 使用独立 2-pin 电源。
- ToF 六路分别加 PPTC/限流保护。
- FC I2C 上拉 1.5 kΩ，PDB 上拉 DNP。

## 2. 核心器件

| 位号 | 功能 | 候选料号 | 封装 | 数量 |
| --- | --- | --- | --- | ---: |
| U1 | MCU | STM32F405RGT6 | LQFP-64 | 1 |
| U2 | IMU | ICM-42688-P | LGA-14 | 1 |
| U3 | 气压计 | BMP390 | LGA-10 | 1 |
| U4 | Flash | W25Q128JVSIQ | SOIC-8 | 1 |
| U5 | 3.3V/2A | TPS6282533DMQR | VSON-HR | 1 |
| U6 | 传感器 LDO | TPS7A2033PDBVR | SOT-23-5 | 1 |
| U7 | ToF 电源开关 | TPS22918DBVR | SOT-23-6 | 1 |
| U8 | I2C mux | TCA9548APWR | TSSOP-24 | 1 |
| U9 | USB ESD | USBLC6-2SC6 | SOT-23-6 | 1 |
| U10 | 接口 ESD | TPD4E05U06DQAR | USON-10 | 3 |
| Q1 | USB/PDB ORing | 待冻结 | 待定 | 1 |

## 3. 外围

- 六路 ToF PPTC/限流：100–200 mA。
- 六路 6-pin JST-SH。
- 1 路 4-pin DEBUG。
- 1 路 4-pin 接收机。
- 1 路 8-pin 伴飞信号。
- 1 对伴飞电源焊盘由 PDB 直接提供，不经 FC。
- 4 路 ESC 信号、GND、串阻和测试点。
- BOOT0/NRST、VCAP、VDDA、USB-C、SWD、蜂鸣器、WS2812。

## 4. 预算

| 项目 | 低 | 常规 | 高 |
| --- | ---: | ---: | ---: |
| 4 层 PCB 5 片 | 120 | 180 | 300 |
| 两块板核心器件 | 180 | 280 | 420 |
| 电源/保护/无源 | 80 | 140 | 230 |
| 连接器/线束/测试点 | 50 | 80 | 130 |
| 可选嘉立创 SMT | 0 | 180 | 350 |
| 调试/运费/损耗 | 40 | 130 | 230 |
| **合计** | **470** | **990** | **1660** |

不含六颗 VL53、分电板和伴飞板。

## 5. 预算门

- PX4 链接后 Flash 至少保留 64 KB。
- 若 PX4 本体超过 847 KB，停止该 F405 方案，改 MCU 或裁功能。
- 手焊 LQFP/LGA 失败成本需计入。
- 具体器件以嘉立创实时价格为准。

## 6. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.1 | 2026-12-12 | 初版预算/BOM | Codex |
| v0.2 | 2026-12-12 | 采纳 R1 引脚与接口，增加保护、调试和伴飞独立电源 | Codex |
