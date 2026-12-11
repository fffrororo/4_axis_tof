[CmdletBinding()]
param(
    [string]$DshCommand = "",
    [switch]$Force,
    [switch]$ShowOutput
)

$ErrorActionPreference = "Continue"
$WorkspaceRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot "..\..")).Path
$InboxRoot = Join-Path $WorkspaceRoot "dsh_ws\00_management\inbox"
$StateRoot = Join-Path $WorkspaceRoot "dsh_ws\00_management\logs\dsh-dispatch"
New-Item -ItemType Directory -Force -Path $StateRoot | Out-Null

if ([string]::IsNullOrWhiteSpace($DshCommand)) {
    $localCommand = Get-Command dsh -ErrorAction SilentlyContinue
    if ($localCommand) {
        $DshCommand = $localCommand.Source
    }
    else {
        $DshCommand = "D:\deepseekharness_software\resources\runtime\cli\bin\dsh.cmd"
    }
}

if (-not (Test-Path -LiteralPath $DshCommand -PathType Leaf)) {
    Write-Error "DSH command not found: $DshCommand"
    exit 1
}

foreach ($taskDirectory in (Get-ChildItem -LiteralPath $InboxRoot -Directory | Sort-Object Name)) {
    $taskId = $taskDirectory.Name
    $planPath = Join-Path $taskDirectory.FullName "plan.md"
    $holdPath = Join-Path $taskDirectory.FullName ".hold"
    $lockPath = Join-Path $StateRoot "$taskId.lock"
    $statePath = Join-Path $StateRoot "$taskId.json"
    $stdoutPath = Join-Path $StateRoot "$taskId.stdout.log"
    $stderrPath = Join-Path $StateRoot "$taskId.stderr.log"

    if (-not (Test-Path -LiteralPath $planPath -PathType Leaf)) { continue }
    if (Test-Path -LiteralPath $holdPath -PathType Leaf) {
        Write-Host "HOLD: $taskId"
        continue
    }

    $planText = Get-Content -LiteralPath $planPath -Raw -Encoding UTF8
    if ($planText -notmatch "(?m)^>\s*\u72B6\u6001[\uFF1A:]\s*APPROVED\s*$") {
        Write-Host "SKIP: $taskId is not APPROVED"
        continue
    }

    $planHash = (Get-FileHash -LiteralPath $planPath -Algorithm SHA256).Hash
    if (Test-Path -LiteralPath $statePath -PathType Leaf) {
        $previous = Get-Content -LiteralPath $statePath -Raw -Encoding UTF8 | ConvertFrom-Json
        if (-not $Force -and $previous.planSha256 -eq $planHash) {
            Write-Host "SKIP: $taskId already dispatched for this plan version"
            continue
        }
    }

    try {
        New-Item -ItemType File -Path $lockPath -ErrorAction Stop | Out-Null
    }
    catch {
        Write-Host "BUSY: $taskId"
        continue
    }

    $promptLines = @(
        "You are the DSH execution agent for this project. Workspace root: $WorkspaceRoot"
        ""
        "Read these files completely before starting:"
        "1. $WorkspaceRoot\WORKSPACE.md"
        "2. $planPath"
        ""
        "Execute only the approved plan. Write only to paths allowed under dsh_ws. Do not modify codex_ws or the plan itself."
        "Do not perform any hardware, purchasing, PCB ordering, flashing, or flight action outside the plan."
        "Write the required execution report and include per-criterion evidence."
        "If the plan is blocked or missing information, stop the affected steps and write an issue report. Do not guess."
    )
    $prompt = $promptLines -join [Environment]::NewLine

    $startedAt = Get-Date
    Write-Host "DISPATCH: $taskId"
    try {
        if ($ShowOutput) {
            $prompt | & $DshCommand --profile headless --json - 2>&1 |
                Tee-Object -FilePath $stdoutPath
            $exitCode = $LASTEXITCODE
            Set-Content -LiteralPath $stderrPath -Value "" -Encoding UTF8
        }
        else {
            $prompt | & $DshCommand --profile headless --json - 1> $stdoutPath 2> $stderrPath
            $exitCode = $LASTEXITCODE
        }
    }
    catch {
        $exitCode = 1
        $_ | Out-String | Set-Content -LiteralPath $stderrPath -Encoding UTF8
    }

    $result = [ordered]@{
        taskId = $taskId
        planSha256 = $planHash
        dispatchedAt = $startedAt.ToString("o")
        finishedAt = (Get-Date).ToString("o")
        exitCode = $exitCode
        stdout = $stdoutPath
        stderr = $stderrPath
    }
    $result | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath $statePath -Encoding UTF8
    Remove-Item -LiteralPath $lockPath -Force -ErrorAction SilentlyContinue

    if ($exitCode -eq 0) {
        Write-Host "OK: $taskId"
    }
    else {
        Write-Host "FAIL: $taskId exit=$exitCode"
    }
}

