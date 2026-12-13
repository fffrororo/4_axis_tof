# 原理图全页连接审计 v1.2

> 文档编号：CONN-AUD-20261213-016  
> 任务编号：TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT  
> 版本：v1.2  
> 状态：REVIEW  
> 负责人：DSH  
> 更新日期：2026-12-13  
> 依据：批准计划 §5（导线端点、不同网络交叉、引脚覆盖、标签与 NC、DRC）

## 1. 结论

| 板 | 页数 | 元件 | 网络 | 导线组 | 引脚 | error 级 | warn 级 | DRC error | DRC warning |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 分电板 PDB | 10 | 65 | 48 | 183 | 201 | 0 | 0 | 0 | 13 |
| 飞控板 FC | 18 | 125 | 92 | 401 | 525 | 0 | 0 | 0 | 2 |

审计口径：

- **error 级**表示计划 §5 的硬性禁止项（悬空导线、不同网络共点/共线、引脚未覆盖、不可见子部件引脚被布线、标签脱离导线等）。
- **warn 级**表示需要人工判断但不构成错误的问题（单引脚网络、网络名与导线组名不一致等）。
- DRC 由 `eda.sch_Drc.check(true,false,true)` 在图页稳定后执行，warning 逐项在 §5 列出对象。

## 2.1 分电板 PDB：逐页结果

| 页 | 元件 | 导线组 | 网络标签 | 网络符号 | 引脚几何 | 审计发现 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| P1 | 13 | 37 | 37 | 0 | 37 | 0 |
| P2 | 1 | 1 | 1 | 0 | 1 | 0 |
| P3 | 13 | 39 | 39 | 0 | 39 | 0 |
| P4 | 3 | 4 | 4 | 0 | 4 | 0 |
| P5 | 8 | 28 | 28 | 0 | 30 | 0 |
| P6 | 1 | 2 | 2 | 0 | 2 | 0 |
| P7 | 8 | 26 | 26 | 0 | 34 | 0 |
| P8 | 6 | 6 | 6 | 0 | 6 | 0 |
| P9 | 6 | 20 | 20 | 0 | 24 | 0 |
| P10 | 6 | 20 | 20 | 0 | 24 | 0 |

合计 10 页、183 个导线组、201 个引脚几何。

**本板全部图页：0 条 error、0 条 warn。**

## 2.2 飞控板 FC：逐页结果

| 页 | 元件 | 导线组 | 网络标签 | 网络符号 | 引脚几何 | 审计发现 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| P1 | 1 | 49 | 49 | 0 | 64 | 0 |
| P2 | 9 | 25 | 25 | 0 | 80 | 0 |
| P3 | 10 | 24 | 24 | 0 | 26 | 0 |
| P4 | 1 | 4 | 4 | 0 | 6 | 0 |
| P5 | 11 | 25 | 25 | 0 | 27 | 0 |
| P6 | 8 | 21 | 21 | 0 | 22 | 0 |
| P7 | 13 | 25 | 25 | 0 | 25 | 0 |
| P8 | 8 | 38 | 38 | 0 | 46 | 0 |
| P9 | 3 | 3 | 3 | 0 | 3 | 0 |
| P10 | 7 | 21 | 21 | 0 | 25 | 0 |
| P11 | 8 | 22 | 22 | 0 | 26 | 0 |
| P12 | 8 | 22 | 22 | 0 | 26 | 0 |
| P13 | 6 | 25 | 25 | 0 | 32 | 0 |
| P14 | 8 | 36 | 36 | 0 | 38 | 0 |
| P15 | 1 | 2 | 2 | 0 | 2 | 0 |
| P16 | 3 | 15 | 15 | 0 | 22 | 0 |
| P17 | 13 | 28 | 28 | 0 | 38 | 0 |
| P18 | 7 | 16 | 16 | 0 | 17 | 0 |

合计 18 页、401 个导线组、525 个引脚几何。

**本板全部图页：0 条 error、0 条 warn。**

## 3. 项目级检查（跨页）

| 板 | 网络数 | 单引脚网络 | 一位号+引脚属多网络 | NC 标记总数 | NC `yes` 文本仍可见 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 分电板 PDB | 48 | 12 | 0 | 18 | 0 |
| 飞控板 FC | 92 | 1 | 0 | 60 | 0 |

### 3.1 单引脚网络（DRC `SHOWDANDLING` 的实际对象）

- **分电板 PDB**：12 个
  - `MOT1_U` → J5-5
  - `MOT1_V` → J5-6
  - `MOT1_W` → J5-7
  - `MOT2_U` → J6-5
  - `MOT2_V` → J6-6
  - `MOT2_W` → J6-7
  - `MOT3_U` → J7-5
  - `MOT3_V` → J7-6
  - `MOT3_W` → J7-7
  - `MOT4_U` → J8-5
  - `MOT4_V` → J8-6
  - `MOT4_W` → J8-7
- **飞控板 FC**：1 个
  - `3V3_PG` → U2-2

单引脚网络是“该网络只有一个引脚”，等价于 DRC 的 `SHOWDANDLING`（悬空网络），**不是**导线端点悬空。

## 4. 逐条对应计划 §5 的检查项

| 计划条目 | 检查方法 | 结果 |
| --- | --- | --- |
| §5.1 导线端点 | 每个 WIRE 组解析为线段集合；每个只出现 1 次的端点必须落在引脚、网络符号或本组网络标签锚点上 | 通过（0 条 `WIRE-DANGLING-END` / `WIRE-NO-PIN-ATTACH` / `WIRE-NO-NET`） |
| §5.2 不同网络交叉 | 端点集合按坐标求交，同点出现 ≥2 个不同网络即报错；不同网络的水平/垂直线段做共线重叠长度计算；线段中点若落在别的引脚或其他网络端点上亦报错 | 通过（0 条 `CROSSNET-SHARED-ENDPOINT` / `COLLINEAR-OVERLAP` / `PIN-ON-SEGMENT-MIDSECTION`） |
| §5.3 引脚覆盖 | 用构建清单（可见引脚集合、已布线引脚、显式 NC 引脚）与页面几何逐脚比对 | 通过（0 条 `PIN-UNCOVERED` / `INVISIBLE-PIN-WIRED` / `PIN-NC-BUT-WIRED` / `PIN-MULTINET`） |
| §5.4 标签与 NC | 网络标签必须有 `parentId` 且锚点落在其导线组上、文本与导线组网络名一致；NC `yes` 文本在源码层核对为不可见 | 通过（0 条 `LABEL-FLOATING` / `LABEL-OFF-WIRE`；NC 可见数见 §3） |
| §5.5 DRC | `sch_Drc.check(true,false,true)` + 违反项 primitiveId 反查页/对象 | error 0；warning 逐项见 §5 |

## 5. DRC 逐项（对象 + 动作）

### 分电板 PDB

总计 13 条，其中 error/fatalError 0 条。

| 规则 | 级别 | 页面 | 对象 | 解释与动作 |
| --- | --- | --- | --- | --- |
| SHOWDANDLING | warn | P9 | $9N5 (Wire MOT1_U) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P9 | $9N6 (Wire MOT1_V) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P9 | $9N7 (Wire MOT1_W) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P9 | $9N12 (Wire MOT2_U) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P9 | $9N13 (Wire MOT2_V) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P9 | $9N14 (Wire MOT2_W) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P10 | $10N5 (Wire MOT3_U) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P10 | $10N6 (Wire MOT3_V) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P10 | $10N7 (Wire MOT3_W) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P10 | $10N12 (Wire MOT4_U) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P10 | $10N13 (Wire MOT4_V) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| SHOWDANDLING | warn | P10 | $10N14 (Wire MOT4_W) | 单引脚网络 = ESC 电机相焊盘（J5–J8 的 5/6/7 脚），外部电机线接出点，属设计意图；若要 DRC 归零须为其定义测试点/网络类 |
| ATTRMATCHCODE | warn | P1 | R2($1I7) (Component R2) | 器件标准化检查（属性与供应商编号不匹配）；只能 GUI 执行「器件标准化」，见 issue-001 |

### 飞控板 FC

总计 2 条，其中 error/fatalError 0 条。

| 规则 | 级别 | 页面 | 对象 | 解释与动作 |
| --- | --- | --- | --- | --- |
| SHOWDANDLING | warn | P5 | $5N10 (Wire 3V3_PG) | 单引脚网络 `3V3_PG` 只有 U2-2 一个引脚；去向需电气决策，见 issue-002（不擅自改电气定义） |
| ATTRMATCHCODE | warn | P14 | J10($14I4) (Component J10) | 器件标准化检查（属性与供应商编号不匹配）；只能 GUI 执行「器件标准化」，见 issue-001 |

## 6. 复跑

```powershell
# 1) 生成 v1.2 分页数据（含 visiblePins / Datasheet / 栅格对齐）
node dsh_ws/03_hardware/jlc_schematics/_cli/paginate.mjs
# 2) 捆包并重建（会话 id 由 lceda-pro open 返回）
node dsh_ws/03_hardware/jlc_schematics/_cli/make-build.mjs fc <projectUuid> _cli/_gen/build-fc3.code.js
lceda-pro invoke --session <id> --code-file _cli/prepare-board.js --args '{"pages":18}'
lceda-pro invoke --session <id> --code-file _cli/_gen/build-fc3.code.js
# 3) 连接审计
node dsh_ws/03_hardware/jlc_schematics/_cli/make-audit.mjs fc _cli/_gen/audit-fc.code.js
lceda-pro invoke --session <id> --code-file _cli/_gen/audit-fc.code.js --args '{"outPath":".../audit-fc3.json"}'
# 4) 汇总报告
node dsh_ws/03_hardware/jlc_schematics/_cli/audit-connectivity.mjs
```
