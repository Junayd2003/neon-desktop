# neon-desktop
Just felt like making this because I've been playing too much cyberpunk.
Was also inspired by the Capricore fan made AI assistant.

![Wallpaper still](docs/preview.png)

I designed and built it with agentic workflows, mainly for fun on my own PC. If you like it, take it.

## Install

Open PowerShell and paste this:

```powershell
irm https://raw.githubusercontent.com/Junayd2003/neon-desktop/main/get.ps1 | iex
```

It asks which bits you want, installs what they need (Python, Windhawk, Rainmeter) and backs up your settings
first. To put everything back:

```powershell
powershell -ExecutionPolicy Bypass -File "$env:LOCALAPPDATA\neon-desktop\app\uninstall.ps1"
```

- **Wallpaper Engine** is paid ([Steam](https://store.steampowered.com/app/431960/)). If you have it, the wallpaper goes straight in. [frame-rust](https://github.com/aliumutidiz/frame-rust) is a free, lighter alternative.
- **Windhawk mods** install from inside Windhawk. The installer opens it and lists the 7 to grab.

## The wallpaper
Drawn live in code, no video loop. It reacts to whatever's playing.

- **EQ on the horizon**: 64 cyan bars with red peak caps, auto-levelled so Spotify, YouTube and games all hit the same height.
- **Ignores your calls**: Discord or Teams voice won't make it bounce.
- **The sky's alive**: drifting code with Cyberpunk 2077 easter eggs and maths constants hidden in it, plus glitches on the bass.
- **A guy lives in it**: shows up when music plays, teleports around, leans on the EQ, chills at his desk and nods to the beat.

![The wallpaper with music playing](docs/wallpaper/scene.png)

<p>
  <img src="docs/wallpaper/lean.png" width="200" alt="Leaning on the EQ">
  <img src="docs/wallpaper/couch.png" width="200" alt="At his desk">
  <img src="docs/wallpaper/phone.png" width="200" alt="On his phone">
  <img src="docs/wallpaper/lay.png" width="200" alt="Lying back">
</p>

## The companion (xxtremegoku)
My favourite bit: the guy from the wallpaper as an AI assistant. xxtremegoku was my old gamertag.

**Chat**: hotkey or right-click him. Tabs, live tool lines, and the tokens each reply used. Small box beside him,
or a big window with him on a stage.

<img src="docs/companion/chat.png" width="640" alt="The big window: his stage with the Spotify bar, and the chat">

**He does stuff**: runs commands, reads files, looks at your screen, and checks before anything you can't undo.

**Any model, your own account**: Claude, ChatGPT, Gemini, Grok, GitHub Copilot, and Ollama models on your PC or
in the cloud (DeepSeek, Kimi, GLM...). No API keys. Install, sign in and update each one from the menu.

<p>
  <img src="docs/companion/menu.png" width="420" alt="Settings menu">
  <img src="docs/companion/models.png" width="420" alt="Models and updates">
</p>

**Spotify**: a mini player on his stage, and a full hub in the big window (library, queue, search, playlists, devices, equalizer).
He'll queue his own song suggestions too.

<img src="docs/companion/spotify.png" width="640" alt="The Spotify hub">

**Alt cursor**: hold Alt and right-click anything, or drag over text, for a menu right at the cursor: explain,
fix, translate, search, snip an area, or add it to the chat. Maths and symbols that don't copy get read off the screen.
Off in game mode, so games keep their Alt clicks.

<img src="docs/companion/cursor.png" width="260" alt="The Alt cursor menu">

**No mouse needed**: Esc leaves the text box, arrows / WASD move around everything, Enter clicks, Esc goes back.

**Also**: Neutral or Cyberpunk personality, quick `.commands` for music and PC stats that skip the AI entirely,
files and images by drag and drop, and it updates itself from this repo.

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
- [Wallpaper Engine](https://store.steampowered.com/app/431960/) for the wallpaper (paid).
- `ffmpeg`, only to remix the sounds yourself.

## Is it safe?

- Nothing here patches Windows system files.
- Most of it only changes your own user settings. The Windhawk glass and the lock screen need admin, and the
  installer only asks if you pick those.
- Everything gets backed up first, and the uninstaller puts it all back. Every guide has an **Undo** section too.

## License

[MIT](LICENSE): use it, change it, share it, just keep the license file with it.
