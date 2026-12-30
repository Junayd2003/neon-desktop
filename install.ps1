<#
  neon-desktop installer. Pick the parts you want; everything it changes is backed up first,
  and uninstall.ps1 puts it all back.

    powershell -ExecutionPolicy Bypass -File install.ps1
    install.ps1 -Parts terminal,cursors -Name "NEO"     (no questions)
    install.ps1 -DryRun                                 (shows what it would do, changes nothing)
#>
param([string[]]$Parts, [string]$Name, [switch]$DryRun, [switch]$Child)   # Child: the admin half, started by the script itself
$ErrorActionPreference = 'Stop'
$Parts = @($Parts -split ',' | Where-Object { $_ })   # a comma list arrives as one string through -File

$ALL = [ordered]@{
    terminal   = 'Terminal: Neon Blue colours, animated boot banner, prompt'
    windhawk   = 'Start menu, taskbar, panels and app windows as navy glass (Windhawk, needs admin)'
    cursors    = 'Neon Glitch cursors'
    neonedge   = 'NeonEdge: glitchy frame around whatever window you are in'
    wallpaper  = 'The audio-reactive wallpaper (uses Wallpaper Engine if you have it, otherwise installs frame-rust, free)'
    hud        = 'HUD: clock + CPU/RAM/GPU/network panel (Rainmeter)'
    sounds     = 'Sound scheme'
    lockscreen = 'Lock + sign-in screen picture (needs admin)'
    companion  = 'xxtremegoku, the desktop assistant (installs Node.js + Claude Code; needs a Claude Pro or Max account)'
}
$MODS = [ordered]@{   # Windhawk mod id -> name to search for in Windhawk
    'windows-11-start-menu-styler'          = 'Windows 11 Start Menu Styler'
    'windows-11-taskbar-styler'             = 'Windows 11 Taskbar Styler'
    'windows-11-notification-center-styler' = 'Windows 11 Notification Center Styler'
    'windows-11-file-explorer-styler'       = 'Windows 11 File Explorer Styler'
    'windows-11-settings-styler'            = 'Windows 11 Settings Styler'
    'translucent-windows'                   = 'Translucent Windows'
    'invisible-borders'                     = 'Invisible Borders'
}
$APP = Join-Path $env:LOCALAPPDATA 'neon-desktop'   # permanent home, so the download can be deleted
$BK = Join-Path $APP 'backup'                       # originals only: never overwritten by a second install
$SRC = Join-Path $APP 'app'

function Say($m) { Write-Host "`n>> $m" -ForegroundColor Cyan }
function Note($m) { Write-Host "   $m" -ForegroundColor DarkGray }
function Run($what, [scriptblock]$sb) { if ($DryRun) { Note "would: $what" } else { & $sb } }
function Refresh-Path { $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User') }
# winget.exe, not winget: names are case-insensitive and functions win over programs, so 'winget' would call itself forever
function Winget($id) {
    if (-not $DryRun -and -not (Get-Command winget.exe -ErrorAction SilentlyContinue)) { throw "winget is missing, so $id can't be installed. Get 'App Installer' from the Microsoft Store, then run this again." }
    Run "winget install $id" { winget.exe install --id $id -e --silent --accept-package-agreements --accept-source-agreements | Out-Null; Refresh-Path }
}
function Is-Admin { ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole('Administrators') }
function Get-Python {   # skips the Microsoft Store stub, which only opens the Store
    foreach ($c in 'py', 'python') { $x = Get-Command $c -ErrorAction SilentlyContinue; if ($x -and $x.Source -notmatch 'WindowsApps') { return $x.Source } }
}
function Need-Python([string[]]$pkgs) {
    if (-not (Get-Python)) { Note 'installing Python'; Winget 'Python.Python.3.12' }
    $py = Get-Python
    if (-not $py -and -not $DryRun) { throw 'Python still not found. Open a new PowerShell window and run the installer again.' }
    if ($pkgs) { Run "pip install $pkgs" { & $py -m pip install --user --quiet --disable-pip-version-check @pkgs } }
    return $py
}
function Backup-Reg($key, $file) {   # once only, so a reinstall never replaces the real originals
    $f = Join-Path $BK $file
    if (Test-Path $f) { return }
    # through cmd: PowerShell 5.1 turns a native tool's error output into a terminating error under 'Stop'
    Run "back up $key" { cmd /c "reg export `"$key`" `"$f`" /y >nul 2>&1"; if ($LASTEXITCODE) { Set-Content $f 'ABSENT' } }
}
function Backup-File($path, $file) {
    $f = Join-Path $BK $file
    if (Test-Path $f) { return }
    Run "back up $path" { if (Test-Path $path) { Copy-Item $path $f } else { Set-Content $f 'ABSENT' } }
}

$failed = @()
function Part($id, [scriptblock]$sb) {   # one part failing doesn't stop the others
    if ($id -notin $Parts) { return }
    try { . $sb } catch { Write-Warning "$id`: $($_.Exception.Message)"; $script:failed += $id }
}

# ---- choose ----
if (-not $Parts) {
    Write-Host "`nneon-desktop installer" -ForegroundColor Cyan
    $i = 0; $ALL.GetEnumerator() | ForEach-Object { $i++; Write-Host ("  {0}. {1}" -f $i, $_.Value) }
    $pick = Read-Host "`nWhich ones? Numbers separated by spaces, or just Enter for everything"
    $keys = @($ALL.Keys)
    $Parts = if ($pick.Trim()) { $pick -split '[ ,]+' | Where-Object { $_ -match '^\d+$' -and [int]$_ -ge 1 -and [int]$_ -le $keys.Count } | ForEach-Object { $keys[[int]$_ - 1] } } else { $keys }
    if ('terminal' -in $Parts -and -not $PSBoundParameters.ContainsKey('Name')) { $Name = Read-Host 'Name for the terminal banner (Enter for NEON)' }
}
$bad = $Parts | Where-Object { $_ -notin $ALL.Keys }
if ($bad) { throw "Unknown part(s): $($bad -join ', '). Choose from: $($ALL.Keys -join ', ')" }
$Name = ($Name -replace "[^A-Za-z0-9 '.-]", '').Trim()
if (-not $Name) { $Name = 'NEON' }

# windhawk and lockscreen write to HKLM: a second, elevated copy does those (same user under UAC, so HKCU is still yours).
# Everything else stays here without admin, so the apps it starts don't run as admin either.
$adminParts = @($Parts | Where-Object { $_ -in 'windhawk', 'lockscreen' })
if (-not $DryRun -and $adminParts -and -not (Is-Admin)) {
    Say 'Some of these need admin, asking Windows for it (they run in a second window)...'
    try {
        $p = Start-Process powershell -Verb RunAs -Wait -PassThru -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`" -Child -Parts $($adminParts -join ',') -Name `"$Name`""
        if ($p.ExitCode) { $failed += $adminParts }
    } catch { Write-Warning "skipped $($adminParts -join ' and '): admin was refused"; $failed += $adminParts }
    $Parts = @($Parts | Where-Object { $_ -notin $adminParts })
}

# ---- copy to a permanent home ----
Say "Copying files to $SRC"
Run "copy repo to $SRC" {
    New-Item $SRC, $BK -ItemType Directory -Force | Out-Null
    if ((Resolve-Path $PSScriptRoot).Path -ne (Resolve-Path $SRC).Path) {
        robocopy $PSScriptRoot $SRC /E /NFL /NDL /NJH /NJS /NP /XD .git docs companion | Out-Null
    }
}
$m = if (Test-Path "$BK\manifest.json") { Get-Content "$BK\manifest.json" -Raw | ConvertFrom-Json } else { [pscustomobject]@{ parts = @() } }
# record the parts before touching anything and save after every change, so a failed install can still be uninstalled
function Save-Manifest { if (-not $DryRun) { $m | ConvertTo-Json -Depth 4 | Set-Content "$BK\manifest.json" -Encoding UTF8 } }
trap { Save-Manifest; break }
$m.parts = @(@($m.parts) + $Parts | Select-Object -Unique)
Save-Manifest
. (Join-Path $PSScriptRoot 'paths.ps1')

# ---- parts ----
Part terminal {
    Say 'Terminal'
    $py = Need-Python @('pyfiglet')
    $prof = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'WindowsPowerShell\Microsoft.PowerShell_profile.ps1'
    $banner = Join-Path $SRC 'terminal\neon-banner.ps1'
    $line = ". '$banner'   # neon-desktop banner + prompt (uninstall.ps1 removes this line)"
    Backup-File $prof 'profile.ps1'
    Run "build the banner for '$Name' and hook it into your PowerShell profile" {
        & $py "$SRC\terminal\banner_build.py" $banner $Name
        New-Item (Split-Path $prof) -ItemType Directory -Force | Out-Null
        if (-not (Test-Path $prof) -or -not (Select-String -Path $prof -SimpleMatch 'neon-desktop banner' -Quiet)) {
            $nl = if ((Test-Path $prof) -and -not ([IO.File]::ReadAllText($prof)).EndsWith("`n") -and (Get-Item $prof).Length) { "`r`n" } else { '' }   # so uninstall leaves the file byte-identical
            [IO.File]::AppendAllText($prof, "$nl$line`r`n", [Text.UTF8Encoding]::new($true))
        }
    }
    # this script runs as Bypass, so read the saved policies, not the effective one (Undefined on the machine = Restricted)
    if ((Get-ExecutionPolicy -Scope CurrentUser) -eq 'Undefined' -and (Get-ExecutionPolicy -Scope LocalMachine) -in 'Restricted', 'AllSigned', 'Undefined') {
        Note 'your PowerShell blocks profile scripts; allowing local ones (RemoteSigned) for your account'
        Run 'Set-ExecutionPolicy RemoteSigned -Scope CurrentUser' { Set-ExecutionPolicy RemoteSigned -Scope CurrentUser -Force; $m | Add-Member -Force execPolicySet $true; Save-Manifest }
    }
    $wt = Join-Path $env:LOCALAPPDATA 'Packages\Microsoft.WindowsTerminal_8wekyb3d8bbwe\LocalState\settings.json'
    if (Test-Path $wt) { Backup-File $wt 'terminal-settings.json'; Run 'merge Neon Blue into Windows Terminal' { & $py "$SRC\terminal\merge_settings.py" $wt } }
    else { Note 'Windows Terminal settings not found (open Terminal once, then run this again)' }
}

Part windhawk {
    Say 'Windhawk glass'
    $wh = "$env:ProgramFiles\Windhawk\windhawk.exe"
    if (-not (Test-Path $wh)) { Winget 'RamenSoftware.Windhawk' }
    Backup-Reg 'HKLM\SOFTWARE\Windhawk\Engine\Mods' 'windhawk.reg'
    $root = 'HKLM:\SOFTWARE\Windhawk\Engine\Mods'
    $missing = { @($MODS.Keys | Where-Object { -not (Test-Path "$root\$_") }) }
    if ($DryRun) { $need = & $missing; Note $(if ($need) { "would install: $(($need | ForEach-Object { $MODS[$_] }) -join ', ')" } else { 'all the mods are already installed' }) }
    else {
        try { & "$SRC\windhawk\install-mods.ps1" } catch { Write-Warning "could not install the mods automatically: $($_.Exception.Message)" }
        if ((& $missing).Count -and (Test-Path $wh)) { Start-Process $wh }
        while ((& $missing).Count) {
            Write-Host '   These are still missing. In Windhawk: Explore, search, Install:' -ForegroundColor Yellow
            & $missing | ForEach-Object { Write-Host "     - $($MODS[$_])" }
            if ((Read-Host '   Press Enter when done (S to skip the missing ones)') -match '^[sS]') { break }
        }
        & "$SRC\windhawk\apply-neon.ps1" | Out-Null
        & "$SRC\windhawk\apply-taskbar.ps1"
    }
}

Part cursors {
    Say 'Cursors'
    $py = Need-Python @('pillow')
    Backup-Reg 'HKCU\Control Panel\Cursors' 'cursors.reg'
    Run 'draw and apply the cursors' { & $py "$SRC\cursors\make_cursors.py" --apply }
}

Part neonedge {
    Say 'NeonEdge'
    $null = Need-Python
    Run 'start NeonEdge' {
        $pyw = (Get-Command pythonw -ErrorAction SilentlyContinue).Source
        if ($pyw) { Start-Process $pyw "`"$SRC\neonedge\neonedge.py`"" } else { Note 'pythonw not found; it will start after you sign in again' }
    }
}

Part wallpaper {
    Say 'Wallpaper'
    if (-not (Find-FrameRust) -and -not (Find-WallpaperEngine)) {
        Run 'download frame-rust (free, 55 MB) and start it at sign-in' {
            Note 'no Wallpaper Engine here, so downloading frame-rust (free, 55 MB)'
            $fr = "$APP\frame-rust"; $zip = Join-Path $env:TEMP 'frame-rust.zip'; $ProgressPreference = 'SilentlyContinue'
            Invoke-WebRequest 'https://github.com/aliumutidiz/frame-rust/releases/download/v3.6.0/frame-rust-v3.6.0-win64-portable.zip' -OutFile $zip -UseBasicParsing
            if ((Get-FileHash $zip).Hash -ne '2a9ced34c1e3f819805976d2994ed52fc228b99e301e14b11f082bb5903c6b33') { throw 'the frame-rust download is not the expected file' }
            Expand-Archive $zip $fr -Force; Remove-Item $zip
            $m | Add-Member -Force frameRust $true; Save-Manifest
            Set-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' 'frame-rust' "`"$fr\frame-rust.exe`" --minimized"
        }
    }
    if ($DryRun -or (Find-FrameRust) -or (Find-WallpaperEngine)) {
        $sig = '//' + ($Name.ToLower() -replace '[^a-z0-9]', '') + 'madethis'
        Run 'install the wallpaper and switch to it' {
            & "$SRC\wallpaper\deploy.ps1" $(if ('terminal' -in $Parts -and $Name -ne 'NEON') { $sig })
            if (Find-WallpaperEngine) { & "$SRC\wallpaper\install-audio-watch.ps1" | Out-Null }   # frame-rust follows output changes itself
        }
    }
}

Part hud {
    Say 'HUD'
    if (-not (Find-Rainmeter)) { Winget 'Rainmeter.Rainmeter' }
    $rm = Find-Rainmeter
    $ini = Join-Path $env:APPDATA 'Rainmeter\Rainmeter.ini'
    $skins = if ((Test-Path $ini) -and (Select-String $ini -Pattern '^SkinPath=(.+)$' -ErrorAction SilentlyContinue)) {
        (Select-String $ini -Pattern '^SkinPath=(.+)$').Matches[0].Groups[1].Value } else { Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'Rainmeter\Skins' }
    Run "add NeonHUD to $skins and load it" {
        New-Item "$skins\NeonHUD" -ItemType Directory -Force | Out-Null
        Copy-Item "$SRC\rainmeter\NeonHUD.ini" "$skins\NeonHUD\" -Force
        if (-not (Get-Process Rainmeter -ErrorAction SilentlyContinue)) { Start-Process $rm; Start-Sleep 4 }
        & $rm '!RefreshApp'; Start-Sleep 2
        & $rm '!ActivateConfig' 'NeonHUD' 'NeonHUD.ini'; & $rm '!ZPos' '-2' 'NeonHUD'; & $rm '!ClickThrough' '1' 'NeonHUD'
    }
    Note 'to move it: right-click it > untick Click through, drag it, then tick it again'
}

Part sounds {
    Say 'Sounds'
    Backup-Reg 'HKCU\AppEvents\Schemes' 'sounds.reg'
    Run 'switch to the Neon Glitch sound scheme' { & "$SRC\sounds\apply-scheme.ps1" | Out-Null }
}

Part lockscreen {
    Say 'Lock screen'
    Backup-Reg 'HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\PersonalizationCSP' 'lockscreen.reg'
    Run 'render the still and set it as the lock screen' { & "$SRC\wallpaper\render-still.ps1" | Out-Null; & "$SRC\wallpaper\set-lockscreen.ps1" }
}

Part companion {
    Say 'Companion'
    if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Note 'installing Node.js'; Winget 'OpenJS.NodeJS.LTS' }
    if (-not $DryRun -and -not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) { throw 'Node.js did not install. Get it from https://nodejs.org, then run this again.' }
    if (-not (Get-Command claude -ErrorAction SilentlyContinue)) {
        Run 'install Claude Code with its official installer' {
            Note 'installing Claude Code'
            powershell.exe -NoProfile -ExecutionPolicy Bypass -Command 'irm https://claude.ai/install.ps1 | iex'
            $bin = "$env:USERPROFILE\.local\bin"
            if (-not (Test-Path "$bin\claude.exe")) { throw 'Claude Code did not install. See https://claude.com/claude-code, then run this again.' }
            $k = [Microsoft.Win32.Registry]::CurrentUser.OpenSubKey('Environment', $true)   # raw value, so %VARS% in your PATH stay as they are
            $path = [string]$k.GetValue('Path', '', 'DoNotExpandEnvironmentNames')
            if (($path -split ';') -notcontains $bin -and ($path -split ';') -notcontains '%USERPROFILE%\.local\bin') {
                $k.SetValue('Path', ((@($path.TrimEnd(';'), $bin) -ne '') -join ';'), 'ExpandString')
                [Environment]::SetEnvironmentVariable('NEON_SETUP', $null, 'User')   # tells Windows the environment changed
            }
            $k.Close(); Refresh-Path
        }
    }
    $co = "$APP\companion"
    Run "copy the companion to $co and download Electron" {
        Get-Process electron -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "$co\*" } | Stop-Process -Force
        robocopy "$PSScriptRoot\companion" $co /E /NFL /NDL /NJH /NJS /NP /XD node_modules memory | Out-Null
        if ($LASTEXITCODE -ge 8) { throw 'could not copy the companion files' }
        Copy-Item "$PSScriptRoot\wallpaper\walkman.js", "$PSScriptRoot\wallpaper\vis.js" $co -Force   # he is drawn by the same file as on the wallpaper
        Push-Location $co
        try {
            npm.cmd ci --include=dev --no-audit --no-fund --loglevel=error; if ($LASTEXITCODE) { throw 'npm could not install Electron' }
            node node_modules\electron\install.js; if ($LASTEXITCODE) { throw 'Electron did not download' }   # npm no longer runs this itself
        } finally { Pop-Location }
    }
    Run 'add him to the Start menu and to sign-in' {
        foreach ($d in 'Programs', 'Startup') {
            $lnk = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path ([Environment]::GetFolderPath($d)) 'Neon Companion.lnk'))
            $lnk.TargetPath = "$co\node_modules\electron\dist\electron.exe"; $lnk.Arguments = "`"$co`""; $lnk.WorkingDirectory = $co; $lnk.IconLocation = "$co\app.ico,0"; $lnk.Save()
        }
    }
    Run 'sign in to Claude if you are not signed in yet, and start him' {
        $in = try { (claude auth status | Out-String | ConvertFrom-Json).loggedIn } catch { $false }
        if (-not $in) { Note 'a browser window opens: sign in to Claude there, then come back'; claude auth login }
        explorer.exe (Join-Path ([Environment]::GetFolderPath('Programs')) 'Neon Companion.lnk')   # through Explorer, so he never inherits admin
    }
    Note 'Ctrl+Alt+Space opens his chat'
}

# ---- start at sign-in ----
$only = @(); if ('hud' -in $Parts) { $only += 'rainmeter' }; if ('wallpaper' -in $Parts) { $only += 'wallpaper' }
if ('neonedge' -in $Parts) { $only += 'neonedge' }; if ('lockscreen' -in $Parts) { $only += 'desktop' }
if ($only) {
    Say 'Starting things at sign-in'
    $run = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
    if (-not $m.PSObject.Properties['run']) {   # remember what was there, so uninstall only removes what we added
        $r = Get-ItemProperty $run -ErrorAction SilentlyContinue
        $m | Add-Member run ([pscustomobject]@{ Rainmeter = $r.Rainmeter; 'Wallpaper Engine' = $r.'Wallpaper Engine' })
        $m | Add-Member desktopWallpaper (Get-ItemProperty 'HKCU:\Control Panel\Desktop').WallPaper
        Save-Manifest
    }
    Backup-Reg 'HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Serialize' 'serialize.reg'
    Run "startup.ps1 -Only $($only -join ',')" { & "$SRC\startup\startup.ps1" -Only $only | Out-Null }
}

Save-Manifest
if ($failed) { Write-Warning "These didn't finish: $($failed -join ', '). Run the installer again to retry them; the rest is in place." }
if ($Child) { if ($failed) { Read-Host 'Press Enter to close'; exit 1 }; exit 0 }
Say 'Done. Sign out and back in to see everything start together.'
Note "Changed your mind? Run:  powershell -ExecutionPolicy Bypass -File `"$SRC\uninstall.ps1`""
