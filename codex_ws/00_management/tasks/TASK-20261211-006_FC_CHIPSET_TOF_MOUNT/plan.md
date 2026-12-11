# 飞控芯片选型与 ToF 安装方案评审计划

> 任务编号：TASK-20261211-006_FC_CHIPSET_TOF_MOUNT  
> 版本：v1.0  
> 状态：APPROVED  
> 计划负责人：Codex  
> 创建日期：2026-12-11  
> 批准依据：用户要求选择飞控板贴片芯片并给出 ToF 安装示意图

## 1. 目标

独立评审 Codex 生成的飞控芯片选型和 ToF 安装方案，找出会导致无法制板、接口冲突、性能不足或机械遮挡的问题。

## 2. 输入

- `codex_ws/02_architecture/FC_ARCHITECTURE_v0.1.md`
- `codex_ws/03_hardware/FC_CHIPSET_SELECTION_v0.1.md`
- `codex_ws/06_mechanical/TOF_MOUNTING_SPEC_v0.1.md`
- `codex_ws/02_architecture/FC_BLOCK_DIAGRAM_v0.1.svg`
- `codex_ws/06_mechanical/TOF_MOUNTING_DIAGRAM_v0.1.svg`

## 3. 范围

- 检查 STM32F405 外设资源、封装和固件生态假设。
- 检查 SPI/I2C/UART/定时器和连接器分配是否存在冲突。
- 检查 5V、3.3V 和传感器 LDO 的功率、电压和器件封装。
- 检查 TCA9548A 加前向专用 I2C 的数据吞吐与地址管理。
- 检查 ToF 供电、XSHUT、INT、上拉和 ESD。
- 检查 ToF 安装位置、俯角、桨盘避让、遮光和下向净空。
- 检查核心器件在嘉立创 SMT 中可能遇到的封装或供货风险。

## 4. 非范围

- 不绘制原理图或 PCB。
- 不创建机械 CAD。
- 不修改 `codex_ws` 中的任何文件。
- 不采购、打板、上电或进行飞行测试。

## 5. 必须交付

- `dsh_ws/00_management/reports/TASK-20261211-006_FC_CHIPSET_TOF_MOUNT_execution-report.md`

## 6. 验收标准

| 编号 | 验收项 | 通过条件 | 证据 |
| --- | --- | --- | --- |
| AC-001 | 外设与接口评审 | 按 MCU 总线逐项列出冲突或确认无冲突 | 报告 |
| AC-002 | 电源评审 | 指出电压、电流、反灌或热设计问题 | 报告 |
| AC-003 | ToF 评审 | 评审总线、地址、采样率和机械遮挡 | 报告 |
| AC-004 | 制板风险 | 列出至少 3 个需要下单前复核的高风险项 | 报告 |
| AC-005 | 安全声明 | 未修改 codex_ws，未执行真实硬件动作 | 报告 |

## 7. 问题分级

- `BLOCKER`：进入原理图前必须修正。
- `HIGH`：首板可能失效或无法达到目标。
- `MEDIUM`：影响性能、调试或装配。
- `LOW`：文字、命名或后续优化建议。

## 8. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-11 | 初始方案评审 | Codex |

