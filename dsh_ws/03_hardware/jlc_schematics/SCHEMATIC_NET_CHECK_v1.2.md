# 原理图网络检查表 v1.2

> 文档编号：NET-CHK-20261213-016
> 任务编号：TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT
> 版本：v1.2
> 状态：REVIEW
> 负责人：DSH
> 更新日期：2026-12-13
> 关联计划：`dsh_ws/00_management/inbox/TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT/plan.md` v1.0（APPROVED）
> 上一版本：`dsh_ws/99_archive/SCHEMATICS_v1.1_2026-12-13/SCHEMATIC_NET_CHECK_v1.1.md`

## 1. 结论摘要

| 板 | 器件 | 网络 | 与 v1.1 差异（逐网络、逐引脚） | 断言来源 |
| --- | ---: | ---: | --- | --- |
| 分电板 PDB | 65 | 48 | **0 项**（48/48 网络引脚集合完全一致） | v1.1 的 19 条断言在本版依旧成立 |
| 飞控板 FC | 124（+U1:2 共 125 个放置实例） | 92 | **0 项**（92/92 网络引脚集合完全一致） | v1.1 的 50 条断言在本版依旧成立 |

**核心结论：v1.2 与 v1.1 在网表层面逐引脚完全相同。** 本任务从 FC P1 图面移除了 9 个
电源脚的“错位短线/多余网络名”，但**网表没有任何引脚丢失或改动**——被移除的是重复绘制
（同一 9 个脚在 P2 的 `U1:2` 上已正确绘制且入网），不是电气连接。

## 2. 验证方法与原始产物

| 项 | 内容 |
| --- | --- |
| 网表导出 | `eda.sch_Netlist.getNetlist('Protel2')`，`_cli/export-v12b.js` |
| 网表文件 | `dsh_ws/03_hardware/jlc_schematics/PDB_SCHEMATIC_v1.2.net`（53 115 B）、`FC_SCHEMATIC_v1.2.net`（104 795 B） |
| 解析脚本 | `_cli/parse-net.mjs` → `_cli/evidence/{pdb,fc}-v12-now.net.json` |
| 差分脚本 | `_cli/netdiff.mjs` → `_cli/evidence/netdiff-{pdb,fc}.json` |
| v1.1 基线 | `dsh_ws/99_archive/SCHEMATICS_v1.1_2026-12-13/*_SCHEMATIC_v1.1.net` |
| 差分口径 | 逐网络比较引脚集合：新增网络、消失网络、每网络新增/删除引脚全部单独记录 |

差分原始输出：

```text
=== PDB v1.1 -> v1.2 ===
base nets 48 -> new nets 48
base comps 65 -> new comps 65
removed nets 0 added nets 0 changed 0
pins added 0 {}
pins removed 0 {}

=== FC v1.1 -> v1.2 ===
base nets 92 -> new nets 92
base comps 124 -> new comps 124
removed nets 0 added nets 0 changed 0
pins added 0 {}
pins removed 0 {}
```

> 说明：网表中“网络块”以 `(` 开头的行计数时，FC 会出现 94 行，其中 2 行是 SS54 的封装名
> `(1N5824)DO-214`，不是网络。权威网络数一律取 `parse-net.mjs` 的结果（48 / 92）。

## 3. AC-004：U1 仍为 64 脚，9 个电源脚正确

| 检查 | 结果 | 证据 |
| --- | --- | --- |
| U1 网表连接脚数 | **58** | `fc-v12-now.net.json` |
| U1 显式 No-Connect 脚 | **6**（引脚 3、4、14、28、55、62） | 构建日志 `U1.nc`；与 `F4_PINMAP_v0.2` 空置脚一致 |
| 合计 | **64**，1–64 无重复 | 缺号集合恰为空置脚集合 |
| 任一“位号+引脚”属于两个网络 | **0** | 项目级检查（`audit-connectivity.mjs`） |

| 引脚 | 名称 | 网络 | 结果 |
| ---: | --- | --- | --- |
| 1 | VBAT | 3V3 | 通过 |
| 19 / 32 / 48 / 64 | VDD | 3V3 | 通过 |
| 13 | VDDA | 3V3A | 通过 |
| 12 | VSSA | GND | 通过 |
| 18 / 63 | VSS | GND | 通过 |

`3V3` 的 U1 引脚 = {1,19,32,48,64}；`3V3A` = {13}；`GND` = {12,18,63}——与计划 §4.1 完全一致。

## 4. AC-005：电气保持（与 v1.1 逐网络对比）

### 4.1 分电板

48 个网络全部存在且引脚集合一致：`VBAT_RAW→VIN_F→PROT→VBAT` 链路、INA226 电流检测、
TPS54620 BUCK（5V）、两路 eFuse（FC_5V / CP_5V）、4 路 ESC 的 7 点焊盘（含 12 个单引脚
电机相网络）、PDB→FC 8-pin 的 8 个信号/电源网络均未变化。

### 4.2 飞控板

92 个网络全部存在且引脚集合一致：I2C1 + TCA9548A、USB（含 ESD 与 Type-C）、SWD、SPI1/SPI2、
三路 UART、4 路 ESC PWM、六路 ToF 通道与 6 个 XSHUT、HSE、NRST、BOOT0、VCAP1/2、
板间信号（PDB_PG / COMP_EN / INA226_ALERT / VBAT_SENSE）均未变化。

v1.2 **新增网络 0 个、删除网络 0 个**，因此 v1.1 网表检查表 §5 的 19 + 50 条断言在本版继续成立。

## 5. 关键单引脚网络（DRC `SHOWDANDLING` 的真实对象）

| 板 | 数量 | 网络 → 唯一引脚 | 判定 |
| --- | ---: | --- | --- |
| PDB | 12 | `MOT1_U/V/W`、`MOT2_U/V/W`（J5/J6-5/6/7）、`MOT3_*`（J7）、`MOT4_*`（J8） | **设计意图**：ESC 电机相焊盘，外部电机线接出；单端焊盘天然只有一个引脚 |
| FC | 1 | `3V3_PG` → U2-2（TPS6282533 的 PG 输出） | **待决**：Buck 的 Power-Good 目前只到该焊盘/标签，未接 MCU GPIO 或测试点 |

两者均为**单引脚网络**（网络只有一个引脚），不是导线端点悬空。FC 的 `3V3_PG`
是本版发现的唯一电气待决项，已在执行报告 §7 与问题报告中列为动作项，未擅自改电气定义。

## 6. 复跑方法

```powershell
# 1) 分页数据（可见引脚集合 / Datasheet / 10 单位栅格）
node dsh_ws/03_hardware/jlc_schematics/_cli/paginate.mjs
# 2) 捆包 + 重置 + 重建（会话 id 由 lceda-pro open 返回，projectId 由 getCurrentProjectInfo 取得）
node dsh_ws/03_hardware/jlc_schematics/_cli/make-build.mjs fc <projectUuid> _cli/_gen/build-fc3.code.js
lceda-pro invoke --session <id> --code-file _cli/prepare-board.js --args '{"pages":18}'
lceda-pro invoke --session <id> --code-file _cli/_gen/build-fc3.code.js
# 3) 网表导出与差分
lceda-pro invoke --session <id> --code-file _cli/export-v12b.js --args '{"prefix":"FC","version":"v1.2","outDir":"..."}'
node _cli/parse-net.mjs <net> --json <json>
node _cli/netdiff.mjs <v1.1.net> <v1.2.net>
```

## 7. 已知限制

1. 网表不含显式 No-Connect 脚（Protel2 语义），故 AC-004 以“已连接 58 + 显式 NC 6 = 64”判定。
2. 本表只证明连通性与网络名；封装/料号冻结仍属 BOM 任务，见 `DATASHEET_INDEX_v1.2.md` §3。
3. 单引脚网络的取舍属电气设计决策，DSH 不改定义。

## 8. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.2 | 2026-12-13 | 基于 v1.2 网表重建；与 v1.1 逐网络 0 差异；U1 仍 64 脚 | DSH |
