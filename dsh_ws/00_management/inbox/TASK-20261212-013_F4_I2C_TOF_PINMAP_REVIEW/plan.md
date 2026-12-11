# F405 + 六向 VL53 I2C 引脚与接口评审计划

> 任务编号：TASK-20261212-013_F4_I2C_TOF_PINMAP_REVIEW  
> 版本：v1.0  
> 状态：APPROVED  
> 计划负责人：Codex  
> 创建日期：2026-12-12  
> 批准人：用户  
> 批准依据：用户确认方案 A，要求自建 F4 飞控并预留伴飞位置、通信和电源接口

## 1. 目标

独立评审 F405 + 1×VL53L5CX + 5×VL53L1X + TCA9548A 方案的引脚、总线、电源、Flash、PX4 自定义板和伴飞预留，确认是否可进入原理图阶段。

## 2. 输入

- `codex_ws/02_architecture/FC_ARCHITECTURE_v1.0.md`
- `codex_ws/03_hardware/F4_PINMAP_v0.1.md`
- `codex_ws/03_hardware/F4_FC_BOM_v0.1_DRAFT.md`
- `codex_ws/03_hardware/VL53_I2C_SENSOR_SET_v0.1.md`
- `codex_ws/03_hardware/POWER_DISTRIBUTION_BOARD_BOM_v0.2_DRAFT.md`

## 3. 范围

- 逐脚复核 STM32F405RGT6 的 I2C、UART、SPI、USB、SWD、TIM8、ADC 和 GPIO。
- 复核 TCA9548A 地址、六路 XSHUT/INT、上拉和总线恢复。
- 复核 L5CX ULD 与 PX4 1 MB Flash 预算。
- 复核 ToF 3.3V 负载、电源开关和模块电平。
- 复核伴飞 UART/5V/EN/SYNC/RESET 预留。
- 复核 F4 飞控板与 100 mm 分电板的接口。

## 4. 非范围

- 不画最终原理图/layout。
- 不采购、不上电、不烧录、不飞行。
- 不修改 `codex_ws`。

## 5. 交付物

- `dsh_ws/03_hardware/F4_I2C_TOF_PINMAP_REVIEW_v0.1.md`
- `dsh_ws/00_management/reports/TASK-20261212-013_F4_I2C_TOF_PINMAP_REVIEW_execution-report.md`

## 6. 验收标准

| 编号 | 验收项 | 通过条件 |
| --- | --- | --- |
| AC-001 | 引脚冲突 | 逐脚检查并列出冲突 |
| AC-002 | I2C/ToF | 复核地址、mux、XSHUT/INT、电平和总线恢复 |
| AC-003 | Flash/PX4 | 评估 1 MB 是否足够并列出风险 |
| AC-004 | 伴飞预留 | 复核 5V、UART、EN、SYNC、RESET 和堆叠位置 |
| AC-005 | 分电板接口 | 复核 PDB→FC 6-pin 和 ESC 信号通路 |
| AC-006 | 安全声明 | 未采购、打板、上电或修改 codex_ws |

## 7. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-12 | 建立 F405 + VL53 I2C 评审任务 | Codex |
