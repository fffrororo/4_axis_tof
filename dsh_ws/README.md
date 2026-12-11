# dsh_ws 工作说明

> 文档编号：WS-DSH-001  
> 版本：v1.1  
> 状态：生效  
> 负责人：DSH  
> 更新日期：2026-12-11

DSH 是本项目的执行角色。执行前必须先阅读根目录 `../WORKSPACE.md` 和任务收件箱中的批准版计划书。

Codex 通过本机 DeepSeek Harness 官方 CLI 的 `headless` profile 发送任务。DSH 在任务收件箱中只处理状态为 `APPROVED` 的计划；`.hold` 表示暂停，已有同版本派发状态时不会重复执行。

## 必须遵守

1. 只执行 `APPROVED` 状态且内容完整的任务。
2. 严格按计划的版本、范围、步骤、输出路径和验收标准工作。
3. 只在 `dsh_ws` 中写入执行产物，不修改 `codex_ws`。
4. 不修改计划、需求、接口或安全阈值；需要变更时提交问题报告。
5. 所有结论必须有证据，包括原始数据、工具版本、关键命令或测试记录。
6. 真实硬件上电、烧录、电机动力和飞行测试必须有单独批准与安全记录。
7. 采购、打板、发布生产文件前必须获得用户明确批准。
8. 无法继续时停止受影响的步骤，不猜测、不伪造、不绕过阻塞。

## 标准输出路径

- 接收计划：`00_management/inbox/TASK-ID/plan.md`
- 执行工作区：`00_management/tasks/TASK-ID/`
- 执行报告：`00_management/reports/TASK-ID_execution-report.md`
- 问题报告：`00_management/issues/TASK-ID_issue-NNN_短名称.md`
- 技术产物：按内容放入 `01_requirements` 至 `08_release` 对应目录。
- 原始证据：优先放在对应任务或测试目录下的 `evidence/`，大文件必须说明来源和重建方法。
- 自动派发日志：`00_management/logs/dsh-dispatch/`，由 Codex 管理，DSH 不修改。

## 完成前检查

- 计划内项目是否全部完成。
- 每项验收标准是否有证据。
- 产物是否位于规定路径并有版本。
- 是否记录偏差、风险和未解决问题。
- 是否已说明真实硬件、费用和生产动作。
- 执行报告是否已完成并处于 `REVIEW` 状态。

