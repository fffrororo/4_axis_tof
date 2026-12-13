# 问题报告 001：DRC `ATTRMATCHCODE` 需要 GUI「器件标准化」

> 文档编号：ISS-20261213-016-001
> 任务编号：TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT
> 版本：v1.0
> 状态：OPEN（需用户/Codex 处理）
> 负责人：DSH
> 更新日期：2026-12-13
> 关联计划：`dsh_ws/00_management/inbox/TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT/plan.md` §5.5、§10

## 1. 现象

`eda.sch_Drc.check(true,false,true)` 在两个工程各报 1 条 `ATTRMATCHCODE`（warn，非 error）：

| 板 | 页 | 对象 | 图元 ID |
| --- | --- | --- | --- |
| 4_axis_tof_pdb | P1 | `R2`（`HoLRS2512-3W-0.25mR-1%`，LCSC C5127850） | `1d3e73cd38dcde9f` |
| 4_axis_tof_f4_fc | P14 | `J10`（`TypeC-16PIN`，LCSC C9900016187） | `972c5f7329a03a71` |

## 2. 规则含义（编辑器自带文档）

`ISCH_DrcError` 的字段说明：

> `ATTRMATCHCODE`：器件标准化检查，元件属性与供应商编号不匹配（`warn` 级别，默认启用）；
> `primitives` 为涉及的器件，**处理方式是对相应器件执行「器件标准化」**。

## 3. DSH 已尝试且失败/无效的路径

| # | 尝试 | 结果 |
| --- | --- | --- |
| 1 | `sch_SourcePrimitiveComponent.updateAttribute({key:'Datasheet'})` | `ATTRIBUTE_KEY_NOT_FOUND`（该属性不属器件级可改键） |
| 2 | 用 `sch_SourcePrimitiveComponent.update({properties: 全表})` 改 `Datasheet` | `PARAM_INVALID`：`Symbol`/`Footprint`/`Device`/`Unique ID` 由内部维护，不允许通过 `properties` 修改 |
| 3 | 用 `doc api --search 标准化 / Standard / Normalize` 找对应接口 | 均 0 命中：CLI **没有**“器件标准化”的公开接口 |
| 4 | 比对属性，判断是否可由属性值修正（如 `Datasheet` URL 的双重转义 `%2525`、`SymbolName` 与 `Manufacturer Part` 大小写差异） | 两板共 12 个器件的 `SymbolName` 与 MPN 不同，但每板只报 1 条，规则触发条件无法从公开文档确定；**不据猜测改动器件属性** |

## 4. 判定

- 属计划 §10 所列“必须 GUI 才能完成的符号/属性操作”，DSH **停止该修复**并转问题报告。
- 不构成 error，不影响连通性与网表；两板 `error`/`fatalError` 均为 **0**。
- 该告警在 v1.1 同样存在（每板 1 条），**本任务未使其恶化**。

## 5. 需要用户/Codex 执行的操作

1. 在 GUI 打开 `4_axis_tof_pdb`，选中 P1 的 `R2`，执行右键/菜单中的 **「器件标准化」**（可能需要联网，当前运行模式为 `HALF_OFFLINE`）。
2. 在 GUI 打开 `4_axis_tof_f4_fc`，选中 P14 的 `J10`，同样执行 **「器件标准化」**。
3. 保存后重跑 `_cli/audit-*` 与 `eda.sch_Drc.check(true,false,true)`，确认 `ATTRMATCHCODE` 归零。

> 若离线模式不允许标准化，请先切换 `lceda-pro mode switch` 到可用模式（该切换是全局的，需用户决定是否联网）。

## 6. 影响

- 若长期不处理，该器件在 BOM/装配阶段可能与 LCSC 记录不一致（属性漂移），但**不影响当前原理图连通性**。
