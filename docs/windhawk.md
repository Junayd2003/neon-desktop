# Shell glass with Windhawk

[Windhawk](https://windhawk.net) loads small community mods into Windows processes. That lets you
restyle the Start menu, taskbar and panels without patching system files. This guide lists which mods
to install from Windhawk's own catalogue and what to set; the mods themselves are not in this repo.

Everything uses one tint, **`#A606122E`**: terminal navy at 65% opacity, written as ARGB.

## Mods and settings

| Mod (search name in Windhawk) | Covers | Settings |
|---|---|---|
| Windows 11 Start Menu Styler | Start menu + search | theme `TranslucentStartMenu`, style constant below |
| Windows 11 Notification Center Styler | Quick settings, calendar, notifications, volume/network panels | theme `TranslucentShell`, style constant below |
| Windows 11 Taskbar Styler | Taskbar + its menus | theme `TranslucentTaskbar`, style constant below, plus control styles (see "Taskbar") |
| Translucent Windows | Every normal app window + right-click menus | Effect `acrylicblur`, blend colour `A606122E`; delete the sample Notepad rule |
| Windows 11 File Explorer Styler | Explorer | theme `Translucent Explorer11`, *Translucent background effect* = `default` |
| Windows 11 Settings Styler | Settings app | theme `Translucent_Settings11` |
| Invisible Borders | 1px window border (per app) | defaults; see also [NeonEdge](neonedge.md) |

The style constant for the three stylers:

```
CommonBgBrush=<WindhawkBlur BlurAmount="25" TintColor="#A606122E"/>
```

This works because a user **style constant overrides the theme's own constant of the same name**.
You get each mod's tested translucent theme, re-tinted navy, without rewriting its styles.

### Explorer and Settings

The Explorer styler's own blur is hardcoded grey (`0x3A232323`). Set its effect to `default` so it
stays out of the way: the theme makes Explorer's panels transparent, and Translucent Windows' navy
blur shows through underneath. The Settings styler works the same way.

### Taskbar

TranslucentTB styles the taskbar from outside the taskbar, and Windows 11 rebuilds the taskbar often
and wipes that effect until TranslucentTB catches up. That shows up as the clearness "randomly going
away". Taskbar Styler works from inside the taskbar's XAML, so the rebuilds can't undo it. Turn
TranslucentTB off (and remove it from startup) once Taskbar Styler is set up.

To make the bar fully clear while its menus keep the navy glass, add a control style:

- target: `Taskbar.TaskbarFrame > Grid#RootGrid > Taskbar.TaskbarBackground > Grid > Rectangle#BackgroundFill`
- style: `Fill=Transparent`

#### Neon hover box

Instead of the Taskbar Dock Animation mod (it enlarges icons, turned off), every shell button gets a 1px
cyan `#00F0FF` outline and a faint `#2200F0FF` wash on hover: app icons, Start/Search/Widgets, the
Wi-Fi/volume and clock buttons, the ^ arrow, and Start menu items. Icons in the ^ pop-up keep a
permanent red `#FF2E4D` outline. `apply-taskbar.ps1` writes all of it (function `Set-Hover`).

What it took to find the right targets:

- Copy target and state names from the built-in themes in
  `C:\ProgramData\Windhawk\ModsSource\*.wh.cpp`. Guesses fail silently. Taskbar buttons use the
  `InactivePointerOver` / `ActivePointerOver` states; tray buttons use `PointerOver` / `CheckedPointerOver`.
- Tray buttons animate their inner `Border#BackgroundBorder` on hover, and an animation beats a styler
  value. Style the grid that owns the states (`SystemTray.OmniButton > Grid@CommonStates`) instead.
- To check if a target matches at all, give it a permanent coloured outline (no `@state`) and look.
- `[]` in a registry value name is a wildcard to `Remove-ItemProperty`; use `reg delete` instead.
- Not solved: tray app icons next to the ^ arrow. They match `SystemTray.IconView`, but no hover
  state reached them. Inspect them with UWPSpy before trying again.

### Exclusions

Translucent Windows, Invisible Borders and Windows Animations inject into **every** process. Add
a custom exclusion list for apps that should be left alone: your browser if you want it untouched,
audio software (FL Studio), Windows Terminal (it already has its own acrylic), Wallpaper Engine, and
**any game with anti-cheat** (Roblox, Riot, Easy Anti-Cheat titles), since anti-cheat can flag
injected DLLs. My list is in [`windhawk/translucent-windows-exclusions.txt`](../windhawk/translucent-windows-exclusions.txt).

## Applying settings by script

Each mod's settings live in the registry as flat values:

```
HKLM\SOFTWARE\Windhawk\Engine\Mods\<mod-id>\Settings
    theme                = TranslucentStartMenu
    styleConstants[0]    = CommonBgBrush=...
    controlStyles[0].target, controlStyles[0].styles[0], ...
HKLM\SOFTWARE\Windhawk\Engine\Mods\<mod-id>
    ExcludeCustom        = zen.exe|FL64.exe|...
    SettingsChangeTime   = <unix time>   <- bump this and the mod reloads its settings
```

The [installer](../README.md#install) does all of this. By hand, as admin:

```powershell
windhawk\install-mods.ps1    # downloads the 7 mods (pinned versions and hashes in mods.json); skips ones you have
windhawk\apply-neon.ps1      # Start, notifications, Explorer, Settings, Translucent Windows, exclusions
windhawk\apply-taskbar.ps1   # Taskbar + Start Styler: clear bar, navy menus, neon hover boxes
```

The JSON files in `windhawk/` hold the same settings, for pasting into a mod's **Advanced** tab instead.

## Undo

Disable or uninstall the mods in Windhawk. To restore earlier settings, import the `.reg` backup you exported first.
