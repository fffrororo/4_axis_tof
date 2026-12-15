# DSH Workspace-Local Home

> 文档编号：DSH-HOME-001
> 版本：v1.0
> 状态：生效
> 负责人：Codex
> 更新日期：2026-12-13

本目录是 DSH 的项目专用 `DSH_HOME`。

强制规则：

- 会话、附件、storage、cache、配置和临时文件只能写入本目录或 `../runtime_tmp`。
- DSH 与 `opencode-console` 的凭据保存在本目录对应子路径，并限制为当前用户访问，不进入 Git。
- `.credentials.yaml`、`.local/`、`sessions/`、`storages/`、`attachments/`、`cache/`、`config/`、`data/`、`npm-cache/` 和 `pnpm-store/` 已加入 `.gitignore`。
- 任何任务不得把临时文件写入 `C:`。
- 原 `C:\Users\asus\.dsh` 已全量迁移到本目录；`C:\Users\asus\.dsh` 仅保留指向本目录的 Junction。
- 用户级环境变量和 `scripts/dsh/dispatch-pending.ps1` 都必须把 DSH 指向本目录。
- DSH 的 `opencode-console` 插件已迁移到 `../opencode-console`，全局补丁必须引用 D 盘路径。

固定环境变量由 `scripts/dsh/dispatch-pending.ps1` 设置：

```text
DSH_HOME=D:\4_axis_tof_ws\dsh_ws\00_management\dsh_home
TEMP=D:\4_axis_tof_ws\dsh_ws\00_management\runtime_tmp
TMP=D:\4_axis_tof_ws\dsh_ws\00_management\runtime_tmp
TMPDIR=D:\4_axis_tof_ws\dsh_ws\00_management\runtime_tmp
```
