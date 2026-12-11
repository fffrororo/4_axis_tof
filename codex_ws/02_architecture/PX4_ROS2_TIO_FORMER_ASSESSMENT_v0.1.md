# PX4 + ROS 2 与 TIO-Former 架构评估

> 文档编号：ARCH-ASMT-002  
> 版本：v0.1  
> 状态：DECISION_REQUIRED  
> 负责人：Codex  
> 更新日期：2026-12-11  
> 论文：`arXiv:2609.17198v1`

## 1. 论文实际硬件

论文 TIO-Former 的飞行平台不是 PX4 飞控板，而是：

- 飞行平台：Crazyflie nano-UAV。
- 边缘计算板：LicheeRV Nano，SG2002 SoC。
- SoC：C906 RISC-V 850 MHz + CV181x TPU，128 MiB RAM。
- ToF：6 个正交 `TOFSense-M` 8×8 阵列，固定顺序为前、右、后、下、左、上。
- ToF 总重量：约 15 g，每个模块约 2.5 g。
- IMU：由 Crazyflie 飞控通过 CPX 提供给伴飞计算机，采样率 200 Hz。
- ToF：伴飞计算机通过 UART 查询，15 Hz。
- 论文的神经网络和避障不是运行在飞控 MCU 上。

论文的部署数据：

- P95 单步延迟：10.466 ms。
- 最大观测延迟：20.609 ms。
- 峰值 RSS：6.324 MiB，约占 128 MiB RAM 的 4.94%。
- 5,000 次循环无 15 Hz deadline overrun。
- ToF CNN 在 TPU 上以 BF16 运行，其余 IMU 编码、融合和流式记忆在 RISC-V CPU 上运行。

## 2. 是否可以采用 PX4 + ROS 2

可以，但必须采用双处理器架构，不能把 PX4 和完整 ROS 2 都塞进一颗飞控 MCU。

```text
STM32H743 飞控板
  PX4 / NuttX
  IMU / 气压计 / DShot / 电源管理
        │
        │ UART + uXRCE-DDS 或 MAVLink
        │ 时间同步 / 遥控与状态
        ▼
Linux 伴飞计算板
  ROS 2 / micro-ROS
  6 × TOFSense-M UART
  TIO-Former 推理
  ToF 避障决策
```

关键限制：

- TIO-Former 是 6-DoF 里程计，不是完整避障系统；仍需另写障碍判断和避障控制。
- 论文没有使用 ROS 2，也没有使用 PX4。ROS 2 的 DDS、消息和节点开销可能显著高于论文的自定义 C++ 推理程序。
- LicheeRV Nano 只有 128 MiB RAM，适合最小 ROS 2 节点或 micro-ROS，不适合直接运行完整桌面级 ROS 2 工具链。
- 如果必须使用完整 ROS 2、RViz、复杂导航和日志，建议改用算力更大的伴飞板，例如 Radxa Zero 3W、Raspberry Pi CM4/Zero 2 W 或更高等级平台。
- 1104 + 2S 的动力余量必须重新核算。6 个 TOFSense-M 约 15 g，再加 LicheeRV Nano、载板、线束和支架后，负载可能接近当前微型平台的推力边界。

## 3. 推荐 v0.4 架构

### 3.1 飞控板

- MCU：`STM32H743VIT6`，LQFP-100，2 MiB Flash，1 MiB RAM。
- 飞控软件：PX4 / NuttX。
- IMU：`ICM-42688-P`，至少 200 Hz 采样，保留 IMU 时间戳。
- 气压计：`BMP390`。
- 黑匣子：`W25Q128JVSIQ`。
- 动力：2S 输入、5V/3.3V 电源、4 路 DShot。
- 与伴飞板接口：UART、5V、GND、时间同步、调试和复位。
- 原理图阶段禁止把 6 路 ToF UART 直接占用在飞控 MCU 上；ToF 由伴飞板接收。

### 3.2 伴飞计算板

论文忠实方案：

- `LicheeRV Nano` + SG2002。
- 6 路 TOFSense-M UART/CAN 接口，按前、右、后、下、左、上固定编号。
- 5V 输入，独立 3.3V I/O 电源。
- USB、调试串口、风扇/散热接口。
- 与飞控 UART、时间同步、硬复位。
- 预留 microSD 或板载存储用于模型和日志，具体取决于 LicheeRV Nano 载板。

PX4 + ROS 2 方案：

- PX4 通过 uXRCE-DDS 将 IMU、姿态、控制状态发布到 ROS 2。
- ROS 2 侧 TIO-Former 节点输出相对位姿或里程计。
- 避障节点输出速度/位置约束，通过 PX4 接口回传。
- 不建议第一版直接把六路 ToF 接到 PX4 飞控的 I2C/UART，否则会破坏论文的时间同步和数据布局。

### 3.3 传感器与 BOM 变化

如果按论文忠实复现：

- 删除当前 TCA9548A + 1×VL53L5CX + 5×VL53L1X 组合。
- 改为 6 个 `TOFSense-M 8×8` 模块。
- 增加 TOFSense-M 的 6 路 UART 连接器和电源分配。
- 增加 LicheeRV Nano 或等价伴飞计算板。
- 飞控板 MCU 从 F405 升级到 H743。

如果暂时不追求论文复现：

- 保留 VL53 方案做低成本和低重量原型。
- 使用 STM32H743 + PX4 作为飞控。
- 用单独伴飞板运行 ROS 2 和 ToF 融合。

## 4. 结论

可以选择 PX4 + ROS 2，但建议：

1. 不把 LicheeRV Nano 当作飞控主控。
2. 不把 PX4 和完整 ROS 2 运行在同一颗 STM32 上。
3. 采用“H743 飞控板 + 独立 Linux 伴飞板”的两板架构。
4. 论文忠实复现时使用 6 个同型号 TOFSense-M 8×8，而不是混用 VL53L1X/VL53L5CX。
5. 第一版 ROS 2 采用最小节点和 uXRCE-DDS，不默认启用 RViz、复杂 Nav2 或完整桌面环境。
6. 任何 PCB 选型和画板都等板框、总重量和电机推力重新确认后再冻结。

## 5. 待用户决策

- 采用论文忠实的 6× TOFSense-M，还是保留低成本 VL53 方案？
- 伴飞计算板使用 LicheeRV Nano，还是改用 RPi CM4/Radxa Zero 等高算力平台？
- ROS 2 只跑最小节点和 uXRCE-DDS，还是需要完整 Nav2/RViz？
- 1104 + 2S 是否有足够推力承载约 15 g ToF 加伴飞板和线束？
- 飞控板是否升级为 STM32H743，并用 PX4 替代当前 F405 方案？

## 6. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.1 | 2026-12-11 | 基于 TIO-Former 论文评估 PX4 + ROS 2 双板架构 | Codex |

