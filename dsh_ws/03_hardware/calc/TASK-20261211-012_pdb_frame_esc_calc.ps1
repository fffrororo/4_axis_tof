# TASK-20261211-012_PDB_FRAME_ESC_REVIEW - 复算脚本
# 文档编号：CALC-20261211-012
# 版本：v1.0
# 状态：READ_ONLY
# 负责人：DSH
# 更新日期：2026-12-11
#
# 说明：
# - 本脚本只打印计算结果，不写任何文件，不访问硬件，不调用 EDA/CLI。
# - 所有输入值均来自计划 §2 的输入文件或本报告 §2 中标注的假定值，
#   假定值在输出中以 [ASSUME] 显式标注。
# - 重建方法：pwsh -NoProfile -File <本文件路径>

$ErrorActionPreference = 'Stop'
function F([double]$v, [int]$d = 3) { [Math]::Round($v, $d) }
function P([string]$s) { Write-Output $s }
function Hdr([string]$s) {
    P ''
    P ('=' * 78)
    P $s
    P ('=' * 78)
}

# ---------------------------------------------------------------- 输入
# 几何（来自 PDB_FRAME_CONCEPT_v0.1 / create_pdb_frame_preview.js）
$boardEdge      = 90.0        # mm，方形边长
$cornerR        = 4.0         # mm，圆角半径
$motorOffset    = 32.5        # mm，电机中心距板中心（X/Y 各 32.5）
$propDia        = 76.2        # mm，GF3018 3 英寸
$cornerHoleOff  = 38.0        # mm，四角安装孔中心距板中心
$cornerHoleDia  = 2.2         # mm
$motorHolePitch = 8.5         # mm，CLI 采用 4×M1.4 @ 8.5 mm 方阵
$motorHoleDia   = 1.4         # mm
$escBodyW       = 10.0        # mm
$escBodyL       = 7.0         # mm，CLI 丝印框 10 × 7
$fcPadPitch     = 3.0         # mm，CLI 六针焊盘间距

# 材料（[ASSUME] 常规值，非实测）
$fr4Density     = 1.85        # g/cm3
$cuDensity      = 8.96        # g/cm3
$cuOzThkMm      = 0.035       # mm，1 oz
$maskSilkG      = 0.5         # g，阻焊/丝印/表面处理

# 质量：电流与推力（SYSTEM_MASS_BUDGET_v0.5 / ESC_SELECTION_v0.1）
$thrustTotal    = 376.0       # g，GF3018 @ 7.4 V 台架总推力
$kInstalled     = 0.93        # 装机修正系数
$escCont        = 4.0         # A，电调连续建议
$escPeak        = 6.0         # A，电调峰值
$escI74         = 2.79        # A，单路 @ 7.4 V 满油门
$escI84         = 3.37        # A，单路 @ 8.4 V 满油门
$auwBaseline    = 141.6       # g，v0.5 基线
$auwLow         = 123.7       # g
$auwHigh        = 164.4       # g
$boardLineBase  = 30.0        # g，v0.5 中一体板基线（含器件/保险）
$boardLineLow   = 25.0
$boardLineHigh  = 35.0
$companionG     = 13.0        # g，伴飞板 + 载板

# 电调热估算假定
$rdsonLow       = 0.008       # Ohm，30 V DFN3.3 级 FET
$rdsonHigh      = 0.015
$pSwLow         = 0.15        # W，开关损耗
$pSwHigh        = 0.35
$pDriveLow      = 0.05        # W
$pDriveHigh     = 0.15
$escAreaCm2     = ($escBodyW * $escBodyL * 2) / 100.0   # 双面
$hFree          = 10.0        # W/(m2*K) 自然对流
$hWash          = 80.0        # W/(m2*K) 螺旋桨下洗

# ---------------------------------------------------------------- 0
Hdr '0. 输入清单'
P ("板框 {0} x {0} mm，圆角 R{1}；电机中心 ±{2} mm；桨径 {3} mm；已知总推力 {4} g @ 7.4 V" -f $boardEdge, $cornerR, $motorOffset, $propDia, $thrustTotal)
P ("电调：连续 {0} A / 峰值 {1} A；单路满油门 {2} A @7.4V、{3} A @8.4V" -f $escCont, $escPeak, $escI74, $escI84)
P ("质量基线 {0} g（低 {1} / 高 {2}）；一体板预算 {3} g（低 {4} / 高 {5}）" -f $auwBaseline, $auwLow, $auwHigh, $boardLineBase, $boardLineLow, $boardLineHigh)

# ---------------------------------------------------------------- 1
Hdr '1. 板框与桨盘几何（AC-002 / AC-004）'
$area = $boardEdge * $boardEdge - (4 - [Math]::PI) * $cornerR * $cornerR
$spacing = 2 * $motorOffset
$diag = $spacing * [Math]::Sqrt(2)
$propR = $propDia / 2
$overlap = $propDia - $spacing
$edgeToMotor = $boardEdge / 2 - $motorOffset
$overhang = $propR - $edgeToMotor
$nearestToCenter = $motorOffset * [Math]::Sqrt(2) - $propR
P ("板面积（含圆角扣除）= {0} mm2 = {1} cm2" -f (F $area 2), (F ($area / 100) 4))
P ("电机中心距（相邻，X/Y）= {0} mm；对角（轴距）= {1} mm" -f (F $spacing 2), (F $diag 2))
P ("桨盘直径 {0} mm → 相邻桨盘重叠 = {1} mm（占桨径 {2}%）" -f $propDia, (F $overlap 2), (F (100 * $overlap / $propDia) 1))
P ("电机中心到板边 = {0} mm；桨尖超出板边 = {1} mm" -f (F $edgeToMotor 2), (F $overhang 2))
P ("桨盘内缘到板中心最近距离 = {0} mm（桨盘覆盖板中心以外几乎全部区域）" -f (F $nearestToCenter 2))
P ''
P '无重叠所需中心距 76.2 mm；含桨尖间隙 g 时为 76.2 + g。给定边缘内缩 inset 时所需板边长为 76.2 + g + 2*inset：'
foreach ($inset in @(12.5, 10.0, 8.0, 5.0)) {
    $need0 = 76.2 + 0 + 2 * $inset
    $need3 = 76.2 + 3 + 2 * $inset
    P ("  inset {0,5} mm → 零间隙板边 {1,6:F1} mm；3 mm 桨尖间隙板边 {2,6:F1} mm；90 mm 板可容纳中心距 = {3,5:F1} mm" -f $inset, $need0, $need3, ($boardEdge - 2 * $inset))
}
P ''
P '四角安装孔 / 电机安装孔位置校核：'
P ("  四角孔：±{0} mm，距板边 {1} mm，孔径 {2} mm → 孔间 {3} mm（非 25.5/30.5 飞控堆叠孔距）" -f $cornerHoleOff, (F ($boardEdge / 2 - $cornerHoleOff) 2), $cornerHoleDia, (F (2 * $cornerHoleOff) 2))
P ("  电机安装孔：±{0} mm 方阵，孔径 {1} mm，孔位距板边 {2} mm" -f $motorHolePitch, $motorHoleDia, (F ($boardEdge / 2 - ($motorOffset + $motorHolePitch / 2)) 2))
$web = ($motorHolePitch - 2 * $motorHoleDia) / 2
P ("  相邻安装孔之间 FR4 剩余筋宽 = {0} mm；孔中心到中心 {1} mm" -f (F $web 2), $motorHolePitch)

# ---------------------------------------------------------------- 2
Hdr '2. 裸板与板组件质量（AC-003）'
$cu1 = $cuOzThkMm / 10.0 * $cuDensity      # g/cm2 per 1 oz layer
$areaCm2 = $area / 100.0
$lam16 = 0.16 * $fr4Density * $areaCm2
$lam20 = 0.20 * $fr4Density * $areaCm2
P ("铜重系数：1 oz = {0} g/cm2（{1} g/cm2 for 2 oz）[ASSUME 35 µm, 8.96 g/cm3]" -f (F $cu1 4), (F (2 * $cu1) 4))
P ''
P '裸板（FR4 + 铜 + 阻焊丝印）：'
$bare = @{}
foreach ($t in @(1.6, 2.0)) {
    foreach ($oz in @(1, 2)) {
        $lam = if ($t -eq 1.6) { $lam16 } else { $lam20 }
        $cu = 2 * $oz * $cu1 * $areaCm2
        $g = $lam + $cu + $maskSilkG
        $key = ('{0:0.0}/{1}' -f $t, $oz)
        $bare[$key] = $g
        P ("  {0} mm / 双面 {1} oz：层压 {2,6:F2} + 铜 {3,6:F2} + 阻焊 {4,4:F1} = {5,6:F2} g" -f $t, $oz, $lam, $cu, $maskSilkG, $g)
    }
}
P ''
P '板上器件（不含电调，电调在质量表中单列 2.4 g）[ASSUME 逐个估算]：'
$elec = @(
    @('XT30 板端', 1.30),
    @('F1 保险（按 BOM 1.5–2.5 g）', 2.00),
    @('Q1 反接保护（2×DFN5x6 + 控制器）', 0.40),
    @('D1 输入 TVS', 0.10),
    @('U1 INA226', 0.03),
    @('Rshunt 0.25 mΩ 2512', 0.10),
    @('U2 BUCK + 电感 + 电容', 1.65),
    @('U4–U6 三路 eFuse + 电容', 0.19),
    @('2S bulk 220–470 µF', 1.20),
    @('连接器（3× 5V + 6-pin FC）', 1.20),
    @('焊料/杂项', 0.30)
)
$elecSum = 0.0
foreach ($e in $elec) { $elecSum += [double]$e[1]; P ("  {0,-34} {1,5:F2} g" -f $e[0], $e[1]) }
P ("  {0,-34} {1,5:F2} g" -f '器件小计', $elecSum)
P ''
P '安装件（可归入质量表“杂项”行，此处单列以免重复计算）：'
$hw = @(
    @('金属衬套 4 × 0.25 g', 1.00),
    @('电机螺钉 16 × 0.12 g', 1.92),
    @('飞控立柱 4 × 0.50 g', 2.00)
)
$hwSum = 0.0
foreach ($e in $hw) { $hwSum += [double]$e[1]; P ("  {0,-34} {1,5:F2} g" -f $e[0], $e[1]) }
P ("  {0,-34} {1,5:F2} g" -f '安装件小计', $hwSum)
P ''
P '一体板组件合计（裸板 + 器件，不含安装件）：'
foreach ($key in @('1.6/1', '1.6/2', '2.0/1', '2.0/2')) {
    $g = $bare[$key] + $elecSum
    P ("  {0,-8} → {1,6:F2} g（加安装件 {2,6:F2} g）  vs 预算基线 30 g：{3,7:F2} g" -f $key, $g, ($g + $hwSum), ($g - $boardLineBase))
}
P ''
P '交叉校核（BOM v0.2 自身口径：60×60 mm、1.6 mm、外层 2 oz、含保险 20.8–22.3 g）：'
$scale = [Math]::Pow(90.0 / 60.0, 2)
P ("  面积比 (90/60)^2 = {0:F4} → 90 mm 同口径 = {1:F1}–{2:F1} g" -f $scale, (20.8 * $scale), (22.3 * $scale))
P '  与上表 1.6 mm 结果同量级，说明 25–35 g 预算行与本项目 BOM 自身估算矛盾（约 2 倍）。'

# ---------------------------------------------------------------- 3
Hdr '3. Stage 1 / Stage 2 质量与推重比（AC-003）'
P '台架推力 = 376 g；装机推力 = 376 × 0.93 = 349.68 g；首飞门 = 装机 2.1:1'
$tInstalled = $thrustTotal * $kInstalled
P ''
P '按不同“一体板组件质量”重算 Stage 1（其余分项沿用 v0.5 基线）：'
P '  板组件(g)  Stage1 总重(g)  台架 T/W   装机 T/W   悬停油门   悬停总电流(A)  理想续航(min)'
foreach ($b in @(40, 45, 46, 50, 51, 55)) {
    $auw = $auwBaseline - $boardLineBase + $b
    $twB = $thrustTotal / $auw
    $twI = $tInstalled / $auw
    $frac = $auw / $tInstalled
    $thr = [Math]::Sqrt($frac)
    $iTot = 4 * $escI84 * [Math]::Pow($frac, 1.5)
    $endur = 0.45 / $iTot * 60
    P ("  {0,8:F1}  {1,12:F1}  {2,10:F3}  {3,9:F3}  {4,8:P1}  {5,12:F2}  {6,12:F2}" -f $b, $auw, $twB, $twI, $thr, $iTot, $endur)
}
P ''
P '【ASSUME】悬停电流用 P∝T^1.5 的动量理论标度（I∝T^1.5）由满油门 3.37 A/路外推，非实测；续航取 450 mAh 全部可用。'
P ''
P '各门限反推“允许的一体板组件质量上限”：'
$others = $auwBaseline - $boardLineBase     # 除板组件外的所有分项
$maxG21I = $tInstalled / 2.1 - $others
$maxG21B = $thrustTotal / 2.1 - $others
$maxG150 = 150.0 - $others
$maxG165 = 165.0 - $others - $companionG
$maxG21C = $tInstalled / 2.1 - $others - $companionG
P ("  除板组件外分项合计 = {0:F1} g" -f $others)
P ("  装机 2.1:1 首飞门，Stage 1（无伴飞）      → 板组件 ≤ {0,6:F1} g" -f $maxG21I)
P ("  台架 2.1:1（不折减），Stage 1            → 板组件 ≤ {0,6:F1} g" -f $maxG21B)
P ("  Stage 1 目标 150 g                       → 板组件 ≤ {0,6:F1} g" -f $maxG150)
P ("  Stage 1 目标 165 g（Stage 2）            → 板组件 ≤ {0,6:F1} g" -f $maxG165)
P ("  装机 2.1:1 门 + 伴飞 +13 g（Stage 2）    → 板组件 ≤ {0,6:F1} g" -f $maxG21C)
P ''
P '结论对比：1.6 mm / 2 oz 板组件 ≈ 45 g，2.0 mm ≈ 51 g（§2），安装件另计 4.92 g。'

# ---------------------------------------------------------------- 4
Hdr '4. 电调电流余量（AC-001）'
$escTotal84 = 4 * $escI84
$escTotal74 = 4 * $escI74
$escTotalPeak = 4 * $escPeak
P ("满油门总电流：{0:F2} A @8.4 V；{1:F2} A @7.4 V；四路峰值合计 {2:F1} A" -f $escTotal84, $escTotal74, $escTotalPeak)
P ''
P '两种余量口径（v0.1 原文混用，必须统一）：'
P '                   能力/负载      相对额定值的百分余量'
foreach ($pair in @(@('8.4 V', $escI84), @('7.4 V', $escI74))) {
    $v = [double]$pair[1]
    P ("  连续 4 A @ {0}：{1:F3}（+{2:F1}%）   ({3:F2}%)" -f $pair[0], ($escCont / $v), (100 * ($escCont / $v - 1)), (100 * ($escCont - $v) / $escCont))
}
foreach ($pair in @(@('8.4 V', $escI84), @('7.4 V', $escI74))) {
    $v = [double]$pair[1]
    P ("  峰值 6 A @ {0}：{1:F3}（+{2:F1}%）   ({3:F2}%)" -f $pair[0], ($escPeak / $v), (100 * ($escPeak / $v - 1)), (100 * ($escPeak - $v) / $escPeak))
}
P ''
P '原文问题：8.4 V 行写 19%（= 能力/负载 − 1），7.4 V 行写 30%（= 相对额定值），两行口径不同。'
P '关键事实：满油门 3.37 A 已低于 4 A 连续值，即正常飞行永远不会“超连续值”；真正的约束是热，不是电流额定。'
P ''
P '母线/保险校核：'
P ("  25 A 保险对 13.48 A 连续负载 = 负载率 {0:P1}（建议 ≤70%）→ 通过" -f ($escTotal84 / 25.0))
P ("  四路同时堵转 24 A 对 25 A 保险 = 负载率 {0:P1} → 保险不会及时熔断，堵转保护缺失" -f ($escTotalPeak / 25.0))
P ("  20 A 母线设计对 13.48 A = {0:P1}" -f ($escTotal84 / 20.0))

# ---------------------------------------------------------------- 5
Hdr '5. 电调热估算（AC-001 的“热”）'
P '模型：P_loss = 2·I^2·Rds(on) + P_sw + P_drive（2 只 FET 同时导通）[ASSUME]'
foreach ($case in @(@('8.4 V 满油门', $escI84), @('7.4 V 满油门', $escI74), @('悬停 ~1.07 A/路', 1.07))) {
    $i = [double]$case[1]
    $pcLo = 2 * $i * $i * $rdsonLow
    $pcHi = 2 * $i * $i * $rdsonHigh
    $totLo = $pcLo + $pSwLow + $pDriveLow
    $totHi = $pcHi + $pSwHigh + $pDriveHigh
    P ("  {0,-18} I={1,5:F2} A：导通 {2:F3}–{3:F3} W；合计耗散 {4:F2}–{5:F2} W；输入功率 {6:F1} W" -f $case[0], $i, $pcLo, $pcHi, $totLo, $totHi, (8.4 * $i))
}
P ''
P ("电调双面有效散热面积 ≈ {0:F2} cm2" -f $escAreaCm2)
P '温升估算 ΔT = P / (h·A)：'
P '  P(W)   h=10（自然对流）   h=40（弱气流）   h=80（桨下洗）'
foreach ($p in @(0.2, 0.4, 0.6, 0.8, 1.2)) {
    $a = $escAreaCm2 / 10000.0
    P ("  {0,4:F1}   {1,10:F0} K        {2,8:F0} K       {3,8:F0} K" -f $p, ($p / ($hFree * $a)), ($p / (40 * $a)), ($p / ($hWash * $a)))
}
P ''
P '热容：0.6 g 电调（c≈0.6 J/(g·K)）热容 ≈ 0.36 J/K → 1 W 耗散时约 0.36 K/s 升温，无气流时数十秒即进入高温。'
P ''
P '额定值的电压口径问题（重点）：'
P ("  4 A × 1S(4.2 V) = {0:F1} W；4 A × 2S(8.4 V) = {1:F1} W → 同样 4 A，2S 下耗散约为 1S 的 2 倍。" -f (4 * 4.2), (4 * 8.4))
P '  商品图“长时间运行最好在 4A 以下”未注明测试电压/气流/环境温度，不能直接套用到 2S。'

# ---------------------------------------------------------------- 6
Hdr '6. 铜箔载流（IPC-2221 外部层，AC-002/AC-004）'
function Current([double]$widthMm, [double]$oz, [double]$dT) {
    $a = $widthMm / 0.0254 * ($oz * 1.378)   # mil2
    return 0.048 * [Math]::Pow($dT, 0.44) * [Math]::Pow($a, 0.725)
}
P ' 宽度(mm)  1 oz ΔT=10/20/30 K (A)      2 oz ΔT=10/20/30 K (A)'
foreach ($w in @(2.0, 4.0, 5.2, 9.2)) {
    $s1 = @(10, 20, 30) | ForEach-Object { Current $w 1 $_ }
    $s2 = @(10, 20, 30) | ForEach-Object { Current $w 2 $_ }
    P ("  {0,6:F1}   {1,5:F1} / {2,5:F1} / {3,5:F1}        {4,5:F1} / {5,5:F1} / {6,5:F1}" -f $w, $s1[0], $s1[1], $s1[2], $s2[0], $s2[1], $s2[2])
}
P ''
P '反推：承载 13.48 A 所需最小宽度'
foreach ($oz in @(1, 2)) {
    foreach ($dT in @(10, 20)) {
        # I = K * A^0.725  ->  A = (I/K)^(1/0.725)
        $k = 0.048 * [Math]::Pow($dT, 0.44)
        $a = [Math]::Pow($escTotal84 / $k, 1 / 0.725)
        $w = $a / ($oz * 1.378) * 0.0254
        P ("  {0} oz, ΔT={1,2} K → {2:F1} mm" -f $oz, $dT, $w)
    }
}
P ''
P 'CLI 实际图元：VBAT 辐条线宽 157.4803 mil = 4.0 mm，单层（layer 1），无对应过孔缝合与底层并联。'

# ---------------------------------------------------------------- 7
Hdr '7. JLC CLI 工程图元统计（AC-004，来源 PCB4.epcb2）'
$stats = [ordered]@{
    '板框 POLY（layer 11）'        = '1 条：R 1000,1000,3543.3071,3543.3071, r=157.4803 mil（=90 mm，R4 mm）'
    '桨盘 POLY（layer 14）'        = '4 条：CIRCLE r=1500 mil（=38.1 mm），中心 ±1279.53 mil（=±32.5 mm）'
    'LINE'                          = '4 条：全部 layer 1、net VBAT、宽 4.0 mm、中心 → 电机中心'
    'FILL'                          = '9 条：1× VBAT 26×26 mm；4× ESC 体框 10×7 mm；4× 器件框（均 layer 1、无网络）'
    'PAD 合计'                      = '56：layer 1 共 32（仅 2 个有网络：BAT+ / BAT-），layer 12 共 24（全部无网络、非金属化）'
    'STRING'                        = '16 条：全部 layer 3（顶层丝印）'
    'NET'                           = '3 个：VBAT、GND、空网络（仅名称，无网表连通关系）'
    'FOOTPRINT / 器件实体'          = '0 个（文件中不存在任何 footprint/3D 模型对象）'
    '原理图'                        = 'Schematic1/P1.esch2：1 COMPONENT + 8 ELE_PLACEHOLDER，为模板图框，无电路、无网表'
}
foreach ($k in $stats.Keys) { P ("  {0,-28} {1}" -f $k, $stats[$k]) }
P ''
P '与 BOM v0.2 接口对照（缺失项）：'
P '  · 6-pin PDB→FC 应为 JST-GH 1.25 mm 间距，CLI 为 3.0 mm 间距 / 1.8×2.6 mm 焊盘 → 不一致'
P '  · 每路电调应有 +、−、3× 相线、信号、信号地；CLI 每路仅 3+3 焊盘，无信号/地焊盘'
P '  · 缺 F1 保险、Q1 反接保护、D1 TVS、U2 电感、三路 eFuse 输出与 5V 焊盘、测试点、VBAT_SENSE 分压'
P '  · 缺 25.5/30.5 mm 飞控堆叠孔（现有 ±38 mm 四角孔无对应件）'

# ---------------------------------------------------------------- 8
Hdr '8. 摘要数字（写入评审正文）'
P ("板面积 {0:F1} mm2；中心距 {1:F1} mm；桨盘重叠 {2:F1} mm；桨尖外伸 {3:F1} mm；桨盘内缘距中心 {4:F2} mm" -f $area, $spacing, $overlap, $overhang, $nearestToCenter)
P ("裸板 1.6/2oz {0:F1} g，2.0/2oz {1:F1} g；板组件 1.6 mm {2:F1} g，2.0 mm {3:F1} g" -f $bare['1.6/2'], $bare['2.0/2'], ($bare['1.6/2'] + $elecSum), ($bare['2.0/2'] + $elecSum))
P ("Stage 1 基线重算 1.6 mm：{0:F1} g；2.0 mm：{1:F1} g（v0.5 基线 {2:F1} g）" -f ($auwBaseline - $boardLineBase + $bare['1.6/2'] + $elecSum), ($auwBaseline - $boardLineBase + $bare['2.0/2'] + $elecSum), $auwBaseline)
P ("Stage 2（+{0} g 伴飞）1.6 mm：{1:F1} g；2.0 mm：{2:F1} g" -f $companionG, ($auwBaseline - $boardLineBase + $bare['1.6/2'] + $elecSum + $companionG), ($auwBaseline - $boardLineBase + $bare['2.0/2'] + $elecSum + $companionG))
P ''
P '脚本结束（未写任何文件）。'
