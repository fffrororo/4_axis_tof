# Codex 评审：两块原理图 v1.1

> 文档编号：REV-20261212-015  
> 任务编号：TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX  
> 版本：v1.0  
> 状态：CLOSED_WITH_ACTIONS  
> 评审人：Codex  
> 更新日期：2026-12-12  
> 结论：`PASS_WITH_ACTIONS`

## 1. 评审结论

本任务完成了上一版最关键的电气修复：

- `STM32F405RGT6` 的真实根因已纠正为“只放置了多部件符号的第一部件”，不是“隐藏电源脚”。
- 飞控 `U1` 现由 `.1` 信号部件和 `.2` 电源部件共同组成，网表中编号 1–64 完整。
- 9 个电源脚分别进入 `3V3`、`3V3A`、`GND`。
- 分电板 48 个网络与 v1.0 逐网络一致，无引脚删除或意外改网。
- PDB 断言 19/19、FC 断言 50/50 通过。
- 两块工程均在新会话重新打开验证，PCB 文档仍为 0 图元。
- 未执行 layout、Gerber、采购、下单、上电或烧录。

因此，这两套 v1.1 原理图可以作为后续 layout 前的参考基线，但**不能作为已完成生产冻结的最终原理图**。

## 2. 主要发现

### F-01 `MAJOR`：FC P1 仍有厂商多部件符号造成的可读性缺陷

FC P1 的 `U1:1` 信号体上仍会显示第二部件的电源脚名，在 `PA13/PA14/PC0-PC3` 附近与引脚名形成局部挤压；同时厂商符号固定为 10 mil 脚距，网络名与相邻行字距不足一个字符高。

影响：

- 不影响已核对的网表连通性。
- 影响人工审图和后续 layout 前的引脚复核效率。
- 直接违背任务计划 AC-004 的“无任何文字重叠且字距 ≥ 一个字符高”。

处理要求：

- 进入 layout 前，必须在嘉立创 EDA GUI 中一次性建立或修正为 64 脚单部件符号，或者使用已验证的 55 脚信号部件加独立电源部件方案，消除第二部件脚名渗入 U1:1 的问题。
- 替换后重新执行 `assert-net.mjs` 和逐页目检。

证据：

- `dsh_ws/03_hardware/jlc_schematics/FC_SCHEMATIC_v1.1_P1.png`
- `dsh_ws/03_hardware/jlc_schematics/VISUAL_REVIEW_v1.1.md` §4.2、§5
- `dsh_ws/00_management/issues/TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX_issue-001_MCU_SYMBOL_CLI_BLOCKED.md`

### F-02 `MINOR`：仍有 6 处机器可检出的小面积文字相交

最终统计：

- PDB：1 处，P7 的 No-Connect `yes` 与连接器 Value。
- FC：5 处，集中在 P5 注释与 J2、P17 的 No-Connect `yes` 与 J16–J18 位号。

与 v1.0 相比已显著改善，但仍不满足严格的 AC-004 零重叠。

处理要求：

- layout 前清除或隐藏 No-Connect 的值文本。
- 调整连接器位号/值位置，避免注释带与元件文字相接。
- 重跑 `check-overlap.mjs`，目标为 0。

### F-03 `MINOR`：DRC 错误为 0，但告警尚未清零

最终 DRC：

| 板 | error | warning |
| --- | ---: | ---: |
| PDB | 0 | 124 |
| FC | 0 | 268 |

告警分类：

- `NETOBJECTONGRID`
- `SHOWDANDLING`
- `ATTRMATCHCODE`

这些告警没有形成网表错误，但属于原理图卫生问题。layout 前应完成一次专门清理，不能仅依赖“已解释”。

### F-04 `INFO`：自定义符号写入路径被当前 CLI 阻塞

DSH 已证明：

- `lib_Symbol.updateDocumentSource` 对原样回写也返回 `false`。
- `lib_Symbol.openInEditor` 抛异常。
- 当前环境没有可写个人库。
- 自制 eSym 已通过 `format validate`，问题在写入接口，不在数据格式。

因此没有接受伪造符号或手改 `.eprj3` 的做法，这个判断正确。

## 3. 验收复核

| 项目 | Codex 复核 |
| --- | --- |
| U1 64 脚 | 通过 |
| 9 个电源脚网络 | 通过 |
| PDB 电气等价 | 通过，48/48 网络一致 |
| FC 电气等价 | 通过，仅增加 U1 电源脚 |
| PDB 网表断言 | 通过，19/19 |
| FC 网表断言 | 通过，50/50 |
| 持久化 | 通过 |
| PDF/PNG/网表 | 通过，PNG 全部 3200 px 宽 |
| 无 layout | 通过，PCB 0 图元 |
| 无采购/下单 | 通过 |
| AC-004 可读性 | 部分通过 |
| AC-007 DRC | 部分通过，0 error，但 warning 未清零 |

## 4. 后续动作

1. 在嘉立创 EDA GUI 中修正 MCU 符号，消除 FC P1 的第二部件脚名渗入和 10 mil 脚距问题。
2. 清零 PDB P7、FC P5、FC P17 的文字叠压。
3. 清理 DRC 的 `NETOBJECTONGRID`、`SHOWDANDLING` 和 `ATTRMATCHCODE` 告警。
4. 重新导出 v1.2，并重跑 69 项网表断言和 28 页目检。
5. 上述动作完成前，不进入 layout、Gerber 或打板。

## 5. 关闭说明

本任务按“当前阶段参考原理图”关闭，状态为 `PASS_WITH_ACTIONS`。后续动作必须在 layout 前完成，不回退本任务已完成的 64 脚网表修复。

