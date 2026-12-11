[CmdletBinding()]
param(
    [string]$RepoRoot = ""
)

$ErrorActionPreference = "Continue"

if ([string]::IsNullOrWhiteSpace($RepoRoot)) {
    $RepoRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot "..\..")).Path
}

$RepoRoot = (Resolve-Path -LiteralPath $RepoRoot).Path
$logDirectory = Join-Path $RepoRoot "codex_ws\00_management\logs"
$logPath = Join-Path $logDirectory "git-auto-push.log"
New-Item -ItemType Directory -Force -Path $logDirectory | Out-Null

function Write-PushLog {
    param([string]$Message)
    $line = "[{0}] {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $Message
    Add-Content -LiteralPath $logPath -Value $line -Encoding UTF8
}

$env:GIT_TERMINAL_PROMPT = "0"
$env:GCM_INTERACTIVE = "never"

Push-Location -LiteralPath $RepoRoot
try {
    $git = Get-Command git -ErrorAction Stop
    $branch = (& $git.Source -c "safe.directory=$RepoRoot" symbolic-ref --quiet --short HEAD 2>$null)
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($branch)) {
        Write-PushLog "SKIP: no checked-out branch"
        exit 0
    }

    $remote = (& $git.Source -c "safe.directory=$RepoRoot" remote get-url origin 2>$null)
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($remote)) {
        Write-PushLog "FAIL: remote origin is not configured"
        exit 0
    }

    Write-PushLog "START: branch=$branch remote=$remote"
    $startInfo = New-Object System.Diagnostics.ProcessStartInfo
    $startInfo.FileName = $git.Source
    $startInfo.Arguments = '-c "safe.directory={0}" push origin "{1}"' -f $RepoRoot, $branch
    $startInfo.WorkingDirectory = $RepoRoot
    $startInfo.UseShellExecute = $false
    $startInfo.CreateNoWindow = $true
    $startInfo.RedirectStandardOutput = $true
    $startInfo.RedirectStandardError = $true
    $process = New-Object System.Diagnostics.Process
    $process.StartInfo = $startInfo
    [void]$process.Start()
    $stdout = $process.StandardOutput.ReadToEnd()
    $stderr = $process.StandardError.ReadToEnd()
    $process.WaitForExit()
    $exitCode = $process.ExitCode
    $output = (($stdout + $stderr).TrimEnd())
    if ($exitCode -eq 0) {
        Write-PushLog "OK: branch=$branch"
    }
    else {
        Write-PushLog "FAIL: exit=$exitCode"
    }
    if (-not [string]::IsNullOrWhiteSpace($output)) {
        Add-Content -LiteralPath $logPath -Value $output.TrimEnd() -Encoding UTF8
    }
}
catch {
    Write-PushLog ("FAIL: " + $_.Exception.Message)
}
finally {
    Pop-Location
}

exit 0

