[CmdletBinding()]
param(
    [int]$IntervalMinutes = 5,
    [string]$TaskName = "DSH Project Dispatcher",
    [switch]$ConfirmRegister
)

if (-not $ConfirmRegister) {
    throw "Scheduled DSH dispatch is disabled by project policy. Pass -ConfirmRegister only after explicit user approval."
}

$dispatchScript = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot "dispatch-pending.ps1")).Path
$powershell = Join-Path $env:SystemRoot "System32\WindowsPowerShell\v1.0\powershell.exe"
$arguments = '-NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File "{0}"' -f $dispatchScript
$taskCommand = '"{0}" {1}' -f $powershell, $arguments

& schtasks.exe /Create /TN $TaskName /SC MINUTE /MO $IntervalMinutes /TR $taskCommand /F
if ($LASTEXITCODE -ne 0) {
    throw "Failed to register scheduled task: $TaskName"
}

$settings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -StartWhenAvailable `
    -MultipleInstances IgnoreNew
Set-ScheduledTask -TaskName $TaskName -Settings $settings | Out-Null

Write-Host "Registered task '$TaskName' every $IntervalMinutes minute(s)."

