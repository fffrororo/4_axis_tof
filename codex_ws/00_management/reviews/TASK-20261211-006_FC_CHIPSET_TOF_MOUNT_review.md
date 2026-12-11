# 飞控芯片选型与 ToF 安装方案评审

> 任务编号：TASK-20261211-006_FC_CHIPSET_TOF_MOUNT  
> 被评执行报告：`dsh_ws/00_management/reports/TASK-20261211-006_FC_CHIPSET_TOF_MOUNT_execution-report.md`  
> 评审结论：PASS_WITH_ACTIONS  
> 评审人：Codex  
> 评审日期：2026-12-11

## 1. 结论

DSH 的独立评审发现了 4 项阻塞问题，均有效，不能按 v0.1 直接进入原理图。Codex 已创建 v0.2 修订版并关闭阻塞项：

- 修正 STM32F405 引脚冲突：TIM8 电机、取消 I2C3、GPS 改 PC10/PC11、VTX 改 UART5。
- 修正 ToF 电源链：ToF 直接由 3.3V/2A buck 经负载开关供电，TPS7A2033 仅供 IMU/气压计。
- ToF 电流预算改为典型约 160mA、峰值约 270mA。
- 3.3V buck 改为固定输出 `TPS6282533DMQR`，VSON-HR (DMQ)。
- 安装图改为 X 型 110mm 轴距、2 寸桨、比例尺、45°/27° 视场，并修正机臂和电机几何。

## 2. v0.2 交付物

- `codex_ws/02_architecture/FC_ARCHITECTURE_v0.2.md`
- `codex_ws/03_hardware/FC_CHIPSET_SELECTION_v0.2.md`
- `codex_ws/06_mechanical/TOF_MOUNTING_SPEC_v0.2.md`
- `codex_ws/02_architecture/FC_BLOCK_DIAGRAM_v0.2.svg`
- `codex_ws/02_architecture/FC_BLOCK_DIAGRAM_v0.2.png`
- `codex_ws/06_mechanical/TOF_MOUNTING_DIAGRAM_v0.2.svg`
- `codex_ws/06_mechanical/TOF_MOUNTING_DIAGRAM_v0.2.png`

## 3. 已关闭事项

| 原问题 | 处理 | 状态 |
| --- | --- | --- |
| FC-001 MCU 总线冲突 | 重新分配 F405 引脚，形成完整 v0.2 引脚表 | CLOSED |
| PWR-001 3.3V→3.3V LDO | 取消 ToF 路径上的 LDO | CLOSED |
| PWR-002 ToF 电流预算不足 | 改为典型 160mA、峰值 270mA | CLOSED |
| MECH-001 安装图几何矛盾 | 重画 X 型机架和电机位置 | CLOSED |
| MECH-002 桨盘偏小 | 按 2 寸桨、110mm 对角轴距重画 | CLOSED |
| MECH-003 前向视场被夸大 | 改为约 45° 水平视场 | CLOSED |
| TPS62825 封装/输出疑问 | 改用固定 3.3V `TPS6282533DMQR` | CLOSED |
| XSHUT 电平冲突 | 规定开漏驱动并限制模块高电平 | CLOSED |

## 4. 进入原理图前仍需用户确认

1. 飞控板安装孔距是 25.5mm 还是 30.5mm。
2. 4 合 1 电调还是 4 个独立电调，以及信号/遥测连接器定义。
3. 接收机型号和 CRSF 接口。
4. 前向是否坚持 VL53L5CX，还是首版全部用 VL53L1X 降低难度。
5. 数字 VTX 型号和供电要求。
6. 真实机架、桨叶和电池尺寸。

## 5. 关闭记录

- 是否允许关闭方案评审任务：是。
- 是否允许进入原理图设计：否，需先确认第 4 节条件。
- 是否涉及真实硬件、采购或打样：否。

