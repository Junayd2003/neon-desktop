# Finds the apps the scripts drive, wherever they are installed. Dot-source it:  . "$PSScriptRoot\..\paths.ps1"

function Find-WallpaperEngine {   # folder holding wallpaper64.exe, searching every Steam library
    $steam = (Get-ItemProperty HKCU:\Software\Valve\Steam -ErrorAction SilentlyContinue).SteamPath
    if (-not $steam) { return $null }
    $libs = @($steam) + @(Select-String '"path"\s+"([^"]+)"' (Join-Path $steam 'steamapps\libraryfolders.vdf') -ErrorAction SilentlyContinue |
        ForEach-Object { $_.Matches[0].Groups[1].Value -replace '\\\\', '\' })
    foreach ($l in $libs) {
        $d = Join-Path $l 'steamapps\common\wallpaper_engine'
        if (Test-Path (Join-Path $d 'wallpaper64.exe')) { return (Resolve-Path $d).Path }
    }
}

function Find-FrameRust {   # folder holding frame-rust.exe (github.com/aliumutidiz/frame-rust), a free, lighter host for the wallpaper
    $r = (Get-ItemProperty HKCU:\Software\Microsoft\Windows\CurrentVersion\Run -ErrorAction SilentlyContinue).'frame-rust'   # its "Start with Windows" entry
    $c = @("$env:USERPROFILE\Tools\frame-rust", "$env:LOCALAPPDATA\neon-desktop\frame-rust"); if ($r -match '^"([^"]+)"') { $c = @(Split-Path $Matches[1]) + $c }
    foreach ($d in $c) { if ((Test-Path "$d\frame-rust.exe") -and (Test-Path "$d\bin\frame-tools.exe")) { return $d } }
}

function Find-Rainmeter {   # path to Rainmeter.exe
    foreach ($k in 'HKLM:\SOFTWARE\WOW6432Node\Rainmeter', 'HKLM:\SOFTWARE\Rainmeter') {
        $d = (Get-ItemProperty $k -ErrorAction SilentlyContinue).'(default)'
        if ($d -and (Test-Path "$d\Rainmeter.exe")) { return "$d\Rainmeter.exe" }
    }
    if (Test-Path "$env:ProgramFiles\Rainmeter\Rainmeter.exe") { return "$env:ProgramFiles\Rainmeter\Rainmeter.exe" }
}

function Find-Edge {
    $e = (Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\msedge.exe' -ErrorAction SilentlyContinue).'(default)'
    if ($e -and (Test-Path $e)) { return $e }
    foreach ($p in "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") {
        if (Test-Path $p) { return $p }
    }
}
