# 立创商城 VL53 模块选项 v0.1

> 文档编号：HW-SRC-VL53-001  
> 版本：v0.1  
> 状态：MARKET_RESEARCH  
> 负责人：Codex  
> 更新日期：2026-12-12  
> 数据时点：2026-12-12

## 1. VL53L5CX

| 商品 | 立创货号 | 价格 | 库存 | 说明 |
| --- | --- | ---: | --- | --- |
| VL53L5CX-SATEL | C17335663 | 200.64 元 | 无货 | ST 官方评估小板，最适合外接模块 |
| VL53L5CXV0GC/1 | C3178303 | 43.98 元 | 2081 | 裸传感器，SMD 6.4×3 mm；需要自制载板、稳压和电平处理 |

链接：

- [VL53L5CX-SATEL](https://item.szlcsc.com/18464825.html)
- [VL53L5CXV0GC/1](https://item.szlcsc.com/3740241.html)

推荐：

- 外部模块首选 `VL53L5CX-SATEL`，但当前无货。
- 若自制 ToF 载板，可使用 `VL53L5CXV0GC/1`。
- 两块主 PCB 原理图先保留标准 6-pin 外接接口，不把 L5CX 裸片放到飞控板上。

## 2. VL53L1X

| 商品 | 立创货号 | 价格 | 库存 | 说明 |
| --- | --- | ---: | --- | --- |
| VL53L1X-SATEL | C5198277 | 162.76 元 | 无货 | ST 官方评估小板 |
| VL53L1X Distance Sensor | C431945 | 89.48 元 | 无货 | Waveshare 模块，3.3/5V，40–4000 mm |
| PIM373 | C17679208 | 333.60 元 | 无货 | Pimoroni，价格高 |
| VL53L1XV0DH/1 | — | — | 立创搜索无结果 | 裸片当前未检索到可用商品 |

链接：

- [VL53L1X-SATEL](https://item.szlcsc.com/5882540.html)
- [VL53L1X Distance Sensor](https://item.szlcsc.com/428385.html)
- [PIM373](https://item.szlcsc.com/18808478.html)

推荐：

- 等官方 `VL53L1X-SATEL` 或 Waveshare 模块恢复库存。
- 不建议购买 Pimoroni 高价版本。
- 当前不冻结模块料号，飞控板保留五个标准 6-pin 接口。

## 3. 通用模块接口

飞控板统一预留：

| Pin | 信号 |
| ---: | --- |
| 1 | VIN |
| 2 | GND |
| 3 | SDA |
| 4 | SCL |
| 5 | XSHUT |
| 6 | INT |

若最终模块只有 4-pin，可只连接 VIN/GND/SDA/SCL，XSHUT/INT 留测试点。

## 4. 风险

- 立创库存和价格会变化，本文件只是 2026-12-12 查询结果。
- 模块是否带稳压、电平转换和上拉，以最终购买页/原理图为准。
- 未确认前不得把模块画成裸芯片封装。

## 5. 变更记录

| 版本 | 日期 | 变更 | 负责人 |
| --- | --- | --- | --- |
| v0.1 | 2026-12-12 | 核实立创商城 VL53L5CX/L1X 商品、库存与价格 | Codex |
