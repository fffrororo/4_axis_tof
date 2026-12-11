# 小四轴 PX4 + ROS 2 双板硬件架构 v0.4

> 文档编号：ARCH-FC-002  
> 版本：v0.4  
> 状态：PROPOSED / MASS_GATE  
> 负责人：Codex  
> 更新日期：2026-12-11  
> 前一版本：`FC_ARCHITECTURE_v0.3.md`

## 1. 架构结论

v0.4 从“单块 F405 飞控板直接连接 VL53 模块”改为“实时飞控板 + Linux 伴飞计算板”双板架构：

```text
                   2S 动力电池
                         |
             +-----------+-----------+
             |                       |
      4 路电调/电机            飞控板 5V 输入
             |                       |
      STM32H743 飞控板 <---- UART ----> Linux 伴飞板
      PX4 / NuttX                         ROS 2 / uXRCE-DDS
      IMU / Baro / Flash                  6 x UART ToF
      4 路 DShot                          TIO-Former / 避障节点
      ELRS / USB / SWD                   microSD / USB / 调试
```

核心边界：

- H743 只承担实时飞行控制、IMU、气压计、日志和动力输出。
- 六路 ToF 不直接接入 H743，由伴飞板接收。
- ROS 2 不运行在 H743 或 NuttX 上。
- 飞控与伴飞使用 UART + uXRCE-DDS 或 MAVLink；首版优先 uXRCE-DDS。
- 该架构在 1104/3030 动力包线上成立的前提是整机不超过 `150–160 g`，见 `03_hardware/SYSTEM_MASS_BUDGET_v0.1.md`。

## 2. 飞控板

### 2.1 板级规格

| 项目 | 目标 |
| --- | --- |
| 外形 | 30.5 × 30.5 mm，四角孔距 25.5 × 25.5 mm |
| 层数 | 4 层，完整 GND 平面 |
| MCU | STM32H743VIT6，LQFP-100，2 MB Flash / 1 MB RAM |
| 固件 | PX4 / NuttX，需建立自定义板级目标 |
| IMU | ICM-42688-P，SPI，200 Hz 以上 |
| 气压计 | BMP390，I2C |
| 日志 | W25Q128JVSIQ，16 MB |
| 动力接口 | 4 路 DShot 到外部 2S 电调 |
| 接收机 | ELRS/CRSF UART |
| 伴飞接口 | UART、5V、GND、时间同步、复位 |
| 调试 | USB-C、SWD、复位/BOOT 按键、测试点 |
| 其他 | 蜂鸣器、状态 LED、电压/电流检测 |

### 2.2 电源结构

```text
VBAT 2S
  -> 反接保护 PMOS
  -> 输入 TVS / 保险或限流
  -> INA186 + 分流电阻
  -> TPS62130A 5V/3A
       -> TPS6282533 3.3V/2A -> H743 / Flash / 数字外设
       -> TPS7A2033 3.3V/300mA -> IMU / BMP390
       -> TPS22918 -> 伴飞板 5V 支路
USB-C VBUS
  -> ESD / 反灌保护
  -> 5V 调试支路
```

约束：

- 电机大电流不经过飞控板，飞控只提供 DShot 信号和地回流。
- TPS7A2033 只供 IMU 和气压计，不供 ToF 或伴飞板。
- USB 与电池 5V 必须做反灌隔离。
- H743 的 VCAP、VDD、VDDA、VREF+、BOOT0、NRST 按具体数据手册最小系统逐脚核对。

### 2.3 飞控与伴飞接口

建议使用一个 8-pin 锁定连接器，具体引脚在原理图阶段冻结：

| 信号 | 方向 | 说明 |
| --- | --- | --- |
| 5V | FC -> 伴飞 | 独立负载开关，限流和去耦 |
| GND | 双向 | 与信号同缆，至少 2 个回流脚 |
| UART_TX | FC -> 伴飞 | uXRCE-DDS / MAVLink |
| UART_RX | 伴飞 -> FC | uXRCE-DDS / MAVLink |
| TIME_SYNC | FC -> 伴飞 | 1PPS/触发或时间标记，GPIO |
| RESET | FC -> 伴飞 | 开漏或低有效，带默认上拉 |
| NC/调试 | 预留 | 不分配为安全关键功能 |

飞控板与伴飞板必须共地，但伴飞板电源入口需要去耦和限流。首版不通过同一 UART 同时做高带宽日志和实时控制。

## 3. 伴飞板与 ToF

### 3.1 论文忠实路线

- 计算板：LicheeRV Nano / SG2002，128 MiB RAM。
- 软件：最小 ROS 2 节点或 micro-ROS + TIO-Former。
- ToF：6 × TOFSense-M 8×8，UART。
- 安装顺序：前、右、后、下、左、上。
- 每路 ToF 使用独立 UART，不允许所有模块共享无地址隔离的单总线。
- 6 路连接器建议采用 4-pin JST-SH：5V/VBAT、GND、TX、RX；最终以实际模块引脚定义为准。

### 3.2 预算路线

如果 LicheeRV Nano 的采购、工具链或内存不满足要求：

- 保留 H743 + PX4 飞控。
- 伴飞板改用 Radxa Zero 3W、RPi Zero 2 W 或 CM4 级平台。
- 6 × TOFSense-M 可改为 6 × VL53 模块，但会改变安装、总线和论文复现程度。
- 全量桌面 ROS 2、RViz、Nav2 不应放在 128 MiB 的 LicheeRV Nano 上。

### 3.3 伴飞板载板

伴飞载板至少需要：

- 飞控 5V 输入、反接/过流保护、去耦。
- LicheeRV Nano 安装座和散热空间。
- 6 路 UART ESD 与连接器。
- USB-C、调试 UART、复位按键。
- microSD 或板载存储。
- 与飞控的 UART、时间同步和复位连接。
- 可选风扇接口，但首版质量预算不默认安装风扇。

## 4. 软件边界

```text
PX4:
  - IMU 200 Hz+
  - 姿态/位置/速度控制
  - DShot 输出
  - 遥控、失效保护、低电压保护
  - uXRCE-DDS 发布状态并接收速度/位置约束

ROS 2 伴飞:
  - 六路 ToF 采集与时间戳
  - 无效值、超时、饱和和串扰处理
  - TIO-Former 或基础多向避障融合
  - 输出限速/避让约束
  - 日志和故障状态
```

避障决策不得绕过 PX4 的安全保护。伴飞板失联、ToF 全失效或时间戳异常时，PX4 应进入预定义的保护模式。

## 5. 原理图阶段接口冻结项

进入原理图前必须完成：

1. H743 功能—引脚—复用功能—DMA 四列表。
2. TOFSense-M 实际连接器、电平、波特率和供电范围确认。
3. LicheeRV Nano 实际载板、引脚、电流和散热确认。
4. uXRCE-DDS 所在 UART、时间同步方式和复位极性确认。
5. 2S 电调数量、单只重量、持续电流和 DShot 版本确认。
6. 450 mAh 电池、XT30、线径和电压检测分压确认。
7. 飞控板与伴飞板的堆叠高度、安装孔和连接器避让确认。

## 6. 非范围

- 本版不绘制 PCB layout。
- 本版不冻结 H743 全部引脚。
- 本版不选择数字图传型号。
- 本版不批准采购、打板、上电或飞行。

## 7. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.4 | 2026-12-11 | 根据 TIO-Former、H743/PX4 和 1104 动力数据改为双板架构 | Codex |
