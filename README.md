# neon-desktop

A cyberpunk look for Windows 11: navy glass, cyan glitch, small touches of hot red. It covers the
terminal, cursor, Start menu, taskbar, window borders, an audio-reactive wallpaper, lock screen, HUD
and sounds.

![Wallpaper still](docs/preview.png)

![The companion's chat box](docs/companion/chat.png)

Everything in this repo (scripts, configs, sprites and notes) was written by Claude Code, Anthropic's AI coding
assistant. I directed and designed it, for my own enjoyment on my own PC. Third-party tools (Windhawk and
its mods, Wallpaper Engine, Rainmeter, TranslucentTB) are **not included**. Install those from their
official sources; the guides say which ones and what settings to use.

## Palette

| Role | Colour | Used for |
|---|---|---|
| Navy | `#06122E` | Terminal background; glass tint everywhere (`#A606122E` = 65% opacity) |
| Cyan | `#00F0FF` / `#00E5FF` | Text faces, EQ bars, cursor outline, ASCII fragments |
| Hot red | `#FF003C` / `#FF2E4D` | Shadows, rails, peak caps, glitch accents. Keep it sparse |
| Blue | `#1E4FD8` | Grid lines, selection, secondary glitch colour |

One rule holds it together: **red is an accent, never a fill.** Most of the screen is navy; cyan
carries the information; red appears in shadows, edges and glitches.

## What's in here

| Part | What it does | Guide | Files |
|---|---|---|---|
| Terminal | Animated ASCII boot banner, styled prompt, translucent Neon Blue scheme | [terminal](docs/terminal.md) | `terminal/` |
| Cursors | Navy/cyan cursor set with a red offset "shadow" and glitch tear | [cursors](docs/cursors.md) | `cursors/` |
| Shell glass | Start, search, quick settings, notifications, app windows, Explorer, Settings, taskbar | [windhawk](docs/windhawk.md) | `windhawk/` |
| NeonEdge | Glitch frame around the focused window; hides the 1px window border on every app | [neonedge](docs/neonedge.md) | `neonedge/` |
| Wallpaper | Wallpaper Engine web wallpaper: EQ that ignores call audio, drifting ASCII easter eggs, glitches | [wallpaper](docs/wallpaper.md) | `wallpaper/` |
| HUD | Rainmeter clock + CPU/RAM/GPU/network panel | [rainmeter](docs/rainmeter.md) | `rainmeter/` |
| Sounds | 19 system sounds as one family, level-matched to Windows 11 | [sounds](docs/sounds.md) | `sounds/` |
| Companion | xxtremegoku: the wallpaper character as a Claude Code desktop assistant (chat box, tabs, Spotify, screen vision, local models) | [companion](docs/companion.md) | `companion/`, `wallpaper/walkman.js` |
| Lock + startup | Lock/sign-in screen still; everything loads together at sign-in | [startup](docs/startup.md) | `startup/`, `wallpaper/` |

Plus [lessons learned](docs/gotchas.md): the things that broke and why.

## Setup order

1. **Terminal**: quickest win, and it sets the palette for everything else.
2. **Windhawk mods**: Start menu, taskbar, panels and app windows.
3. **Cursors** and **NeonEdge**.
4. **Wallpaper**, then **HUD**.
5. **Lock screen + startup** last, because they use a still rendered from the wallpaper.
6. **Sounds**: optional.

## Requirements

- Windows 11 (built and tested on 25H2, build 26200)
- Python 3 with `pyfiglet` and `Pillow` (`pip install pyfiglet pillow`)
- Windows Terminal, Windows PowerShell 5.1
- [Windhawk](https://windhawk.net), [Wallpaper Engine](https://store.steampowered.com/app/431960/) (paid), [Rainmeter](https://www.rainmeter.net)
- `ffmpeg` on PATH, only for remixing the sounds

## Safety

- Most scripts change **per-user** settings (HKCU) and need no admin. The ones that need admin
  say so at the top: Windhawk settings (HKLM) and the lock screen.
- Back up before you start: `reg export HKCU\AppEvents\Schemes sounds.reg`,
  `reg export "HKCU\Control Panel\Cursors" cursors.reg`, `reg export HKLM\SOFTWARE\Windhawk\Engine\Mods windhawk.reg` (admin).
- Every guide ends with an **Undo** section.
- Avoid system-file patchers (SecureUxTheme, UltraUXThemePatcher and the like). Everything here
  works without patching Windows files.

## Credits

Built entirely by [Claude Code](https://claude.com/claude-code). Directed and designed by me (Junayd2003) for my own
enjoyment. The wallpaper character's head is traced from an Ichigo Kurosaki pixel sprite found online, with the hair recoloured.
