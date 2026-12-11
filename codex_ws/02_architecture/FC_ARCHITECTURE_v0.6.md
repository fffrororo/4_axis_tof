# 方形分电板 + H743 分阶段飞控架构 v0.6

> 文档编号：ARCH-FC-004  
> 版本：v0.6  
> 状态：PROPOSED / PRE_SCHEMATIC  
> 负责人：Codex  
> 更新日期：2026-12-11  
> 前一版本：`FC_ARCHITECTURE_v0.5.md`

## 1. 系统拓扑

```text
2S XT30
  -> 20A 反接保护
  -> 0.25 mOhm 分流
  -> 2S POWER BUS
       -> 4 x ESC power pads
       -> TPS54560 5V/5A
            -> 3A FC branch -> H743 FC + 6 ToF
            -> 3A optional companion branch

INA226 -> I2C + ALERT -> H743 FC

Stage 1:
  H743 FC -> 4 x DShot
  6 x TOFSense-M -> H743 UART
  基础多向避障、限速、失效保护

Stage 2:
  6 x TOFSense-M -> LicheeRV Nano
  H743 <-> Nano: uXRCE-DDS + time sync
  Nano: TIO-Former / ROS 2
```

## 2. 分电板职责

分电板是唯一动力入口，负责：

- 电池反接保护。
- 电池总电流和电压测量。
- 四路 ESC 动力分配。
- 5V/5A BEC。
- 飞控和可选伴飞板的独立限流支路。
- 输入 TVS、储能和测试点。

分电板不是飞控逻辑电源板，不产生 H743 所需 3.3V 以外的逻辑轨。飞控板负责自身 3.3V、IMU 低噪 LDO 和传感器电源。

## 3. 飞控板职责

H743 飞控板只从分电板接收一路 5V：

```text
PDB 5V -> input protection / filter
       -> TPS6282533 3.3V/2A -> H743 / Flash / digital
       -> TPS7A2033 3.3V/300mA -> IMU / BMP390
       -> ToF 5V pass-through / switch -> six ToF connectors
```

飞控板负责：

- PX4/NuttX。
- IMU、气压计、Flash。
- 4 路 DShot 输出。
- ELRS、USB、SWD。
- 六路 ToF UART。
- 与分电板的 INA226 I2C。
- 与未来伴飞板的 UART、时间同步和复位。

飞控板不再承载 20A 电池母线，不再集成 5A BEC 和 20A 反接保护。

## 4. INA226 接口

| 信号 | 方向 | 处理 |
| --- | --- | --- |
| SDA | 双向 | 分电板本地 3.3V 上拉 2.2 kΩ，串联 22 Ω |
| SCL | FC -> PDB | 分电板本地 3.3V 上拉 2.2 kΩ，串联 22 Ω |
| ALERT | PDB -> FC | 开漏，10 kΩ 上拉 |
| GND | 双向 | 与信号同缆，飞控端 RC 滤波 |

连接器建议 4-pin JST-SH 1.0，线长控制在 100 mm 内。分电板为 INA226 单独加 3.3V LDO，飞控不为分电板反向供电。

## 5. 分阶段 ToF 数据通路

### Stage 1

- 六颗 ToF 连接 H743 的六路 UART。
- H743 做时间戳、坏帧剔除、滤波、方向映射、限速和失效保护。
- 不运行 TIO-Former。
- 伴飞 UART 保持空闲但引脚和连接器已预留。

### Stage 2

- ToF 改接伴飞载板。
- 伴飞板从分电板独立 5V 支路取电。
- PX4 通过 uXRCE-DDS 向伴飞板发布 IMU、姿态和时间信息。
- 伴飞板返回速度/位置约束。
- 不改分电板和飞控电源架构，只挪动传感器线束并增加计算板。

## 6. 机械边界

- 分电板外形暂定 60–70 mm 正方形中央底板，未冻结。
- 电机安装在独立机臂上，不直接依赖 FR4 四角。
- 分电板与机臂使用 M2 螺钉和 TPU/尼龙垫。
- 完整分电板目标不超过 20 g，硬上限 25 g。
- 如果必须由 PCB 承担机臂载荷，改用 2.0 mm FR4、金属衬套并重新评估质量。

## 7. 阶段一电源预算

| 负载 | 典型 | 峰值 | 支路 |
| --- | ---: | ---: | --- |
| H743、IMU、Baro、Flash | 0.25 A @5V | 0.5 A | FC 3A |
| 6 × TOFSense-M | 0.6 A @5V | 1.2 A | FC 3A |
| ELRS | 0.1 A @5V | 0.2 A | FC 3A |
| USB 调试 | 0 | 0.5 A | USB/ORing |
| 合计 FC 支路 | 0.95 A | 1.9 A | 3A 支路 |

伴飞支路在 Stage 1 空置，Stage 2 按 1.25–3.0 A 预算。

## 8. 原理图前阻塞项

1. 分电板外形、孔位、厚度和是否替代底板。
2. 20A 反接保护器件与封装。
3. INA226 在 PX4 自定义板中的 I2C 驱动和校准。
4. 5V buck 的最大连续/峰值电流与热设计。
5. 飞控 5V 输入连接器和线径。
6. H743 六路 ToF UART + 伴飞 UART 的完整引脚表。
7. TOFSense-M 官方电平和连接器。

## 9. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.6 | 2026-12-11 | 将动力、电流检测和 5V BEC 移至方形分电板，建立 H743 到伴飞板的阶段升级路径 | Codex |
