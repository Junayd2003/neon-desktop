# neon-desktop

My Windows 11 setup, made to feel like I'm jacked into Night City. Navy glass everywhere, cyan glitches,
and a bit of hot red where it counts. It covers pretty much everything I look at all day: the terminal,
cursors, Start menu, taskbar, window borders, an audio-reactive wallpaper with a little guy living in it,
the lock screen, a HUD, and even the system sounds.

![Wallpaper still](docs/preview.png)

I designed and built it with agentic workflows, mainly for fun on my own PC. If you like it, take it.

## Install

Easiest way: open PowerShell and paste this.

```powershell
irm https://raw.githubusercontent.com/Junayd2003/neon-desktop/main/get.ps1 | iex
```

It asks which bits you want, installs the free stuff they need (Python, Windhawk, Rainmeter) and backs up
your settings before touching anything. If you hate it, one line puts everything back:

```powershell
powershell -ExecutionPolicy Bypass -File "$env:LOCALAPPDATA\neon-desktop\app\uninstall.ps1"
```

A couple of things it can't do for you:

- **Wallpaper Engine** is paid ([Steam](https://store.steampowered.com/app/431960/)). If you've got it, the
  installer drops the wallpaper straight in. It's going on the Steam Workshop too (link coming once it's up).
- **Windhawk mods** can only be installed from inside Windhawk. The installer opens it and tells you which
  7 to grab, then does all the settings itself.

Rather do it by hand? Every part has its own guide (see [What's in here](#whats-in-here)).

## What you get

### The wallpaper
Everything's drawn live in code, no video loop. It reacts to whatever's playing on your PC.

- **EQ on the horizon**: 64 cyan bars with red peak caps, reflected in the grid. Any bar that maxes out
  glitches for a second. It auto-levels too, so Spotify, YouTube and games all hit the same height.
- **Ignores your calls**: Discord or Teams voice won't make it bounce. When a music player's actually
  playing though, it always reacts, so quieter or more centred tracks (Radiohead's *Idioteque*, I'm looking at
  you) don't get cut out.
- **The sky's alive**: faint bits of code drift past, and some of them are Cyberpunk 2077 easter eggs or
  famous maths constants in disguise. Every so often one freezes and scrambles, dust kicks up on the bass,
  and the whole screen glitches now and then.
- **There's a guy living in it**: pixel art, red jacket, headphones. He shows up when music plays,
  glitch-teleports around, leans on the EQ, chills at his desk, lies back throwing a ball, nods to the beat,
  heads off when the music stops, and every now and then says something dry about the time, the song or what
  you're doing.

![The wallpaper with music playing](docs/wallpaper/scene.png)

<p>
  <img src="docs/wallpaper/lean.png" width="250" alt="Leaning on the EQ">
  <img src="docs/wallpaper/couch.png" width="250" alt="At his desk, music notes rising">
  <img src="docs/wallpaper/phone.png" width="250" alt="On his phone">
  <img src="docs/wallpaper/lay.png" width="250" alt="Lying back">
</p>

### The companion (xxtremegoku)
My favourite bit. The guy from the wallpaper, turned into an AI assistant that lives on my desktop.
xxtremegoku was my old gamertag, so he got it.

- **Chat box** that flickers on like a hologram. Hit the hotkey or right-click him. Replies stream in as he
  types, a little line shows what he's doing behind the scenes, and tabs keep separate chats going
  (`Ctrl+T`, `Ctrl+W`, `Ctrl+←/→`).
- **He actually does stuff**: runs commands, reads files, looks at your screen (he and the chat glitch out
  of the way first), and checks with you before anything you can't undo.
- **Spotify**: now-playing strip with controls, and he'll queue songs for you. Ask him for some suggestions,
  say "queue them", done.
- **Two personalities**: Neutral, or Cyberpunk, a laconic Night City merc. I went through the game and the
  show to get the slang right, so he doesn't just say "choom" every line.
- **Quick**: short messages come back in about a second, and his background chatter runs on a small local
  model so it doesn't eat my usage. ChatGPT, Gemini and local Ollama models are in there as options too.
- **Put him wherever**: drag him around while you're chatting, or lock him and the chat on top of everything.

<p>
  <img src="docs/companion/chat.png" width="300" alt="Chat box with tabs, Spotify strip and usage gauge">
  <img src="docs/companion/spotify-queue.png" width="320" alt="He queues his own song suggestions in Spotify">
</p>

He's not in the one-line installer because he needs a bit more setting up. Full tour and setup:
[docs/companion.md](docs/companion.md).

### Everything else
- **Terminal**: an ASCII boot banner that glitches your name in through noise, plus a matching prompt.
- **Cursors**: navy and cyan, with a red offset shadow and a small glitch tear.
- **Glass everything** (Windhawk): see-through Start menu, taskbar, panels and app windows, with neon boxes
  when you hover stuff.
- **NeonEdge**: TV static and an RGB-split glitch around whatever window you're in, and no more 1px window
  borders.
- **HUD**: a Rainmeter clock and CPU/RAM/GPU/network panel. CPU goes red when it's working hard.
- **Sounds**: 19 Windows sounds remade as one family, levelled so none of them jump out at you.
- **Lock screen + startup**: the wallpaper on the sign-in screen, and everything popping up together when
  you log in.

## The colours

| | Colour | Where |
|---|---|---|
| Navy | `#06122E` | Backgrounds, and the tint on all the glass |
| Cyan | `#00F0FF` / `#00E5FF` | Text, EQ bars, cursor outlines, the drifting code |
| Hot red | `#FF003C` / `#FF2E4D` | Shadows, edges, peak caps, glitches |
| Blue | `#1E4FD8` | Grid lines, selections |

The one rule I stuck to: **red is an accent, never a fill.** Mostly navy, cyan for anything you need to
read, and red only in shadows, edges and glitches.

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

- Windows 11 (I'm on 25H2). The installer sorts out Python, Windhawk and Rainmeter if you don't have them.
- [Wallpaper Engine](https://store.steampowered.com/app/431960/) for the wallpaper, which is paid.
- `ffmpeg`, only if you want to remix the sounds yourself.

## Is it safe?

- Nothing here patches Windows system files, and I'd stay away from tools that do (SecureUxTheme,
  UltraUXThemePatcher and so on).
- Most of it only changes your own user settings. The Windhawk glass and the lock screen need admin, and
  the installer asks for it only if you pick those.
- The installer backs up everything it changes first, and the uninstaller puts it all back exactly as it was.
  Every guide also has an **Undo** section if you'd rather do it by hand.

## License

[MIT](LICENSE): use it, change it, share it, just keep the license file with it.
