<#
 TASK-20261211-011_PDB_STAGED_ARCH_REVIEW — 复算脚本
 目的：为 `dsh_ws/03_hardware/PDB_STAGED_ARCH_REVIEW_v0.1.md` 中带 [C] 标记的数值提供可复现来源。
 运行：pwsh -NoProfile -File dsh_ws/03_hardware/calc/TASK-20261211-011_pdb_stage_calc.ps1
 依赖：仅 PowerShell 算术，无网络、无外部数据、无硬件访问。
 约定：E = 工程估算（参数假设已显式写出）；C = 本脚本计算值。
#>

$ErrorActionPreference = 'Stop'

function N([double]$v, [int]$d = 3) { [math]::Round($v, $d) }
function Line { param([string]$s = '') Write-Output $s }
function H1([string]$s) { Line ''; Line ('=' * 78); Line $s; Line ('=' * 78) }
function H2([string]$s) { Line ''; Line ('--- ' + $s + ' ' + ('-' * [math]::Max(0, 70 - $s.Length))) }

# ---------------------------------------------------------------- 输入常量（来自被评审文档）
# 电机/桨：codex_ws/03_hardware/SYSTEM_MASS_BUDGET_v0.3.md §1（表列数据，M 级）
$F3030_74 = 332.0      # g, 四电机 @7.4V
$I3030_74 = 10.00      # A
$FGF_74   = 376.0      # g, GF3018 四电机 @7.4V
$IGF_74   = 11.16      # A
$FGF_84   = 456.0      # g, GF3018 四电机 @8.4V
$IGF_84   = 13.48      # A
$V_74 = 7.4; $V_84 = 8.4

# 5V 支路负载（FC_ARCHITECTURE_v0.6.md §7 与 MASS_POWER_BOM_REVIEW_v0.1.md §7.2，E 级）
$fc_h743    = @(0.25, 0.50)   # H743/IMU/Baro/Flash
$fc_tof     = @(0.60, 1.20)   # 6 x TOFSense-M
$fc_elrs    = @(0.10, 0.20)
$comp_nano  = @(0.50, 1.50)   # LicheeRV Nano + WiFi6
$led_misc   = @(0.05, 0.10)

# 质量预算基线
$M_BASE_S1 = 148.2   # g, Stage1 基线（PDB 20g + 4合1）
$M_BATT    = 27.0    # g, 2S 450mAh
$K_INSTALL = 0.93    # 装机损失系数（E，待实测）

# ---------------------------------------------------------------- 1. 电池母线与 5V 支路电流
H1 '1. 母线电流与 5V 支路（AC-001）'

# 两种 Stage-2 ToF 供电归属（架构未定，故两算）
# 方案 A：ToF 留飞控支路（架构 v0.6 §7 现状）
$S1_FC = @(($fc_h743[0] + $fc_tof[0] + $fc_elrs[0]), ($fc_h743[1] + $fc_tof[1] + $fc_elrs[1]))
$S1_CP = @($comp_nano[0], $comp_nano[1])
# 方案 B：ToF 移到伴飞支路（架构 v0.6 §5 Stage2）
$S2_FC = @(($fc_h743[0] + $fc_elrs[0]), ($fc_h743[1] + $fc_elrs[1]))
$S2_CP = @(($comp_nano[0] + $fc_tof[0] + $led_misc[0]), ($comp_nano[1] + $fc_tof[1] + $led_misc[1]))

Line ("{0,-26} {1,10} {2,10} {3,10}" -f '支路/方案', '典型(A)', '峰值(A)', '限流(A)')
Line ('-' * 60)
Line ("{0,-26} {1,10} {2,10} {3,10}" -f 'FC 支路 @Stage1(ToF在FC)', (N $S1_FC[0]), (N $S1_FC[1]), 3.0)
Line ("{0,-26} {1,10} {2,10} {3,10}" -f '伴飞支路 @Stage1(空置)', 0, 0, 3.0)
Line ("{0,-26} {1,10} {2,10} {3,10}" -f 'FC 支路 @Stage2-A(ToF在FC)', (N $S2_FC[0]), (N $S2_FC[1]), 3.0)
Line ("{0,-26} {1,10} {2,10} {3,10}" -f '伴飞支路 @Stage2-B(ToF在伴飞)', (N $S2_CP[0]), (N $S2_CP[1]), 3.0)
$totA = $S2_FC[1] + $comp_nano[1]
$totB = $S2_FC[1] + $S2_CP[1]
Line ("Stage2 最坏合计 A(ToF在FC)   = {0} A" -f (N $totA))
Line ("Stage2 最坏合计 B(ToF在伴飞) = {0} A" -f (N $totB))
$worst5V = [math]::Max($totA, $totB)
Line ("5V 最坏合计                 = {0} A  (buck 额定 5.0 A -> 占用 {1} %)" -f (N $worst5V), (N (100 * $worst5V / 5.0) 1))
Line ("两路 3A 同时满载            = 6.0 A  -> 超 buck 5A 额定 {0} %，且违反 PDB-LIMIT-001 的 4A 规则" -f 20)

# 母线连续电流 = 电机 + 5V 折算（buck 效率参数化）
$eff_hi = 0.88; $eff_lo = 0.91
H2 '母线电流（电机 + 5V 折算）'
foreach ($case in @(
    @{ n = 'Stage1 满油 8.4V'; i = $IGF_84; p5 = 5.0 * $S1_FC[1]; e = $eff_hi; v = $V_84 },
    @{ n = 'Stage2 满油 8.4V(B)'; i = $IGF_84; p5 = 5.0 * $totB; e = $eff_hi; v = $V_84 },
    @{ n = 'Stage1 满油 7.4V'; i = $IGF_74; p5 = 5.0 * $S1_FC[1]; e = $eff_lo; v = $V_74 },
    @{ n = 'Stage2 满油 7.4V(B)'; i = $IGF_74; p5 = 5.0 * $totB; e = $eff_lo; v = $V_74 }
  )) {
    $pb = $case.p5 / $case.e
    $ib = $pb / $case.v
    Line ("{0,-22} 5V负载={1,5} W  母线5V电流={2,5} A  母线总={3,5} A" -f $case.n, (N $case.p5 1), (N $ib), (N ($case.i + $ib)))
}
$ipeak = $IGF_84 * 1.3 + ($totB * 5.0 / $eff_hi) / $V_84
Line ("满油瞬态（电机电流 x1.30 加速系数, E）= {0} A  -> 对 20 A 设计的余量 {1} %" -f (N $ipeak), (N (100 * (20 - $ipeak) / 20) 1))

# ---------------------------------------------------------------- 2. 铜箔载流（IPC-2221）
H1 '2. 2S 母线铜宽与过孔（AC-001 / AC-003）'
# IPC-2221: I = k * dT^0.44 * A^0.725, A 单位 mil^2, k=0.048 外层
$k_ext = 0.048
$t_mil_2oz = 2.74   # 2 oz = 68.6 um = 2.70 mil（取 2.74 mil / 69.6 um 上限）
$t_mm_2oz = 0.0686
$t_mm_1oz = 0.0343

function TraceWidthMm([double]$I, [double]$dT, [double]$tMil) {
    $A = [math]::Pow(($I / ($k_ext * [math]::Pow($dT, 0.44))), (1.0 / 0.725))
    return ($A / $tMil) * 0.0254
}
Line ("{0,8} {1,10} {2,14} {3,14}" -f '电流(A)', '温升(°C)', '2oz 线宽(mm)', '2oz 双层各(mm)')
Line ('-' * 50)
foreach ($I in @(3.37, 10.0, 11.16, 13.48, 15.8, 20.0)) {
    foreach ($dT in @(10, 20)) {
        $w = TraceWidthMm $I $dT $t_mil_2oz
        Line ("{0,8} {1,10} {2,14} {3,14}" -f $I, $dT, (N $w), (N ($w / 2)))
    }
}
$w20 = TraceWidthMm 20 20 $t_mil_2oz
$w135 = TraceWidthMm 13.48 20 $t_mil_2oz
Line ("20 A / 20°C 需 {0} mm 单层 2oz 铜；13.48 A 需 {1} mm；占 60 mm 板宽的 {2} % / {3} %" -f (N $w20), (N $w135), (N (100 * $w20 / 60) 1), (N (100 * $w135 / 60) 1))
# 过孔：0.3 mm 钻孔 / 25 um 镀铜
$via_area = [math]::PI * 0.3 * 0.025
$via_eq_w = $via_area / $t_mm_2oz
Line ("单个 0.3mm/25um 过孔等效 2oz 铜宽 = {0} mm；20A 层间换层需 {1} 个，13.48A 需 {2} 个" -f (N $via_eq_w), (N ($w20 / $via_eq_w) 0), (N ($w135 / $via_eq_w) 0))

# ---------------------------------------------------------------- 3. 5V buck 热
H1 '3. TPS54560 5V/5A buck 热估算（E 级，参数需手册复核）（AC-001 / AC-005）'
# 非同步 buck：HS 导通损耗 + 外部肖特基 + 开关损耗 + 静态
$Rds = 0.090      # E: 高边 FET Rds(on) @25°C，需手册值
$Rds_hot = 0.126  # E: 约 100°C 时 1.4x
$Vf = 0.5         # E: 外部肖特基正向压降 @5A
$Psw = 0.40       # E: 开关损耗（8.4V/5V/5A，频率按手册定值）
$Pq = 0.05
$DCR = 0.020      # E: 5A 电感 DCR
$theta = 40       # E: SO PowerPAD-8 + 热过孔 + 2oz 铜，2 层板，无风，°C/W
$Tamb = 40; $Tjmax = 125
Line ("{0,6} {1,9} {2,9} {3,9} {4,9} {5,10} {6,9}" -f 'Iout(A)', 'P_IC(W)', 'P_L(W)', '总损(W)', '效率', 'Tj(°C)', '判定')
Line ('-' * 68)
foreach ($Io in @(2.0, 2.5, 3.0, 3.4, 4.0, 5.0)) {
    $D = 5.0 / 8.4
    $pcond = $Io * $Io * $D * $Rds_hot
    $pdiode = $Vf * $Io * (1 - $D)
    $pic = $pcond + $pdiode + $Psw + $Pq
    $pl = $DCR * $Io * $Io
    $eff = (5.0 * $Io) / (5.0 * $Io + $pic + $pl)
    $tj = $Tamb + $pic * $theta
    $verdict = if ($tj -le $Tjmax) { 'OK' } else { '超 Tjmax' }
    Line ("{0,6} {1,9} {2,9} {3,9} {4,9} {5,10} {6,9}" -f $Io, (N $pic), (N $pl), (N ($pic + $pl)), (N $eff), (N $tj 0), $verdict)
}
# 反解可持续电流（thetaJA 敏感性）
Line '注：P_IC 已含 100°C 时的 Rds(on) 温升修正；实际上限必须由热像/热电偶实测代替。'
Line ''
Line 'thetaJA 敏感性（Tamb=40°C, Tj<=125°C）：'
foreach ($th in @(30, 40, 50, 60)) {
    $iok = 0.0
    for ($i = 0.1; $i -le 6.0; $i += 0.01) {
        $D = 5.0 / 8.4
        $pic = $i * $i * $D * $Rds_hot + $Vf * $i * (1 - $D) + $Psw + $Pq
        if (($Tamb + $pic * $th) -le $Tjmax) { $iok = $i }
    }
    Line ("  thetaJA={0,2}°C/W -> 可持续 {1} A" -f $th, (N $iok 1))
}
Line '结论：5A 只是电气额定；2 层 60-70mm 板在无风条件下可持续约 3.6 A（thetaJA=40），必须实测。'

# ---------------------------------------------------------------- 4. 反接保护与分流
H1 '4. 反接保护与分流器（AC-001 / AC-002）'
foreach ($rds in @(0.003, 0.004, 0.006)) {
    Line ("理想二极管/PMOS Rds={0} mOhm -> 13.48A 耗散 {1} W, 压降 {2} mV; 20A 耗散 {3} W" -f `
        ($rds * 1000), (N ($rds * [math]::Pow(13.48, 2))), (N ($rds * 13.48 * 1000) 1), (N ($rds * 400)))
}
H2 '0.25 mΩ 分流：分辨率 / 偏移 / 压降取舍'
$shunt_fs = 0.08192   # INA226 分流电压满量程 ±81.92 mV
$lsb_shunt = 0.0000025  # 2.5 uV/LSB
$vos = 0.000010        # E: 输入失调，typ 10 uV / max 30 uV（需手册确认）
Line ("{0,10} {1,12} {2,12} {3,12} {4,12} {5,12}" -f 'R(mΩ)', '20A压降(mV)', '20A耗散(mW)', '电流LSB(mA)', '10uV->(mA)', '满量程占用(%)')
Line ('-' * 72)
foreach ($r in @(0.00025, 0.0005, 0.001)) {
    Line ("{0,10} {1,12} {2,12} {3,12} {4,12} {5,12}" -f ($r * 1000), (N ($r * 20 * 1000) 2), (N ($r * 400 * 1000) 1), (N ($lsb_shunt / $r * 1000) 1), (N ($vos / $r * 1000) 1), (N (100 * ($r * 20) / $shunt_fs) 1))
}
Line '判读：0.25mΩ 在 20A 只用到 INA226 满量程的 6.1%，偏移折算 ±40 mA，>2A 才进入 1% 以内。'
# 电感峰值电流
$Lripple = 0.30
Line ("5A 输出、纹波系数 30% 时电感峰值电流 = {0} A -> BOM 写 5A 额定不足（需 >= {1} A 饱和）" -f (N (5.0 * (1 + $Lripple / 2))), (N (5.0 * (1 + $Lripple / 2)) 1))

# ---------------------------------------------------------------- 5. 分电板质量模型
H1 '5. 方形分电板质量模型（AC-003）'
$rho_fr4 = 1.85   # g/cm3
$rho_cu = 8.96    # g/cm3
$cu_cov = 0.75    # E: 铜箔覆盖率（含大电流铺铜，取 75% 偏乐观-中性）

function BoardMass([double]$side, [double]$thk, [double]$oz, [double]$cov) {
    $a = $side * $side                      # mm2
    $fr4 = ($a * $thk / 1000.0) * $rho_fr4  # mm3 -> cm3 -> g
    $cu = 2 * ($a * ($oz * 0.0343) / 1000.0) * $rho_cu * $cov
    return @{ fr4 = $fr4; cu = $cu }
}
# 器件/辅料质量明细（E 级，逐项列出以便复核）
$parts = [ordered]@{
    'XT30PW-M 输入连接器'      = 1.20
    '5A 屏蔽电感 7.3x6.6x4.5'  = 1.30
    '功率器件（FET/buck/开关）' = 0.45
    '电解/陶瓷电容组'          = 0.92
    '0.25mΩ 四端分流 2512'     = 0.06
    'TVS + 控制器 + 电阻'      = 0.35
    'JST-SH 4pin + 测试点'     = 0.25
    '焊锡/锡膏'                = 0.80
}
$parts_sum = ($parts.Values | Measure-Object -Sum).Sum
Line '器件与辅料明细（E）:'
foreach ($k in $parts.Keys) { Line ("  {0,-26} {1,6} g" -f $k, (N $parts[$k] 2)) }
Line ("  {0,-26} {1,6} g" -f '小计', (N $parts_sum 2))
Line ''
Line ("{0,8} {1,8} {2,6} {3,10} {4,10} {5,10} {6,10}" -f '边长(mm)', '厚(mm)', 'oz', 'FR4(g)', '铜(g)', '裸板(g)', '完整(g)')
Line ('-' * 68)
foreach ($side in @(55, 60, 62, 65, 70)) {
    foreach ($cfg in @(@(1.6, 2), @(1.6, 1), @(2.0, 2))) {
        $m = BoardMass $side $cfg[0] $cfg[1] $cu_cov
        $bare = $m.fr4 + $m.cu
        Line ("{0,8} {1,8} {2,6} {3,10} {4,10} {5,10} {6,10}" -f $side, $cfg[0], $cfg[1], (N $m.fr4 2), (N $m.cu 2), (N $bare 2), (N ($bare + $parts_sum) 2))
    }
}
$m70 = (BoardMass 70 1.6 2 $cu_cov)
$m60 = (BoardMass 60 1.6 2 $cu_cov)
Line ("70x70x1.6 2oz 完整板 = {0} g；60x60 完整板 = {1} g；差值 {2} g" -f (N ($m70.fr4 + $m70.cu + $parts_sum) 1), (N ($m60.fr4 + $m60.cu + $parts_sum) 1), (N (($m70.fr4 + $m70.cu) - ($m60.fr4 + $m60.cu)) 1))
Line ("评审文档 §2 的 裸 FR4 14–16 g 仅计 FR4 基材；2oz 双面铜另加约 {0} g（覆盖 75%）" -f (N $m70.cu 1))

# ---------------------------------------------------------------- 6. 质量与推重比传递
H1 '6. 质量 → 推重比传递（AC-003）'
$tr = { param($m, $F, $k) ($F * $k) / $m }
Line ("{0,-42} {1,8} {2,10} {3,10}" -f '配置', '质量(g)', 'TR@k=1', 'TR@k=0.93')
Line ('-' * 74)
$rows = @(
    @{ n = 'Stage1 基线（PDB 20.0g, 4合1）';          m = 148.2 },
    @{ n = 'Stage1 PDB 19.3g (60mm, 4合1)';           m = (148.2 - 0.7) },
    @{ n = 'Stage1 PDB 24.4g (70mm, 4合1)';           m = (148.2 + 4.4) },
    @{ n = 'Stage1 PDB 19.3g + 4 独立电调(+6g)';       m = (148.2 - 0.7 + 6.0) },
    @{ n = 'Stage1 PDB 24.4g + 4 独立电调(+6g)';       m = (148.2 + 4.4 + 6.0) },
    @{ n = 'Stage2 PDB 20.0g, 4合1 (+13g)';           m = 161.2 },
    @{ n = 'Stage2 PDB 24.4g, 4合1';                  m = (161.2 + 4.4) },
    @{ n = 'Stage2 PDB 25.0g + 4 独立电调';            m = (161.2 + 5.0 + 6.0) }
)
foreach ($r in $rows) {
    # 全部按 GF3018 @7.4V 四电机 376 g（表列值），与 SYSTEM_MASS_BUDGET_v0.3 §3 同口径
    Line ("{0,-42} {1,8} {2,10} {3,10}" -f $r.n, (N $r.m 1), (N (& $tr $r.m $FGF_74 1.0)), (N (& $tr $r.m $FGF_74 $K_INSTALL)))
}
Line ("门限参照：Stage1 建议 <=155 g 且 TR(k=0.93) >= 2.2；通用首飞门 >= 2.1；禁飞线 2.0")
Line ("PDB 每增加 1 g，Stage1 TR(k=0.93) 变化 = {0} /g" -f (N (-1 * $FGF_74 * $K_INSTALL / [math]::Pow(148.2, 2)) 4))
Line ("校核：SYSTEM_MASS_BUDGET_v0.3 §3 给 148.2g -> 2.36（k=0.93），本脚本 " + (N (& $tr 148.2 $FGF_74 $K_INSTALL) 3))

# ---------------------------------------------------------------- 7. I2C / 时序
H1 '7. INA226 I2C 总线（AC-002）'
$Rpu = 2200.0
$tr_max = 300e-9   # Fast mode
$C_max = $tr_max / (0.8473 * $Rpu)
Line ("2.2k 上拉、Fast mode t_r<=300 ns -> 总线电容上限 {0} pF（含线缆+器件）" -f (N ($C_max * 1e12) 0))
foreach ($C in @(50e-12, 100e-12, 161e-12, 250e-12)) {
    $trv = 0.8473 * $Rpu * $C
    $v = if ($trv -lt 0.9 * $tr_max) { 'OK' } elseif ($trv -le 1.1 * $tr_max) { '临界' } else { '超 Fast-mode 上限' }
    Line ("  C={0,4} pF -> t_r={1,4} ns  {2}" -f (N ($C * 1e12) 0), (N ($trv * 1e9) 0), $v)
}
Line ("22 Ω 串阻在 3.3V 下对未上电器件的限流 = {0} mA（不足以阻断闩锁电流）" -f (N ((3.3 - 0.7) / 22 * 1000) 0))

# ---------------------------------------------------------------- 8. 连接器与电流裕度
H1 '8. 连接器与支路裕度（AC-001 / AC-005）'
$xt30_cont = 30.0   # E: XT30 标称最大电流，持续建议值通常为其 50-70%
Line ("XT30 标称 30 A（E）；母线最坏连续 {0} A -> 占用 {1} %；瞬态 {2} A -> 占用 {3} %" -f (N ($IGF_84 + ($totB * 5.0 / $eff_hi) / $V_84)), (N (100 * ($IGF_84 + ($totB * 5.0 / $eff_hi) / $V_84) / $xt30_cont) 1), (N $ipeak), (N (100 * $ipeak / $xt30_cont) 1))
Line ("FC 支路 3A 限流 vs 峰值 {0} A -> 裕度 {1} %；伴飞支路 3A vs {2} A -> 裕度 {3} %" -f (N $S1_FC[1]), (N (100 * (3 - $S1_FC[1]) / 3) 1), (N $S2_CP[1]), (N (100 * (3 - $S2_CP[1]) / 3) 1))

Line ''
Line '=== 计算结束 ==='
