# Lock screen and startup

The goal: from the moment the PC turns on, everything looks like one system, with no default
wallpaper flash and no pieces trickling in over the first 10 seconds.

## What loads when

| Stage | What's there | Why |
|---|---|---|
| Lock / sign-in screen | Still of the wallpaper | `PersonalizationCSP` lock-screen image, readable by the system before sign-in |
| Before sign-in | Windhawk styling ready | Windhawk is an auto-start **service**; mods load as `explorer.exe` starts |
| Sign-in | Wallpaper Engine, Rainmeter, NeonEdge launch at once | `Run` entries plus a Startup shortcut, with Windows' startup delay removed |
| Under Wallpaper Engine | The same still as the desktop picture | Nothing else flashes before the animation takes over |

Nothing of yours can run before you sign in, which is why the lock screen is a still image.

## 1. Lock screen (admin)

```powershell
wallpaper\render-still.ps1     # renders lockscreen.png with Edge headless (throwaway profile)
wallpaper\set-lockscreen.ps1   # run as admin
```

`set-lockscreen.ps1` copies the image to `C:\ProgramData\NeonLock\` (the system has to read it before
anyone signs in, so it can't live in your profile) and sets:

```
HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\PersonalizationCSP
    LockScreenImagePath / LockScreenImageUrl = C:\ProgramData\NeonLock\lockscreen.png
    LockScreenImageStatus = 1
```

The sign-in screen uses the same picture as long as *Show the lock screen background picture on the
sign-in screen* is on (the default). While this key exists, the lock-screen picture option in Settings
is greyed out.

Re-run both scripts whenever you change the wallpaper. The lock screen is a still, so the animation
doesn't play there.

**Undo:** `Remove-Item 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\PersonalizationCSP' -Recurse` (admin).

## 2. Startup (per user)

```powershell
startup\startup.ps1
```

- adds `Run` entries for **Rainmeter** and **Wallpaper Engine**. Mine weren't starting at all,
  because Steam's own autostart was off;
- adds a Startup-folder shortcut for **NeonEdge** (`pythonw`, no console);
- sets `Explorer\Serialize\StartupDelayInMSec = 0`, which removes Windows' roughly 10 s wait before launching
  startup apps;
- sets the desktop picture to the lock-screen still.

If Wallpaper Engine insists on opening Steam when it starts, remove its `Run` entry and use its own
*Settings > General > Start with Windows* option instead.

**Undo:** delete the two `Run` values, `NeonEdge.lnk` and the `Serialize` key.
