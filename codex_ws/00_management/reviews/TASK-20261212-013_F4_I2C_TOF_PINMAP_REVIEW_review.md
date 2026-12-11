# F405 + 六向 VL53 I2C 引脚评审结论

> 文档编号：REV-20261212-013  
> 任务编号：TASK-20261212-013_F4_I2C_TOF_PINMAP_REVIEW  
> 版本：v1.0  
> 状态：PASS_WITH_ACTIONS  
> 评审人：Codex  
> 更新日期：2026-12-12

## 1. 结论

接受 DSH 的独立评审。I2C 拓扑成立，22 项复用功能和地址规划通过，但 v0.1 接口不能直接冻结。

已采纳修订：

- L1X INT 改为测试点，L5CX INT 改到 PB4。
- PB2/PB3 空置。
- 增加 DEBUG、INA226 ALERT、PDB_PG、COMP_EN。
- PDB→FC 升为 8-pin。
- PDB 删除 ToF5V 支路。
- 伴飞 5V 改独立电源。
- FC 1.5 kΩ 上拉，PDB 上拉 DNP。
- ToF 六路 PPTC/限流。
- VBAT_SENSE 改 75 kΩ/10 kΩ。
- PX4 链接预算作为硬门。

## 2. 已关闭

- 地址冲突、AF 复用、EXTI 冲突。
- I2C 带宽。
- 3.3V 电源总量。
- UART5/PD2、PB11 TIM2_CH4。
- 伴飞 UART/EN/RESET/SYNC 落点。

## 3. 仍未关闭

1. PX4 1 MB 实际链接尺寸。
2. VL53 模块 IOVDD、XSHUT/INT 和上拉阻值。
3. TCA9548A 在 PX4 中的驱动/锁实现。
4. 每路 ToF 保护器件最终选型。
5. 0.6 g 电调协议和热。
6. 100 mm 开槽板质量。

## 4. 证据

- `dsh_ws/03_hardware/F4_I2C_TOF_PINMAP_REVIEW_v0.1.md`
- `dsh_ws/00_management/reports/TASK-20261212-013_F4_I2C_TOF_PINMAP_REVIEW_execution-report.md`
- `codex_ws/03_hardware/F4_PINMAP_v0.2.md`
- `codex_ws/03_hardware/F4_FC_BOM_v0.2_DRAFT.md`
- `codex_ws/03_hardware/POWER_DISTRIBUTION_BOARD_BOM_v0.3_DRAFT.md`
- `codex_ws/02_architecture/FC_ARCHITECTURE_v1.1.md`

## 5. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.0 | 2026-12-12 | 完成 F405 + VL53 I2C 评审和接口修订 | Codex |
