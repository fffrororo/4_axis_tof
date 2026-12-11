# STM32F405 飞控引脚分配 v0.2

> 文档编号：HW-PIN-F4-001  
> 版本：v0.2  
> 状态：APPROVED_FOR_SCHEMATIC_INPUT  
> 负责人：Codex  
> 更新日期：2026-12-12  
> 前一版本：`F4_PINMAP_v0.1.md`  
> 评审依据：`dsh_ws/03_hardware/F4_I2C_TOF_PINMAP_REVIEW_v0.1.md`

## 1. 总线与信号

| 功能 | 外设 | 引脚 | 备注 |
| --- | --- | --- | --- |
| ToF/Baro/INA226 I2C | I2C1 | PB6/PB7 | FC 侧 1.5 kΩ 上拉 |
| TCA9548A RESET | GPIO | PC3 | 低有效，外部上拉 |
| ToF 电源 EN | GPIO | PC2 | 默认下拉关断 |
| 前 L5CX XSHUT | GPIO | PA15 | 禁用 JTAG，开漏 |
| 后 L1X XSHUT | GPIO | PC4 | 开漏 |
| 左 L1X XSHUT | GPIO | PC5 | 开漏 |
| 右 L1X XSHUT | GPIO | PB0 | 开漏 |
| 上 L1X XSHUT | GPIO | PB1 | 开漏 |
| 下 L1X XSHUT | GPIO | PB8 | 开漏 |
| 前 L5CX INT | EXTI | PB4 | 复位默认输入，避开 BOOT1 |
| 后 L1X INT | 测试点 | TP_R | 不接 MCU |
| 左 L1X INT | 测试点 | TP_L | 不接 MCU |
| 右 L1X INT | 测试点 | TP_BR | 不接 MCU |
| 上 L1X INT | 测试点 | TP_U | 不接 MCU |
| 下 L1X INT | 测试点 | TP_D | 不接 MCU |
| INA226 ALERT | EXTI | PC11 | PDB 经 8-pin 送入 |
| PDB_PG | GPIO | PB5 | PDB 电源良好 |
| COMP_EN | GPIO | PA1 | 控制 PDB 伴飞 5V eFuse |
| 伴飞 UART | UART5 | PC12/PD2 | TX/RX |
| 伴飞 RESET | GPIO | PC10 | 开漏，低有效 |
| TIME_SYNC | GPIO | PB11 | 首版 GPIO 翻转 |
| 调试串口 | USART1 | PA9/PA10 | 4-pin DEBUG |
| 接收机 | USART2 | PA2/PA3 | CRSF |
| 电机 M1–M4 | TIM8 | PC6–PC9 | DShot/PWM |
| IMU | SPI1 | PA4–PA7 | ICM-42688-P |
| IMU INT | GPIO | PB10 | 3.3V |
| Flash | SPI2 | PB12–PB15 | W25Q128 |
| USB | USB OTG FS | PA11/PA12 | USB-C |
| SWD | SWDIO/SWCLK | PA13/PA14 | SWD-only |
| HSE | OSC | PH0/PH1 | 8 MHz |
| VBAT_SENSE | ADC | PC0 | 75 kΩ/10 kΩ |
| USB VBUS | ADC/GPIO | PC1 | 分压 |
| WS2812 | TIM1_CH1 | PA8 | 电平转换 |
| 蜂鸣器 | GPIO | PC13 | 100 Ω + 100 kΩ，NMOS |
| 空置 | — | PB2/PB3/PC14/PC15 | 不分配 |

## 2. 启动与默认态

- BOOT0：10 kΩ 下拉 + 按键/跳线。
- NRST：100 nF + 按键。
- ToF 电源 EN：100 kΩ 下拉，复位期间 ToF 关断。
- XSHUT 上拉到“开关后的 3.3V”，不能接常开 3.3V。
- PB2/PB3 不复用，彻底避开 BOOT1/JTDO。
- PA15/PB4 使用前关闭 JTAG，保留 SWD。

## 3. I2C 与 ToF 电源

- PDB 侧 I2C 上拉 DNP，只有 FC 侧 1.5 kΩ 上拉。
- 每颗模块自带的上拉阻值必须确认，避免通道侧并联过低。
- 六路 3.3V 分别串 100–200 mA PPTC 或限流开关。
- TCA9548A 上电默认关断，PX4 使用单驱动多通道并加互斥锁。

## 4. 板间接口

PDB→FC 改为 8-pin：

| Pin | 信号 |
| ---: | --- |
| 1 | GND |
| 2 | GND |
| 3 | SDA |
| 4 | SCL |
| 5 | INA226 ALERT |
| 6 | VBAT_SENSE |
| 7 | PDB_PG |
| 8 | COMP_EN |

伴飞接口：

- 电源：独立 2-pin XT30/2-pad，来自 PDB 5V/2.5A。
- 信号：8-pin，GND/GND/TX/RX/SYNC/RESET/EN/spare。
- EN 与 RESET 默认状态为“断电/复位”。

## 5. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.1 | 2026-12-12 | 初版 F405 引脚 | Codex |
| v0.2 | 2026-12-12 | 采纳 R1：L1X INT 测试点、PB4 L5CX INT、8-pin PDB 接口、调试串口、伴飞独立电源 | Codex |
