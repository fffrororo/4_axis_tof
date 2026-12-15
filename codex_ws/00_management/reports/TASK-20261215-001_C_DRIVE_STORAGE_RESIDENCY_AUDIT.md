# C 盘落盘审计报告

> 文档编号：AUD-20261215-001
> 任务编号：TASK-20261215-001_C_DRIVE_STORAGE_RESIDENCY_AUDIT
> 版本：v1.0
> 状态：DONE_WITH_RESIDUAL
> 负责人：Codex
> 更新日期：2026-12-15

## 1. 审计结论

确认此前存在真实 C 盘写入：

- DSH 默认把当前项目会话写入 `C:\Users\asus\.dsh\sessions`。
- DSH 把附件、storage、cache、runtime 和 profile 写入用户目录。
- `opencode-console` DSH 插件本体约 330 MB 位于 `C:\Users\asus\.local\share\opencode-console`。
- DSH 子进程在系统 TEMP 下创建 `dsh-*` 临时目录。

这些 DSH 数据和本次项目的 C 盘会话已经迁移到工作区。当前 DSH 的持久化路径已强制指向 `D:\4_axis_tof_ws`。

## 2. 迁移结果

| 内容 | C 盘原位置 | 工作区位置 | 结果 |
| --- | --- | --- | --- |
| DSH home | `C:\Users\asus\.dsh` | `dsh_ws/00_management/dsh_home` | 全量迁移，33,531 个文件，约 1.23 GB |
| DSH 插件 | `C:\Users\asus\.local\share\opencode-console` | `dsh_ws/00_management/opencode-console` | 14 个文件，约 330 MB，原目录已移除 |
| 项目 DSH 会话 | `.dsh/sessions/--D-4_axis_tof_ws--` | `dsh_home/sessions/--D-4_axis_tof_ws--` | 15 个旧会话已迁移 |
| 项目 storage | `.dsh/storages/session_projcache/sessions` | `dsh_home/storages/...` | 当前项目条目已迁移 |
| 近期附件 | `.dsh/attachments` | `dsh_home/attachments` | 4 个项目相关附件已迁移 |
| DSH 临时目录 | `AppData\Local\Temp\dsh-*`、`opencode` | `dsh_ws/00_management/runtime_tmp/migrated_from_C_20261215` | 19 个目录已迁移 |
| `C:\Users\asus\.dsh` | 实体目录 | 指向 `dsh_home` 的 Junction | 不再占用独立 C 盘数据 |

## 3. 强制配置

### 3.1 DSH 派发脚本

`scripts/dsh/dispatch-pending.ps1` 在启动 DSH 前：

1. 验证 `DshHome` 与 `RuntimeTemp` 必须位于工作区内。
2. 执行 `Push-Location D:\4_axis_tof_ws`。
3. 设置 `DSH_HOME`、`HOME`、`USERPROFILE`、`TEMP`、`TMP`、`TMPDIR`。
4. 设置 `OPENCODE_TEST_HOME`、`OPENCODE_CONFIG_DIR`、`XDG_*` 和包缓存路径。
5. 在提示词中禁止向 C 盘创建任何项目文件、临时文件、缓存、会话或下载。
6. 在任务状态 JSON 中记录实际 `dshHome` 与 `runtimeTemp`。

### 3.2 用户级环境变量

以下变量已设置为工作区路径：

```text
DSH_HOME=D:\4_axis_tof_ws\dsh_ws\00_management\dsh_home
TEMP=D:\4_axis_tof_ws\.tmp
TMP=D:\4_axis_tof_ws\.tmp
TMPDIR=D:\4_axis_tof_ws\.tmp
OPENCODE_TEST_HOME=D:\4_axis_tof_ws\dsh_ws\00_management\dsh_home
OPENCODE_CONFIG_DIR=D:\4_axis_tof_ws\dsh_ws\00_management\dsh_home\config\opencode
XDG_DATA_HOME=D:\4_axis_tof_ws\dsh_ws\00_management\dsh_home\data
XDG_CACHE_HOME=D:\4_axis_tof_ws\dsh_ws\00_management\dsh_home\cache
XDG_CONFIG_HOME=D:\4_axis_tof_ws\dsh_ws\00_management\dsh_home\config
XDG_STATE_HOME=D:\4_axis_tof_ws\dsh_ws\00_management\dsh_home\state
```

## 4. 验证

| 检查 | 结果 |
| --- | --- |
| DSH headless 最小任务 | 返回 `DSH_D_DONE`，cwd 为 `D:\4_axis_tof_ws` |
| 默认模型 | `opencode-go/deepseek-v4.1-flash` |
| 插件路径 | `file:///D:/4_axis_tof_ws/dsh_ws/00_management/opencode-console/cli/dsh-plugin.js` |
| C 盘 `.dsh` | Junction → `D:\4_axis_tof_ws\dsh_ws\00_management\dsh_home` |
| C 盘系统 TEMP | `dsh-*` / `opencode` 目录数量为 0 |
| C 盘插件源目录 | 已移除 |
| Git 忽略 | `dsh_home/*` 与插件目录被忽略，仅 README 跟踪；凭据不在 Git |

## 5. 剩余项

`C:\Users\asus\.local\share\opencode` 仍有 3 个数据库文件，共约 8.54 MB：

- `opencode.db`
- `opencode.db-shm`
- `opencode.db-wal`

原因：一个可见的 OpenCode 桌面窗口正在运行并占用数据库。该应用不是 DSH，窗口标题显示用户正在处理其他目录的工作。为避免丢失用户工作，本次没有强制关闭它。

已为后续启动配置 `OPENCODE_TEST_HOME`、`XDG_DATA_HOME` 和 `OPENCODE_CONFIG_DIR`。需要彻底清空这 8.54 MB 残留时，应在用户关闭该 OpenCode 窗口后，把数据库迁移到 `dsh_home/data/opencode`。

## 6. 安全工作

- 没有删除无关应用安装文件。
- 没有把凭据提交到 Git；凭据只存在于 Git 忽略的本地 DSH 目录并限制 ACL。
- 没有因权限修复而关闭可见的 OpenCode 窗口。
- 迁移校验失败时停止并保留源文件，没有静默覆盖。
