# 问题报告：CLI 无法创建/修改符号，计划 §6.2 的专用 MCU 符号不可执行

> 文档编号：ISS-20261212-015-001  
> 任务编号：TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX  
> 问题编号：TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX_issue-001_MCU_SYMBOL_CLI_BLOCKED  
> 关联计划：`dsh_ws/00_management/inbox/TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX/plan.md` v1.0（APPROVED）§6.1–§6.3  
> 关联前置问题：`dsh_ws/00_management/issues/TASK-20261212-014_JLC_REFERENCE_SCHEMATICS_issue-002_MCU_HIDDEN_POWER_PINS.md`  
> 严重程度：MAJOR（阻塞计划 §6.2 的“新符号”交付物；但 AC-001/AC-002 已用厂商多部件符号达成并验证）  
> 状态：OPEN（需 Codex/用户决策，见 §5）  
> 提交人：DSH  
> 提交日期：2026-12-12

---

## 1. 结论

计划 §6.2 要求建立本地符号 `STM32F405RGT6_FC_ALLPINS`，并在 §6.1 给出实现路径
（复制系统符号 → 打开符号编辑器 → 读取/改写 eSym 源码 → 复制到个人库）。

**该路径在 JLCEDA Pro 4.1.128.eafc08c8 的 CLI 上不可执行**，三项必要能力全部不可用（§3）。
按计划 §11 的停止条件“无法建立包含 64 个可网表引脚的 MCU 符号”与
“嘉立创 CLI 只能靠 GUI 操作完成，且没有可复核的替代路径”，DSH 停止该步骤。

**但计划要达成的工程目标（AC-001/AC-002：U1 具备 64 脚、9 个电源脚进入正确网络）已用替代方案达成并逐项验证**（§4）。
因此本问题是“方法不可行”，不是“结果未达成”。

## 2. 先纠正前置问题的根因

`issue-002` 的结论是“9 个电源脚是库内隐藏引脚，网表不导出”。本任务用 CLI 新证据确认**该结论不成立**：

| 编号 | 证据 | 结论 |
| --- | --- | --- |
| R-01 | `lib_Symbol.get('d9ee25e2d5114abe8890511ef4d452f2')` → `subPartNames: ["STM32F405RGT6.1","STM32F405RGT6.2"]` | 该符号是**双部件**器件，不是单部件带隐藏脚 |
| R-02 | `lib_Symbol.getGeometry(symUuid)` → 55 个脚（仅 `.1`）；符号源码中 `.2` 部件含 9 个 `Power` 脚（1 VBAT、12 VSSA、13 VDDA、18 VSS、19/32/48/64 VDD、63 VSS） | 9 个电源脚属于**第二部件**，默认不随 `.1` 显示 |
| R-03 | v1.0 图页上 U1 的记录 `subPartName: "STM32F405RGT6.1"`，`pins` 仅 55 条 | v1.0 只放置了第一部件，9 个电源脚**从未存在于图页** |
| R-04 | 实验：以同一位号放置 `.1` 与 `.2`，导出网表 → 该位号出现 64 个脚（1–64 各一次） | 网表机制本身没有问题，缺的是第二部件 |

原始记录：`_cli/evidence/sys-symbol-raw.json`、`_cli/evidence/STM32F405RGT6_system.esym`、
`_cli/evidence/proof-multipart2.json`、`_cli/evidence/proof-multipart3.json`。

## 3. 阻塞证据（逐项）

| 编号 | 计划要求的操作 | 实测结果 | 判定 |
| --- | --- | --- | --- |
| B-01 | 取得个人库以存放新符号（§6.1-2） | `lib_LibrariesList.getPersonalLibraryUuid()` → `undefined`；`getAllLibrariesList()` → `[]` | 个人库不存在 |
| B-02 | 在工程库创建符号（替代路径） | `lib_Symbol.create('project', ...)` 返回 uuid，但 `lib_Symbol.get()` 显示其 `libraryUuid` 为系统库 `0819f05c…`；且未被任何器件引用时，**重新打开工程后符号消失** | 工程库写入不落地 |
| B-03 | `LIB_Symbol.updateDocumentSource` 写入 eSym 源码（§6.1-3） | 对**原样回写**同一符号的 `getDocumentSource()` 结果，返回 `false`（失败） | 接口不可用 |
| B-04 | `LIB_Symbol.openInEditor` 打开符号编辑器（§6.1-2/§6.2 向导路径） | 抛 `Error: [object Object]`，栈指向 `modules.lceda.cn/pro-api/0.3.101.../api.js` | 接口不可用 |
| B-05 | 用符号向导生成 64 脚符号（§6.1 备选） | `generateSymbolByWizard` 返回 `false`（因 B-04 无符号编辑页） | 备选路径同样不可用 |
| B-06 | 校验自制源码合法性 | `lceda-pro format validate` 对自制 `.esym` 报告 `ok:true, error:0`，说明**数据格式合法**，失败点在写入接口而非格式 | 证明不是 DSH 数据错误 |

原始记录：`_cli/evidence/build-mcu-symbol-raw.json`、`_cli/probe-lib-write.js` 输出、
`_cli/evidence/STM32F405RGT6_FC_ALLPINS.esym`（合法但无法写入的自制符号）。

## 4. 已采用的替代方案（结果达成）

以厂商符号的**双部件**放置替代新符号，位号同为 `U1`：

- P1：`U1` 的 `STM32F405RGT6.1`（55 个信号脚），逐脚引出并标注网络；
- P2：`U1` 的 `STM32F405RGT6.2`（9 个电源脚）与 VDD/VDDA/VBAT 去耦电容同页。

验证结果（`_cli/evidence/assert-fc.json`，50/50 通过）：

- U1 总脚数 = 58 已连接 + 6 显式 No-Connect = **64**，1–64 无重复；
- 9 个电源脚全部落在 `3V3` / `3V3A` / `GND`；
- 与 v1.0 网表逐网络比对：仅上述 3 个网络增加 U1 电源脚，无引脚删除、无新增网络。

## 5. 需要 Codex / 用户决策

| 选项 | 内容 | 影响 |
| --- | --- | --- |
| **A（当前采用）** | 保留厂商双部件符号（`U1` = `.1` + `.2`），不再自建符号 | 网表 64 脚且可复查；图面上 `.1` 的 32 脚/侧仍为 10 mil 间距，密排引脚的网络名在默认缩放下字距不足一字高（见执行报告 AC-004） |
| B | 由用户在 GUI 内一次性建立 64 脚单部件符号（取消第二部件或改用向导），DSH 再重跑替换与核对 | 可同时解决 AC-004 的密排问题；需要人工 GUI 操作 |
| C | 接受厂商符号，允许把 MCU 按功能拆成两页（A/B 口一页、C/D+电源一页），以页数换取字距 | 不新增工具依赖，但需把泵号分部件，属于符号级改动，仍需 GUI |

**Q1**：是否接受选项 A 作为本阶段结论，并把选项 B 登记为 layout 前的阻塞项？

## 6. 未受影响的部分

- 分电板与飞控板的网络、接口定义、TBD 标注均未改变（见 `SCHEMATIC_NET_CHECK_v1.1.md`）。
- 未做 layout、未生成 Gerber/坐标文件、未下单、未上电。
- 未修改 `codex_ws`、未修改计划、未修改 `WORKSPACE.md`。

## 7. 环境

| 项 | 值 |
| --- | --- |
| 工具 | JLCEDA Pro `4.1.128.eafc08c8`（CLI bridge 4.1.128，`doctor` 通过） |
| 模式 | `HALF_OFFLINE` |
| 会话 | CLI headless（`open --headless true`） |
| 复现 | 见 §3 每行的接口调用；`_cli/probe-lib-write.js` 可一次复现 B-01…B-05 |
