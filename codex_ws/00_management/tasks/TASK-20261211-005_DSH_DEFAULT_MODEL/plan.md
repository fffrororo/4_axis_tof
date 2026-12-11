# DSH 默认模型设置执行计划

> 任务编号：TASK-20261211-005_DSH_DEFAULT_MODEL  
> 版本：v1.0  
> 状态：DONE  
> 计划负责人：Codex  
> 创建日期：2026-12-11  
> 完成日期：2026-12-11  
> 批准依据：用户要求 DSH 默认使用 OpenCodeGo 的 DeepSeek V4.1 Flash 1017

## 1. 目标

将 DSH 全局、desktop profile 和 headless profile 的默认模型统一为：

- Provider：`opencode-go`
- Model：`opencode-go/deepseek-v4.1-flash`
- Display name：`DeepSeek V4.1 Flash 1017`
- Reasoning effort：`high`

## 2. 修改文件

- `C:\Users\asus\.dsh\cordis.patch.yml`
- `C:\Users\asus\.dsh\profiles\desktop\cordis.patch.yml`
- `C:\Users\asus\.dsh\profiles\headless\cordis.patch.yml`

修改前备份后缀：`.bak-model-20261211-165336`

## 3. 验证结果

| 编号 | 验收项 | 结果 | 证据 |
| --- | --- | --- | --- |
| AC-001 | YAML 配置有效 | PASS | `YAML_OK` |
| AC-002 | headless 组合配置使用目标模型 | PASS | `dsh --profile headless --dump-config` |
| AC-003 | 桌面当前会话使用目标模型 | PASS | GUI 模型按钮显示 `DeepSeek V4.1 Flash 1017` |
| AC-004 | 模型可实际调用 | PASS | headless 最小请求返回 `MODEL_OK`，退出码 0 |

## 4. 说明

- GUI 已有会话不会改变历史消息模型；当前会话已手动切换，新会话在 DSH 重启后继承 desktop profile 默认值。
- headless 自动派发在下一次任务开始时会使用新的默认配置。
- 模型目录中的 ID 和显示名保持不变，只修改默认选择。

## 5. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-11 | 设置并验证 DSH 默认模型 | Codex |

