# 方形分电板 + H743 可升级飞控架构 v0.7

> 文档编号：ARCH-FC-005  
> 版本：v0.7  
> 状态：PROPOSED / PRE_SCHEMATIC  
> 负责人：Codex  
> 更新日期：2026-12-11  
> 前一版本：`FC_ARCHITECTURE_v0.6.md`  
> 评审依据：`dsh_ws/03_hardware/PDB_STAGED_ARCH_REVIEW_v0.1.md`

## 1. 冻结与修订

已冻结：

- GF3018 两叶桨。
- 首飞无数字图传。
- 方形分电板统一提供电调动力、飞控 5V、ToF 5V 和可选伴飞 5V。
- H743 先独立运行，算力不足再增加 LicheeRV Nano 级伴飞板。

v0.7 根据独立评审修正：

- 分电板改为 `60–62 mm` 中央底板候选，不承担四根机臂和电机的主承力。
- 5V buck 改为 6 A 级同步整流候选，不再使用需外部续流二极管且热余量不足的 TPS54560 方案。
- 飞控、ToF、伴飞改为三路独立可调限流。
- 增加电池输入保险、受保护侧 TVS、VBAT_SENSE 和 USB/PDB ORing。
- 增加 Stage 1 必须冻结的 ToF 5V 焊桥、伴飞 EN、同步/复位和机械堆叠。

## 2. 电源拓扑

```text
2S XT30
  -> 25A 输入保险
  -> 20A 级反接保护
  -> 受保护侧 TVS
  -> 0.25 mOhm Kelvin 分流
  -> 2S BUS
       -> 4 x ESC pads
       -> TPS54620 5V/6A synchronous buck
            -> EFUSE_FC 1.5A -> FC 5V
            -> EFUSE_TOF 1.5A -> ToF 5V
            -> EFUSE_CP 2.5A -> companion 5V

INA226 + local 3.3V LDO
  -> I2C / ALERT / VBAT_SENSE -> H743
```

保护顺序：

1. F1 必须先于反接器件和 TVS。
2. TVS 必须位于反接保护之后。
3. 分流位于 TVS 之后的负载侧。
4. INA226 的本地 LDO 从 buck 后的 5V 取电，禁止直接接 2S。
5. INA226 VBUS 取自分流器负载侧。

## 3. 分电板接口

### 3.1 板和机械

| 项目 | 目标 |
| --- | --- |
| 外形 | 60–62 mm 正方形中央底板候选 |
| 厚度 | 1.6 mm，不承担机臂主承力 |
| 铜厚 | 外层 2 oz |
| 层数 | 2 层，底层完整回流 |
| 完整质量 | 含保险目标 20.8–22.3 g，硬上限 25 g |
| 安装 | M2 + 尼龙/TPU 垫，机臂独立承力 |

70 mm / 2.0 mm 承力板按评审估算约 28 g，不采用。若机架孔位强制 70 mm，必须重新做结构、铜排和控重设计。

### 3.2 ESC 输出

同时预留两种装配方式：

- 4 × 2-pad 独立电调直接焊盘。
- 1 对主 2-pad 4 合 1 电调入口，四路独立焊盘可通过焊桥并联。

具体采用哪一种由现有电调称重决定。PCB 不因这个选择重新拉铜排。

### 3.3 5V 输出

| 支路 | 默认限流 | 峰值预算 | 用途 |
| --- | ---: | ---: | --- |
| FC 5V | 1.5 A | 1.0 A | H743、IMU、Baro、RX、USB ORing |
| ToF 5V | 1.5 A | 1.2 A | 6 × TOFSense-M |
| Companion 5V | 2.5 A | 2.0–2.5 A | LicheeRV Nano |

三路采用带 ILIM 的 eFuse/load switch，不能再用无可编程限流的普通负载开关冒充限流。候选为 `TPS25947` 级器件，具体料号、封装和 ILIM 电阻待手册冻结。

Companion EN 由 FC GPIO 控制。Stage 1 不安装伴飞板时，该支路仍完整贴装并保留测试点。

### 3.4 5V buck

候选：`TPS54620RHLR`，4.5–17 V 输入、6 A、同步整流、可调输出，QFN 封装。

替代候选必须同时满足：

- 2S 输入，至少 15 V 瞬态耐受。
- 5 V 输出现场温度下可持续 4.5 A。
- 同步整流或等效低损耗。
- 手焊/嘉立创贴装可接受。

BUCK 外围必须列出并计算：

- 反馈分压。
- 补偿网络。
- 自举电容。
- 输入/输出电容。
- 饱和电流不低于 8 A 的电感。
- 热焊盘、过孔和铜面积。

## 4. 分电板到飞控接口

建议 6-pin 锁定 JST-GH，线束电容控制在 150 pF 内：

| Pin | 信号 | 说明 |
| ---: | --- | --- |
| 1 | GND | 信号回流 |
| 2 | SDA | 3.3 V，PDB 本地 2.2 kΩ 上拉 |
| 3 | SCL | 3.3 V，PDB 本地 2.2 kΩ 上拉 |
| 4 | ALERT | INA226 开漏 |
| 5 | VBAT_SENSE | 150 kΩ/10 kΩ 分压，8.4 V -> 0.525 V |
| 6 | PDB_PG | 5V 电源良好或预留 |

信号线增加 ESD。PDB 未上电时不得通过 I2C 线向 INA226 反灌；飞控端应使用电源检测和总线隔离/非致命探测策略。

## 5. 飞控板职责

飞控板只接收 FC 5V，不再承载 2S 动力母线：

```text
PDB FC_5V ----> USB/PDB power mux ----> 5V_FC
USB VBUS -----/

5V_FC -> TPS6282533 3.3V/2A -> H743 / Flash / digital
       -> TPS7A2033 3.3V/300mA -> IMU / Baro
       -> TOF_5V solder bridge input
```

USB/PDB 自动切换建议使用带优先级的 power mux 或理想二极管 ORing。插 USB 时不得反灌 PDB；PDB 故障时 USB 可支持台架调试，但不得在飞行中依赖 USB。

## 6. ToF 电源焊桥

飞控提供 `TOF_5V_SEL` 焊桥：

- `FC`：Stage 1 使用飞控 5V 支路向六路 ToF 供电。
- `CP`：Stage 2 改由伴飞载板/PDB ToF 支路供电。

六路 ToF 数据仍由 UART 连接。Stage 2 可以把六路线束移动到伴飞板，但无需改分电板。

## 7. 分阶段升级

### Stage 1

- H743 直接接六路 ToF UART。
- 基础避障、限速、失效保护。
- 伴飞 5V、UART、EN、SYNC、RESET 已贴装/预留。
- ToF 5V 焊桥位于 `FC`。

### Stage 2

- 增加 LicheeRV Nano 载板，从 Companion 5V 取电。
- 六路 ToF 数据移到伴飞板。
- ToF 5V 焊桥改到 `CP`，或直接由伴飞载板分配。
- PX4 与伴飞板使用 uXRCE-DDS。
- 伴飞板失联时回落到本地避障或悬停/降落。

## 8. 原理图前必须关闭

1. 分电板实际 `60–62 mm` 板框和四孔位置。
2. `TPS54620RHLR` 或替代同步 buck 的手册、热和 JLC 封装。
3. 20 A 反接保护器件及耗散。
4. 25 A 输入保险的封装、压降和更换方式。
5. 三路 eFuse 的型号、封装、ILIM 电阻和 EN。
6. INA226 地址、料号、校准与 PX4 驱动。
7. I2C 反灌隔离器件。
8. ToF 5V 焊桥和六路 UART 分配。
9. 两块板堆叠、USB-C 可达和气压计通气。
10. 分电板功率 QFN/DFN 的装配路线。TPS54620、eFuse 和反接保护含热焊盘，建议嘉立创只贴这几颗功率器件，其他连接器自行焊接。

## 9. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.7 | 2026-12-11 | 吸收 DSH 分电板评审：60–62 mm、6A 同步 buck、三路限流、保险/TVS/ORing、VBAT_SENSE 和焊桥预留 | Codex |
