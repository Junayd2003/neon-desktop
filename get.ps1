# One-line setup:  irm https://raw.githubusercontent.com/Junayd2003/neon-desktop/main/get.ps1 | iex
# Downloads neon-desktop to your temp folder and starts the installer (which asks before changing anything).
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor 'Tls12'
$zip = Join-Path $env:TEMP 'neon-desktop.zip'
$dir = Join-Path $env:TEMP 'neon-desktop-main'
Write-Host 'Downloading neon-desktop...' -ForegroundColor Cyan
Invoke-WebRequest 'https://github.com/Junayd2003/neon-desktop/archive/refs/heads/main.zip' -OutFile $zip -UseBasicParsing
if (Test-Path $dir) { Remove-Item $dir -Recurse -Force }
Expand-Archive $zip $env:TEMP -Force
powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $dir 'install.ps1')   # Windows PowerShell, whatever shell you pasted into
