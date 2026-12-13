# 器件 Datasheet / 参考资料追溯索引 v1.2

> 文档编号：DS-IDX-20261213-016  
> 任务编号：TASK-20261213-016_SCHEMATIC_CONNECTIVITY_DATASHEET_AUDIT  
> 版本：v1.2  
> 状态：REVIEW  
> 负责人：DSH  
> 更新日期：2026-12-13  
> 依据：批准计划 §6（全部器件必须有追溯条目）

## 1. 状态定义与统计

| 状态 | 含义 | 条目数 |
| --- | --- | ---: |
| EXACT | 该精确厂商型号有可复核的 Datasheet（厂商原厂 PDF 或供应商库链接） | 53 |
| FAMILY_REFERENCE | 仅能识别到厂商系列，未取得可复核直链；**仅供原理图参考**，不得当作精确 MPN 依据 | 39 |
| TBD_BOM_FREEZE | 尚未冻结具体料号，BOM 冻结时必须替换并补 Datasheet | 100 |
| **合计** | | **192** |

URL 复核方式（2026-12-13）：对计划 §6.2 的芯片逐一发起 HTTP 请求，要求 `200` 且响应体以 `%PDF` 开头；
供应商库链接指嘉立创系统库为对应 LCSC 料号自带的 Datasheet 字段。未能复核的条目一律留空并标 `FAMILY_REFERENCE`/`TBD_BOM_FREEZE`，未编造链接。

## 2. 逐位号清单

### 2.1 分电板 PDB

| RefDes | 类别 | Value / 型号 | 页 | 厂商 | 厂商型号/系列 | LCSC | Datasheet | 状态 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| J1 | 连接器 | XT30PW-M36 | P1 | — | XT30PW-M36 | C9900222726 | — | FAMILY_REFERENCE | Amass XT30 系列；供应商仅提供产品页无 PDF -> 动作项 A-4 |
| F1 | 其他 | FUSE | P1 | — | FUSE | C9900021114 | — | TBD_BOM_FREEZE | 25A 保险未冻结（PDB P1 注记）；不得据此下单 |
| Q1 | 芯片/保护器件 | AO4407 | P1 | KEXIN(科信) | AO4407 | C382328 | [链接](https://item.szlcsc.com/datasheet/AO4407/355266.html) | EXACT | 系统库 LCSC 数据手册链接；Q1 为 TBD 占位符号，不代表已冻结 |
| R1 | 阻容（通用占位） | R0603 | P1 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| D1 | 芯片/保护器件 | SMBJ12A | P1 | JJW(捷捷微) | SMBJ12A | C356757 | [链接](https://item.szlcsc.com/datasheet/SMBJ12A/331852.html) | EXACT | 系统库 LCSC 数据手册链接 |
| R2 | 其他 | HoLRS2512-3W-0.25mR-1% | P1 | Milliohm(毫欧) | HoLRS2512-3W-0.25mR-1% | C5127850 | [链接](https://item.szlcsc.com/datasheet/HoLRS2512-3W-0.25mR-1%2525/5730000.html) | EXACT | 系统库 LCSC 数据手册链接 |
| U1 | 芯片/保护器件 | INA226AIDGSR | P1 | TI(德州仪器) | INA226AIDGSR | C49851 | [链接](https://www.ti.com/lit/ds/symlink/ina226.pdf) | EXACT | TI 原厂 datasheet |
| R3 | 阻容（通用占位） | R0603 | P1 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R4 | 阻容（通用占位） | R0603 | P1 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C1 | 阻容（通用占位） | C0603 | P1 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| TP1 | 机电/测试点 | TP-红色测试点 | P1 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP2 | 机电/测试点 | TP-红色测试点 | P1 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP3 | 机电/测试点 | TP-红色测试点 | P1 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP7 | 机电/测试点 | TP-红色测试点 | P2 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| U2 | 芯片/保护器件 | TPS54620RHLR | P3 | TI(德州仪器) | TPS54620RHLR | C263274 | [链接](https://www.ti.com/lit/ds/symlink/tps54620.pdf) | EXACT | TI 原厂 datasheet |
| L1 | 电感（通用占位） | 2.2uH | P3 | — | 2.2uH | C9900023765 | — | TBD_BOM_FREEZE | BUCK 电感占位；按 6A 饱和电流与封装复核后替换 |
| C2 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C3 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C4 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C7 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C5 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C6 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| R9 | 阻容（通用占位） | R0603 | P3 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R10 | 阻容（通用占位） | R0603 | P3 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R11 | 阻容（通用占位） | R0603 | P3 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R12 | 阻容（通用占位） | R0603 | P3 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C8 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C9 | 阻容（通用占位） | C0603 | P4 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| TP8 | 机电/测试点 | TP-红色测试点 | P4 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP11 | 机电/测试点 | TP-红色测试点 | P4 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| U3 | 芯片/保护器件 | TPS259540DSGR | P5 | TI(德州仪器) | TPS259540DSGR | C2155771 | [链接](https://www.ti.com/lit/ds/symlink/tps2595.pdf) | EXACT | TI TPS2595xx 家族 datasheet 覆盖 TPS259540 |
| R13 | 阻容（通用占位） | R0603 | P5 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C10 | 阻容（通用占位） | C0603 | P5 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C11 | 阻容（通用占位） | C0603 | P5 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| U4 | 芯片/保护器件 | TPS259540DSGR | P5 | TI(德州仪器) | TPS259540DSGR | C2155771 | [链接](https://www.ti.com/lit/ds/symlink/tps2595.pdf) | EXACT | TI TPS2595xx 家族 datasheet 覆盖 TPS259540 |
| R14 | 阻容（通用占位） | R0603 | P5 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C12 | 阻容（通用占位） | C0603 | P5 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C13 | 阻容（通用占位） | C0603 | P5 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| R15 | 阻容（通用占位） | R0603 | P6 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| J2 | 连接器 | HX-1.25-8AWB | P7 | hanxia(韩下) | HX-1.25-8AWB | C52016412 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-8AWB/54760457.html) | EXACT | 系统库 LCSC 数据手册链接 |
| J3 | 连接器 | XT30PW-M36 | P7 | — | XT30PW-M36 | C9900222726 | — | FAMILY_REFERENCE | Amass XT30 系列；供应商仅提供产品页无 PDF -> 动作项 A-4 |
| J4 | 连接器 | HX-1.25-2AWB | P7 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| R5 | 阻容（通用占位） | R0603 | P7 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R6 | 阻容（通用占位） | R0603 | P7 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| D2 | 芯片/保护器件 | TPD4E05U06DQAR_C125795 | P7 | — | TPD4E05U06DQAR | C125795 | [链接](https://www.ti.com/lit/ds/symlink/tpd4e05u06.pdf) | EXACT | TI 原厂 datasheet |
| R7 | 阻容（通用占位） | R0603 | P7 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R8 | 阻容（通用占位） | R0603 | P7 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| TP4 | 机电/测试点 | TP-红色测试点 | P8 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP5 | 机电/测试点 | TP-红色测试点 | P8 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP6 | 机电/测试点 | TP-红色测试点 | P8 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP9 | 机电/测试点 | TP-红色测试点 | P8 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP10 | 机电/测试点 | TP-红色测试点 | P8 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP12 | 机电/测试点 | TP-红色测试点 | P8 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| J5 | 连接器 | PZ2.54-1X7P-ZW | P9 | — | PZ2.54-1X7P-ZW | C2838018 | [链接](https://atta.szlcsc.com/upload/public/pdf/source/20181121/C2334_B051029C4931EB562F9DCCAAD18AC88A.pdf) | EXACT | 系统库 LCSC 数据手册链接 |
| J6 | 连接器 | PZ2.54-1X7P-ZW | P9 | — | PZ2.54-1X7P-ZW | C2838018 | [链接](https://atta.szlcsc.com/upload/public/pdf/source/20181121/C2334_B051029C4931EB562F9DCCAAD18AC88A.pdf) | EXACT | 系统库 LCSC 数据手册链接 |
| J9 | 连接器 | HX-1.25-2AWB | P9 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| J10 | 连接器 | HX-1.25-2AWB | P9 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| TP13 | 机电/测试点 | TP-红色测试点 | P9 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP14 | 机电/测试点 | TP-红色测试点 | P9 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| J7 | 连接器 | PZ2.54-1X7P-ZW | P10 | — | PZ2.54-1X7P-ZW | C2838018 | [链接](https://atta.szlcsc.com/upload/public/pdf/source/20181121/C2334_B051029C4931EB562F9DCCAAD18AC88A.pdf) | EXACT | 系统库 LCSC 数据手册链接 |
| J8 | 连接器 | PZ2.54-1X7P-ZW | P10 | — | PZ2.54-1X7P-ZW | C2838018 | [链接](https://atta.szlcsc.com/upload/public/pdf/source/20181121/C2334_B051029C4931EB562F9DCCAAD18AC88A.pdf) | EXACT | 系统库 LCSC 数据手册链接 |
| J11 | 连接器 | HX-1.25-2AWB | P10 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| J12 | 连接器 | HX-1.25-2AWB | P10 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| TP15 | 机电/测试点 | TP-红色测试点 | P10 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP16 | 机电/测试点 | TP-红色测试点 | P10 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |

### 2.2 飞控板 FC

| RefDes | 类别 | Value / 型号 | 页 | 厂商 | 厂商型号/系列 | LCSC | Datasheet | 状态 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| U1 | 芯片/保护器件 | STM32F405RGT6 | P1 | ST(意法半导体) | STM32F405RGT6 | C15742 | [链接](https://www.st.com/resource/en/datasheet/stm32f405rg.pdf) | EXACT | ST 原厂 DS8626（替代系统库的 LCSC 跳转链接） |
| U1:2 | 芯片/保护器件 | STM32F405RGT6 | P2 | ST(意法半导体) | STM32F405RGT6 | C15742 | [链接](https://www.st.com/resource/en/datasheet/stm32f405rg.pdf) | EXACT | ST 原厂 DS8626（替代系统库的 LCSC 跳转链接） |
| C6 | 阻容（通用占位） | C0603 | P2 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C7 | 阻容（通用占位） | C0603 | P2 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C8 | 阻容（通用占位） | C0603 | P2 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C9 | 阻容（通用占位） | C0603 | P2 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C10 | 阻容（通用占位） | C0603 | P2 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C11 | 阻容（通用占位） | C0603 | P2 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C12 | 阻容（通用占位） | C0603 | P2 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C13 | 阻容（通用占位） | C0603 | P2 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| Y1 | 其他 | 8MHz5032(2p)18pF±20ppm | P3 | — | 8MHz5032(2p)18pF±20ppm | C9900016364 | — | FAMILY_REFERENCE | 无 MPN，仅外形/参数描述；按 5032 两脚晶振系列参考 -> 动作项 A-5 |
| C1 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C2 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| R1 | 阻容（通用占位） | R0603 | P3 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C3 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| SW1 | 机电/测试点 | BUTTON6*6*4.3 | P3 | — | BUTTON6*6*4.3 | C9900014829 | — | FAMILY_REFERENCE | 6×6×4.3 轻触开关系列 |
| R2 | 阻容（通用占位） | R0603 | P3 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| JP1 | 连接器 | HX-1.25-2AWB | P3 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| C4 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C5 | 阻容（通用占位） | C0603 | P3 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| J1 | 连接器 | HX-1.25-4ALB | P4 | hanxia(韩下) | HX-1.25-4ALB | C52016401 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-4ALB/54760446.html) | EXACT | 系统库 LCSC 数据手册链接 |
| J2 | 连接器 | HX-1.25-2AWB | P5 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| D1 | 芯片/保护器件 | SS54 | P5 | — | SS54 | C9900023219 | — | FAMILY_REFERENCE | SS54 肖特基系列（5A/40V） |
| D2 | 芯片/保护器件 | SS54 | P5 | — | SS54 | C9900023219 | — | FAMILY_REFERENCE | SS54 肖特基系列（5A/40V） |
| C14 | 阻容（通用占位） | C0603 | P5 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| U2 | 芯片/保护器件 | TPS6282533DMQR | P5 | TI(德州仪器) | TPS6282533DMQR | C3189971 | [链接](https://www.ti.com/lit/ds/symlink/tps62825.pdf) | EXACT | TI TPS62825x 家族 datasheet 覆盖 TPS6282533 |
| L1 | 电感（通用占位） | 1uH | P5 | — | 1uH | C9900002839 | — | TBD_BOM_FREEZE | 3V3 BUCK 电感占位；按峰值电流与封装复核后替换 |
| R3 | 阻容（通用占位） | R0603 | P5 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R4 | 阻容（通用占位） | R0603 | P5 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C15 | 阻容（通用占位） | C0603 | P5 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C16 | 阻容（通用占位） | C0603 | P5 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| TP1 | 机电/测试点 | TP-红色测试点 | P5 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| U3 | 芯片/保护器件 | TPS7A2033PDBV | P6 | — | TPS7A2033PDBV | C2802576 | [链接](https://www.ti.com/lit/ds/symlink/tps7a20.pdf) | EXACT | TI TPS7A20 家族 datasheet 覆盖 TPS7A2033 |
| C17 | 阻容（通用占位） | C0603 | P6 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C18 | 阻容（通用占位） | C0603 | P6 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| TP2 | 机电/测试点 | TP-红色测试点 | P6 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| U4 | 芯片/保护器件 | TPS22918DBVR | P6 | TI(德州仪器) | TPS22918DBVR | C131941 | [链接](https://www.ti.com/lit/ds/symlink/tps22918.pdf) | EXACT | TI 原厂 datasheet |
| R5 | 阻容（通用占位） | R0603 | P6 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C19 | 阻容（通用占位） | C0603 | P6 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C20 | 阻容（通用占位） | C0603 | P6 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| TP3 | 机电/测试点 | TP-红色测试点 | P7 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| F1 | 芯片/保护器件 | 0603L010/33V | P7 | YTL(亚特联) | 0603L010/33V | C49317884 | [链接](https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html) | EXACT | 系统库 LCSC 数据手册链接 |
| C21 | 阻容（通用占位） | C0603 | P7 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| F2 | 芯片/保护器件 | 0603L010/33V | P7 | YTL(亚特联) | 0603L010/33V | C49317884 | [链接](https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html) | EXACT | 系统库 LCSC 数据手册链接 |
| C22 | 阻容（通用占位） | C0603 | P7 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| F3 | 芯片/保护器件 | 0603L010/33V | P7 | YTL(亚特联) | 0603L010/33V | C49317884 | [链接](https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html) | EXACT | 系统库 LCSC 数据手册链接 |
| C23 | 阻容（通用占位） | C0603 | P7 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| F4 | 芯片/保护器件 | 0603L010/33V | P7 | YTL(亚特联) | 0603L010/33V | C49317884 | [链接](https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html) | EXACT | 系统库 LCSC 数据手册链接 |
| C24 | 阻容（通用占位） | C0603 | P7 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| F5 | 芯片/保护器件 | 0603L010/33V | P7 | YTL(亚特联) | 0603L010/33V | C49317884 | [链接](https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html) | EXACT | 系统库 LCSC 数据手册链接 |
| C25 | 阻容（通用占位） | C0603 | P7 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| F6 | 芯片/保护器件 | 0603L010/33V | P7 | YTL(亚特联) | 0603L010/33V | C49317884 | [链接](https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html) | EXACT | 系统库 LCSC 数据手册链接 |
| C26 | 阻容（通用占位） | C0603 | P7 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| U5 | 芯片/保护器件 | TCA9548APWR | P8 | TI(德州仪器) | TCA9548APWR | C130026 | [链接](https://www.ti.com/lit/ds/symlink/tca9548a.pdf) | EXACT | TI 原厂 datasheet |
| R6 | 阻容（通用占位） | R0603 | P8 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R7 | 阻容（通用占位） | R0603 | P8 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R8 | 阻容（通用占位） | R0603 | P8 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R9 | 阻容（通用占位） | R0603 | P8 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R10 | 阻容（通用占位） | R0603 | P8 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C27 | 阻容（通用占位） | C0603 | P8 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| D3 | 芯片/保护器件 | TPD4E05U06DQAR_C125795 | P8 | — | TPD4E05U06DQAR | C125795 | [链接](https://www.ti.com/lit/ds/symlink/tpd4e05u06.pdf) | EXACT | TI 原厂 datasheet |
| TP10 | 机电/测试点 | TP-红色测试点 | P9 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP11 | 机电/测试点 | TP-红色测试点 | P9 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| TP12 | 机电/测试点 | TP-红色测试点 | P9 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| J4 | 连接器 | HX-1.25-6AWB | P10 | hanxia(韩下) | HX-1.25-6AWB | C52016410 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html) | EXACT | 系统库 LCSC 数据手册链接 |
| R11 | 阻容（通用占位） | R0603 | P10 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C28 | 阻容（通用占位） | C0603 | P10 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| J5 | 连接器 | HX-1.25-6AWB | P10 | hanxia(韩下) | HX-1.25-6AWB | C52016410 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html) | EXACT | 系统库 LCSC 数据手册链接 |
| R12 | 阻容（通用占位） | R0603 | P10 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C29 | 阻容（通用占位） | C0603 | P10 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| TP5 | 机电/测试点 | TP-红色测试点 | P10 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| J6 | 连接器 | HX-1.25-6AWB | P11 | hanxia(韩下) | HX-1.25-6AWB | C52016410 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html) | EXACT | 系统库 LCSC 数据手册链接 |
| R13 | 阻容（通用占位） | R0603 | P11 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C30 | 阻容（通用占位） | C0603 | P11 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| TP6 | 机电/测试点 | TP-红色测试点 | P11 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| J7 | 连接器 | HX-1.25-6AWB | P11 | hanxia(韩下) | HX-1.25-6AWB | C52016410 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html) | EXACT | 系统库 LCSC 数据手册链接 |
| R14 | 阻容（通用占位） | R0603 | P11 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C31 | 阻容（通用占位） | C0603 | P11 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| TP7 | 机电/测试点 | TP-红色测试点 | P11 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| J8 | 连接器 | HX-1.25-6AWB | P12 | hanxia(韩下) | HX-1.25-6AWB | C52016410 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html) | EXACT | 系统库 LCSC 数据手册链接 |
| R15 | 阻容（通用占位） | R0603 | P12 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C32 | 阻容（通用占位） | C0603 | P12 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| TP8 | 机电/测试点 | TP-红色测试点 | P12 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| J9 | 连接器 | HX-1.25-6AWB | P12 | hanxia(韩下) | HX-1.25-6AWB | C52016410 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html) | EXACT | 系统库 LCSC 数据手册链接 |
| R16 | 阻容（通用占位） | R0603 | P12 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C33 | 阻容（通用占位） | C0603 | P12 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| TP9 | 机电/测试点 | TP-红色测试点 | P12 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| U6 | 芯片/保护器件 | ICM-42688-P | P13 | TDK InvenSense(应美盛) | ICM-42688-P | C1850418 | [链接](https://item.szlcsc.com/datasheet/ICM-42688-P/1941231.html) | EXACT | 系统库 LCSC 数据手册链接（见索引） |
| C34 | 阻容（通用占位） | C0603 | P13 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C35 | 阻容（通用占位） | C0603 | P13 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| U7 | 芯片/保护器件 | BMP390 | P13 | — | BMP390 | C9900016584 | [链接](https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bmp390-ds002.pdf) | EXACT | Bosch Sensortec 原厂 BST-BMP390-DS002 |
| C36 | 阻容（通用占位） | C0603 | P13 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| C37 | 阻容（通用占位） | C0603 | P13 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| U8 | 芯片/保护器件 | W25Q128JVSIQ | P14 | Winbond(华邦) | W25Q128JVSIQ | C97521 | [链接](https://item.szlcsc.com/datasheet/W25Q128JVSIQ/98729.html) | EXACT | 系统库 LCSC 数据手册链接（见索引） |
| C38 | 阻容（通用占位） | C0603 | P14 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| J10 | 连接器 | TypeC-16PIN | P14 | — | TypeC-16PIN | C9900016187 | — | FAMILY_REFERENCE | USB Type-C 16-pin 母座系列 -> 动作项 A-6 |
| U9 | 芯片/保护器件 | USBLC6-2SC6 | P14 | UMW(友台半导体) | USBLC6-2SC6 | C2687116 | [链接](https://www.st.com/resource/en/datasheet/usblc6-2.pdf) | EXACT | ST 原厂 USBLC6-2 datasheet；器件厂商为 UMW 兼容料，电气等效系列 |
| R17 | 阻容（通用占位） | R0603 | P14 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R18 | 阻容（通用占位） | R0603 | P14 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R19 | 阻容（通用占位） | R0603 | P14 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R20 | 阻容（通用占位） | R0603 | P14 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| C39 | 阻容（通用占位） | C0603 | P15 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |
| J11 | 连接器 | HX-1.25-4ALB | P16 | hanxia(韩下) | HX-1.25-4ALB | C52016401 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-4ALB/54760446.html) | EXACT | 系统库 LCSC 数据手册链接 |
| J12 | 连接器 | HX-1.25-4ALB | P16 | hanxia(韩下) | HX-1.25-4ALB | C52016401 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-4ALB/54760446.html) | EXACT | 系统库 LCSC 数据手册链接 |
| J13 | 连接器 | HX-1.25-8AWB | P16 | hanxia(韩下) | HX-1.25-8AWB | C52016412 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-8AWB/54760457.html) | EXACT | 系统库 LCSC 数据手册链接 |
| J14 | 连接器 | HX-1.25-8AWB | P17 | hanxia(韩下) | HX-1.25-8AWB | C52016412 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-8AWB/54760457.html) | EXACT | 系统库 LCSC 数据手册链接 |
| R21 | 阻容（通用占位） | R0603 | P17 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| J15 | 连接器 | HX-1.25-2AWB | P17 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| TP13 | 机电/测试点 | TP-红色测试点 | P17 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| R22 | 阻容（通用占位） | R0603 | P17 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| J16 | 连接器 | HX-1.25-2AWB | P17 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| TP14 | 机电/测试点 | TP-红色测试点 | P17 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| R23 | 阻容（通用占位） | R0603 | P17 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| J17 | 连接器 | HX-1.25-2AWB | P17 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| TP15 | 机电/测试点 | TP-红色测试点 | P17 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| R24 | 阻容（通用占位） | R0603 | P17 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| J18 | 连接器 | HX-1.25-2AWB | P17 | hanxia(韩下) | HX-1.25-2AWB | C52016406 | [链接](https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html) | EXACT | 系统库 LCSC 数据手册链接 |
| TP16 | 机电/测试点 | TP-红色测试点 | P17 | — | TP-红色测试点 | C9900007423 | — | FAMILY_REFERENCE | 机械测试点系列（无电气参数） |
| BZ1 | 其他 | buzzer | P18 | — | buzzer | C9900014030 | — | TBD_BOM_FREEZE | 蜂鸣器型号未冻结 |
| Q1 | 芯片/保护器件 | 2N7002 | P18 | TWGMC(迪嘉) | 2N7002 | C727149 | [链接](https://item.szlcsc.com/datasheet/2N7002/774254.html) | EXACT | 系统库 LCSC 数据手册链接 |
| R25 | 阻容（通用占位） | R0603 | P18 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R26 | 阻容（通用占位） | R0603 | P18 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| R27 | 阻容（通用占位） | R0603 | P18 | — | R0603 | C9900026936 | — | TBD_BOM_FREEZE | 通用 0603 电阻占位（LCSC C9900026936）；BOM 冻结时按阻值/精度/温漂逐项替换 |
| LED1 | 其他 | WS2812B | P18 | — | WS2812B | C9900011976 | — | FAMILY_REFERENCE | Worldsemi WS2812B 系列；未取得可复核的厂商直链 -> 动作项 A-3 |
| C40 | 阻容（通用占位） | C0603 | P18 | — | C0603 | C9900029884 | — | TBD_BOM_FREEZE | 通用 0603 电容占位（LCSC C9900029884）；按容值/耐压/介质逐项替换 |

### 2.3 无原理图位号的外部模块（计划 §6.2 要求）

| RefDes | 类别 | 说明 | 状态 | 备注 |
| --- | --- | --- | --- | --- |
| ESC1–ESC4（外部模块，无原理图位号） | 模块/执行器 | 0.6 g 独立电调 6A 峰值/4A 持续 | TBD_BOM_FREEZE | 电调型号、协议与数据手册仍未冻结（WORKSPACE.md §10）；PDB 仅以 J5–J8 的 7 点焊盘表示接口 |
| VL53L5CX / VL53L1X ×6（外部模块，无原理图位号） | 模块/传感器 | 前向 L5CX + 后/左/右/上/下 L1X | TBD_BOM_FREEZE | 六路 ToF 以通用 6-pin 连接器预留（FC P10–P12）；模块 MPN 与供货仍 TBD |

## 3. 必须在 BOM 冻结前关闭的条目

| RefDes | 板/页 | 状态 | 需要的动作 |
| --- | --- | --- | --- |
| J1 | 分电板 PDB P1 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| F1 | 分电板 PDB P1 | TBD_BOM_FREEZE | 选型并回填厂商原厂 Datasheet |
| R1 | 分电板 PDB P1 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R3 | 分电板 PDB P1 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R4 | 分电板 PDB P1 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C1 | 分电板 PDB P1 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP1 | 分电板 PDB P1 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP2 | 分电板 PDB P1 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP3 | 分电板 PDB P1 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP7 | 分电板 PDB P2 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| L1 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按饱和电流/直流电阻/封装选定 MPN 后回填 |
| C2 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C3 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C4 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C7 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C5 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C6 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R9 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R10 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R11 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R12 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C8 | 分电板 PDB P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C9 | 分电板 PDB P4 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP8 | 分电板 PDB P4 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP11 | 分电板 PDB P4 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R13 | 分电板 PDB P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C10 | 分电板 PDB P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C11 | 分电板 PDB P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R14 | 分电板 PDB P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C12 | 分电板 PDB P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C13 | 分电板 PDB P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R15 | 分电板 PDB P6 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| J3 | 分电板 PDB P7 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R5 | 分电板 PDB P7 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R6 | 分电板 PDB P7 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R7 | 分电板 PDB P7 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R8 | 分电板 PDB P7 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP4 | 分电板 PDB P8 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP5 | 分电板 PDB P8 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP6 | 分电板 PDB P8 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP9 | 分电板 PDB P8 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP10 | 分电板 PDB P8 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP12 | 分电板 PDB P8 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP13 | 分电板 PDB P9 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP14 | 分电板 PDB P9 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP15 | 分电板 PDB P10 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP16 | 分电板 PDB P10 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| C6 | 飞控板 FC P2 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C7 | 飞控板 FC P2 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C8 | 飞控板 FC P2 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C9 | 飞控板 FC P2 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C10 | 飞控板 FC P2 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C11 | 飞控板 FC P2 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C12 | 飞控板 FC P2 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C13 | 飞控板 FC P2 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| Y1 | 飞控板 FC P3 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| C1 | 飞控板 FC P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C2 | 飞控板 FC P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R1 | 飞控板 FC P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C3 | 飞控板 FC P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| SW1 | 飞控板 FC P3 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R2 | 飞控板 FC P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C4 | 飞控板 FC P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C5 | 飞控板 FC P3 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| D1 | 飞控板 FC P5 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| D2 | 飞控板 FC P5 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| C14 | 飞控板 FC P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| L1 | 飞控板 FC P5 | TBD_BOM_FREEZE | 按饱和电流/直流电阻/封装选定 MPN 后回填 |
| R3 | 飞控板 FC P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R4 | 飞控板 FC P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C15 | 飞控板 FC P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C16 | 飞控板 FC P5 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP1 | 飞控板 FC P5 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| C17 | 飞控板 FC P6 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C18 | 飞控板 FC P6 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP2 | 飞控板 FC P6 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R5 | 飞控板 FC P6 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C19 | 飞控板 FC P6 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C20 | 飞控板 FC P6 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP3 | 飞控板 FC P7 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| C21 | 飞控板 FC P7 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C22 | 飞控板 FC P7 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C23 | 飞控板 FC P7 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C24 | 飞控板 FC P7 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C25 | 飞控板 FC P7 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C26 | 飞控板 FC P7 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R6 | 飞控板 FC P8 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R7 | 飞控板 FC P8 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R8 | 飞控板 FC P8 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R9 | 飞控板 FC P8 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R10 | 飞控板 FC P8 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C27 | 飞控板 FC P8 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP10 | 飞控板 FC P9 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP11 | 飞控板 FC P9 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| TP12 | 飞控板 FC P9 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R11 | 飞控板 FC P10 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C28 | 飞控板 FC P10 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R12 | 飞控板 FC P10 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C29 | 飞控板 FC P10 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP5 | 飞控板 FC P10 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R13 | 飞控板 FC P11 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C30 | 飞控板 FC P11 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP6 | 飞控板 FC P11 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R14 | 飞控板 FC P11 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C31 | 飞控板 FC P11 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP7 | 飞控板 FC P11 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R15 | 飞控板 FC P12 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C32 | 飞控板 FC P12 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP8 | 飞控板 FC P12 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R16 | 飞控板 FC P12 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C33 | 飞控板 FC P12 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP9 | 飞控板 FC P12 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| C34 | 飞控板 FC P13 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C35 | 飞控板 FC P13 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C36 | 飞控板 FC P13 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C37 | 飞控板 FC P13 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C38 | 飞控板 FC P14 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| J10 | 飞控板 FC P14 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R17 | 飞控板 FC P14 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R18 | 飞控板 FC P14 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R19 | 飞控板 FC P14 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R20 | 飞控板 FC P14 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| C39 | 飞控板 FC P15 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R21 | 飞控板 FC P17 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP13 | 飞控板 FC P17 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R22 | 飞控板 FC P17 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP14 | 飞控板 FC P17 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R23 | 飞控板 FC P17 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP15 | 飞控板 FC P17 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| R24 | 飞控板 FC P17 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| TP16 | 飞控板 FC P17 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| BZ1 | 飞控板 FC P18 | TBD_BOM_FREEZE | 选型并回填厂商原厂 Datasheet |
| R25 | 飞控板 FC P18 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R26 | 飞控板 FC P18 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| R27 | 飞控板 FC P18 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| LED1 | 飞控板 FC P18 | FAMILY_REFERENCE | 确认最终厂商系列后回填原厂 Datasheet |
| C40 | 飞控板 FC P18 | TBD_BOM_FREEZE | 按阻值/容值/耐压/精度/温漂选定 MPN 后回填 |
| ESC1–ESC4（外部模块，无原理图位号） | （两板） — | TBD_BOM_FREEZE | 选型并回填厂商原厂 Datasheet |
| VL53L5CX / VL53L1X ×6（外部模块，无原理图位号） | （两板） — | TBD_BOM_FREEZE | 选型并回填厂商原厂 Datasheet |

## 4. 器件属性写入方式

`Datasheet` 字段在放置器件时随业务属性写入（`sch_SourcePrimitiveComponent.add` 的 `properties`），
默认 `valueVisible=false`，因此不增加图面文字；复核方式为读回器件属性（`sch_SourcePrimitiveComponent.get`）或网表声明的
`Datasheet` 属性。v1.2 实测：U1 等器件属性中已带厂商原厂 URL。
