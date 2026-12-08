# Renders a 1920x1080 still of index.html (used for the lock screen and the desktop fallback picture).
# Uses Edge headless with a throwaway profile so it never touches your own Edge.
param([int]$Width = 1920, [int]$Height = 1080)
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$out  = Join-Path $PSScriptRoot 'lockscreen.png'
$prof = Join-Path $env:TEMP 'neon-edge-render'
$url  = 'file:///' + ((Join-Path $PSScriptRoot 'index.html') -replace '\\', '/')
Start-Process $edge -WindowStyle Hidden -Wait -ArgumentList @(
    '--headless=new', "--user-data-dir=$prof", '--disable-gpu', '--hide-scrollbars',
    "--window-size=$Width,$Height", '--virtual-time-budget=6000', "--screenshot=$out", $url)
Write-Host "Saved $out"
