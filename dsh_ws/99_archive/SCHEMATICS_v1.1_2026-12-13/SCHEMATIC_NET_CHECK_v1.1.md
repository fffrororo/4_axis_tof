# 原理图网络检查表 v1.1

> 文档编号：NET-CHK-20261212-015  
> 任务编号：TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX  
> 版本：v1.1  
> 状态：REVIEW  
> 负责人：DSH  
> 更新日期：2026-12-12  
> 关联计划：`dsh_ws/00_management/inbox/TASK-20261212-015_SCHEMATIC_MANUFACTURABILITY_FIX/plan.md` v1.0（APPROVED）  
> 上一版本：`dsh_ws/99_archive/SCHEMATICS_v1.0_2026-12-12/SCHEMATIC_NET_CHECK_v1.0.md`

## 1. 结论摘要

| 板 | 器件数 | 网络数 | 断言 | 通过 | 失败 | 与 v1.0 的电气差异 |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| 分电板 PDB | 65 | 48 | 19 | 19 | 0 | **0 项差异**（48 个网络逐网络比对，引脚集合完全一致） |
| 飞控板 FC | 125（124 + U1:2） | 92 | 50 | 50 | 0 | 仅 `3V3` / `3V3A` / `GND` 增加 U1 的 9 个电源脚，无引脚被删除 |

**关键结论：v1.0 报告中“9 个电源脚为库内隐藏引脚、无法进入网表”的结论不成立。** 真实原因是
`STM32F405RGT6` 是**多部件符号**，v1.0 只放置了 `STM32F405RGT6.1`（55 个信号脚），
未放置 `STM32F405RGT6.2`（9 个电源脚），因此这 9 个脚**从未出现在图页上**，而不是“在图页上但被网表过滤”。
v1.1 以同一器件、同一位号 `U1` 放置两个部件，网表中 U1 取得全部 64 脚。证据见 §3–§5。

## 2. 验证方法与原始产物

| 项 | 内容 |
| --- | --- |
| 网表导出 | CLI `eda.sch_Netlist.getNetlist('Protel2')`（必须先 `dmt_EditorControl.openDocument` 打开图页，否则返回空串） |
| 网表文件 | `dsh_ws/03_hardware/jlc_schematics/PDB_SCHEMATIC_v1.1.net`、`FC_SCHEMATIC_v1.1.net` |
| 解析脚本 | `_cli/parse-net.mjs`（分离 `[...]` 器件块与 `(...)` 网络块） |
| 断言脚本 | `_cli/assert-net.mjs`（输出 `_cli/evidence/assert-pdb.json`、`assert-fc.json`） |
| v1.0 基线 | `dsh_ws/99_archive/SCHEMATICS_v1.0_2026-12-12/*_SCHEMATIC_v1.0.net`（SHA256 见该目录 `SHA256SUMS.txt`） |
| 差分方法 | 逐网络比对引脚集合：v1.1 必须包含 v1.0 的全部网络与全部引脚；新增只允许 U1 的电源脚进入 `3V3`/`3V3A`/`GND` |

## 3. AC-001 / AC-002：MCU 全 64 脚与电源网络

放置方式：`U1` 的 `STM32F405RGT6.1`（信号，P1）与 `STM32F405RGT6.2`（电源，P2）同属一个位号。

| 检查 | 结果 | 证据 |
| --- | --- | --- |
| U1 总脚数 = 网表连接脚 + 显式 No-Connect | **通过** | 58 个已连接 + 6 个显式 NC（引脚 3、4、14、28、55、62）= 64，无重复、无遗漏 |
| 6 个 NC 脚与引脚表一致 | **通过** | 对应 PA0(14)、PB9(62)、PB2(28)、PB3(55)、PC14(3)、PC15(4)，与 `F4_PINMAP_v0.2` §1“空置”一致 |
| 9 个电源脚进入正确网络 | **通过** | 见下表 |
| 任一脚不同时属于两个网络 | **通过** | 断言 AC-002.2 |

| 引脚 | 名称 | 网络 | 结果 |
| ---: | --- | --- | --- |
| 1 | VBAT | 3V3 | 通过 |
| 13 | VDDA | 3V3A | 通过 |
| 19 | VDD | 3V3 | 通过 |
| 32 | VDD | 3V3 | 通过 |
| 48 | VDD | 3V3 | 通过 |
| 64 | VDD | 3V3 | 通过 |
| 12 | VSSA | GND | 通过 |
| 18 | VSS | GND | 通过 |
| 63 | VSS | GND | 通过 |

## 4. AC-003：电气功能保持

### 4.1 分电板

48 个网络逐一比对：**0 项差异**。`VBAT_RAW→VIN_F→PROT→VBAT` 链路、INA226、TPS54620 BUCK、
两路 eFuse、4×ESC 7 点、PDB→FC 8-pin 均保持不变。

### 4.2 飞控板

| 比对项 | 结果 |
| --- | --- |
| v1.0 的每个网络在 v1.1 仍存在 | 通过（92/92） |
| 无引脚被删除 | 通过 |
| 新增引脚仅限 U1 电源脚 | 通过 |
| 新增网络 | 无 |

## 5. AC-006：关键网络断言（逐项）

### 5.1 分电板（19 项全部通过）

| 断言 | 网络 → 连接器件 | 结果 |
| --- | --- | --- |
| 输入链路 | `VBAT_RAW`→J1、`VIN_F`→F1、`PROT`→R2、`VBAT`→R2 | 通过 |
| 电流检测 | `INA226_ALERT`→U1 | 通过 |
| I2C | `I2C_SDA`→J2、`I2C_SCL`→J2 | 通过 |
| 板间 | `PDB_PG`→J2、`COMP_EN`→J2 | 通过 |
| eFuse 输出 | `FC_5V`→U3+J4、`CP_5V`→U4+J3 | 通过 |
| BUCK 输出 | `5V`→L1+U3 | 通过 |
| ESC PWM | `ESC_PWM1..4`→J5+J9 / J6+J10 / J7+J11 / J8+J12 | 通过 |
| 8-pin 定义 | J2-1 GND / 2 GND / 3 I2C_SDA / 4 I2C_SCL / 5 INA226_ALERT / 6 VBAT_SENSE / 7 PDB_PG / 8 COMP_EN | 通过 |

### 5.2 飞控板（50 项全部通过）

| 断言组 | 内容 | 结果 |
| --- | --- | --- |
| I2C1 + mux | `I2C1_SCL`/`I2C1_SDA`→U1+U5、`TCA_RESET`→U1+U5 | 通过 |
| USB | `USB_DM`/`USB_DP`→U1+U9（ESD）+J10（Type-C） | 通过 |
| SWD | `SWDIO`/`SWCLK`→U1 | 通过 |
| SPI1 (IMU) | `SPI1_SCK/MISO/MOSI/NSS`→U1+U6 | 通过 |
| SPI2 (Flash) | `SPI2_SCK/MISO/MOSI`→U1+U8、`FLASH_CS`→U1+U8 | 通过 |
| UART | `USART1_TX/RX`、`USART2_TX/RX`、`UART5_TX/RX`→U1 | 通过 |
| PWM | `ESC_PWM1..4_MCU`→U1 | 通过 |
| ToF 通道 | `I2C_CH0..5` 的 SDA+SCL、`3V3_TOF0..5` 全部存在 | 通过 |
| ToF 控制 | `TOF_XSHUT_F/B/L/R/U/D` 六个网络齐全 | 通过 |
| ToF 中断 | `TOF_INT_F`→U1，其余四路 INT 走测试点（按 `F4_PINMAP_v0.2`） | 通过 |
| 复位/时钟 | `HSE_IN`/`HSE_OUT`→U1+Y1、`NRST`→U1+R1、`BOOT0`→U1+R2、`VCAP1`/`VCAP2`→U1+C4/C5 | 通过 |
| 板间信号 | `PDB_PG`、`COMP_EN`、`INA226_ALERT`、`VBAT_SENSE`→U1 | 通过 |

## 6. 复跑方法

```powershell
# 1) 重置图页（清空后按页数重建）
lceda-pro invoke --session <id> --code-file _cli/prepare-board.js --args '{"pages":10}'
# 2) 生成并执行布局捆绑（engine2 + _gen/pdb2.json 或 fc2.json）
node _cli/make-build.mjs pdb <projectId> _cli/_gen/build-pdb2.code.js
lceda-pro invoke --session <id> --code-file _cli/_gen/build-pdb2.code.js
# 3) 导出网表/PDF/PNG
lceda-pro invoke --session <id> --code-file _cli/export-board.js --args '{"prefix":"PDB","version":"v1.1","outDir":"D:/4_axis_tof_ws/dsh_ws/03_hardware/jlc_schematics"}'
# 4) 断言
node _cli/assert-net.mjs pdb PDB_SCHEMATIC_v1.1.net ../99_archive/.../PDB_SCHEMATIC_v1.0.net
```

## 7. 已知限制

1. `addNetLabel` 在少数坐标上返回 `PARAM_INVALID`（网络名冲突），但**导线本身的网络名已正确写入**，
   网表与连通性不受影响；详见执行报告“偏差”一节。PDB 最终构建的此类错误为 0。
2. 网表不含显式 No-Connect 脚（Protel2 语义），故 AC-001 以“已连接 + 显式 NC = 64”判定。
3. 本表只证明连通性与网络名；封装/料号冻结仍按 BOM 任务处理，不在本任务范围。

## 8. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v1.1 | 2026-12-12 | 基于 v1.1 网表重建；MCU 改为双部件放置并验证 64 脚 | DSH |
