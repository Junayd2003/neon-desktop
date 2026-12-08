# Lessons learned

Things that broke while building this, and what fixed them.

## Windows

- **TranslucentTB keeps losing its effect.** It styles the taskbar from outside, and Windows 11
  keeps rebuilding the taskbar. Use Windhawk's Taskbar Styler, which styles it from inside.
- **Windhawk settings are in HKLM**, so changing them needs admin. Bump `SettingsChangeTime` and the
  mod reloads without restarting anything.
- **`Remove-Item` / `Remove-ItemProperty` treat `[0]` as a wildcard.** Deleting
  `RuledPrograms[0].target` silently matched nothing. Use `RegistryKey.DeleteValue()` instead.
- **Rainmeter `Shape` numbering must have no gaps.** Rainmeter stops reading at the first missing number.
- **Lock-screen images must live outside your profile** (`C:\ProgramData\...`), because the sign-in
  screen runs as the system.
- **Windows plays PCM WAV only.**
- **Startup apps wait about 10 s** by default; `StartupDelayInMSec = 0` removes the wait.
- **Edge headless with your normal profile** can hand the job to your running Edge and never write
  the screenshot. Always pass a throwaway `--user-data-dir`. A page that animates constantly can also
  hang `--virtual-time-budget`, so kill leftover headless processes by their profile path.

## Wallpaper Engine

- Edited files aren't always picked up; force a reload with
  `wallpaper64.exe -control openWallpaper -file <project.json>`.
- `project.json` must have **no BOM**, and the project needs `preview.jpg`, or Wallpaper Engine crashes on load.
- Wallpaper Engine hears the whole system mix. To ignore calls, classify the sound (stereo width, bass share), not the app.

## PowerShell / scripting

- PowerShell 5.1 profiles with box-drawing characters need **UTF-8 with a BOM**.
- PowerShell variables are **case-insensitive**: `$n` overwrote `$N`.
- When generating code through several layers (shell, then Python, then JavaScript), **backslashes get
  eaten and `\n` turns into a real newline**. Build them from character codes in the target
  language, and syntax-check the output (`node --check`) before deploying.
- A JS comment added to the *middle* of a one-line function comments out the rest of the line. Use
  `/* */`, or put the comment on its own line.

## Taste

- Red reads louder than blue at the same opacity. When swapping one for the other, drop the alpha by about a quarter.
- Less motion is better on a wallpaper you look at all day: fewer particles, smaller bass pushes,
  short-lived glitches with cooldowns.
- Match system sounds to the **loudness** of the originals before judging them. Most "this sound is
  annoying" feedback was really "this sound is 6 dB too loud".
