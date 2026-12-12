# 任务索引

> 文档编号：WS-TASKS-001  
> 版本：v2.2
> 状态：生效  
> 负责人：Codex  
> 更新日期：2026-12-12

| 任务编号 | 名称 | 状态 | 计划 | 执行方 | 评审 |
| --- | --- | --- | --- | --- | --- |
| `TASK-20261211-001_WORKSPACE_BOOTSTRAP` | 工作区与协作流程初始化 | `DONE` | `TASK-20261211-001_WORKSPACE_BOOTSTRAP/plan.md` | Codex | 本文档与 `WORKSPACE.md` |
| `TASK-20261211-002_GIT_WORKSPACE_SYNC` | Git 仓库关联与自动推送 | `DONE` | `TASK-20261211-002_GIT_WORKSPACE_SYNC/plan.md` | Codex | 远端引用与自动推送日志已验证 |
| `TASK-20261211-003_DSH_ONBOARDING` | DSH 项目上岗与规则确认 | `DONE` | `TASK-20261211-003_DSH_ONBOARDING/plan.md` | DSH | `reviews/TASK-20261211-003_DSH_ONBOARDING_review.md` |
| `TASK-20261211-004_DSH_GUI_VISIBILITY` | DSH 桌面可见工作区 | `DONE` | `TASK-20261211-004_DSH_GUI_VISIBILITY/plan.md` | Codex | 可见会话与 `workspace.json` 已验证 |
| `TASK-20261211-005_DSH_DEFAULT_MODEL` | DSH 默认模型设置 | `DONE` | `TASK-20261211-005_DSH_DEFAULT_MODEL/plan.md` | Codex | YAML、配置 dump 和实际调用已验证 |
| `TASK-20261211-006_FC_CHIPSET_TOF_MOUNT` | 飞控芯片选型与 ToF 安装评审 | `DONE` | `TASK-20261211-006_FC_CHIPSET_TOF_MOUNT/plan.md` | DSH | `reviews/TASK-20261211-006_FC_CHIPSET_TOF_MOUNT_review.md` |
| `TASK-20261211-007_DISABLE_SCHEDULED_DSH` | 关闭 DSH 自动计划任务 | `DONE` | `TASK-20261211-007_DISABLE_SCHEDULED_DSH/plan.md` | Codex | 任务状态 Disabled，Next Run Time N/A |
| `TASK-20261211-008_SIX_TOF_BOARD_RENDER` | 六向 ToF 飞控板概念渲染 | `DONE` | `TASK-20261211-008_SIX_TOF_BOARD_RENDER/plan.md` | Codex | v0.3 架构、SVG 和 PNG 已验证 |
| `TASK-20261211-009_PX4_ROS2_ARCHITECTURE_REVIEW` | PX4 + ROS2 与 TIO-Former 架构评估 | `DONE` | `TASK-20261211-009_PX4_ROS2_ARCHITECTURE_REVIEW/plan.md` | Codex | 结论：H743 飞控 + 独立伴飞板，等待用户冻结 BOM |
| `TASK-20261211-010_MASS_POWER_BOM_REVIEW` | 整机质量、动力与 v0.4 BOM 独立评审 | `DONE` | `TASK-20261211-010_MASS_POWER_BOM_REVIEW/plan.md` | DSH | `PASS_WITH_ACTIONS`；已生成 v0.5 架构/BOM 与 v0.2 质量预算 |
| `TASK-20261211-011_PDB_STAGED_ARCH_REVIEW` | 方形分电板与分阶段计算架构评审 | `DONE` | `TASK-20261211-011_PDB_STAGED_ARCH_REVIEW/plan.md` | DSH | `PASS_WITH_ACTIONS`；已生成 v0.7 架构、v0.2 分电板 BOM 和 v0.4 质量预算 |
| `TASK-20261211-012_PDB_FRAME_ESC_REVIEW` | 一体分电板与 0.6 g 电调评审 | `DONE` | `TASK-20261211-012_PDB_FRAME_ESC_REVIEW/plan.md` | DSH | `PASS_WITH_ACTIONS`；90 mm 改为 100 mm 候选，Stage 2 暂不成立 |
| `TASK-20261212-013_F4_I2C_TOF_PINMAP_REVIEW` | F405 + 六向 VL53 I2C 引脚与接口评审 | `DONE` | `TASK-20261212-013_F4_I2C_TOF_PINMAP_REVIEW/plan.md` | DSH | `PASS_WITH_ACTIONS`；已采纳 R1 引脚、8-pin PDB 和伴飞独立电源 |
| `TASK-20261212-014_JLC_REFERENCE_SCHEMATICS` | 嘉立创 CLI 两块 PCB 参考原理图 | `DONE` | `TASK-20261212-014_JLC_REFERENCE_SCHEMATICS/plan.md` | DSH | v1.0 已完成并归档；缺陷由任务 015 继承 |
| `TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX` | 两块原理图 MCU 全引脚与可读性修订 | `PASS_WITH_ACTIONS` | `TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX/plan.md` | DSH | `reviews/TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX_review.md`；layout 前需处理 MCU 符号与剩余 DRC |

后续任务发布时，必须先在本表登记，再写入独立任务目录。技术任务未批准前不得出现在 DSH 收件箱。

