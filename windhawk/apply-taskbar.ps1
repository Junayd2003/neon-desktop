# Taskbar via Windows 11 Taskbar Styler (replaces TranslucentTB, whose effect Win11 kept wiping). Run elevated.
# Bar itself fully clear (user's choice); its menus/flyouts keep the navy glass.
$k = 'HKLM:\SOFTWARE\Windhawk\Engine\Mods\windows-11-taskbar-styler'
Set-ItemProperty "$k\Settings" -Name theme -Value 'TranslucentTaskbar' -Type String
Set-ItemProperty "$k\Settings" -Name 'styleConstants[0]' -Value 'CommonBgBrush=<WindhawkBlur BlurAmount="25" TintColor="#A606122E"/>' -Type String
Set-ItemProperty "$k\Settings" -Name 'controlStyles[0].target' -Value 'Taskbar.TaskbarFrame > Grid#RootGrid > Taskbar.TaskbarBackground > Grid > Rectangle#BackgroundFill' -Type String
Set-ItemProperty "$k\Settings" -Name 'controlStyles[0].styles[0]' -Value 'Fill=Transparent' -Type String
Set-ItemProperty $k -Name SettingsChangeTime -Value ([int][DateTimeOffset]::UtcNow.ToUnixTimeSeconds()) -Type DWord
