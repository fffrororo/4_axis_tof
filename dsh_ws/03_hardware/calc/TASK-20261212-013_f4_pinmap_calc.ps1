# TASK-20261212-013 F405 + VL53 I2C 引脚/接口评审复算脚本
# 只读、只打印，不写任何文件。
# 所有输入为硬编码常量，来源见评审报告 §2；标注 [E] 的为工程估算。
# 运行：pwsh -NoProfile -File <本文件>

$ErrorActionPreference = 'Stop'

function Head($t) { "`n===== $t =====" }

# ---------------------------------------------------------------- 1. GPIO 清单
Head '1. LQFP-64 可用 GPIO 与占用统计'

# STM32F405RGT6 LQFP-64：PA0-15, PB0-15, PC0-15, PD2, PH0, PH1
$gpio = @()
$gpio += 0..15 | ForEach-Object { 'PA{0}' -f $_ }
$gpio += 0..15 | ForEach-Object { 'PB{0}' -f $_ }
$gpio += 0..15 | ForEach-Object { 'PC{0}' -f $_ }
$gpio += 'PD2'
$gpio += 'PH0', 'PH1'

"GPIO 总数 (LQFP-64)            : {0}" -f $gpio.Count

# 引脚表 v0.1 的全部分配（功能 / 说明）
$assign = [ordered]@{
    'PB6'  = 'I2C1_SCL (mux+BMP390+INA226 主总线)'
    'PB7'  = 'I2C1_SDA (mux+BMP390+INA226 主总线)'
    'PC3'  = 'TCA9548A RESET (低有效)'
    'PC2'  = 'ToF 3V3 负载开关 EN (高有效)'
    'PA15' = 'L5CX 前向 XSHUT (JTDI)'
    'PC4'  = 'L1X 后向 XSHUT'
    'PC5'  = 'L1X 左向 XSHUT'
    'PB0'  = 'L1X 右向 XSHUT'
    'PB1'  = 'L1X 上向 XSHUT'
    'PB8'  = 'L1X 下向 XSHUT'
    'PB2'  = 'L5CX 前向 INT (BOOT1)'
    'PA0'  = 'L1X 后向 INT (WKUP)'
    'PA1'  = 'L1X 左向 INT'
    'PB3'  = 'L1X 右向 INT (JTDO)'
    'PB4'  = 'L1X 上向 INT (NJTRST)'
    'PB5'  = 'L1X 下向 INT'
    'PA2'  = 'USART2_TX (CRSF)'
    'PA3'  = 'USART2_RX (CRSF)'
    'PC12' = 'UART5_TX (伴飞)'
    'PD2'  = 'UART5_RX (伴飞)'
    'PB9'  = '伴飞 EN (低有效)'
    'PC10' = '伴飞 RESET (低有效)'
    'PB11' = 'TIM2_CH4 / GPIO 时间同步'
    'PC6'  = 'TIM8_CH1 (M1 DShot)'
    'PC7'  = 'TIM8_CH2 (M2)'
    'PC8'  = 'TIM8_CH3 (M3)'
    'PC9'  = 'TIM8_CH4 (M4)'
    'PA4'  = 'SPI1_NSS (ICM-42688)'
    'PA5'  = 'SPI1_SCK'
    'PA6'  = 'SPI1_MISO'
    'PA7'  = 'SPI1_MOSI'
    'PB10' = 'IMU INT1'
    'PB12' = 'SPI2_NSS (W25Q128)'
    'PB13' = 'SPI2_SCK'
    'PB14' = 'SPI2_MISO'
    'PB15' = 'SPI2_MOSI'
    'PA11' = 'USB_OTG_FS_DM'
    'PA12' = 'USB_OTG_FS_DP'
    'PA13' = 'SWDIO'
    'PA14' = 'SWCLK'
    'PH0'  = 'HSE_IN 8 MHz'
    'PH1'  = 'HSE_OUT'
    'PC0'  = 'ADC123_IN10 VBAT_SENSE'
    'PC1'  = 'ADC123_IN11 USB VBUS 检测'
    'PA8'  = 'TIM1_CH1 WS2812'
    'PC13' = '蜂鸣器 NMOS 栅极'
}

$used = @($assign.Keys)
"已分配引脚数                    : {0}" -f $used.Count

# 重复分配检查
$dup = $used | Group-Object | Where-Object Count -gt 1
"重复分配                        : {0}" -f (($dup | ForEach-Object Name) -join ',' + $(if ($dup) { '' } else { '无' }))

# 是否都是合法 GPIO
$invalid = $used | Where-Object { $gpio -notcontains $_ }
"不在 LQFP-64 GPIO 集合内的引脚   : {0}" -f ($(if ($invalid) { $invalid -join ',' } else { '无' }))

$free = $gpio | Where-Object { $used -notcontains $_ }
"空闲引脚 ({0})                  : {1}" -f $free.Count, ($free -join ', ')
"占用率                          : {0:N1} %" -f (100.0 * $used.Count / $gpio.Count)

# 按功能分组计数
$groups = [ordered]@{
    'I2C1 主总线'      = @('PB6','PB7')
    'ToF 电源 / mux 复位' = @('PC2','PC3')
    'ToF XSHUT'        = @('PA15','PC4','PC5','PB0','PB1','PB8')
    'ToF INT'          = @('PB2','PA0','PA1','PB3','PB4','PB5')
    '接收机 UART'      = @('PA2','PA3')
    '伴飞 UART/控制'   = @('PC12','PD2','PB9','PC10','PB11')
    '电机输出'         = @('PC6','PC7','PC8','PC9')
    'IMU'              = @('PA4','PA5','PA6','PA7','PB10')
    '日志 Flash'       = @('PB12','PB13','PB14','PB15')
    'USB'              = @('PA11','PA12')
    'SWD + HSE'        = @('PA13','PA14','PH0','PH1')
    'ADC'              = @('PC0','PC1')
    '人机'             = @('PA8','PC13')
}
"`n功能分组:"
foreach ($k in $groups.Keys) { "  {0,-22} {1,2} 脚 : {2}" -f $k, $groups[$k].Count, ($groups[$k] -join ' ') }

# ---------------------------------------------------------------- 2. AF 核对
Head '2. 复用功能 (AF) 核对 —— 期望 AF 取自 stm32f405_af.csv'

# 名称, 引脚, 外设信号, 数据手册 AF 号
$af = @(
    @{Func='I2C1_SCL'; Pin='PB6';  Sig='I2C1_SCL'; AF=4},
    @{Func='I2C1_SDA'; Pin='PB7';  Sig='I2C1_SDA'; AF=4},
    @{Func='USART2_TX'; Pin='PA2'; Sig='USART2_TX'; AF=7},
    @{Func='USART2_RX'; Pin='PA3'; Sig='USART2_RX'; AF=7},
    @{Func='UART5_TX';  Pin='PC12'; Sig='UART5_TX';  AF=8},
    @{Func='UART5_RX';  Pin='PD2';  Sig='UART5_RX';  AF=8},
    @{Func='TIM8_CH1';  Pin='PC6';  Sig='TIM8_CH1';  AF=3},
    @{Func='TIM8_CH2';  Pin='PC7';  Sig='TIM8_CH2';  AF=3},
    @{Func='TIM8_CH3';  Pin='PC8';  Sig='TIM8_CH3';  AF=3},
    @{Func='TIM8_CH4';  Pin='PC9';  Sig='TIM8_CH4';  AF=3},
    @{Func='SPI1_NSS';  Pin='PA4';  Sig='SPI1_NSS';  AF=5},
    @{Func='SPI1_SCK';  Pin='PA5';  Sig='SPI1_SCK';  AF=5},
    @{Func='SPI1_MISO'; Pin='PA6';  Sig='SPI1_MISO'; AF=5},
    @{Func='SPI1_MOSI'; Pin='PA7';  Sig='SPI1_MOSI'; AF=5},
    @{Func='SPI2_NSS';  Pin='PB12'; Sig='SPI2_NSS';  AF=5},
    @{Func='SPI2_SCK';  Pin='PB13'; Sig='SPI2_SCK';  AF=5},
    @{Func='SPI2_MISO'; Pin='PB14'; Sig='SPI2_MISO'; AF=5},
    @{Func='SPI2_MOSI'; Pin='PB15'; Sig='SPI2_MOSI'; AF=5},
    @{Func='OTG_FS_DM'; Pin='PA11'; Sig='OTG_FS_DM'; AF=10},
    @{Func='OTG_FS_DP'; Pin='PA12'; Sig='OTG_FS_DP'; AF=10},
    @{Func='TIM1_CH1';  Pin='PA8';  Sig='TIM1_CH1';  AF=1},
    @{Func='TIM2_CH4';  Pin='PB11'; Sig='TIM2_CH4';  AF=1}
)
$af | ForEach-Object -Process {
    '  {0,-10} {1,-5} AF{2,-3} {3}' -f $_.Func, $_.Pin, $_.AF, $_.Sig
} | Out-String | Write-Output

# 每个已用引脚上的"其它 AF"，用于识别隐藏冲突
Head '2b. 已用引脚上的其他 AF（潜在复用冲突源）'
$otherAF = @{
    'PB6'  = 'USART1_TX(AF7), TIM4_CH1(AF2), CAN2_TX(AF9), DCMI_D5(AF13)'
    'PB7'  = 'USART1_RX(AF7), TIM4_CH2(AF2), FSMC_NL(AF12)'
    'PB8'  = 'I2C1_SCL(AF4!), TIM4_CH3(AF3), CAN1_RX(AF9), ETH_MII_TXD3(AF11)'
    'PB9'  = 'SPI2_NSS(AF5!), I2C1_SDA(AF4!), TIM4_CH4(AF3), CAN1_TX(AF9)'
    'PA15' = 'JTDI(复位默认), TIM2_CH1(AF1), SPI1_NSS(AF5), SPI3_NSS(AF6)'
    'PB3'  = 'JTDO/TRACESWO(复位默认,输出), TIM2_CH2(AF1), SPI1_SCK(AF5), SPI3_SCK(AF6)'
    'PB4'  = 'NJTRST(复位默认,输入上拉), TIM3_CH1(AF2), SPI1_MISO(AF5), SPI3_MISO(AF6)'
    'PB5'  = 'I2C1_SMBA(AF4), SPI1_MOSI(AF5), SPI3_MOSI(AF6), CAN2_RX(AF9)'
    'PB2'  = '无 AF（纯 GPIO），复位时作为 BOOT1 采样'
    'PB10' = 'TIM2_CH3(AF1), I2C2_SCL(AF4), SPI2_SCK(AF5), USART3_TX(AF7)'
    'PB11' = 'TIM2_CH4(AF1), I2C2_SDA(AF4), USART3_RX(AF7)'
    'PC2'  = 'SPI2_MISO(AF5), ADC123_IN12'
    'PC3'  = 'SPI2_MOSI(AF5), ADC123_IN13'
    'PC4'  = 'ADC123_IN14, ETH_MII_RXD0(AF11)'
    'PC5'  = 'ADC123_IN15, ETH_MII_RXD1(AF11)'
    'PC6'  = 'TIM3_CH1(AF2), USART6_TX(AF8), SDIO_D6, DCMI_D0'
    'PC7'  = 'TIM3_CH2(AF2), USART6_RX(AF8), SDIO_D7, DCMI_D1'
    'PC8'  = 'TIM3_CH3(AF2), USART6_CK(AF8), SDIO_D0, DCMI_D2'
    'PC9'  = 'TIM3_CH4(AF2), I2C3_SDA(AF4), MCO2(AF0), SDIO_D1, DCMI_D3'
    'PA0'  = 'TIM2_CH1(AF1), TIM5_CH1(AF2), TIM8_ETR(AF3), UART4_TX(AF8), ADC123_IN0, WKUP'
    'PA1'  = 'TIM2_CH2(AF1), TIM5_CH2(AF2), UART4_RX(AF8), ADC123_IN1'
    'PA4'  = 'SPI3_NSS(AF6), USART2_CK(AF7), DCMI_HSYNC, ADC12_IN4'
    'PA5'  = 'TIM2_CH1(AF1), TIM8_CH1N(AF3), ADC12_IN5'
    'PA6'  = 'TIM1_BKIN(AF1), TIM3_CH1(AF2), TIM8_BKIN(AF3), TIM13_CH1(AF9), DCMI_PIXCK, ADC12_IN6'
    'PA7'  = 'TIM1_CH1N(AF1), TIM3_CH2(AF2), TIM8_CH1N(AF3), TIM14_CH1(AF9), ETH_MII_RX_DV(AF11), ADC12_IN7'
    'PB12' = 'TIM1_BKIN(AF1), I2C2_SMBA(AF4), USART3_CK(AF7), CAN2_RX(AF9), ETH_MII_TXD0(AF11)'
    'PB13' = 'TIM1_CH1N(AF1), USART3_CTS(AF7), CAN2_TX(AF9), ETH_MII_TXD1(AF11)'
    'PB14' = 'TIM1_CH2N(AF1), TIM8_CH2N(AF3), USART3_RTS(AF7), TIM12_CH1(AF9)'
    'PB15' = 'TIM1_CH3N(AF1), TIM8_CH3N(AF3), TIM12_CH2(AF9), RTC_REFIN(AF0)'
    'PA8'  = 'MCO1(AF0), I2C3_SCL(AF4), USART1_CK(AF7), OTG_FS_SOF(AF10)'
    'PA11' = 'TIM1_CH4(AF1), USART1_CTS(AF7), CAN1_RX(AF9)'
    'PA12' = 'TIM1_ETR(AF1), USART1_RTS(AF7), CAN1_TX(AF9)'
    'PA13' = 'JTMS/SWDIO（复位默认）'
    'PA14' = 'JTCK/SWCLK（复位默认）'
    'PC10' = 'USART3_TX(AF7), UART4_TX(AF8), SPI3_SCK(AF6), SDIO_D2, DCMI_D8'
    'PC12' = 'UART5_TX(AF8), USART3_CK(AF7), SPI3_MOSI(AF6), SDIO_CK, DCMI_D9'
    'PD2'  = 'UART5_RX(AF8), TIM3_ETR(AF2), SDIO_CMD(AF12), DCMI_D11'
    'PC13' = '无 AF；备份域引脚（驱动 ≤3 mA、≤2 MHz）'
}
$otherAF.Keys | Sort-Object | ForEach-Object { '  {0,-5} : {1}' -f $_, $otherAF[$_] } | Out-String | Write-Output

# ---------------------------------------------------------------- 3. EXTI
Head '3. EXTI 线号冲突检查（同一线号只能选一个端口）'
$intPins = @('PB2','PA0','PA1','PB3','PB4','PB5','PB10')
$exti = $intPins | ForEach-Object {
    [pscustomobject]@{ Pin = $_; Line = [int]([regex]::Match($_, '\d+').Value) }
}
$exti | Format-Table -AutoSize | Out-String | Write-Output
$eDup = $exti | Group-Object Line | Where-Object Count -gt 1
"EXTI 线号重复: {0}" -f ($(if ($eDup) { ($eDup | ForEach-Object { "EXTI$($_.Name)" }) -join ',' } else { '无' }))

# ---------------------------------------------------------------- 4. I2C 电气
Head '4. I2C 上拉 / 上升时间（tr = 0.8473 x R x C，Fast-mode 上限 300 ns）'
$Ctot = 100, 150, 200, 300
$Rs   = 3300, 2200, 1500, 1100, 1000
$rows = foreach ($r in $Rs) {
    foreach ($c in $Ctot) {
        $tr = 0.8473 * $r * ($c * 1e-12) * 1e9
        [pscustomobject]@{
            'R (ohm)' = $r
            'C (pF)'  = $c
            'tr (ns)' = [math]::Round($tr, 1)
            'Fast 300ns' = $(if ($tr -le 300) { 'OK' } else { 'FAIL' })
            'I_pull (mA)' = [math]::Round(3.3 / $r * 1000, 2)
        }
    }
}
$rows | Format-Table -AutoSize | Out-String | Write-Output

$rPar = 1.0 / (1.0/2200 + 1.0/2200)
"FC 2.2k 与 PDB 2.2k 并联 = {0:N0} ohm，单线灌电流 {1:N2} mA" -f $rPar, (3.3/$rPar*1000)
"100 pF 时并联上升时间 = {0:N0} ns；300 pF 时 = {1:N0} ns" -f (0.8473*$rPar*100e-12*1e9), (0.8473*$rPar*300e-12*1e9)

# VOL 校核：I2C 规定 VOL(max)=0.4 V @ 3 mA 灌电流
"单端 2.2k 灌电流 {0:N2} mA < 3 mA（I2C 规定条件）: {1}" -f (3.3/2200*1000), $(if ((3.3/2200*1000) -le 3) { 'OK' } else { 'FAIL' })
"并联 1.1k 灌电流 {0:N2} mA : {1}" -f (3.3/$rPar*1000), $(if ((3.3/$rPar*1000) -le 3) { 'OK(仅数值)' } else { '超 3 mA 规范条件' })

# ---------------------------------------------------------------- 5. I2C 带宽
Head '5. I2C 总线负载预算 (400 kHz)'
# [E] 每帧/每次读数的事务字节数 = 载荷 + 4 B 事务开销 + ULD 轮询
$sensors = @(
    @{Name='VL53L5CX 8x8 (CH0)'; Rate=15;  Payload=340; Poll=100; N=1},
    @{Name='VL53L1X x5 (CH1-5)';  Rate=40;  Payload=30;  Poll=18;  N=5},
    @{Name='BMP390';             Rate=25;  Payload=6;   Poll=2;   N=1},
    @{Name='INA226';             Rate=20;  Payload=4;   Poll=2;   N=1}
)
$totBps = 0
foreach ($s in $sensors) {
    $per = $s.Payload + 4 + $s.Poll
    $bps = $per * $s.Rate * $s.N
    $totBps += $bps
    "  {0,-22} {1,3} Hz x{2}  {3,4} B/次  -> {4,7:N0} B/s" -f $s.Name, $s.Rate, $s.N, $per, $bps
}
$bitsPerByte = 9   # 8 data + 1 ack
$rawBps = 400000 / $bitsPerByte
"`n合计载荷            : {0:N0} B/s" -f $totBps
"400 kHz 理论吞吐    : {0:N0} B/s (9 bit/byte)" -f $rawBps
"总线占用率          : {0:N1} %" -f (100.0 * $totBps / $rawBps)
$l5 = (340 + 4 + 100) * 15
"L5CX 单帧 444 B -> 传输 {0:N1} ms，占 66.7 ms 帧周期的 {1:N1} %" -f ($l5/ $rawBps * 1000 / 15), (100.0 * ($l5/$rawBps*1000/15) / 66.7)
"2 倍速率 (30/80 Hz) 时占用率 : {0:N1} %" -f (200.0 * $totBps / $rawBps)

# ---------------------------------------------------------------- 6. 3.3V / 5V 预算
Head '6. FC 电源预算 (3.3V 侧 -> 5V 输入)'
$loads = @(
    @{Name='STM32F405 @168MHz (+Flash 执行)'; Typ=90;   Max=130},
    @{Name='ICM-42688-P';                     Typ=1.0;  Max=1.5},
    @{Name='BMP390';                          Typ=0.7;  Max=1.0},
    @{Name='W25Q128 (写入峰值)';              Typ=1;    Max=20},
    @{Name='6x ToF (方案 A 合计, 引自 HW-TOF-001 §4)'; Typ=350; Max=500},
    @{Name='ESD/上拉/漏电/余量';              Typ=5;    Max=10}
)
$ty = 0.0; $mx = 0.0
foreach ($l in $loads) { $ty += $l.Typ; $mx += $l.Max; "  {0,-46} typ {1,6:N1} mA  max {2,6:N1} mA" -f $l.Name, $l.Typ, $l.Max }
"  {0,-46} typ {1,6:N1} mA  max {2,6:N1} mA" -f '合计 (3.3V 轨)', $ty, $mx
$eta = 0.90
$i5_ty = $ty * 3.3 / (5.0 * $eta) / 1000
$i5_mx = $mx * 3.3 / (5.0 * $eta) / 1000
"`n3.3V buck 效率假设 {0:P0}" -f $eta
"5V 输入电流 (3.3V 轨折算) : typ {0:N0} mA / max {1:N0} mA" -f ($i5_ty*1000), ($i5_mx*1000)
$i5_leds = 0.060
"加 WS2812 一颗全白 60 mA    : max {0:N0} mA" -f (($i5_mx + $i5_leds)*1000)
"PDB FC 5V eFuse ILIM=1.5 A : 余量 {0:N2}x (max 工况)" -f (1.5 / ($i5_mx + $i5_leds))
"TPS6282533 2 A 能力        : 余量 {0:N2}x (max 工况, 3.3V 侧)" -f (2000/$mx)
"TPS7A2033 300 mA (IMU+baro): 占用 {0:N1} mA, 余量 {1:N1}x" -f (1.0+0.7), (300/(1.0+0.7))

# ---------------------------------------------------------------- 7. Flash
Head '7. STM32F405RG 1 MB Flash 分区与预算'
$sectors = @(16,16,16,16,64,128,128,128,128,128,128,128)
"扇区表 (KB): {0}  合计 {1} KB" -f ($sectors -join ','), ($sectors | Measure-Object -Sum).Sum
$boot = 48      # [E] PX4 bootloader 典型占用（3 x 16 KB 扇区）
$storage = 32   # [E] 参数 + 板级存储（2 x 16 KB 扇区）
$app = 1024 - $boot - $storage
"bootloader 预留 [E]      : {0} KB" -f $boot
"参数/存储预留 [E]        : {0} KB" -f $storage
"应用可用                 : {0} KB ({1:N0} B)" -f $app, ($app*1024)

$inc = @(
    @{Name='TCA9548A 驱动 (含 6 通道管理)'; Code=1.5; Data=0.2},
    @{Name='VL53L1X 驱动 x5 (共享一份)';    Code=4.0; Data=0.5},
    @{Name='VL53L5CX ULD + 适配层 [E]';     Code=12.0; Data=3.0},
    @{Name='六向 ToF 管理器/失效状态机';    Code=4.0; Data=0.5},
    @{Name='避障判据 + 参数定义';           Code=6.0; Data=1.0}
)
$ci = 0.0; $di = 0.0
foreach ($i in $inc) { $ci += $i.Code; $di += $i.Data; "  {0,-38} code {1,5:N1} KB  data {2,4:N1} KB" -f $i.Name, $i.Code, $i.Data }
"  {0,-38} code {1,5:N1} KB  data {2,4:N1} KB" -f '增量合计 [E]', $ci, $di
$base = $app - $ci - $di
"留给 PX4 本体 + 现有驱动 : {0:N1} KB" -f $base
"判定门: 若构建后剩余 < 64 KB，则不可接受" | Write-Output
"  -> PX4 本体 + 现有驱动超过 {0:N1} KB 即触发该门" -f ($base - 64)
"  -> 若 ULD 实际为 25 KB，则留给 PX4 的本体上限降为 {0:N1} KB" -f ($base - 13)
"外置 W25Q128 已承担日志，不再占内部 Flash（板级 log backend）" | Write-Output

# ---------------------------------------------------------------- 8. 连接器边沿预算
Head '8. 30.5 mm 方板边沿/面积预算 [E]'
$side = 30.5
$peri = 4 * $side
"板周长                   : {0:N1} mm" -f $peri
$conn = @(
    @{Name='JST-SH 6-pin x6 (ToF)'; W=4.25; N=6},
    @{Name='JST-GH 8-pin (伴飞)';   W=7.5;  N=1},
    @{Name='JST-GH 4-pin (CRSF)';   W=5.0;  N=1},
    @{Name='JST-GH 6-pin (PDB)';    W=7.5;  N=1},
    @{Name='USB-C';                 W=9.0;  N=1},
    @{Name='4 电机焊盘/排针';       W=10.0; N=1}
)
$wsum = 0.0
foreach ($c in $conn) { $w = $c.W * $c.N; $wsum += $w; "  {0,-28} x{1}  边沿 {2,5:N1} mm" -f $c.Name, $c.N, $w }
"  合计占用边沿           : {0:N1} mm ({1:N0} % 周长)" -f $wsum, (100*$wsum/$peri)
"  剩余可布边沿           : {0:N1} mm" -f ($peri - $wsum)
"30.5 mm 方形面积          : {0:N1} mm^2；平均每连接器可用面积 {1:N1} mm^2" -f ($side*$side), ($side*$side/ ($conn | Measure-Object N -Sum).Sum)

# ---------------------------------------------------------------- 9. 摘要
Head '9. 摘要'
"GPIO 占用        : {0}/{1} ({2:N1} %)，空闲 {3} 个" -f $used.Count, $gpio.Count, (100*$used.Count/$gpio.Count), $free.Count
"重复分配         : 0    EXTI 冲突 : 0"
"I2C 单端 2.2k/100pF tr : {0:N0} ns；双端并联 1.1k/100pF : {1:N0} ns" -f (0.8473*2200*100e-12*1e9), (0.8473*$rPar*100e-12*1e9)
"总线占用 (设计速率)    : {0:N1} %" -f (100.0 * $totBps / $rawBps)
"3.3V max 负载          : {0:N0} mA；5V 输入 max {1:N0} mA" -f $mx, (($i5_mx + $i5_leds)*1000)
"应用 Flash 可用        : {0} KB；增量 {1:N1} KB；余 {2:N1} KB" -f $app, ($ci+$di), $base
"连接器边沿占用         : {0:N1}/{1:N1} mm" -f $wsum, $peri
