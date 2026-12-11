# F405 + 六向 VL53 I2C 飞控架构 v1.1

> 文档编号：ARCH-FC-008  
> 版本：v1.1  
> 状态：APPROVED_FOR_SCHEMATIC_INPUT  
> 负责人：Codex  
> 更新日期：2026-12-12

## 1. 已确认

- 自建 STM32F405RGT6。
- 1×VL53L5CX + 5×VL53L1X，外载模块。
- TCA9548A 接 I2C1。
- 分电板只做参考原理图，用户负责 layout。
- 伴飞板只预留位置和接口。

## 2. 采纳评审修订

- L1X INT 只留测试点，L5CX INT 接 PB4。
- PB2/PB3 空置。
- INA226 ALERT=PC11，PDB_PG=PB5，COMP_EN=PA1。
- USART1 PA9/PA10 做 DEBUG。
- PDB→FC 改 8-pin。
- 伴飞 5V 独立 2-pin，不走 8-pin 信号。
- PDB 删除 ToF5V 支路。
- ToF 3.3V 在 FC 上分六路 PPTC/限流。
- PDB I2C 上拉 DNP，FC 1.5 kΩ。
- VBAT_SENSE 75 kΩ/10 kΩ。

## 3. I2C

- TCA9548A 0x70。
- BMP390 0x76。
- INA226 0x40。
- VL53 0x29 ×6，由通道隔离。
- PX4 侧使用单驱动多通道 + 互斥锁。
- 总线恢复分四级：重试、SCL 9 时钟、复位 mux、整组 ToF 断电。

## 4. Flash

- F405 1 MB。
- 链接后至少保留64 KB。
- PX4 本体超过847 KB 时触发方案重评。
- L5CX ULD 尺寸和 RAM 必须实测。

## 5. 伴飞

- 位置：飞控下方或侧向，避开气压计和USB。
- 电源：PDB 独立 5V/2.5A。
- 信号：8-pin GND/GND/UART/SYNC/RESET/EN/spare。
- EN/RESET 默认关断/复位。

## 6. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-12 | 初版 F405 + VL53 I2C | Codex |
| v1.1 | 2026-12-12 | 采纳 R1 引脚、8-pin PDB、伴飞独立电源和 ToF 保护 | Codex |
