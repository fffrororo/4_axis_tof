# F405 + 六向 VL53 I2C 飞控架构 v1.0

> 文档编号：ARCH-FC-008  
> 版本：v1.0  
> 状态：PROPOSED / PRE_SCHEMATIC  
> 负责人：Codex  
> 更新日期：2026-12-12  
> 前一版本：`FC_ARCHITECTURE_v0.9.md`

## 1. 已确认

- 自建 `STM32F405RGT6` 飞控板。
- ToF 采用方案 A：前向 1×VL53L5CX，其余五向 5×VL53L1X。
- 六路 ToF 通过 TCA9548A 接 I2C1。
- 首版不加伴飞板，只预留位置、5V、UART、EN、SYNC 和 RESET。
- 分电板参考原理图由 Codex 提供，layout 由用户完成。

## 2. 系统拓扑

```text
100 mm 一体分电板/机架
  -> 4 x 0.6 g ESC
  -> F405 FC 5V
  -> future companion 5V
  -> INA226 + VBAT_SENSE
       |
       | I2C + ALERT + VBAT_SENSE
       v
STM32F405 FC
  -> TCA9548A
       CH0: VL53L5CX front
       CH1: VL53L1X rear
       CH2: left
       CH3: right
       CH4: up
       CH5: down
  -> ELRS USART2
  -> companion UART5
  -> 4 motor outputs
```

## 3. I2C 方案

- I2C1：PB6/PB7，400 kHz。
- TCA9548A：0x70。
- BMP390：0x76。
- INA226：0x40。
- VL53 默认地址：0x29，由 mux 通道隔离。
- 六路独立 XSHUT 和 INT。
- mux RESET 和 ToF 电源 EN 独立控制。

## 4. F4 资源判断

- 六路 UART 不再被 ToF 占用。
- USART2 给接收机。
- UART5 给伴飞板。
- I2C1 承担六路 ToF、气压计和电流计。
- USB、SWD、TIM8 电机输出保留。
- 具体引脚表见 `03_hardware/F4_PINMAP_v0.1.md`，仍需 DSH 逐脚评审。

## 5. PX4 与 Flash

- PX4 自定义 F405 目标需要自行维护板级配置。
- 1 MB Flash 需要同时容纳 PX4、VL53 驱动、L5CX ULD、滤波和日志。
- 如果 Flash 不足，优先减少日志/功能，不能直接假设能装下。
- L5CX ULD 必须做实际链接预算。

## 6. 伴飞预留

- 位置：飞控下方或侧向支架，不遮气压计和 USB-C。
- 电源：分电板独立 5V/2.5A。
- 数据：UART5 TX/RX、GND。
- 控制：EN、RESET。
- 时间：TIME_SYNC/1PPS 或 GPIO 边沿。
- 不向伴飞板提供飞控 3.3V。

## 7. 当前阻塞

1. F405 引脚表逐脚复核。
2. VL53 模块具体料号、XSHUT/INT 电平和尺寸。
3. L5CX ULD 的 Flash 预算。
4. TCA9548A 总线恢复和上拉策略。
5. F405 PX4 自定义板 bring-up 计划。
6. 分电板原理图接口冻结。

## 8. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-12 | 确认 F405 + 1×L5CX + 5×L1X + TCA9548A，预留伴飞接口 | Codex |
