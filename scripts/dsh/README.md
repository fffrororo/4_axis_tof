# DSH 派发

本目录包含 DeepSeek Harness 的无界面任务派发工具。

## 已验证入口

- 命令：`dsh.cmd`
- 安装位置：`D:\deepseekharness_software\resources\runtime\cli\bin\dsh.cmd`
- 运行模式：`dsh --profile headless --json "<task>"`
- 工作目录：当前工作区根目录，即 `D:\4_axis_tof_ws`

## 派发流程

1. Codex 将批准版计划写到 `dsh_ws/00_management/inbox/TASK-ID/plan.md`，状态必须是 `APPROVED`。
2. 用户或 Codex 手动运行 `dispatch-pending.ps1`，扫描收件箱并计算计划哈希。
3. 同一计划版本只派发一次；需要重跑时使用 `-Force`。
4. 在任务目录创建 `.hold` 可以暂停派发。
5. DSH 的 stdout、stderr、派发状态保存在 `dsh_ws/00_management/logs/dsh-dispatch/`。
6. DSH 执行报告按计划要求写入 `dsh_ws/00_management/reports/`。

## 常用命令

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\dsh\show-workspace.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\dsh\dispatch-pending.ps1 -ShowOutput
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\dsh\dispatch-pending.ps1
```

手动派发不代替用户批准。只有计划明确为 `APPROVED` 且没有 `.hold` 时才会执行。

`DSH Project Dispatcher` 计划任务当前已禁用，默认不再后台触发。只有用户明确要求时才可运行：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\dsh\register-dispatch-task.ps1 -ConfirmRegister
```

## 桌面可见会话

- DSH 桌面工作区：`D:\4_axis_tof_ws`
- 聚焦已有 DSH 窗口：运行 `show-workspace.ps1`
- headless 会话和桌面 GUI 会话分开保存。手动派发日志可在 `dsh_ws/00_management/logs/dsh-dispatch/` 查看；人工观察需要在桌面 GUI 的新会话中发送任务。

## 默认模型

- Provider：`opencode-go`
- Model：`opencode-go/deepseek-v4.1-flash`
- 显示名：`DeepSeek V4.1 Flash 1017`
- Reasoning effort：`high`

默认值同时写入 DSH 全局配置、desktop profile 和 headless profile。修改前的备份位于对应配置文件旁的 `.bak-model-20261211-165336`。

