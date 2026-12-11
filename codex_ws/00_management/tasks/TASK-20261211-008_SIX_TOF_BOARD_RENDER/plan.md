# 六向 ToF 飞控板概念渲染执行计划

> 任务编号：TASK-20261211-008_SIX_TOF_BOARD_RENDER  
> 版本：v1.0  
> 状态：DONE  
> 计划负责人：Codex  
> 创建日期：2026-12-11  
> 完成日期：2026-12-11  
> 批准依据：用户要求在飞控板上下增加 ToF，并渲染飞控板

## 1. 解释与范围

原方案已有下向 ToF。为避免重复安装下向，本任务按完整六向覆盖处理：

- M1 前向：VL53L5CX，I2C1。
- M2 后向：VL53L1X，mux CH0。
- M3 左侧：VL53L1X，mux CH1。
- M4 右侧：VL53L1X，mux CH2。
- M5 上向：VL53L1X，mux CH3。
- M6 下向：VL53L1X，mux CH4。

本任务只做架构和概念渲染，不输出最终 PCB 网表或 Gerber。

## 2. 交付物

- `codex_ws/02_architecture/FC_ARCHITECTURE_v0.3.md`
- `codex_ws/03_hardware/FC_CHIPSET_SELECTION_v0.3.md`
- `codex_ws/03_hardware/FC_BOARD_RENDER_v0.3.svg`
- `codex_ws/03_hardware/FC_BOARD_RENDER_v0.3.png`

## 3. 验收结果

| 编号 | 验收项 | 结果 |
| --- | --- | --- |
| AC-001 | 六向 ToF 定义 | PASS |
| AC-002 | F405 引脚与 mux 通道更新 | PASS |
| AC-003 | 30.5 × 30.5 mm 板级顶视图 | PASS |
| AC-004 | 等轴测概念渲染 | PASS |
| AC-005 | 未触发 DSH 或真实硬件动作 | PASS |

## 4. 说明

板图为概念布局，不代表最终布线、器件间距和 EMC 已完成。进入原理图和 PCB 前仍需冻结机架孔距、电调连接器、接收机和模块实物尺寸。

## 5. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-11 | 六向 ToF 架构和板级概念渲染 | Codex |

