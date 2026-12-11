# codex_ws 工作说明

> 文档编号：WS-CODEX-001  
> 版本：v1.9
> 状态：生效  
> 负责人：Codex  
> 更新日期：2026-12-11

Codex 在本项目中担任任务发布者和技术负责人。所有正式任务先在本目录形成计划，再评审、批准并发布给 DSH。

## 职责

- 把用户需求转化为可执行、可验收的任务。
- 维护需求、架构、接口、风险和决策记录。
- 编写 `00_management/tasks/TASK-ID/plan.md`。
- 将批准版计划发布到 `dsh_ws/00_management/inbox/TASK-ID/plan.md`。
- 使用 `scripts/dsh/dispatch-pending.ps1` 手动触发 DSH headless 执行。
- 审核 DSH 的执行报告和证据，编写评审记录。
- 维护任务索引、阻塞项和下一任务入口。

## 目录要求

目录分类与根目录 `WORKSPACE.md` 完全一致。不得把临时文件、缓存或下载包直接散落在工作区根目录。

## 计划完整性

任何发布给 DSH 的计划必须具备明确的目标、输入、范围、非范围、步骤、产物路径、验收标准、证据要求、风险和安全门。关键输入未确定时，计划保持 `DRAFT` 或 `AWAITING_INPUT`。

## 变更控制

Codex 可以修订计划，但必须递增版本，记录变更原因，并在发布到 DSH 时明确当前有效版本。不得静默覆盖已执行版本。

## 当前入口

- 工作区总规则：`../WORKSPACE.md`
- 任务索引：`00_management/tasks/TASK_INDEX.md`
- 当前任务：`00_management/tasks/TASK-20261211-001_WORKSPACE_BOOTSTRAP/plan.md`
- Git 同步任务：`00_management/tasks/TASK-20261211-002_GIT_WORKSPACE_SYNC/plan.md`
- DSH 上岗任务：`00_management/tasks/TASK-20261211-003_DSH_ONBOARDING/plan.md`
- 待确认问题：`01_requirements/OPEN_QUESTIONS.md`
- PX4 + ROS 2 架构评估：`02_architecture/PX4_ROS2_TIO_FORMER_ASSESSMENT_v0.1.md`
- v1.1 F405 + 六向 VL53 I2C 架构：`02_architecture/FC_ARCHITECTURE_v1.1.md`
- 方形分电板方案评审：`02_architecture/PDB_STAGED_COMPUTE_ASSESSMENT_v0.1.md`
- 整机质量与动力预算：`03_hardware/SYSTEM_MASS_BUDGET_v0.6.md`
- 六向 VL53 I2C 配置：`03_hardware/VL53_I2C_SENSOR_SET_v0.1.md`
- F405 引脚 v0.2：`03_hardware/F4_PINMAP_v0.2.md`
- F405 飞控预算/BOM v0.2：`03_hardware/F4_FC_BOM_v0.2_DRAFT.md`
- 分电板参考原理图 BOM v0.3：`03_hardware/POWER_DISTRIBUTION_BOARD_BOM_v0.3_DRAFT.md`
- 最近 DSH 评审结论：`00_management/reviews/TASK-20261212-013_F4_I2C_TOF_PINMAP_REVIEW_review.md`

