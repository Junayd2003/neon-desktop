# Makes everything appear the moment you sign in (per user, no admin):
#  - Rainmeter and Wallpaper Engine start with Windows (Steam's own autostart may be off). Without Wallpaper Engine, use frame-rust's own "Start with Windows" setting
#  - NeonEdge gets a Startup-folder shortcut
#  - removes Windows' ~10 s delay before startup apps launch
#  - sets the plain desktop picture to the wallpaper still, so nothing else flashes before Wallpaper Engine draws
# -Only picks what to set up (default: all of it): rainmeter, wallpaper, neonedge, desktop
param([string[]]$Only = @('rainmeter', 'wallpaper', 'neonedge', 'desktop'))
$Only = $Only -split ','   # a comma list arrives as one string through -File
. (Join-Path (Split-Path $PSScriptRoot) 'paths.ps1')
$rainmeter = Find-Rainmeter
$wallpaper = "$(Find-WallpaperEngine)\wallpaper64.exe"
$neonedge  = Join-Path (Split-Path $PSScriptRoot) 'neonedge\neonedge.py'
$still     = 'C:\ProgramData\NeonLock\lockscreen.png'   # written by wallpaper\set-lockscreen.ps1

$run = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
if ($rainmeter -and 'rainmeter' -in $Only) { Set-ItemProperty $run -Name 'Rainmeter' -Value "`"$rainmeter`"" }
if ((Test-Path $wallpaper) -and 'wallpaper' -in $Only) { Set-ItemProperty $run -Name 'Wallpaper Engine' -Value "`"$wallpaper`" -silent" }   # -silent: no window

$pyw = (Get-Command pythonw -ErrorAction SilentlyContinue).Source
if ($pyw -and 'neonedge' -in $Only) {
    $lnk = (New-Object -ComObject WScript.Shell).CreateShortcut("$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup\NeonEdge.lnk")
    $lnk.TargetPath = $pyw; $lnk.Arguments = "`"$neonedge`""; $lnk.Save()
}

$ser = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\Serialize'
New-Item $ser -Force | Out-Null
Set-ItemProperty $ser -Name StartupDelayInMSec -Value 0 -Type DWord
Set-ItemProperty $ser -Name WaitForIdleState -Value 0 -Type DWord

if ((Test-Path $still) -and 'desktop' -in $Only) {
    Add-Type @'
using System.Runtime.InteropServices;
public class NeonWp { [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern bool SystemParametersInfo(int a, int b, string c, int d); }
'@
    [void][NeonWp]::SystemParametersInfo(0x14, 0, $still, 3)   # SPI_SETDESKWALLPAPER, save + broadcast
}
Write-Host 'Startup configured. Sign out and back in to see it.'
