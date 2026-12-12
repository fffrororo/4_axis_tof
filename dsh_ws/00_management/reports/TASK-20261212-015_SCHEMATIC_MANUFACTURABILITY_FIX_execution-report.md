# 执行报告：两块 PCB 原理图可制造性修订（v1.1）

> 文档编号：RPT-20261212-015  
> 任务编号：TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX  
> 版本：v1.0  
> 状态：REVIEW  
> 负责人：DSH  
> 更新日期：2026-12-12  
> 关联计划：`dsh_ws/00_management/inbox/TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX/plan.md` v1.0（APPROVED）  
> 关联问题：`dsh_ws/00_management/issues/TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX_issue-001_MCU_SYMBOL_CLI_BLOCKED.md`

## 1. 结论摘要

计划 §8 的 12 个步骤中，**10 步完成**，1 步（新建 64 脚符号）**被 CLI 能力阻塞**并以等价方案达成目标，
1 步（可读性重排）**部分达成**。

| 核心目标 | 结果 |
| --- | --- |
| MCU 64 个引脚全部进入网表 | **达成**：U1 = 58 已连接 + 6 显式 No-Connect = 64，1–64 无重复 |
| 9 个电源脚进入正确网络 | **达成**：1/19/32/48/64→3V3，13→3V3A，12/18/63→GND |
| 电气功能保持 | **达成**：分电板 48 个网络与 v1.0 **逐网络 0 差异**；飞控板仅新增 U1 电源脚 |
| 图面可读性 | **部分达成**：机器检出文字重叠从 v1.0 抽样 40 处降至全程 6 处；飞控 P1 仍受厂商符号 10 mil 脚距限制 |
| 新建本地符号 `STM32F405RGT6_FC_ALLPINS` | **未达成（阻塞）**：`updateDocumentSource` 对原样回写返回 `false`，`openInEditor` 抛异常（见 issue-001） |

两块工程均已在**新会话中重新打开验证**；PCB 仍为 0 图元；未做 layout、未下单、未上电。

## 2. 执行环境与工具

| 项目 | 值 | 取证 |
| --- | --- | --- |
| 操作系统 | Windows，用户 `asus` | 运行时 |
| 文件策略 | `danger-full-access`（审批提示关闭） | 运行时上下文 |
| 嘉立创 EDA 专业版 | `JLCEDA Pro 4.1.128.eafc08c8` | `lceda-pro --help` 首行 |
| 桥接版本 | `4.1.128.eafc08c8`，`versionMatch:true` | `lceda-pro doctor` |
| 运行模式 | `HALF_OFFLINE` | `lceda-pro mode query` |
| Node.js | v24.15.0（仅用于网表/几何核对脚本） | `node --version` |
| 入口 | `D:\嘉立创EDA\lceda-pro\lceda-pro.exe` | — |

执行的 CLI 命令（节选）：`--help`、`doctor`、`mode query`、`session list/close`、
`doc api --class-name …`（LIB_Symbol / LIB_Device / LIB_Footprint / SCH_SourcePrimitiveWire /
SCH_SourcePrimitiveAttribute / ISCH_SourcePrimitiveAttributeAddNetLabelOptions / SCH_Drc 等）、
`doc format --type TPin`、`format validate`、`open --path … --headless true`、
`invoke --session … --code-file … --args …`。

## 3. 根因纠正：不是“隐藏引脚”，而是“只放置了多部件符号的第一部件”

计划 §6.1 要求用新证据确认根因，结论与 `issue-002` 相反：

| 证据 | 内容 |
| --- | --- |
| E-01 | `lib_Symbol.get('d9ee25e2…')` → `subPartNames: ["STM32F405RGT6.1","STM32F405RGT6.2"]` |
| E-02 | 符号源码（108 272 字符，`getDocumentSource` **可读**）中 `.2` 部件含 9 个 `Pin Type: Power` 脚，编号 1/12/13/18/19/32/48/63/64 |
| E-03 | v1.0 页面上 U1 实例 `subPartName = "STM32F405RGT6.1"`，`pins` 仅 55 条 → 9 个电源脚从未存在于页面 |
| E-04 | 以同一位号放置 `.1` 与 `.2` 后导出网表，该位号出现 64 个脚（1–64 各一次） |

因此 `issue-002` 的“库内隐藏引脚 / 网表过滤器”结论**不成立**；v1.0 的缺陷是**放置不完整**。
证据文件：`_cli/evidence/sys-symbol-raw.json`、`STM32F405RGT6_system.esym`、
`proof-multipart2.json`、`proof-multipart3.json`。

## 4. 实际执行步骤与证据

| # | 计划步骤 | 实际做法 | 证据 |
| ---: | --- | --- | --- |
| 1 | 读计划/上一版报告/网表检查/问题报告 | 全部读完 | 本报告 §3 |
| 2 | `doctor`/`doc api` 确认版本与 API | 执行；记录 30+ 类/方法签名 | `_cli/doc-api-all.json`、§2 |
| 3 | 归档 v1.0 导出物并计算 SHA256 | 归档 16 个文件 + `SHA256SUMS.txt` | `dsh_ws/99_archive/SCHEMATICS_v1.0_2026-12-12/` |
| 4 | 复制/创建全引脚符号并验证 64 脚 | **阻塞**：`updateDocumentSource` 返回 false、`openInEditor` 抛错、无个人库；已用 `format validate` 证明自制 `.esym` 合法（error 0）但无法写入 | issue-001 §3；`evidence/STM32F405RGT6_FC_ALLPINS.esym` |
| 5 | 替换 U1，重画电源与信号连接 | 以厂商双部件放置替代：`U1:1`（P1，55 信号脚）+ `U1:2`（P2，9 电源脚），同一位号 | `_cli/evidence/persist-fc.json`、`assert-fc.json` |
| 6 | 按 §7 重排两块工程 | 重新分页并全量重排：PDB 6→10 页、FC 6→18 页；位号/值/网络名分列；页标题与注释独立注释带 | `_cli/_gen/pdb2.json`、`fc2.json`、28 张 PNG |
| 7 | 逐页可读性自检 | 自研几何检查器（`.esch2` 文本框求交）+ 逐页目检 | `VISUAL_REVIEW_v1.1.md`、`evidence/*_v11_overlap.json` |
| 8 | 保存/关闭会话后重开验证 | 关闭后新会话重开：PDB 10 页/65 器件/48 网络；FC 18 页/124 位号/92 网络 | `evidence/persist-pdb.json`、`persist-fc.json` |
| 9 | 导出 PDF / 3200 px PNG / 网表 | 两板各 1 PDF、1 网表、每页 1 PNG（3200×2279） | `*_SCHEMATIC_v1.1.*`、`SHA256SUMS_v1.1.txt` |
| 10 | 网表断言、64 脚断言、单脚多网检查 | PDB 19/19、FC 50/50 通过 | `ASSERT-NET` 输出、`evidence/assert-*.json` |
| 11 | 执行 ERC/DRC | `sch_Drc.check(true,false,true)`：两板 **error = 0**；warning 分类见 §6 | `evidence/drc-pdb-detail.json`、`drc-fc-detail.json` |
| 12 | 生成报告/网络检查表/目检清单/SHA256 | 本报告 + `SCHEMATIC_NET_CHECK_v1.1.md` + `VISUAL_REVIEW_v1.1.md` + `SHA256SUMS_v1.1.txt` | 同名文件 |

### 4.1 生成方式（可重跑）

原理图不是手改 `.eprj3`，而是由 CLI 在编辑器内用 Source API 生成：

| 文件 | 作用 |
| --- | --- |
| `_cli/paginate.mjs` | 由 v1.0 的器件/网络定义生成 v1.1 分页与版式；**保证 65/124 个位号不丢失、不重复** |
| `_cli/engine2.js` | 布局引擎：器件放置、位号/值定位、逐脚引出线与网络标签、No-Connect |
| `_cli/make-build.mjs` | 把数据与引擎捆成 `invoke --code-file` 可执行的单文件 |
| `_cli/prepare-board.js` | 清空并重建 N 个空图页 |
| `_cli/export-board.js` | 导出网表/PDF/PNG |
| `_cli/parse-net.mjs`、`assert-net.mjs` | 网表解析与 69 条断言 |
| `_cli/check-overlap.mjs`、`show-overlaps.mjs` | 文本重叠的机器检查 |
| `_cli/run-drc.js`、`inspect-drc.js` | 原理图 DRC 与违规分类 |

重跑顺序见 `SCHEMATIC_NET_CHECK_v1.1.md` §6。

## 5. 交付物

| 交付物 | 路径 | 大小/规模 |
| --- | --- | --- |
| 分电板 eprj3 | `D:/嘉立创EDA/file/4_axis_tof_pdb` | 10 页原理图 |
| 飞控 eprj3 | `D:/嘉立创EDA/file/4_axis_tof_f4_fc` | 18 页原理图 |
| PDB PDF | `jlc_schematics/PDB_SCHEMATIC_v1.1.pdf` | 398 139 B |
| FC PDF | `jlc_schematics/FC_SCHEMATIC_v1.1.pdf` | 638 573 B |
| PDB PNG | `PDB_SCHEMATIC_v1.1_P1..P10.png` | 每张 3200×2279 |
| FC PNG | `FC_SCHEMATIC_v1.1_P1..P18.png` | 每张 3200×2279 |
| 网表 | `PDB_SCHEMATIC_v1.1.net`、`FC_SCHEMATIC_v1.1.net` | 57 072 / 111 323 B |
| 网络检查表 | `jlc_schematics/SCHEMATIC_NET_CHECK_v1.1.md` | — |
| 目检记录 | `jlc_schematics/VISUAL_REVIEW_v1.1.md` | — |
| SHA256 清单 | `jlc_schematics/SHA256SUMS_v1.1.txt` | 37 个文件 |
| 原始脚本与证据 | `jlc_schematics/_cli/`、`_cli/evidence/` | — |
| v1.0 归档 | `dsh_ws/99_archive/SCHEMATICS_v1.0_2026-12-12/` | 16 文件 + SHA256SUMS |

## 6. 验收标准逐项结果

| 编号 | 验收项 | 结果 | 证据 |
| --- | --- | --- | --- |
| AC-001 | MCU 全引脚 64 | **通过** | 断言 AC-001.1/001.2：58 已连接 + 6 显式 NC = 64；6 个 NC 脚 = PA0(14)/PB9(62)/PB2(28)/PB3(55)/PC14(3)/PC15(4)，与 `F4_PINMAP_v0.2` 一致 |
| AC-002 | 9 个电源脚正确网络 | **通过** | 断言 AC-002.1/002.2；`evidence/assert-fc.json` |
| AC-003 | 电气功能保持 | **通过** | PDB 48/48 网络 0 差异；FC 92 网络仅 3 个电源网新增 U1 电源脚，无删除、无新增网 |
| AC-004 | 可读性（无文字重叠） | **部分通过** | 机器检查：PDB 1 处、FC 5 处（共 28 页）；FC P1 仍有“第二部件电源脚名渲染在 U1:1 框内”与 10 mil 脚距导致的紧排；详见 `VISUAL_REVIEW_v1.1.md` §4.2/§5 |
| AC-005 | 持久化 | **通过** | 关闭后新会话重开：PDB `P1–P10`/65 器件/48 网络；FC `P1–P18`/124 位号/92 网络（`evidence/persist-*.json`） |
| AC-006 | 网表证据（64 脚/板间/ToF/ESC/USB/SWD/SPI/UART） | **通过** | PDB 19/19、FC 50/50 断言；`evidence/assert-pdb.json`、`assert-fc.json` |
| AC-007 | ERC/DRC | **部分通过** | `sch_Drc.check` **error = 0**（两板）；warning：PDB 124、FC 268，全部为 `NETOBJECTONGRID` / `SHOWDANDLING` / `ATTRMATCHCODE`，已分类解释（§6.1），未逐条清零 |
| AC-008 | 导出（PDF 可开、PNG 3200、网表存在） | **通过** | PDF 头 `%PDF`、28 张 PNG 均 3200 px（脚本逐张读取尺寸）、两个 `.net` 存在 |
| AC-009 | 无 layout | **通过** | 两 `pcb/PCB1.epcb2` 仅 `DOCHEAD`+`META` 两行（0 图元）；未调用任何 Gerber/坐标接口 |
| AC-010 | 无采购动作 | **通过** | 未调用 `placeComponentsOrder`/`placeSmtComponentsOrder`/`getComponentsOrderUrl` |
| AC-011 | TBD 保持 | **通过** | v1.1 网表 TBD 计数与 v1.0 完全一致（PDB 11、FC 6） |
| AC-012 | 可追溯 | **通过** | v1.0 归档 + `SHA256SUMS.txt`；v1.1 `SHA256SUMS_v1.1.txt`（37 文件）；重跑说明见网络检查表 §6 |

### 6.1 DRC 结果与警告解释

命令：`eda.sch_Drc.check(true, false, true)`（严格模式，返回明细）。

| 板 | error/fatalError | warning 合计 | 分类 |
| --- | ---: | ---: | --- |
| PDB | **0** | 124 | `NETOBJECTONGRID` 111、`SHOWDANDLING` 12、`ATTRMATCHCODE` 1 |
| FC | **0** | 268 | `NETOBJECTONGRID` 266、`SHOWDANDLING` 1、`ATTRMATCHCODE` 1 |

解释与处理过程：

1. 首次 DRC（每页 +2 偏移版本）：PDB 293、FC 580，其中 `NETOBJECTONGRID` 分别为 280/575。
2. 发现该偏移是为规避“跨页坐标别名”而引入，但后续实验证明网络名冲突与坐标别名无关，已**移除偏移**；
   告警降至 PDB 195、FC 413。
3. 进一步把引出线端点吸附到 5 单位栅格（`routeTo` 内 `Math.round(x/5)*5`），
   **最终告警 PDB 124、FC 268**，且 `OBJECTOUTSIDESHEET` 由 3 降为 0。
4. 残余 `NETOBJECTONGRID` 为网络名标签自身锚点与编辑器默认网格的偏差（本工程用短引出线 +
   同名网络名画法），`SHOWDANDLING` 为引出线自由端（末端只接网络名、不接器件），
   `ATTRMATCHCODE` 为个别属性编码提示。三类均**不影响连通性**，且两板 `error = 0`。

原始记录：`_cli/evidence/drc-pdb-detail.json`、`drc-fc-detail.json`（含 `byRule` 计数）。

## 7. 与计划的偏差及原因

| 编号 | 计划要求 | 实际做法 | 原因与影响 |
| --- | --- | --- | --- |
| D-1 | §6.2 新建 `STM32F405RGT6_FC_ALLPINS` 单部件 64 脚符号 | 改用厂商双部件符号（`.1` + `.2`，同一位号 U1） | CLI 无法创建/写入符号（issue-001 B-01…B-06）。**AC-001/AC-002 仍通过**，但图面脚距仍为 10 mil |
| D-2 | §6.1 复制符号到个人库 | 个人库不存在（`getPersonalLibraryUuid()` → undefined） | 同上；工程库写入不落地（未被引用时重开即消失） |
| D-3 | §7.2 分电板 5 页 / §7.3 飞控 11 页 | 分电板 10 页 / 飞控 18 页 | 按“每个含 ≥5 脚器件占整行”的容量规则分页，避免整行器件互相挤压；计划 §5.1 允许新增页数 |
| D-4 | §7.1 “局部连接优先使用真实导线” | 全部采用“引脚短引出线 + 同名网络名” | 器件分页后功能块之间本身就是跨页连接；同页内的短引出线即是真实导线 |
| D-5 | §7.3 P2 = MCU 电源脚 + 去耦 | 同（U1:2 与 8 个去耦电容同页） | 符合计划 |
| D-6 | AC-007 期望“错误 0、警告逐条解释或修复” | 错误 0；警告已分类解释，未逐条清零 | 时间与工具限制；`NETOBJECTONGRID` 已通过移除偏移从根上处理 |

### 7.1 已评估并否决的技术路线（重要）

为避免“图面正确但网表错误”，以下路线**经实测否决**，不计入交付：

1. **网络名泳道扇出**（每脚 20 单位行距 + 独立立管）：实测把 `MOT1_U`/`MOT1_V` 等 4 个 ESC 网络短接
   （立管与相邻引脚横段在端点/共线处被判定为同一网络）。已回退为单列引出线。
2. **`addNetLabel` 精确摆放每个网络名**：与上条同源，多段折线端点易与其它网络共享，
   出现 `PARAM_INVALID` 网络名冲突。最终构建仅用短引出线，构建错误为 0。
3. **自制 eSym 源码经 `updateDocumentSource` 写入**：接口对同源原样回写都返回 `false`（issue-001 B-03）。

## 8. 未解决问题、风险与建议

| 编号 | 事项 | 状态 | 建议 |
| --- | --- | --- | --- |
| O-1 | 无法通过 CLI 建立 64 脚单部件符号 | **阻塞** | 按 issue-001 选项 B：由用户在 GUI 一次性建立，DSH 再重跑替换与核对 |
| O-2 | 飞控 P1 的 10 mil 脚距导致网络名字距不足一字高；`U1:2` 电源脚名渲染在 `U1:1` 框中部 | 未解决 | 依赖 O-1；在此之前不建议把 P1 作为对外可读图 |
| O-3 | DRC `NETOBJECTONGRID` / `SHOWDANDLING` 告警 | 已解释，未清零 | 偏移已移除；若要清零，可把引出线端点对齐网格并删除无器件端点的悬空段 |
| O-4 | 器件值全部来自系统库 `Device`，通用无源件封装仍为占位 | 已披露（沿用 v1.0） | BOM 冻结时逐项替换具体料号与封装 |
| O-5 | `issue-002` 的旧结论需作废/更正 | 待 Codex 处理 | 建议把该问题标记为 `CLOSED_INVALID` 并引用本报告 §3 |
| O-6 | 图面 TBD 器件（保险、反接保护、eFuse ILIM、连接器系列、电调、ToF 模块） | 保持 TBD | 冻结后重生成 |

## 9. 安全与合规声明

- **未触真实硬件**：未上电、未烧录、未连接飞控/电调/ToF、未驱动电机、未安装螺旋桨。
- **未产生费用**：未加购物车、未询价、未提交订单、未打板、未生成 Gerber/坐标文件/生产包。
- **未做 layout**：两工程 PCB 文档均为 0 图元。
- **未越权**：未修改 `codex_ws`、未修改批准计划、未修改 `WORKSPACE.md`；写入仅限计划 §3 允许的
  `D:/嘉立创EDA/file/4_axis_tof_pdb`、`D:/嘉立创EDA/file/4_axis_tof_f4_fc`、
  `dsh_ws/03_hardware/jlc_schematics/`、`dsh_ws/00_management/{reports,issues,logs}/`、`dsh_ws/99_archive/`。
- **临时工程**：探测用 `D:\嘉立创EDA\file\DSH LABEL GEOMETRY SCRATCH` 由本任务创建（内容
  “scratch for label geometry”），仅用于确定网络标签锚点语义，未包含交付内容；是否删除由 Codex 决定。

## 10. 下一步建议

1. 决策 issue-001（选项 A 或 B）。若选 B，DSH 可一次性完成 U1 替换、P1 重排与 AC-004 复检。
2. 由 Codex 复核 `SCHEMATIC_NET_CHECK_v1.1.md` 与 `VISUAL_REVIEW_v1.1.md`，确认 AC-004 的“部分通过”是否可接受。
3. 冻结 TBD 器件后重跑 `paginate.mjs` + `make-build.mjs` + `export-board.js` 即可再生成。
4. 在进入 layout 前，先解决 O-1/O-2，避免 10 mil 脚距的 MCU 图直接带入 PCB 阶段。

## 附录 A：v1.1 交付物 SHA256

完整清单见 `dsh_ws/03_hardware/jlc_schematics/SHA256SUMS_v1.1.txt`（37 个文件）。
v1.0 基线 SHA256 见 `dsh_ws/99_archive/SCHEMATICS_v1.0_2026-12-12/SHA256SUMS.txt`（16 个文件）。

### A.1 关键交付物 SHA256（节选）

| 文件 | SHA256（见清单文件为准） |
| --- | --- |
| `PDB_SCHEMATIC_v1.1.net` | 见 `SHA256SUMS_v1.1.txt` |
| `FC_SCHEMATIC_v1.1.net` | 见 `SHA256SUMS_v1.1.txt` |
| `PDB_SCHEMATIC_v1.1.pdf` | 见 `SHA256SUMS_v1.1.txt` |
| `FC_SCHEMATIC_v1.1.pdf` | 见 `SHA256SUMS_v1.1.txt` |

> 哈希清单为构建后统一生成，若需逐项引用请直接读取 `SHA256SUMS_v1.1.txt`（每行：哈希、文件名、字节数）。
