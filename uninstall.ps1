<#
  Undoes install.ps1: puts back everything it backed up and removes what it added.
    powershell -ExecutionPolicy Bypass -File "$env:LOCALAPPDATA\neon-desktop\app\uninstall.ps1"
    uninstall.ps1 -DryRun     (shows what it would do, changes nothing)
#>
param([switch]$DryRun)
$ErrorActionPreference = 'Stop'
$APP = Join-Path $env:LOCALAPPDATA 'neon-desktop'
$BK = Join-Path $APP 'backup'
$SRC = Join-Path $APP 'app'

function Say($m) { Write-Host "`n>> $m" -ForegroundColor Cyan }
function Note($m) { Write-Host "   $m" -ForegroundColor DarkGray }
function Run($what, [scriptblock]$sb) { if ($DryRun) { Note "would: $what" } else { & $sb } }
function Is-Admin { ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole('Administrators') }
function Restore-Reg($key, $file) {   # wipe the key and import the original, so nothing we added lingers
    $f = Join-Path $BK $file
    if (-not (Test-Path $f)) { return }
    $absent = (Get-Content $f -TotalCount 1) -eq 'ABSENT'
    Run "restore $key" {
        cmd /c "reg delete `"$key`" /f >nul 2>&1"
        if (-not $absent) { cmd /c "reg import `"$f`" >nul 2>&1"; if ($LASTEXITCODE) { Write-Warning "could not restore $key from $f" } }
    }
}
Add-Type @'
using System.Runtime.InteropServices;
public class NeonUn { [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern bool SystemParametersInfo(int a, int b, string c, int d); }
'@

if (-not (Test-Path "$BK\manifest.json")) { Write-Host 'Nothing to undo: no neon-desktop install found.'; return }
$m = Get-Content "$BK\manifest.json" -Raw | ConvertFrom-Json
$parts = @($m.parts)
if (-not $DryRun -and ($parts | Where-Object { $_ -in 'windhawk', 'lockscreen' }) -and -not (Is-Admin)) {
    Say 'Putting back the admin parts needs admin, asking Windows for it...'
    Start-Process powershell -Verb RunAs -ArgumentList "-NoExit -NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`""
    return
}
if ($PSScriptRoot -eq $SRC -and -not $DryRun) {   # run from a temp copy so the app folder can be deleted at the end
    $tmp = Join-Path $env:TEMP 'neon-desktop-uninstall.ps1'; Copy-Item $PSCommandPath $tmp -Force
    & $tmp; return
}

if ('terminal' -in $parts) {
    Say 'Terminal'
    $prof = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'WindowsPowerShell\Microsoft.PowerShell_profile.ps1'
    Run 'remove the banner line from your PowerShell profile' {
        if (Test-Path $prof) {
            $keep = @(Get-Content $prof -Encoding UTF8 | Where-Object { $_ -notmatch 'neon-desktop banner' })
            if ((Get-Content "$BK\profile.ps1" -TotalCount 1 -ErrorAction SilentlyContinue) -eq 'ABSENT' -and -not ($keep -join '').Trim()) { Remove-Item $prof }
            else { [IO.File]::WriteAllLines($prof, $keep, [Text.UTF8Encoding]::new($true)) }
        }
    }
    $wt = Join-Path $env:LOCALAPPDATA 'Packages\Microsoft.WindowsTerminal_8wekyb3d8bbwe\LocalState\settings.json'
    if (Test-Path "$BK\terminal-settings.json") { Run 'restore Windows Terminal settings' { Copy-Item "$BK\terminal-settings.json" $wt -Force } }
    if ($m.execPolicySet) { Run 'set your PowerShell execution policy back' { Set-ExecutionPolicy Undefined -Scope CurrentUser -Force } }
}

if ('windhawk' -in $parts) {
    Say 'Windhawk'
    Restore-Reg 'HKLM\SOFTWARE\Windhawk\Engine\Mods' 'windhawk.reg'
    Run 'reload the mods' {
        $now = [int][DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
        Get-ChildItem 'HKLM:\SOFTWARE\Windhawk\Engine\Mods' -ErrorAction SilentlyContinue | ForEach-Object { Set-ItemProperty $_.PSPath SettingsChangeTime $now -Type DWord }
        Restart-Service Windhawk -Force -ErrorAction SilentlyContinue
    }
    Note 'mods you had before are back as they were; Windhawk itself is still installed'
}

if ('cursors' -in $parts) {
    Say 'Cursors'
    Restore-Reg 'HKCU\Control Panel\Cursors' 'cursors.reg'
    Run 'reload cursors' { [void][NeonUn]::SystemParametersInfo(0x57, 0, $null, 3) }   # SPI_SETCURSORS
}

if ('neonedge' -in $parts) {
    Say 'NeonEdge'
    Run 'stop NeonEdge' { Get-CimInstance Win32_Process -Filter "Name='pythonw.exe'" | Where-Object { $_.CommandLine -match 'neonedge\.py' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force } }
}

if ('wallpaper' -in $parts) {
    Say 'Wallpaper'
    Run 'stop the audio-device watcher' { Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -match 'watch-audio-device' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force } }
    . "$SRC\paths.ps1"
    $we = Find-WallpaperEngine
    if ($we) { Run 'remove Neon Glitch from Wallpaper Engine' { Remove-Item "$we\projects\myprojects\neon_glitch" -Recurse -Force -ErrorAction SilentlyContinue } }
    $fr = Find-FrameRust
    if ($fr) { Run 'remove Neon Glitch from frame-rust' { Remove-Item "$fr\wallpapers\neon_glitch" -Recurse -Force -ErrorAction SilentlyContinue } }
    if ($m.frameRust) {
        Run 'remove the frame-rust this installer added' {
            Get-Process frame-rust, frame-tools -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "$APP\*" } | Stop-Process -Force -PassThru | Wait-Process -Timeout 10
            Remove-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' 'frame-rust' -ErrorAction SilentlyContinue
        }
    } else { Note 'pick another wallpaper in frame-rust / Wallpaper Engine' }
}

if ('hud' -in $parts) {
    Say 'HUD'
    . "$SRC\paths.ps1"
    $rm = Find-Rainmeter
    Run 'unload and delete NeonHUD' {
        if ($rm -and (Get-Process Rainmeter -ErrorAction SilentlyContinue)) { & $rm '!DeactivateConfig' 'NeonHUD'; Start-Sleep 1 }
        $ini = Join-Path $env:APPDATA 'Rainmeter\Rainmeter.ini'
        $skins = if ((Test-Path $ini) -and (Select-String $ini -Pattern '^SkinPath=(.+)$')) { (Select-String $ini -Pattern '^SkinPath=(.+)$').Matches[0].Groups[1].Value } else { Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'Rainmeter\Skins' }
        Remove-Item "$skins\NeonHUD" -Recurse -Force -ErrorAction SilentlyContinue
    }
}

if ('sounds' -in $parts) { Say 'Sounds'; Restore-Reg 'HKCU\AppEvents\Schemes' 'sounds.reg' }

if ('lockscreen' -in $parts) {
    Say 'Lock screen'
    Restore-Reg 'HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\PersonalizationCSP' 'lockscreen.reg'
    Run 'delete the lock-screen picture' { Remove-Item "$env:ProgramData\NeonLock" -Recurse -Force -ErrorAction SilentlyContinue }
}

if ('companion' -in $parts) {
    Say 'Companion'
    Run 'stop him, remove his shortcuts and keep your chat memory' {
        Get-Process electron -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "$APP\companion\*" } | Stop-Process -Force -PassThru | Wait-Process -Timeout 10
        foreach ($d in 'Programs', 'Startup') { Remove-Item (Join-Path ([Environment]::GetFolderPath($d)) 'Neon Companion.lnk') -ErrorAction SilentlyContinue }
        if (Test-Path "$APP\companion\memory") {
            $keep = "$env:APPDATA\neon-companion\memory-$(Get-Date -Format yyyyMMdd-HHmmss)"
            New-Item (Split-Path $keep) -ItemType Directory -Force | Out-Null; Move-Item "$APP\companion\memory" $keep
            Note "your chat memory is kept in $keep"
        }
    }
    Note 'Node.js and Claude Code are still installed'
}

Say 'Startup'
$lnks = @(); if ('neonedge' -in $parts) { $lnks += 'NeonEdge.lnk' }; if ('wallpaper' -in $parts) { $lnks += 'NeonAudioWatch.lnk' }
Run 'remove the Startup shortcuts' { $lnks | ForEach-Object { Remove-Item "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup\$_" -ErrorAction SilentlyContinue } }
if ($m.run) {
    $run = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
    foreach ($n in 'Rainmeter', 'Wallpaper Engine') {
        $old = $m.run.$n
        Run "put back the '$n' sign-in entry" { if ($old) { Set-ItemProperty $run $n $old } else { Remove-ItemProperty $run $n -ErrorAction SilentlyContinue } }
    }
    Restore-Reg 'HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Serialize' 'serialize.reg'
    if ($null -ne $m.desktopWallpaper) { Run 'put back your desktop picture' { [void][NeonUn]::SystemParametersInfo(0x14, 0, $m.desktopWallpaper, 3) } }
}

Run "delete $APP" { Remove-Item $APP -Recurse -Force -ErrorAction SilentlyContinue }
Say 'All put back. Sign out and back in to finish.'
