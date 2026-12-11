# 4_axis_tof

小型四轴飞行器与多路 ToF 避障项目。当前阶段正在建立需求、协作、版本管理和自动化任务派发基础设施，飞控技术路线与传感器方案尚未冻结。

## 工作区入口

- 协作规则与安全约束：`WORKSPACE.md`
- Codex 任务与计划：`codex_ws/`
- DSH 执行产物：`dsh_ws/`
- Git 自动化：`scripts/git/`
- DSH 自动派发：`scripts/dsh/`

## 远端

- GitHub：`https://github.com/fffrororo/4_axis_tof.git`
- 默认分支：`main`

版本管理采用“本地提交后自动推送”。自动推送失败不会回滚本地提交，失败信息写入 `codex_ws/00_management/logs/git-auto-push.log`。自动派发只处理状态为 `APPROVED` 的 DSH 任务，并保留执行日志与状态记录。

