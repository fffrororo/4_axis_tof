[CmdletBinding()]
param(
    [string]$Message = ""
)

$RepoRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot "..\..")).Path
Push-Location -LiteralPath $RepoRoot
try {
    $git = Get-Command git -ErrorAction Stop

    if (-not [string]::IsNullOrWhiteSpace($Message)) {
        & $git.Source -c "safe.directory=$RepoRoot" add -A
        if ($LASTEXITCODE -ne 0) { throw "git add failed" }

        & $git.Source -c "safe.directory=$RepoRoot" commit -m $Message
        if ($LASTEXITCODE -ne 0) { throw "git commit failed" }
    }

    & (Join-Path $PSScriptRoot "auto-push.ps1") -RepoRoot $RepoRoot
}
finally {
    Pop-Location
}

