# C 盘落盘审计与工作区存储强制约束

> 任务编号：TASK-20261215-001_C_DRIVE_STORAGE_RESIDENCY_AUDIT
> 版本：v1.0
> 状态：APPROVED
> 负责人：Codex
> 创建日期：2026-12-15
> 批准依据：用户明确要求所有项目文件、临时文件、缓存和 DSH 运行数据不得写入 C 盘

## 1. 目标

审计本次项目在 C 盘产生的实际写入，建立工作区内的 DSH 运行目录，重定向用户级环境变量，并把 DSH 会话、附件、缓存、插件和临时目录迁移到 `D:\4_axis_tof_ws`。

## 2. 范围

- 审计 `C:\Users\asus\.dsh`、`.local\share\opencode*` 和系统 TEMP 中的 DSH 数据。
- 建立 `dsh_ws/00_management/dsh_home`、`runtime_tmp` 和 `.tmp`。
- 迁移 DSH 会话、storage、附件、cache、runtime、profile 和插件。
- 修改 DSH 派发脚本，强制工作目录、HOME、TEMP/TMP、DSH_HOME、XDG 和包缓存位于工作区。
- 设置用户级环境变量，使新启动的 DSH 桌面版和 CLI 同样使用工作区。
- 验证 DSH 认证、默认模型和落盘路径。

## 3. 非范围

- 不修改项目电路设计或采购状态。
- 不删除其他应用的安装目录。
- 不强制关闭用户可见的无关桌面窗口。

## 4. 验收标准

| 编号 | 验收项 | 通过条件 |
| --- | --- | --- |
| AC-001 | DSH home | 会话、缓存、附件、storage、runtime、profile 均物理位于工作区 |
| AC-002 | 目录联接 | `C:\Users\asus\.dsh` 仅是指向工作区的 Junction，不含独立数据 |
| AC-003 | 插件迁移 | 原 C 盘 330 MB opencode-console 插件已迁移并更新全局配置路径 |
| AC-004 | 派发脚本 | 启动 DSH 前强制设置并校验工作区内 `DSH_HOME`、TEMP/TMP 等路径 |
| AC-005 | 用户环境 | 新启动 DSH 桌面版/CLI 默认继承工作区路径 |
| AC-006 | 模型 | 默认模型仍为 `opencode-go/deepseek-v4.1-flash` |
| AC-007 | 功能 | 迁移后 DSH headless 可完成最小任务，cwd 为 D 盘工作区 |
| AC-008 | 临时文件 | C 盘系统 TEMP 中无 `dsh-*` 或 `opencode` 目录残留 |
| AC-009 | 密钥 | 凭据文件位于 Git 忽略路径并限制 ACL，不进入版本管理 |

## 5. 结果

执行结论见：
`codex_ws/00_management/reports/TASK-20261215-001_C_DRIVE_STORAGE_RESIDENCY_AUDIT.md`
