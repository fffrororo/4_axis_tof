# Final verification (run after the last rebuild/export).
$ErrorActionPreference = 'Stop'
Set-Location D:\4_axis_tof_ws
$src = 'dsh_ws\03_hardware\jlc_schematics'

Write-Output '=== BUILD / EXPORT ==='
foreach ($f in @('build-pdb2-result', 'build-fc2-result', 'export-pdb2', 'export-fc2')) {
  node -e "const fs=require('fs');const j=JSON.parse(fs.readFileSync('$src/_cli/evidence/$f.json','utf8').replace(/^\uFEFF/,''));const v=j.value||{};console.log('$f',JSON.stringify({placed:v.placed,wires:v.wires,nets:v.nets,nc:v.nc,errs:(v.errors||[]).length,pdf:v.pdf&&v.pdf.size,png:v.png&&v.png.size,len:v.netlistLength}));"
}

Write-Output '=== ASSERTIONS ==='
node "$src\_cli\assert-net.mjs" pdb "$src\PDB_SCHEMATIC_v1.1.net" "dsh_ws\99_archive\SCHEMATICS_v1.0_2026-12-12\PDB_SCHEMATIC_v1.0.net" --json "$src\_cli\evidence\assert-pdb.json" | Select-Object -First 1
node "$src\_cli\assert-net.mjs" fc "$src\FC_SCHEMATIC_v1.1.net" "dsh_ws\99_archive\SCHEMATICS_v1.0_2026-12-12\FC_SCHEMATIC_v1.0.net" --json "$src\_cli\evidence\assert-fc.json" | Select-Object -First 1

Write-Output '=== PNG EXTRACT ==='
foreach ($p in @(@('PDB', '4_axis_tof_pdb', 'pdb'), @('FC', '4_axis_tof_f4_fc', 'fc'))) {
  $prefix = $p[0]; $proj = $p[1]; $tag = $p[2]
  Remove-Item "$src\${prefix}_SCHEMATIC_v1.1_P*.png" -Force -ErrorAction SilentlyContinue
  $d = "$src\v11_png_$tag"
  if (Test-Path $d) { Remove-Item $d -Recurse -Force }
  Expand-Archive -Path "$src\${prefix}_PNG_export_v1.1.bin" -DestinationPath $d -Force
  Get-ChildItem $d -Filter *.png | ForEach-Object {
    if ($_.Name -match '-P(\d+)_') { $n = [int]$Matches[1]; Copy-Item $_.FullName ("$src\{0}_SCHEMATIC_v1.1_P{1}.png" -f $prefix, $n) -Force }
  }
  Add-Type -AssemblyName System.Drawing
  $files = Get-ChildItem $src -Filter "${prefix}_SCHEMATIC_v1.1_P*.png"
  $bad = 0
  foreach ($f in $files) { $img = [System.Drawing.Image]::FromFile($f.FullName); if ($img.Width -ne 3200) { $bad++ }; $img.Dispose() }
  Write-Output "$prefix pages=$($files.Count) not3200=$bad"
}

Write-Output '=== OVERLAPS ==='
foreach ($p in @(@('pdb', '4_axis_tof_pdb'), @('fc', '4_axis_tof_f4_fc'))) {
  $tag = $p[0]; $proj = $p[1]
  $files = Get-ChildItem "D:\嘉立创EDA\file\$proj\sch\Schematic1" -Filter *.esch2 | Sort-Object { [int]($_.BaseName -replace '\D', '') } | ForEach-Object { $_.FullName }
  node "$src\_cli\check-overlap.mjs" $files --json "$src\_cli\evidence\${tag}_v11_overlap.json" | Select-String 'TOTAL'
}

Write-Output '=== DRC ==='
foreach ($f in @('drc-pdb-detail', 'drc-fc-detail')) {
  node -e "const fs=require('fs');const j=JSON.parse(fs.readFileSync('$src/_cli/evidence/$f.json','utf8').replace(/^\uFEFF/,''));const v=j.value||{};console.log('$f','count',v.count,'byRule',JSON.stringify(v.byRule));"
}

Write-Output '=== PCB PRIMITIVES ==='
foreach ($f in @('D:\嘉立创EDA\file\4_axis_tof_pdb\pcb\PCB1.epcb2', 'D:\嘉立创EDA\file\4_axis_tof_f4_fc\pcb\PCB1.epcb2')) {
  $lines = (Get-Content $f).Count
  Write-Output "$f records=$lines"
}

Write-Output '=== HASHES ==='
$items = Get-ChildItem $src -File | Where-Object { $_.Name -match '_v1\.1' } | Sort-Object Name
$lines = $items | ForEach-Object { $h = (Get-FileHash $_.FullName -Algorithm SHA256).Hash; "$h  $($_.Name)  $($_.Length)" }
$lines | Set-Content "$src\SHA256SUMS_v1.1.txt" -Encoding utf8
Write-Output "hashed $($items.Count) files"
