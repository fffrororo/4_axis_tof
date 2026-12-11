[CmdletBinding()]
param()

$RepoRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot "..\..")).Path
$source = Join-Path $PSScriptRoot "post-commit"
$hooksDirectory = Join-Path $RepoRoot ".git\hooks"
$destination = Join-Path $hooksDirectory "post-commit"

if (-not (Test-Path -LiteralPath (Join-Path $RepoRoot ".git"))) {
    throw "Not a Git repository: $RepoRoot"
}

New-Item -ItemType Directory -Force -Path $hooksDirectory | Out-Null
Copy-Item -LiteralPath $source -Destination $destination -Force
Write-Host "Installed post-commit hook: $destination"

