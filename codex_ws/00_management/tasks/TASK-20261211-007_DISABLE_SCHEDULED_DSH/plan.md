# 关闭 DSH 自动计划任务执行计划

> 任务编号：TASK-20261211-007_DISABLE_SCHEDULED_DSH  
> 版本：v1.0  
> 状态：DONE  
> 计划负责人：Codex  
> 创建日期：2026-12-11  
> 完成日期：2026-12-11  
> 批准依据：用户要求关闭 Windows 定时任务，改为手动触发 DSH

## 1. 目标

禁用 `DSH Project Dispatcher` Windows 计划任务，停止每 5 分钟自动派发，避免终端窗口闪现。保留手动 DSH 派发脚本和桌面 GUI 会话入口。

## 2. 执行结果

- `schtasks /Change /TN "DSH Project Dispatcher" /DISABLE` 成功。
- 查询结果：`Status=Disabled`，`Next Run Time=N/A`。
- `dispatch-pending.ps1` 保留，改为手动运行。
- 注册脚本增加显式 `-ConfirmRegister` 门，防止误注册。

## 3. 验收标准

| 编号 | 验收项 | 结果 |
| --- | --- | --- |
| AC-001 | 定时任务已禁用 | PASS |
| AC-002 | 不再有下一次自动运行时间 | PASS |
| AC-003 | 手动派发命令保留 | PASS |
| AC-004 | 文档改为手动模式 | PASS |

## 4. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-11 | 关闭计划任务并切换为手动派发 | Codex |

