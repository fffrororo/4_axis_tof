# 一体分电板与 0.6 g 电调评审结论

> 文档编号：REV-20261211-012  
> 任务编号：TASK-20261211-012_PDB_FRAME_ESC_REVIEW  
> 版本：v1.0  
> 状态：PASS_WITH_ACTIONS  
> 评审人：Codex  
> 更新日期：2026-12-11

## 1. 结论

接受 DSH 的独立评审。0.6 g 电调方向可继续，但当前 90 mm + GF3018 不能进入真实封装。

本轮已修正为：

- 100 × 100 mm 候选外形。
- 电机中心 ±40 mm，相邻桨尖间隙约 3.8 mm。
- v0.2 等比效果图。
- 电调热依赖桨下洗，必须实测。
- 一体板必须开槽、使用法兰衬套并做结构样件。
- Stage 1 质量基线 161.6–167.6 g。
- Stage 2 当前不成立，后续增加伴飞板前必须重新设计动力/质量。

## 2. 已采纳阻塞

| 编号 | 处理 |
| --- | --- |
| B-01 桨盘重叠 | 90 mm 改 100 mm 候选，并生成 v0.2 等比图 |
| B-02 板质量低估 | 90 mm 质量重建，100 mm 设 50 g 目标/56 g 上限并要求开槽 |
| B-03 电调热 | 记录 0.38–0.84 W 估算和桨下洗需求，加入恒流测温门 |
| B-04 文档口径冲突 | v0.2 概念、v0.9 架构、v0.6 质量预算统一为 100 mm |
| B-05 ESC 信号缺失 | 架构明确 4 路信号、地和串阻 |
| B-06 衬套不可嵌入 | 改通孔法兰衬套/上下分散板，禁止压装嵌套假设 |

## 3. 仍未关闭

1. 电调协议、尺寸、焊盘和商品链接。
2. 100 mm 开槽后的实际板质量。
3. 1.6/2.0 mm 板厚与结构样件。
4. 0.6 g 电调 2S 满油温热。
5. 四路 ESC 信号接入点。
6. H743 堆叠孔与 PDB→FC 1.25 mm 接口。
7. Stage 2 的后续动力方案。

## 4. 证据

- `dsh_ws/03_hardware/PDB_FRAME_ESC_REVIEW_v0.1.md`
- `dsh_ws/00_management/reports/TASK-20261211-012_PDB_FRAME_ESC_REVIEW_execution-report.md`
- `codex_ws/03_hardware/jlc_preview/PDB_FRAME_RENDER_v0.2.png`
- `codex_ws/03_hardware/PDB_FRAME_CONCEPT_v0.2.md`
- `codex_ws/02_architecture/FC_ARCHITECTURE_v0.9.md`
- `codex_ws/03_hardware/SYSTEM_MASS_BUDGET_v0.6.md`

## 5. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-11 | 完成一体板、电调与CLI效果图评审，生成100 mm修正版 | Codex |
