# STM32F405 飞控引脚分配草案 v0.1

> 文档编号：HW-PIN-F4-001  
> 版本：v0.1  
> 状态：DRAFT / REVIEW_REQUIRED  
> 负责人：Codex  
> 更新日期：2026-12-12

## 1. 封装与约束

- MCU：`STM32F405RGT6`，LQFP-64。
- 1 MB Flash，192 KB RAM。
- 飞控软件：PX4 自定义板目标。
- 六路 ToF 使用 I2C + TCA9548A，不占六路 UART。
- 预留伴飞 UART、EN、SYNC 和 RESET。

## 2. 总线分配

| 功能 | 外设 | 引脚 | 说明 |
| --- | --- | --- | --- |
| ToF mux + BMP390 + INA226 | I2C1 | PB6/PB7 | 主总线 |
| TCA9548A RESET | GPIO | PC3 | 低有效，外部上拉 |
| ToF 电源 EN | GPIO | PC2 | 高有效 |
| 前向 L5CX XSHUT | GPIO | PA15 | 禁用 JTAG |
| 后向 L1X XSHUT | GPIO | PC4 | 开漏/低有效 |
| 左向 L1X XSHUT | GPIO | PC5 | 开漏/低有效 |
| 右向 L1X XSHUT | GPIO | PB0 | 开漏/低有效 |
| 上向 L1X XSHUT | GPIO | PB1 | 开漏/低有效 |
| 下向 L1X XSHUT | GPIO | PB8 | 开漏/低有效 |
| 前向 L5CX INT | GPIO | PB2 | 3.3V |
| 后向 L1X INT | GPIO | PA0 | 3.3V |
| 左向 L1X INT | GPIO | PA1 | 3.3V |
| 右向 L1X INT | GPIO | PB3 | 禁用 JTAG |
| 上向 L1X INT | GPIO | PB4 | 禁用 JTAG |
| 下向 L1X INT | GPIO | PB5 | 3.3V |
| 接收机 | USART2 | PA2/PA3 | CRSF |
| 伴飞 UART | UART5 | PC12/PD2 | TX/RX |
| 伴飞 EN | GPIO | PB9 | 低有效，外部上拉 |
| 伴飞 RESET | GPIO | PC10 | 低有效 |
| 时间同步 | TIM2_CH4 或 GPIO | PB11 | 预留 1PPS/定时器输出 |
| 电机 M1–M4 | TIM8 | PC6/PC7/PC8/PC9 | DShot/PWM |
| IMU | SPI1 | PA4/PA5/PA6/PA7 | ICM-42688-P |
| IMU INT | GPIO | PB10 | 3.3V |
| Flash | SPI2 | PB12/PB13/PB14/PB15 | W25Q128 |
| USB | USB OTG FS | PA11/PA12 | USB-C |
| SWD | SWDIO/SWCLK | PA13/PA14 | 禁用 JTAG |
| HSE | OSC_IN/OUT | PH0/PH1 | 8 MHz |
| VBAT_SENSE | ADC | PC0 | 来自 PDB |
| USB VBUS 检测 | ADC/GPIO | PC1 | 分压 |
| WS2812 | TIM1_CH1 | PA8 | 3.3→5V |
| 蜂鸣器 | GPIO | PC13 | NMOS |

## 3. 已知冲突与待核

- PA15、PB3、PB4 默认 JTAG，必须在启动时切 SWD-only。
- I2C1 上的 TCA9548A、BMP390 和 INA226 地址必须分别固定为 0x70、0x76、0x40。
- UART5 的 PD2 是否在 LQFP-64 上可用，必须以最终 ST 数据手册 AF 表复核。
- PB11 的 TIM2_CH4 复用必须按数据手册核对；若不可用，则退化为 GPIO 时间同步。
- PB10/PB11 不分配给 I2C2，避免与 USART3 冲突。
- I2C3 不使用，避免与电机/WS2812 定时器冲突。

## 4. 电源

- 5V 输入来自分电板。
- TPS6282533 3.3V/2A 给 F405、Flash、ToF 和数字外设。
- TPS7A2033 3.3V/300mA 只给 IMU/气压计。
- ToF 3.3V 通过负载开关，可由 PC2 复位。
- USB 与 PDB 5V 必须 ORing。

## 5. 伴飞接口

建议 8-pin JST-GH：

| Pin | 信号 |
| ---: | --- |
| 1 | 5V（来自 PDB） |
| 2 | GND |
| 3 | GND |
| 4 | UART TX |
| 5 | UART RX |
| 6 | TIME_SYNC |
| 7 | RESET |
| 8 | EN |

## 6. 评审门

本引脚表必须由 DSH 和 STM32F405 数据手册逐脚复核后才能进入原理图冻结。

## 7. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.1 | 2026-12-12 | 建立 F405 + VL53 I2C + 伴飞接口引脚草案 | Codex |
