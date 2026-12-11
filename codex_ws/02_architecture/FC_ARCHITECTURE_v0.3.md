# 小四轴 ToF 飞控硬件架构 v0.3

> 文档编号：ARCH-FC-001  
> 版本：v0.3  
> 状态：PROPOSED / REVIEWED  
> 负责人：Codex  
> 更新日期：2026-12-11

## 1. 目标与边界

本版在 v0.2 基础上扩展为六向 ToF 覆盖：前、后、左、右、上、下各一块。当前输出是 30.5 x 30.5 mm 飞控板概念设计和渲染，不是最终可下单原理图。

已知条件：

- 4 个 1104 电机。
- 2S 动力系统。
- 外部电调，不把功率 MOS 和电机驱动集成到飞控板。
- 多路 ToF 近距障碍感知。
- 飞控板使用嘉立创打板。

## 2. 推荐系统拓扑

```text
2S VBAT
        |
        +--> TPS62130A 5V/3A
        |          |
        |          +--> TPS6282533DMQR 3.3V/2A --> MCU / Flash / ToF mux / ToF bank
        |          +--> TPS7A2033 3.3V/300mA --> IMU / 气压计
        |
        +--> 4 路电机信号与电调连接器

STM32F405RGT6
  SPI1  --> ICM-42688-P
  SPI2  --> W25Q128JV
  I2C1  --> 前向 VL53L5CX
  I2C2  --> TCA9548A(0x70) --> 后/左/右/上/下 VL53L1X；BMP390(0x76) 挂 mux 前
  USART2 --> ELRS/CRSF 接收机
  USART3 --> GPS/罗盘（PC10/PC11）
  UART5   --> 数字 VTX（PC12/PD2）
  TIM8    --> 4 路 DShot/PWM（PC6-PC9）
```

## 3. 关键架构决策

### 3.1 MCU 采用 STM32F405RGT6

理由：

- LQFP-64 封装，尺寸和引脚数适合 30.5 mm 级飞控板。
- 1 MB Flash、192 KB RAM，足够装下飞控、传感器驱动、日志与基础避障逻辑。
- SPI、I2C、UART 和定时器资源充足。
- Betaflight、INAV 等开源飞控生态已有成熟支持，首版风险低于自研 H7 方案。
- DSH 评审发现的 I2C3/USART6/I2C2 引脚冲突已在 v0.2 中消除，详见第 4 节。

限制：

- 不适合承担视觉 SLAM、复杂路径规划或高分辨率点云处理。
- 若后续需要自主导航，建议增加独立伴飞计算板，而不是继续加大飞控固件复杂度。

### 3.2 ToF 采用“前向专用总线 + 侧下方 mux”结构

建议配置：

| 编号 | 方向 | 推荐模块 | 总线 |
| --- | --- | --- | --- |
| M1 | 前向 | VL53L5CX，多区输出 | I2C1 专用 |
| M2 | 后向 | VL53L1X | I2C2 -> TCA9548A CH0 |
| M3 | 左侧 | VL53L1X | I2C2 -> TCA9548A CH1 |
| M4 | 右侧 | VL53L1X | I2C2 -> TCA9548A CH2 |
| M5 | 上向 | VL53L1X | I2C2 -> TCA9548A CH3 |
| M6 | 下向 | VL53L1X | I2C2 -> TCA9548A CH4 |

前向模块单独占用 I2C1，避免多区 ToF 的高数据量拖慢其余传感器。后、左、右、上、下模块通过 TCA9548A 隔离默认地址和上拉电阻，便于使用成品模块。

气压计不再使用 I2C3。BMP390 挂 I2C2 的 mux 前侧，SDO 接地固定为 `0x76`；TCA9548A 的 A0-A2 全部下拉固定为 `0x70`。外部磁罗盘使用 mux 备用通道。

如果首版全部使用 4 个 VL53L1X，也可以保留相同连接器结构，仅降低前向视场覆盖。

### 3.3 不集成电调、不集成接收机

- 2S 电调可以采用四合一或 4 个独立电调，首版使用标准 8-pin 电机信号/地线接口。
- ELRS/CRSF 接收机先作为外部模块，通过 4-pin JST-GH 连接。
- 这样做可以降低热设计、无线认证、功率回路和器件备料风险。

### 3.4 电源分轨

- ToF 负载直接从 3.3V/2A buck 经 TPS22918 负载开关供电。
- TPS7A2033 只给 IMU 和气压计供电，不再串在 ToF 供电路径。
- ToF 峰值预算按 VL53L5CX 150 mA、五颗 VL53L1X 各 40 mA、合计约 350 mA 计算。
- 3.3V buck 选择固定输出料号 `TPS6282533DMQR`，封装 VSON-HR (DMQ)。

### 3.5 板上提供 USB-C、SWD 和串口

- USB-C 用于配置和固件烧录。
- SWD 4-pin 焊盘用于救砖和调试。
- 保留 GPS、VTX、接收机、外部 I2C 调试接口。

## 4. 板级接口

| 接口 | 推荐形式 | 主要信号 |
| --- | --- | --- |
| 电机/电调 | 8-pin JST-GH 1.25 或焊盘 | M1..M4、GND、可选 Telemetry、VBAT |
| 前向 ToF | 6-pin JST-SH 1.0 | 3V3、GND、SDA、SCL、XSHUT、INT |
| 左侧 ToF | 6-pin JST-SH 1.0 | 3V3、GND、SDA、SCL、XSHUT、INT |
| 右侧 ToF | 6-pin JST-SH 1.0 | 3V3、GND、SDA、SCL、XSHUT、INT |
| 下向 ToF | 6-pin JST-SH 1.0 | 3V3、GND、SDA、SCL、XSHUT、INT |
| 接收机 | 4-pin JST-GH 1.25 | 5V、GND、TX、RX |
| GPS/罗盘 | 6-pin JST-GH 1.25 | 5V、GND、TX、RX、SDA、SCL |
| 数字 VTX | 4-pin JST-GH 1.25 | 5V、GND、TX、RX |
| USB | USB-C 16-pin | D+、D-、VBUS、GND、CC |
| 调试 | 4 个 1.27 mm 焊盘 | 3V3、GND、SWDIO、SWCLK |

## 4. MCU 引脚分配（v0.2）

| 功能 | 引脚 | 备注 |
| --- | --- | --- |
| 电机 M1-M4 | PC6/PC7/PC8/PC9 | TIM8_CH1-CH4 + DMA |
| IMU SPI | PA4/PA5/PA6/PA7 | SPI1 |
| 黑匣子 SPI | PB12/PB13/PB14/PB15 | SPI2 |
| 前向 ToF | PB6/PB7 | I2C1，独立总线 |
| 侧/下 ToF mux + BMP390 | PB10/PB11 | I2C2 |
| 接收机 | PA2/PA3 | USART2 |
| GPS/罗盘 | PC10/PC11 | USART3 |
| 数字 VTX | PC12/PD2 | UART5 |
| USB | PA11/PA12 | USB_OTG_FS |
| SWD | PA13/PA14 | 关闭 JTAG，仅保留 SWD |
| HSE 晶振 | PH0/PH1 | 8 MHz |
| 电压/电流采样 | PC0/PC1 | ADC |
| ToF 负载开关 EN | PC2 | 高有效 |
| TCA9548A RESET | PC3 | 外部上拉 |
| XSHUT M1-M6 | PA15/PC4/PC5/PB0/PB1/PB8 | MCU 开漏，禁止推挽高电平；PA15 需禁用 JTAG |
| ToF INT M1-M6 | PB2/PA0/PA1/PB3/PB4/PB5 | PB3/PB4/PB5 使用前禁用 JTAG |
| WS2812 | PA8 | TIM1_CH1 |
| 蜂鸣器 | PC13 | 通过 NMOS 驱动 |

启动条件：

- BOOT0 增加 10 kΩ 下拉和按钮/跳线，允许系统存储区 DFU。
- VCAP1、VCAP2 各使用 2.2 µF 低 ESR 电容。
- NRST 增加 100 nF 和复位按钮。
- VDDA/VREF+ 增加磁珠和局部滤波。
- VBAT 连接 VDD 或后备电源。

## 5. 板级约束

- 建议 4 层板，完整 GND 平面，顶层和底层布置器件与信号。
- 电机功率电流不经过飞控板，避免大电流和地弹干扰。
- IMU 放置在板中心附近，远离 DC-DC 电感、USB、连接器和安装孔。
- IMU 与气压计下方保留禁止布线区。
- 气压计需要独立的通气孔，远离螺旋桨直吹区域。
- DC-DC 电感和输入电容靠近芯片，开关节点面积最小化。
- I2C 和 IMU SPI 远离 5V buck 开关节点与电机线。
- ToF 电源由单独负载开关控制，故障时可整组断电重启。
- 六路 JST-SH、电调、USB-C、接收机和 VTX 连接器需要按边缘分区布置，避免插拔力传到贴片焊点。

## 6. 仍需确认的机械条件

- 机架是 25.5 mm 还是 30.5 mm 安装孔距。
- 飞控板最大外形和四角避让。
- 4 合 1 电调还是 4 个独立电调。
- 1104 电机具体 KV、桨叶尺寸和 2S 电池容量。
- 是否使用数字 VTX、模拟 VTX 或无线模块与飞控一体板。
- ToF 数量和前向覆盖角是否按本方案冻结。

## 7. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.1 | 2026-12-11 | 初始飞控架构基线 | Codex |
| v0.2 | 2026-12-11 | 修正 MCU 引脚冲突、ToF 供电链与固定输出 buck；吸收 DSH 评审 | Codex |
| v0.3 | 2026-12-11 | 扩展为前/后/左/右/上/下六向 ToF，并形成 30.5 mm 板级概念渲染 | Codex |

