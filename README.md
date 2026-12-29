# neon-desktop
Just felt like making this because I've been playing too much cyberpunk.
Was also inspired by the Capricore fan made AI assistant.

![The wallpaper with music playing: EQ, album cover, lyrics on the grid, and him at his desk](docs/wallpaper/scene.png)

I designed and built it with agentic workflows, mainly for fun on my own PC. If you like it, take it.

## Install

**[Download Neon-Desktop-Setup.cmd](https://github.com/Junayd2003/neon-desktop/releases/latest/download/Neon-Desktop-Setup.cmd)** and double-click it.
Windows may warn you because it isn't signed: **More info > Run anyway**.

Or paste this into PowerShell, it does the same thing:

```powershell
irm https://raw.githubusercontent.com/Junayd2003/neon-desktop/main/get.ps1 | iex
```

It asks which bits you want (Enter for everything), installs what they need (Python, Windhawk and its mods, Rainmeter,
Node.js, Claude Code) and backs up your settings first. Windows asks for admin a few times along the way. To put everything back:

```powershell
powershell -ExecutionPolicy Bypass -File "$env:LOCALAPPDATA\neon-desktop\app\uninstall.ps1"
```

- **Wallpaper Engine** is paid ([Steam](https://store.steampowered.com/app/431960/)). If you have it, the wallpaper goes straight in. If not, the installer gets [frame-rust](https://github.com/aliumutidiz/frame-rust), a free, lighter alternative.
- **The companion** needs a Claude Pro or Max account. The installer opens the sign-in page for you.

## The wallpaper
Drawn live in code, no video loop. It reacts to whatever's playing. That's the picture at the top:

- **EQ on the horizon**: levels itself so Spotify, YouTube and games all hit the same height, and ignores Discord and Teams calls.
- **Album cover**: the playing album, see-through behind the EQ. Ctrl+click it to see the artwork full size (needs the companion and Spotify).
- **Lyrics**: the song's words typed in as they're sung, flowing along the grid toward you.
- **The sky's alive**: drifting code with Cyberpunk 2077 easter eggs and maths constants hidden in it.
- **A guy lives in it**: shows up when music plays, teleports around and nods to the beat.

The cover and lyrics are switches in the companion's menu. Lyrics need Spotify and come from [lrclib.net](https://lrclib.net), free.

<p>
  <img src="docs/wallpaper/lean.png" width="200" alt="Leaning on the EQ">
  <img src="docs/wallpaper/phone.png" width="200" alt="On his phone">
  <img src="docs/wallpaper/lay.png" width="200" alt="Lying back">
</p>

## The companion (xxtremegoku)
My favourite bit: the guy from the wallpaper as an AI assistant. xxtremegoku was my old gamertag.

### Chat
Runs commands, reads files, looks at your screen, and checks before anything you can't undo. Small box beside him, or a big window.

<img src="docs/companion/chat.png" width="640" alt="The chat in the big window, with him and the mini player on top">

### Spotify hub
Library, queue, search, playlists and devices. He'll queue his own song suggestions too.

<img src="docs/companion/spotify.png" width="640" alt="The Spotify hub: library, home and queue">

### Equalizer
Spotify's presets, or draw your own curve.

<img src="docs/companion/equalizer.png" width="420" alt="The equalizer page with a curve on six bands">

### Game mode
One switch for a small, light version of him while you play. The bars are your live Claude usage.

<img src="docs/companion/game.png" width="420" alt="The small chat box in game mode, with the usage bars open">

### Menus

| Settings | Models and updates | Alt cursor |
|:---:|:---:|:---:|
| <img src="docs/companion/menu.png" width="216" alt="Settings menu with the wallpaper switches"> | <img src="docs/companion/models.png" width="216" alt="Installing apps and models"> | <img src="docs/companion/cursor.png" width="260" alt="The menu at the cursor"> |
| Model, talking style, wallpaper extras | Claude, ChatGPT, Gemini, Grok, Copilot or Ollama, on your own account. No API keys | Alt + right-click anything, or Alt + drag over text |

Setup and the full tour: [docs/companion.md](docs/companion.md).

## Everything else
- **Terminal**: an ASCII boot banner that glitches your name in, plus a matching prompt.
- **Cursors**: navy and cyan, with a red offset shadow and a small glitch tear.
- **Glass everything** (Windhawk): see-through Start menu, taskbar, panels and app windows.
- **NeonEdge**: TV static and an RGB-split glitch around the window you're in, and no 1px borders.
- **HUD**: Rainmeter clock and CPU/RAM/GPU/network panel.
- **Sounds**: 19 Windows sounds remade as one family.
- **Lock screen + startup**: the wallpaper on the sign-in screen, and everything popping up together at login.

## The colours

| | Colour | Where |
|---|---|---|
| Navy | `#06122E` | Backgrounds, and the tint on all the glass |
| Cyan | `#00F0FF` / `#00E5FF` | Text, EQ bars, cursor outlines, the drifting code |
| Hot red | `#FF003C` / `#FF2E4D` | Shadows, edges, peak caps, glitches |
| Blue | `#1E4FD8` | Grid lines, selections |

**Red is an accent, never a fill.** Mostly navy, cyan for anything you read, red only in shadows, edges and glitches.

## What's in here

| Part | What it is | Guide |
|---|---|---|
| Terminal | Boot banner, prompt, Neon Blue colours | [terminal](docs/terminal.md) |
| Cursors | The cursor set | [cursors](docs/cursors.md) |
| Glass | Start, taskbar, panels, app windows, Explorer, Settings | [windhawk](docs/windhawk.md) |
| NeonEdge | Glitch frame around the focused window, no window borders | [neonedge](docs/neonedge.md) |
| Wallpaper | The Wallpaper Engine wallpaper and the guy in it | [wallpaper](docs/wallpaper.md) |
| HUD | Rainmeter clock and stats | [rainmeter](docs/rainmeter.md) |
| Sounds | The sound scheme | [sounds](docs/sounds.md) |
| Companion | xxtremegoku, the desktop assistant | [companion](docs/companion.md) |
| Lock + startup | Sign-in screen and starting it all at login | [startup](docs/startup.md) |

And [lessons learned](docs/gotchas.md): everything that broke along the way, and why.

## What you need

- Windows 11 (I'm on 25H2).
- Optional: [Wallpaper Engine](https://store.steampowered.com/app/431960/) (paid) for the wallpaper.
- `ffmpeg`, only to remix the sounds yourself.

## Is it safe?

- Nothing here patches Windows system files.
- Most of it only changes your own user settings. The Windhawk glass and the lock screen need admin, and the
  installer only asks if you pick those.
- Everything gets backed up first, and the uninstaller puts it all back. Every guide has an **Undo** section too.

## License

[MIT](LICENSE): use it, change it, share it, just keep the license file with it.
