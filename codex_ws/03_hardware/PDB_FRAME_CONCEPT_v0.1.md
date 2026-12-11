# 90 mm 方形分电板机架一体概念 v0.1

> 文档编号：HW-PDB-FRAME-001  
> 版本：v0.1  
> 状态：CONCEPT_PREVIEW  
> 负责人：Codex  
> 更新日期：2026-12-11

## 1. 概念

用户指定分电板与机架一体。当前概念：

- 外形：`90 × 90 mm` 圆角正方形。
- 四角：1104 电机安装区与 GF3018 桨盘净空。
- 四个 0.6 g 独立电调分布在电机附近。
- 中央：XT30、输入保护、INA226、6 A 同步 BUCK、三路 eFuse、H743 飞控接口。
- 首飞无图传。
- 后续可在板上方或侧向增加 LicheeRV Nano 级伴飞板。

本尺寸是效果图评审值，不代表结构或质量已冻结。

## 2. 预览文件

- 展示效果图：`03_hardware/jlc_preview/PDB_FRAME_RENDER_v0.1.png`
- SVG 源：`03_hardware/jlc_preview/PDB_FRAME_RENDER_v0.1.svg`
- JLC CLI 顶层截图：`03_hardware/jlc_preview/PDB_FRAME_TOP_PREVIEW_v0.2.png`
- JLC CLI 3D 截图：`03_hardware/jlc_preview/PDB_FRAME_3D_PREVIEW_v0.2.png`
- CLI 工程脚本：`03_hardware/jlc_preview/create_pdb_frame_preview.js`
- 完整绘图脚本：`03_hardware/jlc_preview/draw_full_preview.js`
- 干净顶层绘图脚本：`03_hardware/jlc_preview/draw_clean_preview.js`

嘉立创本地工程：

`D:/嘉立创EDA/file/4 AXIS TOF PDB FRAME PREVIEW 1797001623792`

## 3. JLC CLI 使用记录

客户端：`V4.1.128.eafc08c8`

实际流程：

1. `lceda-pro open` 创建可见会话。
2. CLI `invoke` 调用 `eda.dmt_Project.createProject` 创建 eprj3 工程。
3. 调用 `eda.dmt_Board.createBoard` 和 `eda.dmt_Pcb.createPcb`。
4. 使用 `pcb_PrimitivePolyline` 创建板框。
5. 使用 `pcb_PrimitiveFill`、`pcb_PrimitiveLine`、`pcb_PrimitivePad`、`pcb_PrimitiveString` 创建铜面、焊盘和丝印。
6. 使用 `openPcb3DPreview`、`PCB_3DPreview.setCamera` 和 `getCurrentRenderedAreaImage` 导出预览。

限制：

- 当前 2D/3D 自动截图对底层覆铜和顶层图元的合成显示不稳定。
- 最终展示图 `PDB_FRAME_RENDER_v0.1.png` 是按同一 90 mm 布局制作的评审渲染，不替代嘉立创工程截图。
- CLI 工程已保留，后续可继续添加真实器件封装。

## 4. 结构风险

- 90 mm FR4 一体板必须评估 1.6 mm 和 2.0 mm 两种厚度。
- 1104 电机螺钉不能直接锁在薄 FR4 上；需要使用金属衬套或局部加强。
- 四角桨盘载荷、电池绑带和落地冲击都会进入 PCB。
- 若 90 mm 一体板过重或过脆，退回“中央 PDB + 独立机臂”。
- 完整板质量暂按 25–35 g 估算，待 layout 后重新计算。

## 5. 下一步

1. DSH 独立评审一体板结构和 0.6 g 电调电流余量。
2. 确认电调控制协议和外形尺寸。
3. 冻结 90/95/100 mm 外形候选。
4. 在嘉立创工程中加入真实电调、XT30、BUCK、INA226 封装。
5. 完成板框和铜宽后再进入正式 layout。

## 6. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.1 | 2026-12-11 | 建立 90 mm 一体板概念、JLC CLI 预览和风险清单 | Codex |
