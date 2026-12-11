# PX4 + ROS 2 与 TIO-Former 架构评估计划

> 任务编号：TASK-20261211-009_PX4_ROS2_ARCHITECTURE_REVIEW  
> 版本：v1.0  
> 状态：DONE  
> 计划负责人：Codex  
> 创建日期：2026-12-11  
> 完成日期：2026-12-11  
> 批准依据：用户提供 TIO-Former 论文并要求评估 PX4 + ROS 2 改造

## 1. 目标

根据 TIO-Former 论文的实际硬件与软件架构，判断是否可以把现有多 ToF 飞控方案改为 PX4 + ROS 2，并识别对主控、ToF、伴飞计算板和结构重量的影响。

## 2. 输入

- `arXiv:2609.17198v1` 论文 PDF。
- 论文文本提取和页面渲染。
- 当前六向 ToF v0.3 方案。

## 3. 结论

- 可以采用 PX4 + ROS 2，但必须是双处理器架构。
- STM32H743 运行 PX4/NuttX，负责实时飞控。
- LicheeRV Nano 或等价 Linux 板运行 ROS 2 和 TIO-Former，负责六路 ToF 与视觉/里程计。
- 论文的 LicheeRV Nano 不是飞控主控，论文也没有使用 PX4 或 ROS 2。
- 原 F405 + VL53 组合不应继续作为最终方案冻结。
- 论文忠实复现应改用 6× TOFSense-M 8×8，总 ToF 重量约 15 g。

## 4. 交付物

- `codex_ws/02_architecture/PX4_ROS2_TIO_FORMER_ASSESSMENT_v0.1.md`
- 论文 PDF 与提取文本存放于 `codex_ws/01_requirements/references/`

## 5. 验收结果

| 编号 | 验收项 | 结果 |
| --- | --- | --- |
| AC-001 | 论文硬件确认 | PASS |
| AC-002 | 软件栈确认 | PASS |
| AC-003 | PX4 + ROS2 可行性判断 | PASS |
| AC-004 | 对当前 BOM 的影响 | PASS |
| AC-005 | 后续决策项 | PASS |

## 6. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-11 | 完成论文与架构评估 | Codex |

