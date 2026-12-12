# Taskbar via Windows 11 Taskbar Styler (replaces TranslucentTB, whose effect Win11 kept wiping). Run elevated.
# Bar itself fully clear (user's choice); its menus/flyouts keep the navy glass.
$k = 'HKLM:\SOFTWARE\Windhawk\Engine\Mods\windows-11-taskbar-styler'
Set-ItemProperty "$k\Settings" -Name theme -Value 'TranslucentTaskbar' -Type String
Set-ItemProperty "$k\Settings" -Name 'styleConstants[0]' -Value 'CommonBgBrush=<WindhawkBlur BlurAmount="25" TintColor="#A606122E"/>' -Type String
Set-ItemProperty "$k\Settings" -Name 'controlStyles[0].target' -Value 'Taskbar.TaskbarFrame > Grid#RootGrid > Taskbar.TaskbarBackground > Grid > Rectangle#BackgroundFill' -Type String
Set-ItemProperty "$k\Settings" -Name 'controlStyles[0].styles[0]' -Value 'Fill=Transparent' -Type String
# Hover: thin neon-cyan box + faint cyan wash instead of the dock-style enlarge (app icons, then Start/Search/Widgets)
# Same box on every native hover: taskbar apps, Start/Search/Widgets, tray icons, Wi-Fi/volume, clock, Start menu items.
# Target names + state names copied from each styler's built-in themes (they differ per element and per Win11 build).
function Set-Hover($modKey, $n, $target, $states, $extra = @()) {
    $st = @('BorderThickness=1', 'BorderBrush=Transparent') + $extra
    foreach ($s in $states) { $st += "BorderBrush@$s=#00F0FF"; $st += "Background@$s=#2200F0FF" }
    Set-ItemProperty "$modKey\Settings" -Name "controlStyles[$n].target" -Value $target -Type String
    for ($i = 0; $i -lt $st.Count; $i++) { Set-ItemProperty "$modKey\Settings" -Name "controlStyles[$n].styles[$i]" -Value $st[$i] -Type String }
}
$taskbarHover = 'InactivePointerOver', 'ActivePointerOver', 'PointerOver'   # non-matching states are ignored
Set-Hover $k 1 'Grid#IconPanel@CommonStates > Border#BackgroundElement, Taskbar.TaskListLabeledButtonPanel@CommonStates > Border#BackgroundElement' $taskbarHover
Set-Hover $k 2 'Taskbar.TaskListButtonPanel@CommonStates > Grid > Border#BackgroundElement, Taskbar.TaskListButtonPanel@CommonStates > Border#BackgroundElement' $taskbarHover
# Tray (right side): icons, Wi-Fi/volume/battery + clock (toggle buttons: CheckedPointerOver = hover while flyout open), hidden-icons chevron
$trayHover = 'PointerOver', 'CheckedPointerOver'
# Tray buttons animate their inner Border#BackgroundBorder on hover (animations beat our values), so box the state-owning Grid instead
# tray icons ON the taskbar (two layouts across builds); icons in the ^ pop-up get a permanent red outline (user liked it)
Set-Hover $k 3 'SystemTray.NotifyIconView > Grid@CommonStates' $trayHover @('CornerRadius=4')   # also carries the ^ arrow's hover
Set-ItemProperty "$k\Settings" -Name 'controlStyles[8].target' -Value 'SystemTray.NotificationAreaOverflow > * > SystemTray.NotifyIconView > Grid' -Type String
'BorderThickness=2', 'BorderBrush=#FF2E4D', 'CornerRadius=4' | % { $i = 0 } { Set-ItemProperty "$k\Settings" -Name "controlStyles[8].styles[$i]" -Value $_ -Type String; $i++ }
Set-Hover $k 4 'SystemTray.OmniButton > Grid@CommonStates' $trayHover @('CornerRadius=4')
Set-Hover $k 7 'SystemTray.ChevronIconView > Grid@CommonStates' $trayHover @('CornerRadius=4')
Set-Hover $k 5 'SearchUx.SearchUI.SearchButtonRootGrid#SearchBoxButtonRootPanel@CommonStates > Grid > Border#BackgroundElement, SearchUx.SearchUI.SearchButtonRootGrid#SearchBoxButtonRootPanel@CommonStates > Border#BackgroundElement' $taskbarHover
Set-Hover $k 6 'Taskbar.AugmentedEntryPointButton#AugmentedEntryPointButton > Taskbar.TaskListButtonPanel#ExperienceToggleButtonRootPanel > Grid > Border#BackgroundElement@CommonStates, Taskbar.AugmentedEntryPointButton#AugmentedEntryPointButton > Taskbar.TaskListButtonPanel#ExperienceToggleButtonRootPanel > Border#BackgroundElement@CommonStates' $taskbarHover
# tray icons sitting on the taskbar are IconView on this build (found with a static-outline test)
# (IconView has no hover state of its own: take it from the NotifyIconView button around it)
# shortcut: NOT working yet - tray icons beside ^ match IconView but no hover state fires; inspect with UWPSpy to fix
Set-Hover $k 9 'SystemTray.NotifyIconView > Grid@CommonStates > * > SystemTray.IconView > Grid, SystemTray.NotifyIconView@CommonStates > * > SystemTray.IconView > Grid' $trayHover @('CornerRadius=4')
# drop leftover rules above our last index (old diagnostics)
(Get-ItemProperty "$k\Settings").PSObject.Properties | ? { $_.Name -match '^controlStyles\[(\d+)\]' -and [int]$Matches[1] -gt 9 } |
    % { reg delete 'HKLM\SOFTWARE\Windhawk\Engine\Mods\windows-11-taskbar-styler\Settings' /v $_.Name /f | Out-Null }   # [] are wildcards in Remove-ItemProperty
$sm = 'HKLM:\SOFTWARE\Windhawk\Engine\Mods\windows-11-start-menu-styler'
Set-Hover $sm 0 'GridViewItem > Border#ContentBorder@CommonStates > Grid#DroppedFlickerWorkaroundWrapper > Border#BackgroundBorder' @('PointerOver', 'PointerOverSelected')
Set-Hover $sm 1 'ListViewItem > Grid#ContentBorder@CommonStates > Border#BorderBackground' @('PointerOver', 'PointerOverSelected')
Set-ItemProperty $sm -Name SettingsChangeTime -Value ([int][DateTimeOffset]::UtcNow.ToUnixTimeSeconds()) -Type DWord
# Turn off the dock enlarge animation
if (Test-Path 'HKLM:\SOFTWARE\Windhawk\Engine\Mods\taskbar-dock-animation') { Set-ItemProperty 'HKLM:\SOFTWARE\Windhawk\Engine\Mods\taskbar-dock-animation' -Name Disabled -Value 1 -Type DWord }
Set-ItemProperty $k -Name SettingsChangeTime -Value ([int][DateTimeOffset]::UtcNow.ToUnixTimeSeconds()) -Type DWord
