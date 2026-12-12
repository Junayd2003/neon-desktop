# Applies the navy-glass look (tint #A606122E, same as Windows Terminal) to the installed Windhawk mods.
# Run elevated. Mods that aren't installed are skipped.
$root = 'HKLM:\SOFTWARE\Windhawk\Engine\Mods'
$blur = '<WindhawkBlur BlurAmount="25" TintColor="#A606122E"/>'
$excl = 'zen.exe|FL64.exe|FL.exe|WindowsTerminal.exe|RobloxPlayerBeta.exe|RobloxStudioBeta.exe|Tekken6.exe|wallpaper64.exe'
function Set-S($mod, $name, $val) { if (Test-Path "$root\$mod\Settings") { Set-ItemProperty "$root\$mod\Settings" -Name $name -Value $val -Type String } }

Set-S 'windows-11-start-menu-styler' 'theme' 'TranslucentStartMenu'
Set-S 'windows-11-start-menu-styler' 'styleConstants[0]' "CommonBgBrush=$blur"
Set-S 'windows-11-notification-center-styler' 'theme' 'TranslucentShell'
Set-S 'windows-11-notification-center-styler' 'styleConstants[0]' "CommonBgBrush=$blur"
Set-S 'windows-11-file-explorer-styler' 'theme' 'Translucent Explorer11'
Set-S 'windows-11-file-explorer-styler' 'backgroundTranslucentEffect' 'default'   # let Translucent Windows' navy blur show (this mod's blur is hardcoded grey)
Set-S 'windows-11-settings-styler' 'theme' 'Translucent_Settings11'
Set-S 'translucent-windows' 'BackgroundEffects.AccentBlurBehind' 'A606122E'
# drop the sample Notepad rule; DeleteValue because '[0]' in the names is a wildcard to Remove-ItemProperty
if (Test-Path "$root\translucent-windows\Settings") {
$tw = [Microsoft.Win32.Registry]::LocalMachine.OpenSubKey('SOFTWARE\Windhawk\Engine\Mods\translucent-windows\Settings', $true)
$tw.GetValueNames() | ? { $_.StartsWith('RuledPrograms') } | % { $tw.DeleteValue($_) }; $tw.Close() }

foreach ($m in 'translucent-windows', 'invisible-borders', 'windows-animations') {   # mods injected into every process
    if (Test-Path "$root\$m") { Set-ItemProperty "$root\$m" -Name ExcludeCustom -Value $excl -Type String }
}
$now = [int][DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
Get-ChildItem $root | % { Set-ItemProperty $_.PSPath -Name SettingsChangeTime -Value $now -Type DWord }
Restart-Service Windhawk -Force
"done"; Start-Sleep 2
