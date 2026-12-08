# Deletes Translucent Windows' sample Notepad rule. Uses DeleteValue: '[0]' in the names breaks Remove-ItemProperty (wildcards).
$k = [Microsoft.Win32.Registry]::LocalMachine.OpenSubKey('SOFTWARE\Windhawk\Engine\Mods\translucent-windows\Settings', $true)
$k.GetValueNames() | ? { $_.StartsWith('RuledPrograms') } | % { $k.DeleteValue($_) }
$k.Close()
Set-ItemProperty 'HKLM:\SOFTWARE\Windhawk\Engine\Mods\translucent-windows' -Name SettingsChangeTime -Value ([int][DateTimeOffset]::UtcNow.ToUnixTimeSeconds()) -Type DWord
