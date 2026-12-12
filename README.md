# neon-desktop

A cyberpunk look for Windows 11: navy glass, cyan glitch, small touches of hot red. It covers the
terminal, cursor, Start menu, taskbar, window borders, an audio-reactive wallpaper, lock screen, HUD
and sounds.

![Wallpaper still](docs/preview.png)

Everything in this repo (scripts, configs, sprites and notes) was written by Claude Code, Anthropic's AI coding
assistant. I directed and designed it, for my own enjoyment on my own PC. Third-party tools (Windhawk and
its mods, Wallpaper Engine, Rainmeter, TranslucentTB) are **not included**. Install those from their
official sources; the guides say which ones and what settings to use.

## Features

### The wallpaper
An audio-reactive [Wallpaper Engine](https://store.steampowered.com/app/431960/) web wallpaper, drawn in code
(no video loop):

- **EQ on the horizon**: 64 cyan bars with red peak caps and a reflection in the scrolling grid. A bar that hits
  max glitches on its own for a moment. Auto-gain makes Spotify, YouTube and games all fill the same height.
- **Ignores calls**: voice calls (mono, no bass) don't move the EQ. While a media player is playing, it always
  counts as music, so centred, bass-light songs aren't cut.
- **Living sky**: faint ASCII fragments drift past, some of them Cyberpunk 2077 easter eggs and famous constants
  disguised as code. Every few seconds one freezes and scrambles. Dust kicks up on bass hits, and the whole screen
  glitches now and then.
- **A resident character**: a pixel-art guy in a red jacket and headphones shows up when music plays. He
  teleports between spots with a red/cyan glitch, leans on the EQ, sits at a desk, lies back and throws a ball,
  naps when it's quiet, nods to the beat, and now and then says something dry about the time, the music or what
  you're up to.

![The wallpaper with music playing](docs/wallpaper/scene.png)

<p>
  <img src="docs/wallpaper/lean.png" width="250" alt="Leaning on the EQ">
  <img src="docs/wallpaper/couch.png" width="250" alt="At his desk, music notes rising">
  <img src="docs/wallpaper/phone.png" width="250" alt="On his phone">
  <img src="docs/wallpaper/lay.png" width="250" alt="Lying back">
  <img src="docs/wallpaper/sleep.png" width="250" alt="Asleep when it's quiet">
</p>

### The companion (xxtremegoku)
That character, turned into a desktop assistant backed by [Claude Code](https://claude.com/claude-code):

- **Chat box** that powers on like a hologram: hotkey or right-click him. Replies stream in word by word and a dim
  line shows the tool he's running. Tabs keep separate conversations (`Ctrl+T`, `Ctrl+W`, `Ctrl+←/→`).
- **Does things on your PC**: runs shell commands, reads files, looks at your screen (he and the chat glitch out
  for the screenshot), and asks before anything hard to undo.
- **Spotify**: a now-playing strip with controls, and he queues songs for you. Ask for suggestions, say
  "queue them", and they're in your queue.
- **Talking styles**: Neutral, or Cyberpunk (a laconic Night City merc who uses the slang correctly and sparingly).
- **Fast**: a warm Claude process answers short messages in about a second. Background chatter runs on a small
  local model, so it doesn't use your Claude limit. ChatGPT, Gemini (your API keys) and local Ollama models are
  optional providers.
- **Yours to place**: drag him anywhere while chatting, or lock him and the chat on top of every window.

<p>
  <img src="docs/companion/chat.png" width="300" alt="Chat box with tabs, Spotify strip and usage gauge">
  <img src="docs/companion/spotify-queue.png" width="320" alt="He queues his own song suggestions in Spotify">
</p>

Full tour: [docs/companion.md](docs/companion.md).

### The rest of the desktop
- **Terminal**: an animated ASCII boot banner that types the name in through noise, plus a matching prompt.
- **Cursors**: navy/cyan cursors with a red offset shadow and a small glitch tear.
- **Shell glass** (Windhawk): translucent Start, taskbar, panels and app windows, with neon hover boxes.
- **NeonEdge**: TV static and an RGB-split glitch around whichever window has focus, and no 1px window borders.
- **HUD**: a Rainmeter clock and CPU/RAM/GPU/network panel. CPU turns red above 80%.
- **Sounds**: 19 system sounds remade as one family and level-matched to Windows.
- **Lock screen + startup**: a still of the wallpaper on the sign-in screen, and everything loading together at sign-in.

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
