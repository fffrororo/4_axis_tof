# 问题报告：嘉立创 EDA CLI 在 DSH 沙箱内无法启动，且计划指定工程目录不可写

> 文档编号：ISS-20261212-014-001  
> 任务编号：TASK-20261212-014_JLC_REFERENCE_SCHEMATICS  
> 问题编号：TASK-20261212-014_JLC_REFERENCE_SCHEMATICS_issue-001_JLC_CLI_SANDBOX_BLOCKED  
> 关联计划：`dsh_ws/00_management/inbox/TASK-20261212-014_JLC_REFERENCE_SCHEMATICS/plan.md` v1.0（APPROVED，SHA256 `5F2867FAC2DCF2AADE68D4C13BCBA1A520C037023D0C6131E40E28E2842BE2E7`）  
> 严重程度：BLOCKER  
> 状态：OPEN  
> 提交人：DSH  
> 提交日期：2026-12-12  
> 发现时段：2026-12-12 11:14–11:36

---

## 1. 问题描述

计划 §7 第 1 步要求先用 `lceda-pro doctor` / `--help` / `doc` 确认版本与 API，第 2–3 步要求创建两个独立 eprj3 工程并建立默认页幅原理图页，第 10 步要求导出 PDF/PNG。实际执行在第 1 步即无法继续，存在**两个互相独立、均属执行环境/权限层面**的阻塞。

### B1：CLI 入口在本沙箱内不可运行

嘉立创 EDA 专业版 4.1.128 的 CLI 必须经 Electron 主进程启动。证据是 `resources/app/cli-node.js` 用独立 Node（v24.15.0）直接运行时立即报错：

```
LCEDA_CLI_CTX is missing: run the CLI through the Electron entry
```

而 `lceda-pro.exe` 在本次 DSH 会话的文件沙箱（workspace-write）下无法完成 Electron 初始化：

- 以 `--help` 直接启动时，进程存活但主窗口标题为 `Error`，无任何 stdout/stderr；
- 经 `cmd /c` 重定向到文件时，退出码 1，输出文件仅 2 字节（空行）；
- 开启 `ELECTRON_ENABLE_LOGGING=1 --enable-logging=stderr --v=1` 后仍为「退出码 1、输出 2 字节」；
- 启动前后，`%LOCALAPPDATA%\LCEDA-Pro\window-state.json` 与安装目录 `debug.log` 的修改时间**均未变化**，即应用在写自身状态前就已失败；
- 用可写目录重定向 profile（`--user-data-dir=<TEMP>\lceda_userdata_probe`）后，窗口标题仍为 `Error`，且该目录**始终为空**。

因此命令列表、版本自检、session、bridge 全部无法获得；计划 §7 第 1–3 步无输入可用。

### B2：计划指定的工程路径不可写

计划 §2 允许 DSH 写入 `D:/嘉立创EDA/file/4_axis_tof_pdb` 与 `D:/嘉立创EDA/file/4_axis_tof_f4_fc`，但沙箱把 `D:\嘉立创EDA\file` 整体设为只读，写入探针返回：

```
Access to the path 'D:\嘉立创EDA\file\_dsh_probe.txt' is denied.
```

同一限制覆盖 Electron 运行必需的 `%APPDATA%\JLCEDA Pro` 与 `%LOCALAPPDATA%\LCEDA-Pro`（两者同样 `is denied.`）。这同时解释了 B1 中「应用连自己的 window-state 都写不出来」。

### 为何 DSH 不能在计划内绕过

1. 计划 §7 末句明确禁止直接手改 `.eprj3` 二进制/记录文件伪造完成，因此不能用「文本拼装 eprj3」替代 CLI。
2. DSH 无权自行放宽沙箱：尝试升级到 `danger-full-access` 时返回
   `sandbox escalation to "danger-full-access" requires approval, but no approval channel is available`。
3. 当前会话没有可用审批通道，无法向用户申请一次性提权。

### 这不是「工具装坏了」

同一客户端在 2026-12-11 22:00–23:23 由上一轮（非本沙箱）会话成功产出过工程，`D:\嘉立创EDA\file\` 下留有 `4 AXIS TOF PDB FRAME PREVIEW 1797001515855` 与 `...1797001623792` 两个工程目录（含 `sch\Schematic1\P1.esch2`）。本轮失败属于**执行环境差异**，不是安装或配置损坏。

---

## 2. 复现或证据

| 编号 | 操作 | 期望 | 实际结果 |
| --- | --- | --- | --- |
| E-01 | 写探针：创建工作区内文件 `D:\4_axis_tof_ws\_probe_ws.txt` | 可写（对照组） | `WROTE OK`，随后已删除 |
| E-02 | 写探针：`D:\嘉立创EDA\file\_dsh_probe.txt` | 计划允许可写 | `DENIED: Access to the path 'D:\嘉立创EDA\file\_dsh_probe.txt' is denied.` |
| E-03 | 写探针：`%APPDATA%\JLCEDA Pro\_dsh_probe.txt` | Electron userData 可写 | `DENIED: Access to the path 'C:\Users\asus\AppData\Roaming\JLCEDA Pro\_dsh_probe.txt' is denied.` |
| E-04 | 写探针：`%LOCALAPPDATA%\LCEDA-Pro\_dsh_probe.txt` | Electron userData 可写 | `DENIED: Access to the path 'C:\Users\asus\AppData\Local\LCEDA-Pro\_dsh_probe.txt' is denied.` |
| E-05 | 写探针：`%TEMP%\dsh-5UyvI2\_dsh_probe.txt` | 临时区可写（对照组） | `WROTE OK` |
| E-06 | 原生命令输出捕获：`& cmd.exe /c "echo hello"`、`& git.exe --version` | 可读取输出 | `Program 'cmd.exe' failed to run: Access to the path '\\.\pipe\LOCAL\dotnet_80caf5607d104024a3085a3ee703e470' is denied.`（git.exe 同） |
| E-07 | `Start-Process lceda-pro.exe --help`（继承句柄，等待 10 s） | 打印 CLI 帮助后退出 | pid 54196 存活，`MainWindowTitle = Error`；`window-state.json` 11:16:42 未变、`debug.log` 未变 |
| E-08 | `Start-Process lceda-pro.exe --user-data-dir=<TEMP>\lceda_userdata_probe`（等待 15 s） | 在可写 profile 下正常启动 | pid 50260，`MainWindowTitle = Error`；profile 目录内容为空 |
| E-09 | `cmd /c "lceda-pro.exe --help > %TEMP%\lceda_err.txt 2>&1"` | 输出写入文件 | `cmd exit=1`；文件 SIZE=2（仅空行） |
| E-10 | 同上并设 `ELECTRON_ENABLE_LOGGING=1`、`--enable-logging=stderr --v=1` | 输出 Electron 日志 | `cmd exit=1`；文件 SIZE=2（仍无日志） |
| E-11 | `node cli-node.js --help`（工作目录 `...\resources\app`，独立 Node v24.15.0） | 打印命令列表 | `exit=1`，输出 65 B：`LCEDA_CLI_CTX is missing: run the CLI through the Electron entry` |
| E-12 | 沙箱升级请求（danger-full-access） | 获得写权限 | `sandbox escalation to "danger-full-access" requires approval, but no approval channel is available` |
| E-13 | 检查 `D:\嘉立创EDA\file` 现状 | 两个目标工程目录 | 仅 `4 AXIS TOF PDB FRAME PREVIEW 1797001515855`、`...1797001623792`、`ANT-1-2.4G.efoo`、`ProPrj_New Project_...epro`；**`4_axis_tof_pdb` 与 `4_axis_tof_f4_fc` 均不存在** |

补充说明：E-06 证明本沙箱连「读取子进程输出」所需的命名管道都不能创建，因此**即使 CLI 能启动，`ok`/`error` 的 JSON 信封也无法按官方方式读取**；E-09/E-10 的文件重定向是为此设计的绕行方案，但对 `lceda-pro.exe` 仍只得到空输出。

---

## 3. 影响范围

- **受影响任务**：`TASK-20261212-014_JLC_REFERENCE_SCHEMATICS` 全部 10 个执行步骤。
- **受影响交付物**：两个 eprj3 工程、分电板与飞控 PDF/PNG 预览、`SCHEMATIC_NET_CHECK_v1.0.md`，全部**未生成**。
- **验收标准**：AC-001…AC-006 与 AC-008 未达成；AC-007（无 layout）、AC-009（无采购）、AC-010（安全声明）因未开展任何设计动作而**未被违反**（详见执行报告 §5）。
- **安全、费用、生产影响**：无。未上电、未烧录、未驱动电机、未下单、未报价、未生成 Gerber、未提交打板。

---

## 4. 已尝试措施

| # | 措施 | 结果 |
| ---: | --- | --- |
| 1 | 直接读取官方文档 `docs/cli-for-ai.md`、`docs/easyeda-cli.md`、`docs/easyeda-format.md`，确认「命令必须运行时发现」与「CLI 需运行中的编辑器 + bridge」 | 成功；确认无离线文件生成入口 |
| 2 | 定位并确认可执行文件版本：`D:\嘉立创EDA\lceda-pro\lceda-pro.exe`，FileVersion 4.1.128 / 4.1.128.0 | 成功 |
| 3 | 运行 `lceda-pro.exe --help`（直接管道） | 失败：沙箱禁止命名管道捕获（E-06 同类） |
| 4 | 改用 `Start-Process` 继承句柄运行 `--help` | 应用启动后显示 `Error` 窗口，无输出（E-07） |
| 5 | 用 `cmd /c ... > file 2>&1` 绕开管道，把输出落盘 | `exit=1`，文件为空（E-09） |
| 6 | 开启 Electron 日志并加 `--v=1` | 仍为空（E-10） |
| 7 | 将 profile 重定向到可写的 TEMP 目录，排除 userData 写失败 | 仍 `Error`，profile 目录未被初始化（E-08） |
| 8 | 尝试独立 Node 运行 `cli-node.js`，验证是否存在不依赖 GUI 的入口 | 被明确拒绝：`LCEDA_CLI_CTX is missing`（E-11） |
| 9 | 逐一探测四个写位置（工作区、JLC 工程目录、两个 userData），用可写/不可写对照 | 确认工程目录与 userData 均 DENIED（E-01…E-05） |
| 10 | 申请 danger-full-access 以恢复写权限 | 无审批通道，请求失败（E-12） |
| 11 | 核查是否已有目标工程（避免误判为「已创建」） | `4_axis_tof_pdb`、`4_axis_tof_f4_fc` 均不存在（E-13） |

以上 11 项均未改动 `codex_ws`、未改动计划、未创建或删除任何嘉立创工程。

---

## 5. 需要的决策

**Q1（主要决策）：以何种方式恢复本任务？**

| 选项 | 内容 | 影响 | 评价 |
| --- | --- | --- | --- |
| **A（推荐）** | 由用户在启用**审批通道**的前提下，为本任务放开文件权限到 `danger-full-access`（或至少对 `D:\嘉立创EDA\file`、`%APPDATA%\JLCEDA Pro`、`%LOCALAPPDATA%\LCEDA-Pro` 授予写权限）后重启 DSH 会话，重跑本任务 | 同时解除 B1（Electron 可初始化）与 B2（工程目录可写），计划 §7 可按原样执行 | 唯一能在计划范围内完整达成 AC-001…AC-008 的方案 |
| B | 用户先在桌面手动启动嘉立创 EDA 客户端并保持运行，DSH 再经 CLI 连接既有 bridge | 可绕过 Electron 启动失败，但**工程目录仍不可写**，且 CLI 输出仍不可读（E-06） | 单独不成立，必须与 A 同时满足 |
| C | 把工程改到工作区内（如 `dsh_ws/03_hardware/jlc_schematics/projects/`） | 需修改计划 §2/§8 的固定路径；且 B1 仍存在 | 单独不成立 |
| D | 本任务改由用户/Codex 在 GUI 内手绘，DSH 只输出连接表/网络清单与逐步绘图指令 | 偏离计划 §7，需 Codex 改计划 | 可作为 A 不可行时的降级路径 |

**Q2**：若选 A，是否允许 DSH 在桌面弹出嘉立创 EDA 窗口（CLI 以「一个窗口 = 一个 session」工作，会占用桌面并可被用户看到）？

**Q3**：若 CLI 的 JSON 输出始终无法通过管道读取（E-06 为沙箱硬限制），是否同意以「工程中已保存的原理图页 + 导出的 PDF/PNG + 重新打开工程」作为验收证据，而非以 JSON 信封为准？

---

## 6. 临时状态

- 计划 §7 第 1–10 步**全部暂停**；未产生任何部分产物，未创建工程，未导出预览，未生成网络检查表。
- `codex_ws`、`plan.md`、`WORKSPACE.md` **未被 DSH 修改**（`plan.md` SHA256 `5F2867FAC2DCF2AA…`、`WORKSPACE.md` `E19C2F1E2FAE9F24…` 均未变）。附带说明：`codex_ws/00_management/logs/` 下 11:19–11:20 新增 6 个 `dsh-help*` / `dsh-headless-*` 文件，内容为 `dsh --profile headless --help` 输出，属 Codex 并行会话的派发链路自检，非 DSH 本任务产物。
- 无残留嘉立创 EDA 进程（每次试验后均已 `Stop-Process`），无残留临时文件（工作区内的 `_tmp_probe.txt`、`_probe_ws.txt` 已删除）。
- 建议本任务状态置为 `BLOCKED`，待 Q1 决策后重跑；执行报告为 `dsh_ws/00_management/reports/TASK-20261212-014_JLC_REFERENCE_SCHEMATICS_execution-report.md`。
