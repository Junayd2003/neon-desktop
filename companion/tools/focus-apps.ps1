# Every app a person could want to block: Start menu, desktop and Store apps, and games. Out: JSON [{ id, name, dir, exe, run }]; exe is empty when the whole folder belongs to the app, run is the program its shortcut starts. Changes nothing
$ErrorActionPreference = 'SilentlyContinue'; [Console]::OutputEncoding = New-Object Text.UTF8Encoding($false)
Add-Type -Namespace N -Name Msi -MemberDefinition '[DllImport("msi", CharSet = CharSet.Unicode)] public static extern int MsiGetShortcutTarget(string f, System.Text.StringBuilder p, System.Text.StringBuilder x, System.Text.StringBuilder c); [DllImport("msi", CharSet = CharSet.Unicode)] public static extern int MsiGetComponentPath(string p, string c, System.Text.StringBuilder b, ref int n);'
$sh = New-Object -ComObject WScript.Shell; $found = New-Object Collections.ArrayList
function Add-App($name, $path) { [void]$found.Add([pscustomobject]@{ name = $name; path = $path }) }
$dirs = "$env:APPDATA\Microsoft\Windows\Start Menu\Programs", "$env:ProgramData\Microsoft\Windows\Start Menu\Programs", [Environment]::GetFolderPath('Desktop'), [Environment]::GetFolderPath('CommonDesktopDirectory') | Where-Object { $_ -and (Test-Path $_) }   # a missing folder makes -Recurse search its parent: a minute instead of a second
foreach ($f in Get-ChildItem $dirs -Recurse -Filter *.lnk) {
  if ($f.DirectoryName -match '\\Startup$' -or $f.BaseName -match '^(uninstall|more\.\.\.|check for updates|about java|configure java)|manual|documentation|release notes|speed test') { continue }
  $l = $sh.CreateShortcut($f.FullName); $t = $l.TargetPath
  if ($t -like "$env:windir\Installer\*") { $p, $x, $c = 1..3 | ForEach-Object { New-Object Text.StringBuilder 64 }; $b = New-Object Text.StringBuilder 520; $n = 520   # installed by Windows Installer: the shortcut hides the real program
    if ([N.Msi]::MsiGetShortcutTarget($f.FullName, $p, $x, $c) -eq 0) { [void][N.Msi]::MsiGetComponentPath($p.ToString(), $c.ToString(), $b, [ref]$n); $t = $b.ToString() } }
  if ($l.Arguments -match '/path="([^"]+)"') { Add-App $f.BaseName ($Matches[1] + '\*'); continue }   # GOG games start through GOG
  if ($l.Arguments -match '--launch-product|vlc://|/memoryWindow|^-pg|-Iskins') { continue }
  if ($t -notmatch '\.exe$' -or $t -like "$env:windir\*" -or $t -match '\\neon-companion\\|\\(pythonw?|node|java|javacpl|unins\d+|msiexec|setlang)\.exe$') { continue }
  if ($t -match '\\Roblox\\Versions\\version-[^\\]+\\(.+)$') { $t = '\Roblox\Versions\' + $Matches[1] }   # the folder's name changes with every update
  Add-App $f.BaseName $t
}
$steam = (Get-ItemProperty HKCU:\Software\Valve\Steam).SteamPath
if ($steam) { foreach ($m in Select-String -Path "$steam\steamapps\libraryfolders.vdf" -Pattern '"path"\s+"(.+?)"') { $lib = $m.Matches[0].Groups[1].Value -replace '\\\\', '\'
  foreach ($a in Get-ChildItem "$lib\steamapps" -Filter *.acf) { $s = Get-Content $a.FullName -Raw -Encoding UTF8; if ($s -match '"name"\s+"([^"]+)"') { $n = $Matches[1]; if ($n -notmatch '^Steamworks' -and $s -match '"installdir"\s+"([^"]+)"') { Add-App $n "$lib\steamapps\common\$($Matches[1])\*" } } } } }
foreach ($r in 'C:\Games', 'D:\Games', 'E:\Games', 'C:\XboxGames', 'D:\XboxGames') { foreach ($d in $(if (Test-Path $r) { Get-ChildItem $r -Directory })) { if ($d.Name -ne 'GameSave') { Add-App $d.Name ($d.FullName + '\*') } } }
$start = Get-StartApps
foreach ($p in Get-AppxPackage | Where-Object { $_.SignatureKind -ne 'System' -and -not $_.IsFramework }) { foreach ($a in $start | Where-Object { $_.AppID -like ($p.PackageFamilyName + '!*') } | Select-Object -First 1) { Add-App $a.Name ('\windowsapps\' + $p.Name + '_*') } }
# one entry per program; a folder with a single app in it belongs to that app whole (launchers often start a second program), a shared one (Office) goes by program name
$out = @{}; $exes = $found | ForEach-Object { $_.path.ToLower() } | Sort-Object -Unique
foreach ($f in $found) {
  if ($f.path -like '*[*]') { $dir = $f.path.TrimEnd('*'); $exe = $run = '' }
  else { $dir = (Split-Path $f.path) + '\'; $exe = $run = [IO.Path]::GetFileNameWithoutExtension($f.path); $low = $dir.ToLower()
    if ($dir -notlike '\Roblox\*' -and $dir -notmatch '^[A-Z]:\\(Program Files( \(x86\))?|Users\\[^\\]+\\(AppData\\(Local|Roaming)|Desktop|Downloads|Documents))?\\$' -and $dir -notmatch 'VST|OneDrive' -and @($exes | Where-Object { $_.StartsWith($low) }).Count -eq 1) { $exe = '' } }
  $id = ($dir + $exe).ToLower(); if (-not $out[$id]) { $out[$id] = [pscustomobject]@{ id = $id; name = $f.name; dir = $dir; exe = $exe; run = $run } }
}
$names = @{}; $list = foreach ($a in $out.Values | Sort-Object { $_.name }, { $_.dir }) { if ($names[$a.name + $a.exe]) { continue }; $names[$a.name + $a.exe] = 1; $a }
ConvertTo-Json @($list) -Compress
