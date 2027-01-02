# neon-desktop
Just felt like making this because I've been playing too much cyberpunk.
Was also inspired by the Capricore fan made AI assistant.

![Nightcall by Kavinsky on the wallpaper: the bars, the album cover and xxtremegoku](docs/media/wallpaper.webp)

A full Windows 11 setup: a wallpaper that plays along with your music, a guy who lives in it and is also your AI assistant,
and glass, cursors, sounds and a terminal to match. I designed and built it with agentic workflows, mainly for fun on my own PC.
If you like it, take it.

**[Install](#install)** · **[Visualisers](#music-visualisers)** · **[Vinyl](#play-it-like-a-record)** · **[Sound stage](#sound-stage)** · **[Hologram](#hologram)** · **[Lyrics](#lyrics)** · **[Companion](#the-companion-xxtremegoku)** · **[Apps](#apps)** · **[Dot commands](#dot-commands)** · **[Everything else](#everything-else)**

## Everything it does

| | |
|---|---|
| **[Music visualisers](#music-visualisers)** | 16 scenes, on the wallpaper or full screen |
| **[Vinyl](#play-it-like-a-record)** | Spotify played through a record you can grab, spin backwards and set the BPM of |
| **[Sound stage](#sound-stage)** | Put the voice, drums and bass where you like around your head |
| **[Hologram](#hologram)** | Your music projected on top of whatever you're doing |
| **[Lyrics](#lyrics)** | On the wallpaper, in time with the song |
| **[A guy who floats](#float-in-space)** | Drag him, throw him, freeze him in a block of ice |
| **[AI chat](#chat)** | Runs commands, reads files, sees your screen, queues songs |
| **[Dot commands](#dot-commands)** | Music and PC controls with no AI and no waiting |
| **[Apps](#apps)** | Graphics, Sound stage, Spotify, claude.ai and PC health in one menu |
| **[Spotify hub](#spotify-hub)** | The whole library in a big window, or a small one that pops out of the logo |
| **[Equalizer](#equalizer)** | Spotify's presets, or your own curve |
| **[PC health](#pc-health)** | A full task manager |
| **[Modes](#modes)** | Game, focus, Night Shift, bedtime, vignette and screen brightness |
| **[Alt cursor](#menus)** | Explain, fix, translate, search or snip anything on screen |
| **[See-through apps](#menus)** | The wallpaper shows through every window |
| **[The rest of Windows](#everything-else)** | Glass, cursors, sounds, terminal, HUD, glitch borders, lock screen |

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
Drawn live in code, no video loop. That's *Nightcall* by Kavinsky at the top.

- **EQ on the horizon**: levels itself so Spotify, YouTube and games all hit the same height, and ignores Discord and Teams calls.
- **Album cover**: the playing album, see-through behind the EQ. Ctrl+click it for the artwork full size.
- **PC stats and lyrics**: both optional, each with its own switch.
- **The sky's alive**: drifting code with Cyberpunk 2077 easter eggs and maths constants hidden in it.
- **A guy lives in it**: shows up when music plays, teleports around and nods to the beat. Right-click him to chat.

## Music visualisers
16 of them, 11 flat and 5 in 3D, moving to whatever your PC is playing. Put one on the wallpaper or fill the screen with it.
Scroll to zoom out of the 3D ones. Your sound is only measured, never saved or sent anywhere.

Two are built around the cover of the song that's on, and take their colours from it:

| Cover Pulse | Cover Sculpture |
|:---:|:---:|
| <img src="docs/media/cover-pulse.webp" width="420" alt="Cover Pulse: the Nightcall cover sending outlines of the music outward"> | <img src="docs/media/cover-sculpture.webp" width="420" alt="Cover Sculpture: a Molchat Doma cover cut into tiles that the music pushes out"> |
| *Nightcall*, Kavinsky | *Судно*, Molchat Doma |

| Black Hole | Jellyfish Mandala |
|:---:|:---:|
| <img src="docs/media/black-hole.webp" width="420" alt="Black Hole"> | <img src="docs/media/jellyfish.webp" width="420" alt="Jellyfish Mandala"> |
| *Voyager*, Daft Punk. Drag to turn it, scroll to zoom out | *You Rock My World*, Michael Jackson |

And the other twelve:

![Target HUD, Light Threads, Kaleidoscope, Mandala Chasers, Magellan's Nebula I and II, Mandala Passage, Fractal Drop, Smashing Fractals, Nebula, Pulse Sphere and Hyperspace](docs/media/scenes.jpg)

Everything for it is in one menu, **Graphics**, with switches for the EQ bars, album cover, PC stats and lyrics, and a slider for how many particles fly off
Cover Sculpture. Picking one only previews it until you switch it on.

<p>
  <img src="docs/companion/visualiser.png" width="400" alt="The visualiser menu: preview, 2D and 3D lists, and the wallpaper switches">
  <img src="docs/companion/visualiser-3d.png" width="400" alt="The 3D list, with the album cover one on its own">
</p>

## Play it like a record
Cover Sculpture stands on a spinning vinyl with the album cover as its label. Switch on **Vinyl sound** in the companion's ☰ menu and
Spotify really plays through it:

<img src="docs/media/vinyl.webp" width="720" alt="A hand spinning the record under the cover of Kino's Gruppa krovi, forwards twice and then backwards">

*Группа крови*, Кино. Two spins forward, then one back.

- **Grab it**: spin it clockwise to speed the song up, anticlockwise to play it backwards. Turn slowly to be precise, or spin fast and it builds momentum and flies through
  the song. Turn it at about the right speed and it just sounds like the song. Let go and it plays on from exactly there.
- **Back into the song before**: keep spinning back past the start and you are at the end of the previous song. If the two were mixed, you hear the mix backwards. Spin on past the end and you are in the next one.
- **Or drag the bar**: a small bar shows where in the song you are while you hold the record. Move the mouse to the bottom middle of the screen to bring it up, and drag it.
- **Set the BPM**: scroll or drag the number in the Spotify hub or the chat. The pitch goes with it (up to 6 semitones either way), and the record turns to match. Double-click to go back.
- **Instant**: volume, skip, pause and seeking act on the record itself the moment you press, instead of waiting for Spotify's servers.
- **Sounds like one**: a bit of warmth and surface crackle.
- **Knows about Mix**: in a playlist with Spotify's Mix on, it stays out of the way until you grab the record or change the BPM, then plays that same mix through the record until you skip.

It needs the Spotify app playing on the same PC. Slower lasts as long as you like. Faster is limited, because Spotify only sends music in real time:
once the record catches up, the song goes back to its normal pace and only the higher pitch stays. Up to the last 5:50 minutes are kept in memory (134 MB at most), never
saved to disk. Land further away than that and there's a short pause while Spotify gets there.

## Sound stage
Takes what Spotify is playing apart while it plays, into voice, drums, bass and the rest, and puts each one wherever you drag it on a map around your head.

<p>
  <img src="docs/companion/stage.webp" width="410" alt="Sound stage: voice in front, bass and the rest to the sides, drums behind">
  <img src="docs/companion/stage-presets.webp" width="410" alt="The list of experiments, from Underwater to Only the voice">
</p>

- **Every part has its own** volume, width, distance and orbit, so you can send the drums round and round your head.
- **Frequencies** does the same with four ranges of the sound. **Room** sets the walls, the size and the bass.
- **Sound systems**: studio monitors, hi-fi, nightclub, reggae sound system, festival, concert hall, jazz club, cinema, car, boombox, phone.
- **Experiments**: 18 silly ones, like Underwater, Party next door, Inside a tornado, 1940s wireless, Ant orchestra and Karaoke. **Surprise me** makes one up.
- **Save your own**, for headphones or speakers. It asks Windows which you're on.

There's no AI in it, just maths, so the split isn't perfect. It takes up to a tenth of one processor core, and works with Vinyl sound on or off.

## Hologram
He walks up, puts a projector down and throws your music into the air, on top of whatever you're doing. Seven shapes. Two of
them use the cover of the song that's playing: one is the cover itself, the other a vinyl with it as the label. Drag it anywhere, or send him home and let it run on its own.

<p>
  <img src="docs/media/hologram.webp" width="270" alt="The cover of Enigma's MCMXC a.D. turning as a hologram above xxtremegoku">
  <img src="docs/media/hologram-shapes.jpg" width="560" alt="Vinyl, helix and heart">
</p>

## Lyrics
In time with Spotify, from [lrclib.net](https://lrclib.net), free. Two ways to have them (*The House of the Rising Sun*, The Animals):

| Road | Free |
|:---:|:---:|
| <img src="docs/media/lyrics-road.jpg" width="420" alt="Lyrics along the grid"> | <img src="docs/media/lyrics-free.jpg" width="420" alt="Glowing yellow lyrics in the corner of the wallpaper"> |
| Along the grid toward you, the line being sung in focus | Just the words, the line being sung in focus. Drag them anywhere |

Pick any colour on the wheel, or let Auto match whatever is on the wallpaper. Add a glow if you like.

## Float in space
One switch and he stops standing around. He drifts over the whole wallpaper instead: swimming, tumbling, lying back with his hands
behind his head. Click him for a push, or hold the left button to pick him up and throw him: he spins, bounces off the edges and slows down until he floats again.

<img src="docs/media/float.webp" width="640" alt="xxtremegoku picked up with the mouse, thrown across the wallpaper, bouncing off the edge and floating on">

Open the chat while he's still flying and he freezes in a block of ice, slides on until it has lost its speed, and breaks out of it.

<img src="docs/media/ice.webp" width="300" alt="xxtremegoku frozen in a block of ice that cracks and shatters">

## The companion (xxtremegoku)
My favourite bit: the guy from the wallpaper as an AI assistant. xxtremegoku was my old gamertag.

### Chat
Runs commands, reads files, looks at your screen, and checks before anything you can't undo. Ask for songs and he queues them.
Small box beside him, or a big window.

<img src="docs/companion/chat.png" width="760" alt="Asked for something like Nightcall, he queues Voyager, Teardrop and Archangel">

### Apps
Graphics, Sound stage, Spotify, claude.ai and PC health, laid out like a smartwatch. An app fills the big window, so you can resize it, make it full screen
or dock it. Esc or the × takes you back to where you were.

<img src="docs/companion/apps.webp" width="560" alt="The Apps menu: five neon hexagons under his stage and the music strip">

Only want the apps and the music strip? Switch the chat box off in the ☰ menu.

### Dot commands
Start a message with a dot and it skips the AI completely. It goes straight to Spotify or to Windows, so there's no waiting for a model and it uses none
of your Claude limit.

<img src="docs/companion/commands.png" width="760" alt="Typing .queue teardrop, .vol 40 and .focus 50, each answered on the next line">

| Music | |
|---|---|
| `.skip` `.back` `.replay` | Next song, previous song, start this one again |
| `.pause` `.play` | Stop and carry on |
| `.play teardrop` | Play a song right now |
| `.queue teardrop by massive attack` | Put it next in the queue |
| `.vol 40` | Volume, 0 to 100 |

| Your PC | |
|---|---|
| `.open notepad` | Open any app, or a web address |
| `.focus 50` `.focus off` | Focus mode for 50 minutes, or leave out the number to keep it on |
| `.game on` `.game off` `.game auto` | Game mode |
| `.bright 40` | Screen brightness |
| `.disk` `.ram` `.cpu` `.battery` `.ip` `.uptime` | A quick answer about your PC |
| `.lock` | Lock Windows |
| `.nc` `.clear` | New chat tab, or empty this one |

Press `?` in the chat for the whole list and every shortcut.

### Spotify hub
Library, queue, search, playlists, lyrics and devices, built to be quick: buttons react as you press them, and with [Vinyl sound](#play-it-like-a-record) on,
volume, skip and pause are heard straight away too. It has a BPM dial next to the volume. It also works Spotify's own Mix: see every transition in a playlist, change it, or
let Smart Reorder sort the songs by tempo and key.

Right-click the Spotify logo in the chat and a small version pops out of it: what's playing, your playlists and a search. Click a song to play it, right-click to queue it.

<img src="docs/companion/spotify.png" width="760" alt="The Spotify hub: library, home and queue">

### Equalizer
Spotify's presets, or draw your own curve.

<img src="docs/companion/equalizer.png" width="420" alt="The equalizer page with a curve on six bands">

### PC health
A task manager that matches: processes, performance, app history, startup apps, users, details and services. Pop it out into its own window
if you want to keep an eye on it.

<p>
  <img src="docs/companion/pc-proc.png" width="410" alt="PC health: processes">
  <img src="docs/companion/pc-perf.png" width="410" alt="PC health: performance">
</p>

### Modes
All behind the MODE button, which is in reach from every app in the big window too.

- **Game**: a small, light version of him while you play. The bars are your live Claude usage.
- **Focus**: blocks the apps you choose, turns on Do Not Disturb and darkens the edges of the screen.
- **Night Shift and bedtime**: warmer colours in the evening on a schedule you set on a dial, and he tells you when it's time to sleep.
- **Vignette**: darker edges whenever you want them, without focus mode.
- **Screen brightness**: a slider for the monitor itself.

<p>
  <img src="docs/companion/modes.png" width="216" alt="The modes menu: normal, focus, game, vignette, Night Shift, blocked apps, bedtime and brightness">
  <img src="docs/companion/game.png" width="420" alt="Game mode with Kino playing and the usage bars open">
</p>

### Menus

| Settings | Models and updates | Alt cursor |
|:---:|:---:|:---:|
| <img src="docs/companion/menu.png" width="216" alt="Settings menu with the chat box, avatar, float, vinyl and see-through switches"> | <img src="docs/companion/models.png" width="216" alt="Installing apps and models"> | <img src="docs/companion/cursor.png" width="260" alt="The menu at the cursor"> |
| Model, talking style, chat box and him on or off, floating, vinyl, see-through apps | Claude, ChatGPT, Gemini, Grok, Copilot or Ollama, on your own account. No API keys | Alt + right-click anything, or Alt + drag over text |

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
- Your assistant always asks before a command that deletes, overwrites or shuts something down.
- Everything gets backed up first, and the uninstaller puts it all back. Every guide has an **Undo** section too.

## License

[MIT](LICENSE): use it, change it, share it, just keep the license file with it.

The visualisers use [three.js](https://github.com/mrdoob/three.js), [Butterchurn](https://github.com/jberg/butterchurn) and a few reworked
MIT scenes: [credits](wallpaper/vis-src/CREDITS.md). The pictures here come from the app itself, moving to the real songs, with a made-up library in the Spotify
hub. Album covers, songs and names belong to their owners, and aren't covered by the licence.
