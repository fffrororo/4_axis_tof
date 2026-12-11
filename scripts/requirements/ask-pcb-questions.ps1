param(
    [string]$OutputPath = "D:\4_axis_tof_ws\codex_ws\01_requirements\PCB_DESIGN_ANSWERS.json"
)

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
[System.Windows.Forms.Application]::EnableVisualStyles()

$form = New-Object System.Windows.Forms.Form
$form.Text = "PCB 原理图设计前确认"
$form.StartPosition = "CenterScreen"
$form.Size = New-Object System.Drawing.Size(980, 900)
$form.MinimumSize = New-Object System.Drawing.Size(900, 760)
$form.TopMost = $true

$title = New-Object System.Windows.Forms.Label
$title.Text = "请确认会影响原理图和连线的项目条件"
$title.Font = New-Object System.Drawing.Font("Microsoft YaHei UI", 14, [System.Drawing.FontStyle]::Bold)
$title.AutoSize = $true
$title.Location = New-Object System.Drawing.Point(20, 16)
$form.Controls.Add($title)

$note = New-Object System.Windows.Forms.Label
$note.Text = "默认值已经按当前 v0.3 方案填好。确认后，DSH 只做原理图和网络连线，不做 PCB layout、Gerber 或下单。"
$note.AutoSize = $false
$note.Size = New-Object System.Drawing.Size(920, 42)
$note.Location = New-Object System.Drawing.Point(22, 52)
$form.Controls.Add($note)

$questions = @(
    @{ Key = "ProjectName"; Label = "工程名称"; Kind = "Text"; Default = "4_axis_tof_fc" },
    @{ Key = "ProjectPath"; Label = "工程目录"; Kind = "Text"; Default = "D:/嘉立创EDA/file/4_axis_tof_fc" },
    @{ Key = "BoardOutline"; Label = "板框与孔距"; Kind = "Choice"; Default = "30.5×30.5 mm 板，25.5×25.5 mm 孔距"; Items = @("30.5×30.5 mm 板，25.5×25.5 mm 孔距", "25.5×25.5 mm 板，20×20 mm 孔距") },
    @{ Key = "EscInterface"; Label = "电调接口"; Kind = "Choice"; Default = "四合一电调，8-pin JST-GH"; Items = @("四合一电调，8-pin JST-GH", "4 个独立电调，4×3-pin") },
    @{ Key = "PowerInput"; Label = "主电源结构"; Kind = "Choice"; Default = "2S 直接输入，板载 5V/3.3V"; Items = @("2S 直接输入，板载 5V/3.3V", "依赖电调 5V BEC，只做 3.3V") },
    @{ Key = "Receiver"; Label = "接收机接口"; Kind = "Choice"; Default = "外置 ELRS/CRSF，4-pin"; Items = @("外置 ELRS/CRSF，4-pin", "板上集成接收机") },
    @{ Key = "VideoLink"; Label = "图传接口"; Kind = "Choice"; Default = "数字 VTX，UART5 + 5V"; Items = @("数字 VTX，UART5 + 5V", "模拟 VTX") },
    @{ Key = "CurrentSense"; Label = "电流检测"; Kind = "Choice"; Default = "使用 ESC Telemetry"; Items = @("使用 ESC Telemetry", "板上增加 INA186 电流检测") },
    @{ Key = "TofModules"; Label = "ToF 形态"; Kind = "Choice"; Default = "6 路外部模块，6-pin JST-SH，3.3V I/O"; Items = @("6 路外部模块，6-pin JST-SH，3.3V I/O", "ToF 芯片直接贴在飞控主板上") },
    @{ Key = "Assembly"; Label = "PCBA 方式"; Kind = "Choice"; Default = "嘉立创 SMT 贴片"; Items = @("嘉立创 SMT 贴片", "只打板，自行焊接") },
    @{ Key = "BomPolicy"; Label = "BOM 策略"; Kind = "Choice"; Default = "优先 JLC 系统库，允许同参数替代料"; Items = @("优先 JLC 系统库，允许同参数替代料", "严格指定料号，不接受替代料") }
)

$panel = New-Object System.Windows.Forms.TableLayoutPanel
$panel.Location = New-Object System.Drawing.Point(20, 104)
$panel.Size = New-Object System.Drawing.Size(925, 690)
$panel.ColumnCount = 2
$panel.RowCount = $questions.Count
$panel.AutoScroll = $true
$panel.ColumnStyles.Add((New-Object System.Windows.Forms.ColumnStyle([System.Windows.Forms.SizeType]::Absolute, 210))) | Out-Null
$panel.ColumnStyles.Add((New-Object System.Windows.Forms.ColumnStyle([System.Windows.Forms.SizeType]::Percent, 100))) | Out-Null
$form.Controls.Add($panel)

$controls = @{}
$row = 0
foreach ($q in $questions) {
    $panel.RowStyles.Add((New-Object System.Windows.Forms.RowStyle([System.Windows.Forms.SizeType]::Absolute, 56))) | Out-Null

    $label = New-Object System.Windows.Forms.Label
    $label.Text = $q.Label
    $label.TextAlign = "MiddleLeft"
    $label.Dock = "Fill"
    $panel.Controls.Add($label, 0, $row)

    if ($q.Kind -eq "Text") {
        $input = New-Object System.Windows.Forms.TextBox
        $input.Text = $q.Default
        $input.Dock = "Fill"
        $input.Margin = New-Object System.Windows.Forms.Padding(0, 10, 0, 10)
    }
    else {
        $input = New-Object System.Windows.Forms.ComboBox
        $input.DropDownStyle = [System.Windows.Forms.ComboBoxStyle]::DropDownList
        $input.Items.AddRange([object[]]$q.Items)
        $input.SelectedItem = $q.Default
        $input.Dock = "Fill"
        $input.Margin = New-Object System.Windows.Forms.Padding(0, 10, 0, 10)
    }
    $panel.Controls.Add($input, 1, $row)
    $controls[$q.Key] = $input
    $row++
}

$ok = New-Object System.Windows.Forms.Button
$ok.Text = "确认并生成答案"
$ok.Size = New-Object System.Drawing.Size(180, 42)
$ok.Location = New-Object System.Drawing.Point(620, 810)
$ok.DialogResult = [System.Windows.Forms.DialogResult]::OK
$form.Controls.Add($ok)

$cancel = New-Object System.Windows.Forms.Button
$cancel.Text = "取消"
$cancel.Size = New-Object System.Drawing.Size(120, 42)
$cancel.Location = New-Object System.Drawing.Point(820, 810)
$cancel.DialogResult = [System.Windows.Forms.DialogResult]::Cancel
$form.Controls.Add($cancel)

$form.AcceptButton = $ok
$form.CancelButton = $cancel

$result = $form.ShowDialog()
if ($result -ne [System.Windows.Forms.DialogResult]::OK) {
    Write-Output "CANCELLED"
    exit 2
}

$answers = [ordered]@{}
foreach ($q in $questions) {
    $control = $controls[$q.Key]
    $answers[$q.Key] = if ($q.Kind -eq "Text") { $control.Text.Trim() } else { [string]$control.SelectedItem }
}
$answers["ConfirmedAt"] = (Get-Date).ToString("o")
$answers["ConfirmedBy"] = "User"

$outputDirectory = Split-Path -Parent $OutputPath
New-Item -ItemType Directory -Force -Path $outputDirectory | Out-Null
$json = $answers | ConvertTo-Json -Depth 5
[System.IO.File]::WriteAllText($OutputPath, $json, (New-Object System.Text.UTF8Encoding($false)))
Write-Output $json

