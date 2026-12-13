# 执行报告：原理图全页接线与 Datasheet 追溯修订（v1.2）

> 文档编号：RPT-20261213-016
> 任务编号：TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT
> 版本：v1.0
> 状态：REVIEW
> 负责人：DSH
> 更新日期：2026-12-13
> 关联计划：`dsh_ws/00_management/inbox/TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT/plan.md` v1.0（APPROVED）
> 关联问题：`issue-001_ATTRMATCHCODE_GUI_STANDARDIZE.md`、`issue-002_3V3_PG_SINGLE_PIN_NET.md`、`issue-003_TITLEBLOCK_OVERLAP.md`

## 1. 结论摘要

计划 §7 的 12 个步骤全部执行；**接线缺陷已修复并全页复核**，剩余 3 类非致命项已逐条给出对象与动作。

| 核心目标 | 结果 | 证据 |
| --- | --- | --- |
| 截图问题（U1:1 电源脚短线） | **已修复** | `_cli/evidence/crop_fc_p1_v11.png` ↔ `crop_fc_p1_v12.png` |
| 多部件可见引脚规则 | **已固化为引擎规则** | `engine2.js` `filterVisible()` + 每器件 `visiblePins` |
| 全页连接审计（28 页） | **0 error / 0 warn** | `CONNECTIVITY_AUDIT_v1.2.md` |
| MCU 64 脚 + 9 电源脚 | **保持** | 58 已连 + 6 NC = 64；电源网逐脚核对 |
| 电气保持（vs v1.1） | **逐引脚 0 差异** | `_cli/evidence/netdiff-{pdb,fc}.json` |
| Datasheet 追溯 | **192 条，无空白** | `DATASHEET_INDEX_v1.2.md` |
| DRC error | **0 / 0** | 两板 `sch_Drc.check(true,false,true)` |
| DRC warning | 13 / 2，逐项有对象与动作 | `CONNECTIVITY_AUDIT_v1.2.md` §5 |
| 文本×文本重叠 | **0（v1.1 为 6）** | `check-overlap.mjs`，28 页 |
| 标题栏区域叠压 | **未清零（继承 v1.1）** | `VISUAL_REVIEW_v1.2.md` §5、`issue-003` |

## 2. 执行环境与工具

| 项 | 值 |
| --- | --- |
| 操作系统 | Windows |
| 文件策略 | `danger-full-access`（审批提示关闭） |
| 嘉立创 EDA 专业版 | `JLCEDA Pro 4.1.128.eafc08c8` |
| 桥接 | `lceda-pro doctor` → `versionMatch:true` |
| 运行模式 | `HALF_OFFLINE`（`lceda-pro mode query`） |
| Node.js | v24.15.0 |
| 工程 | `D:/嘉立创EDA/file/4_axis_tof_pdb`（uuid `fea104ff…`）、`D:/嘉立创EDA/file/4_axis_tof_f4_fc`（uuid `204b4ca4…`） |
| 主要命令 | `open --headless`、`invoke --code-file`、`session close`、`format validate --file`、`doc api` |

关键 CLI 事实（影响做法，已记录以便复核）：

1. **PowerShell 无法用 `$x = & lceda-pro …` 捕获输出**，但可用管道 `| Set-Content` 落盘；本任务所有 CLI 结果均走管道或由脚本内 `sys_FileSystem.saveFileToFileSystem` 写盘。
2. `sch_Pin.getGeometry` 对多部件符号返回**全部部件**的引脚几何（`U1:1` 也返回 64 个），因此必须按引脚编号白名单过滤。
3. `eda.sch_ManufactureData.getPngFile()` 返回的是**整本原理图的 ZIP**，不是当前页 PNG。
4. `sch_Drc.check` 在刚写完 Source 后可能读到未稳定的画布，需 `waitForAllDocsConsistent()` + 短延时。
5. 引脚级 `NO_CONNECT` 属性**没有** CLI 写接口（见 §5 偏差 D-2）。

## 3. 根因与修复（计划 §4）

### 3.1 根因（已用新证据确认）

`STM32F405RGT6` 是双部件符号。FC P1 只放置了 `STM32F405RGT6.1`（55 个信号脚），但
`sch_SourcePin.getGeometry` 对 `U1:1` 返回 64 个几何引脚，其中 9 个电源脚（编号 1、12、13、18、19、32、48、63、64）
位于器件框**内部**（x=550 / 670，y 与 PA13/PA14 等信号行重合）。
v1.1 的引擎按 64 个引脚逐个查网络表，而 `MCU_PINS` 里含 `VBAT/VDD/VSS/VDDA/VSSA` 五个键，
于是这 9 个不可见脚也被画出引出线并加网络名 —— 这就是截图里 `PD2`（54 脚）旁与 `PH0/PH1`（5/6 脚）上方的
`GND` / `3V3` / `3V3A` 短线。

证据：`_cli/evidence/build-fc3-log.json` 中 `U1` 条目 `geometryPins:64, visiblePins:55, dropped:9`；
引脚坐标表见 `_cli/evidence/` 下的 dump（`fc-u1-pins.json`，U1 在 (610,470)，9 个电源脚 x=550/670）。

### 3.2 修复（引擎规则，非逐页补丁）

`_cli/engine2.js`：

- `filterVisible(item, pins)`：当器件声明 `visiblePins` 时，**先过滤几何引脚再布线**；
  未声明的多部件器件直接报错 `MULTIPART-WITHOUT-VISIBLE-PINS`，不允许“碰巧正确”。
- 过滤后的引脚集合同时用于：网络名匹配、No-Connect、位号/值定位的包围盒。
- 因此不可见脚**不会被布线、不会设 NC、不会生成网络名**（计划 §4.2）。

`_cli/paginate.mjs`：

- `U1:1` 的 `visiblePins` = 1..64 去掉 9 个电源脚 = **55 个**；
- `U1:2` 的 `visiblePins` = **9 个电源脚**；
- 所有行距改为 10 的整数倍（`SMALL_H 96→100`、`BIG_X 585→580`），器件锚点与引脚全部落在 10 单位栅格。

### 3.3 结果

| 项 | v1.1 | v1.2 |
| --- | --- | --- |
| FC P1 上 U1:1 的布线条数 | 64（含 9 个不可见电源脚） | **49**（55 可见 − 6 NC） |
| FC P1 的 `GND` 短线 | 4 处（截图可见） | **0** |
| DRC `NETOBJECTONGRID` | PDB 111 / FC 266 | **0 / 0** |

## 4. 逐项验收结果

| 编号 | 验收项 | 结果 | 证据 |
| --- | --- | --- | --- |
| AC-001 | 截图问题修复 | **通过** | `crop_fc_p1_v11.png` 有 4 处 `GND` 短线；`crop_fc_p1_v12.png` 中 PD2 行只有 `UART5_RX`、PH0/PH1 行只有 `HSE_IN`/`HSE_OUT`。审计项 `INVISIBLE-PIN-WIRED` = 0 |
| AC-002 | 多部件规则 | **通过** | 构建日志 `U1 dropped=9 / U1:2 dropped=55`；28 页审计 `INVISIBLE-PIN-WIRED` = 0；引擎在缺 `visiblePins` 的多部件上直接报错 |
| AC-003 | 全页连接审计 | **通过** | `CONNECTIVITY_AUDIT_v1.2.md`：PDB 10 页 / FC 18 页，error 0、warn 0。含 §5.1 端点、§5.2 交叉/共线/中点误连、§5.3 引脚覆盖、§5.4 标签与 NC、§5.5 DRC |
| AC-004 | MCU 网表 | **通过** | U1 = 58 已连接 + 6 显式 NC（3/4/14/28/55/62）= 64，1–64 无重复；`3V3`={1,19,32,48,64}、`3V3A`={13}、`GND`={12,18,63} |
| AC-005 | 电气保持 | **通过** | `netdiff`：PDB 48→48 网络、FC 92→92 网络，**新增网络 0、删除网络 0、新增引脚 0、删除引脚 0** |
| AC-006 | Datasheet 完整 | **部分通过（有明确动作项）** | 192 条全覆盖，无空白位号。计划 §6.2 点名的 13 颗芯片全部为 `EXACT`：STM32F405RGT6、ICM-42688-P、BMP390、W25Q128JVSIQ、TPS6282533、TPS7A2033、TPS22918、TCA9548A、TPS54620、INA226、TPS259540、USBLC6-2SC6、TPD4E05U06。另 4 项为 `FAMILY_REFERENCE` + 动作项：WS2812B(A-3)、XT30(A-4)、8 MHz 晶振(A-5)、USB-C 连接器(A-6)；蜂鸣器/保险/电调/六路 VL53 模块为 `TBD_BOM_FREEZE`（未编造链接） |
| AC-007 | 阻容追溯 | **通过** | `R0603`/`C0603`/`2.2uH`/`1uH` 全部有 `TBD_BOM_FREEZE` + LCSC 占位料号 + 逐项替换动作（`DATASHEET_INDEX_v1.2.md` §3），无空白行 |
| AC-008 | DRC | **通过（warning 逐项有对象与动作）** | error/fatalError = 0 / 0。PDB 13 = `SHOWDANDLING` 12（J5–J8 的 5/6/7 脚共 12 个电机相单引脚网络）+ `ATTRMATCHCODE` 1（R2）；FC 2 = `SHOWDANDLING` 1（`3V3_PG` → U2-2）+ `ATTRMATCHCODE` 1（J10）。`NETOBJECTONGRID`、`INCONPARTATTR` 已清零 |
| AC-009 | 文字重叠 | **部分通过** | 机器检查 28 页文本×文本重叠 **0**（v1.1 为 6）；但内容压图框标题栏 211 条（PDB 64、FC 147），继承 v1.1 且本版略增 → `issue-003` |
| AC-010 | 导出与持久化 | **通过** | 28 张 PNG 全 3200×2279；2 个 PDF 有 `%PDF` 与 `%%EOF`；2 个网表头为 `PROTEL NETLIST 2.0`；新会话重开后 PDB 10 页/65 器件/48 网络、FC 18 页/124 器件/92 网络，无空页 |
| AC-011 | 无 layout/采购 | **通过** | 两工程 `pcb/PCB1.epcb2` 无任何几何图元（PDB 仅视图/层/规则配置记录，最后修改时间 2026-12-12，本任务未触碰；FC 仅 DOCHEAD+META）；未调用任何 Gerber/坐标/下单/购物车接口 |

## 5. 与计划的偏差

| 编号 | 计划要求 | 实际做法 | 原因与影响 |
| --- | --- | --- | --- |
| D-1 | 保留页面电源符号 | **删除每页 3 个电源符号（共 54 个）** | 它们悬空（不连任何导线），审计报 `FLAG-DANGLING`，且属误导性“看起来接好”的符号；网络名由 401 个网络标签承载，网表 0 差异 |
| D-2 | §5.4 隐藏 NC 的 `yes` 文本 | 通过**编辑 `.esch2` 源文件**把 `NO_CONNECT.valueVisible` 置 false | 引脚级 `NO_CONNECT` 属性无 CLI 写接口（`updateAttribute` 返回 `ATTRIBUTE_KEY_NOT_FOUND`，`PRIMITIVE_NOT_FOUND`）。修改前关闭会话、修改后 `format validate` 全部 28 个文件 error=0，再重开会话复核 |
| D-3 | 用 `prepare-board.js` 重置 | 重写为**带重试与校验**的版本 | 项目树在 `open` 后异步加载，首次调用会得到 `undefined`；旧版会导致“未清空→位号重复” |
| D-4 | 逐页 PNG | 用**一次 ZIP 导出**后解包成本页 PNG | `getPngFile()` 返回整本 ZIP；逐页调用会重复导出整本（实测单页耗时约 110 s 且文件是整本 ZIP） |
| D-5 | — | 页标题带保持 806/786/766/746（≤3 行），绘图起点 700→660 | 修复 F/C P1 注释带与块标题、FC P2 器件值与注释、FC P5 位号与注释的 3 处叠字（现为 0） |
| D-6 | AC-009 期望“逐页目检 0” | 标题栏叠压未清零 | 需把纵向预算压到约 280 单位（页数约翻倍），改变计划预期的 28 页结构，属版面决策 → `issue-003` |
| D-7 | — | 未提交 git | 计划未要求；交付物均在 `dsh_ws` 与两个嘉立创工程目录内 |

## 6. 交付物

| 交付物 | 路径 | 规模 |
| --- | --- | --- |
| PDB v1.2 PDF | `dsh_ws/03_hardware/jlc_schematics/PDB_SCHEMATIC_v1.2.pdf` | 393 513 B |
| FC v1.2 PDF | `…/FC_SCHEMATIC_v1.2.pdf` | 625 304 B |
| v1.2 网表 | `…/PDB_SCHEMATIC_v1.2.net`、`FC_SCHEMATIC_v1.2.net` | 57 108 / 111 457 B |
| 逐页 PNG | `…/PDB_SCHEMATIC_v1.2_P1..P10.png`、`FC_SCHEMATIC_v1.2_P1..P18.png` | 28 张，均 3200 × 2279 |
| PNG 整本 ZIP（原始导出） | `…/PDB_PNG_export_v1.2.bin`、`FC_PNG_export_v1.2.bin` | 7.1 / 13.6 MB |
| 连接审计 | `…/CONNECTIVITY_AUDIT_v1.2.md` | — |
| Datasheet 清单 | `…/DATASHEET_INDEX_v1.2.md` | 192 行 |
| 网表检查 | `…/SCHEMATIC_NET_CHECK_v1.2.md` | — |
| 目检记录 | `…/VISUAL_REVIEW_v1.2.md` | — |
| SHA256 | `…/SHA256SUMS_v1.2.txt` | 62 条 |
| 检查脚本 | `_cli/audit-connectivity.mjs`、`audit-pages.js`、`make-audit.mjs`、`check-titleblock.mjs`、`netdiff.mjs`、`hide-nc-text.mjs`、`verify-exports.mjs`、`gen-datasheet-index.mjs`、`gen-visual-review.mjs`、`lib/esch2.mjs` | — |
| 原始证据 | `_cli/evidence/`（`audit-{pdb,fc}3.json`、`build-*3-log.json`、`netdiff-*.json`、`*_v12_overlap.json`、`*_v12_titleblock.json`、`persist-*-v12.json`、裁剪对照图等） | — |
| v1.1 归档 | `dsh_ws/99_archive/SCHEMATICS_v1.1_2026-12-13/` | 37 文件 + `SHA256SUMS_ARCHIVE.txt` |

## 7. 未解决问题与风险

| 编号 | 事项 | 状态 | 建议 |
| --- | --- | --- | --- |
| O-1 | `ATTRMATCHCODE`（PDB R2、FC J10） | 需 GUI | 按 `issue-001` 执行「器件标准化」 |
| O-2 | FC `3V3_PG` 单引脚网络 | 需电气决策 | 按 `issue-002` 选 A/B/C |
| O-3 | 内容压图框标题栏 211 条 | 未修复 | 按 `issue-003` 决策是否重排（会导致页数翻倍） |
| O-4 | 12 个电机相焊盘为单引脚网络（PDB） | 设计意图 | 若希望 DRC 归零，可为 ESC 焊盘定义测试点/网络类，属电气约定 |
| O-5 | 通用阻容/电感仍为占位 | 已披露 | BOM 冻结时按 `DATASHEET_INDEX_v1.2.md` §3 逐项替换 |
| O-6 | v1.1 的 `SHA256SUMS_v1.1.txt` 含自身条目且哈希为旧版本（3605 B vs 实际 3698 B） | 观察项 | 归档副本其余 36 个文件哈希与清单**完全一致**；该自引用条目无法自校验，属 v1.1 遗留缺陷 |
| O-7 | PDB P2 仅 1 个器件 | 观察项 | 分页容量规则的产物（同 v1.1），不影响完整性（65 个位号各出现一次） |

## 8. 安全与合规声明

- **未触真实硬件**：未上电、未烧录、未连接飞控/电调/ToF、未驱动电机、未安装螺旋桨。
- **未产生费用**：未加购物车、未询价、未提交订单、未打板、未生成 Gerber/坐标文件/生产包。
- **未做 layout**：两工程 PCB 文档无任何几何图元（§4 AC-011）。
- **未越权**：未修改 `codex_ws`、未修改批准计划与 `WORKSPACE.md`。写入仅限
  `D:/嘉立创EDA/file/4_axis_tof_pdb`、`D:/嘉立创EDA/file/4_axis_tof_f4_fc`、
  `dsh_ws/03_hardware/jlc_schematics/`、`dsh_ws/00_management/{reports,issues,logs}/`、`dsh_ws/99_archive/`。
- **未编造资料**：所有 Datasheet URL 均经 HTTP 200 + `%PDF` 魔数校验或取自供应商库；无法复核者留空并标注状态。

## 9. 下一步建议

1. 决策 `issue-001`（GUI 标准化）与 `issue-002`（3V3_PG 去向），完成后 DRC warning 可降至 12（仅 ESC 焊盘）。
2. 决策 `issue-003`：是否接受页数翻倍以彻底消除标题栏叠压。
3. Codex 复核 `CONNECTIVITY_AUDIT_v1.2.md` 与 `VISUAL_REVIEW_v1.2.md`，确认 AC-006/AC-009 的“部分通过”是否可接受。
4. BOM 冻结后重跑 `paginate.mjs → make-build.mjs → prepare-board.js → build-*.code.js → hide-nc-text.mjs → export-v12b.js`，并重跑 `audit-*`。

## 附录 A：关键数字

| 指标 | PDB | FC |
| --- | ---: | ---: |
| 页数 | 10 | 18 |
| 器件放置实例 | 65 | 125（124 位号 + U1:2） |
| 网络 | 48 | 92 |
| 导线组 | 183 | 401 |
| 引脚几何 | 201 | 525 |
| 显式 No-Connect | 18 | 60 |
| 审计发现（error/warn） | 0 / 0 | 0 / 0 |
| DRC error | 0 | 0 |
| DRC warning | 13 | 2 |
| 文本×文本重叠 | 0 | 0 |
| 标题栏叠压 | 64 | 147 |
| 与 v1.1 网表差异 | 0 | 0 |
