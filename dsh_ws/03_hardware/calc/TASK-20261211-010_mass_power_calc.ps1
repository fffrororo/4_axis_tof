# TASK-20261211-010 质量/动力/BOM 评审复算脚本
# 用途：所有评审报告中的数值均由本脚本生成，保证可复现。
# 输入：codex_ws/01_requirements/references/motor-1104-4300kv-test-table.jpg（人工抄录）
#       codex_ws/03_hardware/SYSTEM_MASS_BUDGET_v0.1.md（质量分项）
# 运行：pwsh -File dsh_ws/03_hardware/calc/TASK-20261211-010_mass_power_calc.ps1
# 说明：只读计算并打印到 stdout，不写任何文件。

$ErrorActionPreference = 'Stop'
$R2 = { param($v) [math]::Round($v, 2) }
$R3 = { param($v) [math]::Round($v, 3) }
function Sec($t) { "`n===== $t =====" }

# ---------------- 1. 电机测试表：3030 折叠桨 @7.4 V ----------------
# 抄录自测试页表格（ESC 好赢乐天 10A）
$m3030 = @(
    [pscustomobject]@{ thr = 30;  A = 0.5; rpm = 12855; F = 20; P = 3.7  },
    [pscustomobject]@{ thr = 50;  A = 0.9; rpm = 16918; F = 36; P = 6.7  },
    [pscustomobject]@{ thr = 60;  A = 1.2; rpm = 12450; F = 43; P = 8.9  },
    [pscustomobject]@{ thr = 80;  A = 1.6; rpm = 21133; F = 56; P = 11.8 },
    [pscustomobject]@{ thr = 90;  A = 2.1; rpm = 23429; F = 72; P = 15.5 },
    [pscustomobject]@{ thr = 100; A = 2.5; rpm = 25066; F = 83; P = 18.5 }
)
$V = 7.4

Sec "1. 3030 表自洽性检查 (P=V*I, g/W, RPM 单调)"
"| 油门 | I(A) | RPM | F(g) | P表(W) | P=V*I | 差值 | g/W表 | g/W(V*I) | g/A | 4F(g) | 4I(A) |"
"| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"
foreach ($r in $m3030) {
    $pv = $V * $r.A
    "| {0}% | {1} | {2} | {3} | {4} | {5} | {6} | {7} | {8} | {9} | {10} | {11} |" -f `
        $r.thr, $r.A, $r.rpm, $r.F, $r.P, (& $R3 $pv), (& $R3 ($pv - $r.P)),
        [math]::Round($r.F / $r.P, 2), (& $R2 ($r.F / $pv)), (& $R2 ($r.F / $r.A)),
        (4 * $r.F), (& $R2 (4 * $r.A))
}

$rpmBad = @()
for ($i = 1; $i -lt $m3030.Count; $i++) {
    if ($m3030[$i].rpm -le $m3030[$i - 1].rpm) {
        $rpmBad += ("{0}% 的 RPM {1} 低于 {2}% 的 {3}" -f $m3030[$i].thr, $m3030[$i].rpm, $m3030[$i - 1].thr, $m3030[$i - 1].rpm)
    }
}
if ($rpmBad.Count -gt 0) { "RPM 单调性异常：" + ($rpmBad -join "；") } else { "RPM 单调性：正常" }

# ---------------- 2. GF 桨表（另一张表，电压各异） ----------------
$gf = @(
    [pscustomobject]@{ V = 3.70; prop = 'GF5030';        A = 2.75; F = 64.00;  P = 10.18 },
    [pscustomobject]@{ V = 4.00; prop = 'GF5030';        A = 3.11; F = 73.00;  P = 12.44 },
    [pscustomobject]@{ V = 4.20; prop = 'GF5030';        A = 3.26; F = 76.00;  P = 13.69 },
    [pscustomobject]@{ V = 7.40; prop = 'GF3018(两叶)';  A = 2.79; F = 94.00;  P = 20.65 },
    [pscustomobject]@{ V = 8.00; prop = 'GF3018(两叶)';  A = 3.10; F = 105.00; P = 24.80 },
    [pscustomobject]@{ V = 8.40; prop = 'GF3018(两叶)';  A = 3.37; F = 114.00; P = 28.31 }
)
Sec "2. GF 桨表自洽性 + 单点推力/电流"
"| 电压 | 桨 | F(g) | I(A) | P表(W) | P=V*I | g/W表 | g/W复算 | 4F(g) | 4I(A) |"
"| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"
foreach ($r in $gf) {
    "| {0} | {1} | {2} | {3} | {4} | {5} | {6} | {7} | {8} | {9} |" -f `
        $r.V, $r.prop, $r.F, $r.A, $r.P, (& $R2 ($r.V * $r.A)),
        [math]::Round($r.F / $r.P, 2), (& $R2 ($r.F / ($r.V * $r.A))), (4 * $r.F), (& $R2 (4 * $r.A))
}

# ---------------- 3. 推重比矩阵 ----------------
Sec "2b. 7.4 V 下 3030 与 GF3018 直接对比（同电压，不同测试批次）"
"| 桨 | 单机推力(g) | 单机电流(A) | g/A | g/W | 4机总推力(g) | 4机总电流(A) |"
"| --- | ---: | ---: | ---: | ---: | ---: | ---: |"
foreach ($c in @(
        [pscustomobject]@{ name = '3030 折叠 100%'; F = 83.0; A = 2.5;  P = 18.5 },
        [pscustomobject]@{ name = 'GF3018 两叶';    F = 94.0; A = 2.79; P = 20.65 }
    )) {
    "| {0} | {1} | {2} | {3} | {4} | {5} | {6} |" -f $c.name, $c.F, $c.A,
        (& $R2 ($c.F / $c.A)), (& $R2 ($c.F / $c.P)), (4 * $c.F), (& $R2 (4 * $c.A))
}
"GF3018 相对 3030：推力 +{0}%，电流 +{1}%，g/A {2}" -f `
    (& $R2 ((94.0 / 83.0 - 1) * 100)), (& $R2 ((2.79 / 2.5 - 1) * 100)), (& $R2 (94.0 / 2.79 - 83.0 / 2.5))

$T3030 = 4 * 83.0    # 332 g @7.4 V
$T3030_84 = 4 * 83.0 # 3030 表无 8.4 V 数据，仅 GF3018 有
$TGF = 4 * 94.0      # 376 g @7.4 V
$TGF84 = 4 * 114.0   # 456 g @8.4 V
"`n总推力：3030@7.4V = {0} g；GF3018@7.4V = {1} g；GF3018@8.4V = {2} g" -f $T3030, $TGF, $TGF84

$masses = 127.3, 145.8, 146, 150, 152, 158, 159, 160, 164, 165, 171, 175, 193
Sec "3. 推重比（基准推力，未做装机损失修正）"
"| 质量(g) | 3030 TR | GF3018@7.4 TR | GF3018@8.4 TR |"
"| ---: | ---: | ---: | ---: |"
foreach ($m in $masses) {
    "| {0} | {1} | {2} | {3} |" -f $m, (& $R3 ($T3030 / $m)), (& $R3 ($TGF / $m)), (& $R3 ($TGF84 / $m))
}

# ---------------- 4. 装机损失 / 电压跌落灵敏度 ----------------
Sec "4. 装机推力损失灵敏度（3030，TR = T*k/m）"
$factors = 1.00, 0.95, 0.93, 0.90, 0.85
"| 质量(g) | k=1.00 | k=0.95 | k=0.93 | k=0.90 | k=0.85 |"
"| ---: | ---: | ---: | ---: | ---: | ---: |"
foreach ($m in 145.8, 150, 152, 158, 160, 164, 165) {
    $cells = @()
    foreach ($k in $factors) { $cells += (& $R3 ($T3030 * $k / $m)) }
    "| {0} | {1} |" -f $m, ($cells -join ' | ')
}
"`nGF3018@7.4V 同样修正："
"| 质量(g) | k=1.00 | k=0.95 | k=0.93 | k=0.90 | k=0.85 |"
"| ---: | ---: | ---: | ---: | ---: | ---: |"
foreach ($m in 150, 160, 165) {
    $cells = @()
    foreach ($k in $factors) { $cells += (& $R3 ($TGF * $k / $m)) }
    "| {0} | {1} |" -f $m, ($cells -join ' | ')
}

# ---------------- 5. 闸门对应的最大允许质量 ----------------
Sec "5. 各推重比闸门允许的最大整机质量 (g)"
"| 推力源 | 总推力(g) | 2.0:1 | 2.1:1 | 2.2:1 |"
"| --- | ---: | ---: | ---: | ---: |"
foreach ($src in @(
        [pscustomobject]@{ n = '3030@7.4V'; T = $T3030 },
        [pscustomobject]@{ n = 'GF3018@7.4V'; T = $TGF },
        [pscustomobject]@{ n = '3030@7.4V 装机0.93'; T = $T3030 * 0.93 }
    )) {
    "| {0} | {1} | {2} | {3} | {4} |" -f $src.n, (& $R2 $src.T),
        (& $R2 ($src.T / 2.0)), (& $R2 ($src.T / 2.1)), (& $R2 ($src.T / 2.2))
}

# ---------------- 6. 质量表复算 ----------------
$massRows = @(
    [pscustomobject]@{ c = '结构'; n = '110-130mm 机架、TPU'; lo = 18.0; ba = 21.0; hi = 25.0 },
    [pscustomobject]@{ c = '动力'; n = '4x1104 电机';          lo = 22.8; ba = 22.8; hi = 24.0 },
    [pscustomobject]@{ c = '动力'; n = '3030 桨及固定件';      lo = 5.0;  ba = 6.0;  hi = 7.0  },
    [pscustomobject]@{ c = '动力'; n = '4合1 电调';            lo = 8.0;  ba = 10.0; hi = 12.0 },
    [pscustomobject]@{ c = '飞控'; n = 'H743 飞控板';          lo = 7.0;  ba = 9.0;  hi = 12.0 },
    [pscustomobject]@{ c = '飞控'; n = '电源与信号线束';       lo = 4.0;  ba = 5.0;  hi = 7.0  },
    [pscustomobject]@{ c = '通信'; n = 'ELRS 接收机';          lo = 1.5;  ba = 2.0;  hi = 3.0  },
    [pscustomobject]@{ c = '能源'; n = '2S 450mAh 80C';        lo = 25.0; ba = 27.0; hi = 30.0 },
    [pscustomobject]@{ c = '感知'; n = '6x TOFSense-M';        lo = 15.0; ba = 15.0; hi = 15.0 },
    [pscustomobject]@{ c = '感知'; n = 'ToF 线束/连接器/支架'; lo = 5.0;  ba = 7.0;  hi = 10.0 },
    [pscustomobject]@{ c = '计算'; n = 'LicheeRV Nano';        lo = 7.0;  ba = 8.0;  hi = 11.0 },
    [pscustomobject]@{ c = '计算'; n = '伴飞载板/线束/安装';   lo = 3.0;  ba = 5.0;  hi = 8.0  },
    [pscustomobject]@{ c = '装配'; n = '紧固件/绑带/脚垫';     lo = 6.0;  ba = 8.0;  hi = 11.0 }
)
$sLo = ($massRows | Measure-Object -Property lo -Sum).Sum
$sBa = ($massRows | Measure-Object -Property ba -Sum).Sum
$sHi = ($massRows | Measure-Object -Property hi -Sum).Sum

Sec "6. 质量表复算"
"低值合计 = {0} g（原文 127.3，差 {1}）" -f (& $R2 $sLo), (& $R2 ($sLo - 127.3))
"基线合计 = {0} g（原文 146.0，差 {1}）" -f (& $R2 $sBa), (& $R2 ($sBa - 146.0))
"高值合计 = {0} g（原文 175.0，差 {1}）" -f (& $R2 $sHi), (& $R2 ($sHi - 175.0))
"电机基线 = 4 x 5.7 = {0} g；商品页 6 g/个 = {1} g；差 {2} g" -f (& $R2 (4 * 5.7)), (& $R2 (4 * 6.0)), (& $R2 (4 * 6.0 - 4 * 5.7))
"干重(150 g - 27 g 电池) = {0} g；基线 {1} g 对应干重 {2} g" -f 123, (& $R2 $sBa), (& $R2 ($sBa - 27))

# 用户已确认 4 个独立电调情形
$escIndep = @( [pscustomobject]@{ n = '独立电调 3.0g/只'; add = 4 * 3.0 - 10.0 },
               [pscustomobject]@{ n = '独立电调 4.0g/只'; add = 4 * 4.0 - 10.0 },
               [pscustomobject]@{ n = '独立电调 4.5g/只'; add = 4 * 4.5 - 10.0 } )
Sec "6b. 改为 4 个独立电调（相对 4合1 10 g 的增量）"
foreach ($e in $escIndep) {
    $tot = $sBa + $e.add
    "| {0} | 增量 {1} g | 整机 {2} g | 3030 TR {3} |" -f $e.n, (& $R2 $e.add), (& $R2 $tot), (& $R3 ($T3030 / $tot))
}

# ---------------- 7. 悬停电流（分段线性插值） ----------------
function Get-HoverAmps {
    param([double]$Mass, [double]$Overhead)
    $Fpm = $Mass / 4.0
    $pts = $m3030 | Sort-Object F
    $iPerMotor = $null
    if ($Fpm -le $pts[0].F) { $iPerMotor = $pts[0].A }
    else {
        for ($i = 0; $i -lt $pts.Count - 1; $i++) {
            $a = $pts[$i]; $b = $pts[$i + 1]
            if ($Fpm -ge $a.F -and $Fpm -le $b.F) {
                $w = ($Fpm - $a.F) / ($b.F - $a.F)
                $iPerMotor = $a.A + $w * ($b.A - $a.A)
                break
            }
        }
        if ($null -eq $iPerMotor) { $iPerMotor = $pts[-1].A }
    }
    return 4.0 * $iPerMotor + $Overhead
}

Sec "7. 悬停电流与续航"
"| 整机(g) | 每桨推力(g) | 电机4路(A) | +0.3A 整机 | +0.6A 整机 | 450mAh 理想(min) | 450mAh 工程0.8x(min) |"
"| ---: | ---: | ---: | ---: | ---: | ---: | ---: |"
$endurance = @()
foreach ($m in 127.3, 145.8, 146, 150, 152, 158, 159, 160, 164, 165, 171) {
    $iElec = Get-HoverAmps -Mass $m -Overhead 0.0
    $iLow  = Get-HoverAmps -Mass $m -Overhead 0.3
    $iHigh = Get-HoverAmps -Mass $m -Overhead 0.6
    $usable = 0.450 * 0.80
    $tIdeal = $usable / $iLow * 60.0
    "| {0} | {1} | {2} | {3} | {4} | {5} | {6} |" -f $m, (& $R2 ($m / 4.0)), (& $R3 $iElec), (& $R3 $iLow), (& $R3 $iHigh), (& $R2 $tIdeal), (& $R2 ($tIdeal * 0.80))
    $endurance += [pscustomobject]@{ m = $m; iLow = $iLow; iHigh = $iHigh }
}

"`n三档电池（沿用原文 0.8 可用容量系数与 0.80 工程系数）"
"| 电池 | 电池g | 整机g(干重146-27=119) | 电压档 | 悬停电流(A) | 理想(min) | 工程(min) |"
"| --- | ---: | ---: | --- | ---: | ---: | ---: |"
foreach ($b in @(
        [pscustomobject]@{ cap = 450; m = 27 },
        [pscustomobject]@{ cap = 650; m = 40 },
        [pscustomobject]@{ cap = 850; m = 52 }
    )) {
    $dry = 145.8 - 27.0
    $tot = $dry + $b.m
    $i = Get-HoverAmps -Mass $tot -Overhead 0.45
    $usable = ($b.cap / 1000.0) * 0.80
    "| 2S {0}mAh | {1} | {2} | {3}g 整机 | {4} | {5} | {6} |" -f `
        $b.cap, $b.m, (& $R2 $tot), (& $R2 $tot), (& $R3 $i), (& $R2 ($usable / $i * 60)), (& $R2 ($usable / $i * 60 * 0.80))
}

# ---------------- 8. 电池与电调约束 ----------------
Sec "8. 电池/电调电流约束"
$iFull74 = 10.0
$iFull84 = 13.48
"3030 @7.4V 四电机 = {0} A；GF3018 @8.4V 四电机 = {1} A" -f $iFull74, $iFull84
foreach ($cap in 0.450, 0.650, 0.850) {
    "  {0}mAh: 10A = {1}C；13.5A = {2}C" -f ($cap * 1000), (& $R2 (10.0 / $cap)), (& $R2 (13.48 / $cap))
}
"  450mAh@80C 理论持续 = {0} A" -f (0.450 * 80)
"  电调 15A 总能力对 13.48A 的余量 = {0}%" -f (& $R2 ((15 - 13.48) / 13.48 * 100))
"  INA186A2 (50V/V) + 0.5mOhm: 10A -> {0} mV -> {1} V 输出；13.5A -> {2} mV" -f (& $R2 (10 * 0.0005 * 1000)), (& $R3 (10 * 0.0005 * 50)), (& $R2 (13.48 * 0.0005 * 1000))
"  分流电阻功耗: 10A -> {0} W；13.5A -> {1} W" -f (& $R2 (100 * 0.0005)), (& $R2 (13.48 * 13.48 * 0.0005))

# ---------------- 9. 5V / 3.3V 电源预算 ----------------
Sec "9. 5V 支路预算（估算，E 级）"
$loads = @(
    [pscustomobject]@{ n = 'LicheeRV Nano (SG2002+WiFi6)'; lo = 0.50; hi = 1.50 },
    [pscustomobject]@{ n = '6x TOFSense-M (0.1-0.2A/个)';  lo = 0.60; hi = 1.20 },
    [pscustomobject]@{ n = 'ELRS 接收机';                  lo = 0.10; hi = 0.20 },
    [pscustomobject]@{ n = 'LED/蜂鸣器/杂项';              lo = 0.05; hi = 0.10 }
)
"| 负载 | 低(A) | 高(A) |"
"| --- | ---: | ---: |"
foreach ($l in $loads) { "| {0} | {1} | {2} |" -f $l.n, $l.lo, $l.hi }
$l5lo = ($loads | Measure-Object -Property lo -Sum).Sum
$l5hi = ($loads | Measure-Object -Property hi -Sum).Sum
"| **合计** | **{0}** | **{1}** |" -f (& $R2 $l5lo), (& $R2 $l5hi)
"TPS22918 (2A) 余量：低载 {0}%，高载 {1}%" -f (& $R2 ((2.0 - $l5lo) / 2.0 * 100)), (& $R2 ((2.0 - $l5hi) / 2.0 * 100))
"TPS62130A (3A) 余量：低载 {0}%，高载 {1}%" -f (& $R2 ((3.0 - $l5lo) / 3.0 * 100)), (& $R2 ((3.0 - $l5hi) / 3.0 * 100))
"5V@2.5A 输出 12.5W，效率 90% 时耗散 {0} W" -f (& $R2 (12.5 * (1 / 0.90 - 1)))
"对应 2S 输入电流 = {0} A" -f (& $R3 (12.5 / 0.9 / 7.4))

# 电机直接挂在电池上，不经过 DC-DC；只有 5V 支路有 88% 转换损耗
$pMotor = 74.0
"`n电池侧功率：电机 {0} W + 5V 支路 {1}-{2} W(含88%转换) = {3}-{4} W" -f `
    $pMotor, (& $R2 ($l5lo * 5 / 0.88)), (& $R2 ($l5hi * 5 / 0.88)), `
    (& $R2 ($pMotor + $l5lo * 5 / 0.88)), (& $R2 ($pMotor + $l5hi * 5 / 0.88))
"对应 2S 电池平均电流 = {0}-{1} A" -f `
    (& $R2 (($pMotor + $l5lo * 5 / 0.88) / 7.4)), (& $R2 (($pMotor + $l5hi * 5 / 0.88) / 7.4))

"`n===== 计算完成 ====="
