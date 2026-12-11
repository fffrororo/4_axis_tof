# STM32F405 自建飞控板预算与 BOM v0.1

> 文档编号：HW-BOM-F4-001  
> 版本：v0.1-draft  
> 状态：PROPOSED / NOT_FOR_ORDER  
> 负责人：Codex  
> 更新日期：2026-12-12

## 1. 核心器件

| 位号 | 功能 | 候选料号 | 封装 | 数量 |
| --- | --- | --- | --- | ---: |
| U1 | 飞控 MCU | STM32F405RGT6 | LQFP-64 | 1 |
| U2 | IMU | ICM-42688-P | LGA-14 | 1 |
| U3 | 气压计 | BMP390 | LGA-10 | 1 |
| U4 | 日志 Flash | W25Q128JVSIQ | SOIC-8 | 1 |
| U5 | 3.3V/2A | TPS6282533DMQR | VSON-HR 6 | 1 |
| U6 | 传感器 LDO | TPS7A2033PDBVR | SOT-23-5 | 1 |
| U7 | ToF 电源开关 | TPS22918DBVR | SOT-23-6 | 1 |
| U8 | USB ESD | USBLC6-2SC6 | SOT-23-6 | 1 |
| U9 | ToF I2C mux | TCA9548APWR | TSSOP-24 | 1 |
| U10 | I2C ESD | TPD4E05U06DQAR | USON-10 | 2 |
| Q1 | USB/PDB ORing | 待冻结 | 待定 | 1 |

## 2. 接口

- 六路 ToF：6-pin JST-SH，3V3/GND/SDA/SCL/XSHUT/INT。
- 接收机：4-pin JST-GH。
- 伴飞：8-pin JST-GH。
- 电机信号：4 路 3-pin 或焊盘。
- USB-C、SWD、蜂鸣器、WS2812、测试点。
- PDB 接口：I2C/ALERT/VBAT_SENSE/PDB_PG。

## 3. 预算

两块样机的国内采购预算估算：

| 项目 | 低 | 常规 | 高 |
| --- | ---: | ---: | ---: |
| 4 层 PCB 5 片 | 120 | 180 | 300 |
| 两块板核心器件 | 180 | 280 | 420 |
| 电源/保护/无源 | 70 | 130 | 220 |
| 连接器/线束/测试点 | 40 | 70 | 120 |
| 可选嘉立创 SMT | 0 | 180 | 350 |
| 调试/运费/损耗 | 40 | 130 | 230 |
| **合计** | **450** | **900** | **1500** |

不含六颗 VL53、分电板和伴飞板。

## 4. 预算风险

- STM32F405 和 ICM-42688 的价格/库存波动。
- 1 MB Flash 是否足够装 PX4 + L5CX ULD + 驱动和日志。
- QFN/LGA 手工焊接失败率。
- 4 层板和阻抗/工艺选项会改变 PCB 报价。

## 5. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.1 | 2026-12-12 | F405 飞控预算与初版 BOM | Codex |
