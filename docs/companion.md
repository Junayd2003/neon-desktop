# Neon Companion (xxtremegoku)

The wallpaper's pixel character, turned into a desktop assistant. He lives on the Wallpaper Engine wallpaper,
and an Electron overlay gives him a chat box. The brain is **Claude Code** running headless, with the same tools,
skills and MCP servers as the terminal. ChatGPT (Codex), Gemini (Antigravity), Grok (Grok Build), GitHub Copilot and
local or cloud models through Ollama are optional extra providers, each signed in with your own account: no API keys.

<img src="companion/chat.png" width="560" alt="The big window: his stage with the Spotify bar, and the chat">

## What he does

- **Chat box**: open it with the hotkey (`Ctrl+Alt+Space`) or right-click him (close is close enough, and it works whenever you can see him on the desktop). Replies stream in word by word,
  with a typewriter cursor. A dim line at the bottom shows what tool he's running (`▸ Glob: …`).
- **Apps** (the button in the tab row; in the big window's title bar): Graphics, Sound stage, Spotify, claude.ai and PC health as neon hexagons, laid out like a smartwatch. He looks at his watch while it's open. Sound stage has the music strip on top. An app opens in the big window and fills it, so it can be resized, made full screen or docked; × or Esc goes back to where you came from, the hexagons at the top right to all apps.
- **Chat box** (☰): off = just the music strip and the apps. Asking by voice or from the cursor menu still shows the chat until you close it.
- **Tabs**: each tab is its own conversation. `Ctrl+T` new, `Ctrl+W` close, `Ctrl+←/→` switch. These keys only
  work while the chat window has focus, so they never fire in other apps.
- **Look at my screen**: he hides with an animation, takes a screenshot, comes back and answers about it.
- **Spotify**: now-playing strip with controls, plus play/skip/queue by asking (Spotify MCP). The big window has a full
  panel: library, home, search, artist / album / playlist pages, queue and player.
  - *Recents*: playlists, albums, EPs and artists sorted by when you last really played them, saved or not; the rest sits under
    "Not played lately". It reads the Spotify app's own play log on this PC (last 500 songs, read only) and the Web API's last 50 from
    every device. **Link play history** on Home asks Spotify once for the extra permissions.
  - *For you* (Home, and a chip in the library): your daylist and its moods, made-for-you mixes, albums and artists to try, and new
    releases from artists you follow. Spotify gives apps no recommendations, so the albums and artists are worked out from what you
    play and follow. Right-click to hide one. A mix appears once you've played it in Spotify, or add its id to
    `%APPDATA%\neon-companion\sp-mixes.json` (`["37i9dQ..."]`). Their songs can't be listed here, only played.
  - *Profile* (your picture, top right): top artists and songs, links to every account page, and what's new in Spotify.
  - *Updates*: twice a day at most, while you use the panel, `sp-watch.js` checks the app version, Spotify's news and which Web API
    features are open. It never downloads code: features the panel already knows (Fans also like) switch on when they open.
  - Right-click anything for its menu: save, copy link, add to or remove from a playlist. Artist names are links to their pages.
  - *Your playlists*: the + makes a playlist or a folder. **Edit details** (⋯) sets the cover (pick, drop or paste a picture; it's
    cropped square), name, description, public / private, collaborative and folder. You can also add one playlist's songs to another
    without duplicates, and delete one. Private, covers and folders go through Spotify's `spotify_cli.exe`, so Spotify has to be
    open. Inviting people and pinning are only in Spotify; ⋯ takes you there.
  - *Your own order*: drag songs, or Move to top / bottom. It changes the playlist in Spotify and keeps the added dates.
  - *Mix*: **Spotify's own Mix** (songs overlap, with EQ, filters and effects). The Mix button is only there where Spotify has it: playlists you
    can edit, with Spotify songs in them. It is lit when Mix is on in Spotify, looked up once per playlist while the app is out of sight.
    With Mix on, the list shows Spotify's tempo and key of every song, and between two songs the transition that is set there. Click one to
    hear it and change its style, volume, EQ, filter, effects, loop and length; it is saved in Spotify, and played again with the change.
    **Smart Reorder** puts songs that fit by tempo and key next to each other, in the playlist itself (it asks first, and can be undone).
    Spotify gives apps no access to any of this, so the companion works the Spotify app's own buttons, out of sight. The app has to be in English.
  - *Sort*: any playlist by date added, title, artist, album or duration, and play follows the order on screen (the first 500 songs
    from where you start). Also **True shuffle** and **Show duplicates**, and ↓ / ↑ turns the list over. The playlist in Spotify only changes with
    **Save this order in Spotify**.
  - *Queue order*: drag a song up or down, or right-click › *Move up* / *Move down*.
  - *Sleep timer* (moon, bottom right), and *Play next* / *Remove from queue* on right-click (these and the queue order use the command-line tool that
    comes with the Spotify app).
  - *Streams*: album pages show everyone's plays per song and in total, the release date and copyright, and more by the artist. **Go to song** (right-click)
    opens a song's own page: streams, release date, tempo and key. "Your All-Time Top Songs" shows how often *you* played each song, read
    from the Spotify app's page out of sight, at most once a day.
  - *Lyrics* (microphone, bottom right): they follow the song, from LRCLIB; click a line to go there. Beside the queue: about the artist, and
    **Recently played**. Long rows have **Show all**.
  - *Keys*, while you're not typing: Space, M (mute), Ctrl+S (shuffle), Ctrl+R (repeat), Ctrl+L or Ctrl+K (search), Ctrl+F (search in the
    page), Alt+Shift+B (like the song), H (home), S (Liked Songs), Q (queue).
- **Modes**: the MODE button in the header (in the big window: in the title bar, whatever app is open; game mode goes back to the small chat) switches between normal, focus and game mode, one at a time. It also has a slider for the monitor's own brightness (`.bright 40`).
- **PC health** (PC in the tab row; in the big window's title bar): a task manager. Processes (apps, background, Windows; filter, sort, open a group), Performance (CPU with every core, memory, disks, network, GPU, a minute of history), App history (network use over 30 days), Startup apps, Users, Details and Services. Right-click a row for the rest (efficiency mode, affinity, dump file, wait chain, properties), the headings to choose columns, ⋯ for the update speed and view. ⧉ opens it in a window of its own that you can move, resize and keep on top; he goes back to the wallpaper and can be called for something else meanwhile.
  Pick a row to end it (it asks first), close it the way its X button would, change its priority or open its folder. Windows' own processes are refused, and what needs an administrator asks Windows for one. It only measures while the panel is open.
- **Graphics** (in Apps) has the music visualiser: 11 flat and 5 3D scenes that move to whatever this PC is playing. The sound is only measured, never recorded or sent anywhere. Pick one from the **2D** or **3D** list, or ◂ ▸: while it is OFF that only previews it. **ON** puts it on the wallpaper; **Full screen** switches it on and fills the screen. *Cover Pulse* and *Cover Sculpture* are built around the playing song's cover (on the wallpaper from Windows' media info, elsewhere from Spotify) and play without the EQ bars.
  Some 3D scenes can be turned by dragging, and the scroll wheel zooms out and back in on all of them, on the wallpaper too; move the mouse to its top middle for ◂ ▸. In full screen ← → is the next one, Esc shows its name and buttons, Esc again leaves; call him with the hotkey and use everything on top of it. Starting a visualiser switches the album cover off; switch it back on in the same menu to have both.
- **Hologram** (a tab of Graphics, or the tray): he comes up in the middle of the screen, puts a projector down and shows one of 7 shapes (*Vinyl* is a record with the playing cover as its label, *Cover Pulse* is the playing song's cover, turning among its own outlines). Pick one in the menu to preview it; ON puts it up. Point at him to switch shape (◂ ▸), drag it anywhere, or put it away (×), which brings you back to its menu. *Keep him on the wallpaper* (or ⌂ on the hologram) lets it run without him, so you can still click him. Open the chat and he teleports over to you; the hologram runs on until you press its ×. While the visualiser's menu, full screen or the hologram is open he doesn't teleport around by himself.
- **On the wallpaper** (in Graphics): **EQ bars**, **album cover**, the **PC stats** panel ([Rainmeter](rainmeter.md)) and **lyrics**, which come in two ways: *Road* (along the grid, the line being sung in focus) and *Free* (only the words: drag them anywhere on the wallpaper). *Cover Sculpture* also has a switch for its **flying particles** and a slider for how many there are. Pick the lyrics' colour on the wheel, or let *Auto* take it from the visualiser or album cover on the wallpaper. Add a glow if you like.
- **Float in space** (☰): he drifts weightless about the whole wallpaper, swimming, tumbling and lounging, instead of changing poses. Click him for a push, or hold the left button down to drag him around and throw him. Open the chat while he's still flying and he freezes in a block of blue ice, slides on until it has lost its speed (and comes back off the edge of the screen), and breaks out of it a couple of seconds later.
- **Vinyl sound** (☰, off to start with): while *Cover Sculpture* is on, Spotify plays through the record under the cover, and the cover and the Spotify panel show the song you hear. Grab the record with the mouse: clockwise is faster, anticlockwise plays backwards. Spotify keeps playing meanwhile, so turned forwards at about the right speed it is simply the song, and it plays on from exactly where you let go. Spin back past the start and you are at the end of the song before, or on past the end into the next; the lyrics blur while you turn it and glide to their new line once you let go; a fast spin builds momentum and goes through the song quicker. The little bar at the bottom middle (it comes up while you hold the record, or with the mouse over it) can be dragged too. It runs 2 to 6 seconds behind Spotify, because that is the music a faster record runs into; up to the last 5:50 minutes are kept in memory only (134 MB at most), and further away than that Spotify needs a moment to get there. In a playlist with Spotify's own **Mix** on, Spotify is heard directly, so its transitions stay as they are, and the record only takes over once you turn it or change the BPM: it then plays that same mix, a few seconds later, until you skip.
- **See-through apps** (☰, off to start with): every app window at 45%, or what you set with the slider under it, so the wallpaper shows through. It keeps moving behind maximised windows and ignores the mouse (Wallpaper Engine is restarted once for that, and gets its own setting back afterwards); switched off, each window is as it was. Full-screen games and films, menus, the taskbar and the companion itself stay solid, and so do apps running as administrator.
- **Sound stage** (in Apps): splits what Spotify plays into voice, drums, bass and the rest while it plays, and puts each where you drag it on a map round your head, with its own volume, width, distance and orbit. **Frequencies** does the same for four ranges of the sound, **Room** sets the room, the bass and how hard the system is driven. **Experiments** in the same list are for fun (underwater, the party next door, inside a tornado, karaoke), and **Surprise me** rolls the dice. Start from a sound system (studio monitors, hi-fi, nightclub, reggae sound system, festival, concert hall, jazz club, cinema, car, boombox, phone) or a place among the music, and save your own. For headphones or speakers: *Auto* asks Windows which you use. It works with *Vinyl sound* on or off (off: Spotify is heard about a tenth of a second late), and takes up to a tenth of one processor core. No AI model: the split is good enough to move things round, not to remove one completely; kick drum and bass share the lowest notes. While it is on, a playlist's own Mix blending isn't heard. Only what this PC plays, and only Spotify.
- **BPM** (next to the volume, in the chat's strip and in the Spotify panel; needs *Vinyl sound*): scroll on the number, or drag it up or down; double-click to go back. Up to 6 semitones either way. The pitch changes with it, like a turntable, and the record turns as fast. It stays until the next song, a skip or a double-click. Spotify only sends music in real time, so a faster BPM lasts until the record has caught up; from then on the higher pitch stays and the song goes at its normal pace. In a playlist with Mix on, the record plays that song, and the next one is back at its own BPM, mixed as Spotify does it.
- **Small Spotify**: right-click the Spotify logo in the chat and a small menu pops out of it: what you're listening to (the magnifier finds songs in it), your playlists and a search. Click a song to play it, right-click it to queue it. Not in the big window or in game mode.
- **Credit tag** (in Graphics): the `//quanmadethis` that drifts across the wallpaper, on or off.
- **Avatar** (☰ or the tray): switched off, he teleports out and only the boxes are left, square and without a tail; the chat can then be dragged anywhere. Switched on, he teleports in under the chat. No quips or greetings while he is off, only messages that matter (an answer is needed, a reply is done, bedtime).
- **Night Shift & bedtime** (MODE button): set bedtime and wake-up on a 24-hour dial like the iPhone's (10 PM to 7 AM to start with; drag a handle, or the band to move both). Between them the screen turns warmer, with less blue light;
  at bedtime he comes up over whatever is open, says it's time to sleep and goes to bed to a two-second lullaby (one bar of [berceuse à cologne](https://freesound.org/s/527218/) by rap2h, CC0). The chat box fades away while he does. Night Shift can also be switched on or off by hand at any time in the MODE menu; that lasts until the next wake-up or bedtime. Each part has its own switch, and warmth has a slider. Both start switched on.
- **Vignette** (MODE button): darkens the edges of the screen over whatever app you're in, and everything behind the chat while you're using it. Focus mode switches it on by itself (you can still turn it off) and puts it back to how it was when it ends.
- **Focus mode**: `.focus`, `.focus 50` (minutes), `.focus off`, the MODE button (a crescent moon while it's on) or the tray. Turns on Windows' Do Not Disturb (alarms still ring), blocks the apps you choose
  and darkens everything behind the chat while the chat is open. "Focus: blocked apps" in the MODE menu lists every app and game on the PC with a switch; games and Discord start switched on. A blocked app that's open is asked to close,
  so it can offer to save; a game that's already open is left alone. It survives a restart, and Do Not Disturb goes back to how it was. The rules are in `focus.js`.
- **Smart Shuffle**: the shuffle button goes off > shuffle > Smart Shuffle > off for playlists and Liked Songs, in the small hub and the big panel. It needs the Spotify app open on the PC, in English.
- **Song suggestions straight into your queue**: ask for songs that fit what's playing, say "queue them", and he
  adds them to your Spotify queue himself. The tool line shows him doing it (`▸ spotify__SpotifyQueue`).
- **Usage gauge**: Claude's 5-hour usage window, live.
- **Talking styles**: *Neutral* (plain English) or *Cyberpunk* (a laconic Night City merc: preem, nova, delta,
  flatline, eddies… used sparingly and correctly).
- **Greets you** once per conversation (time of day and weekend aware), and knows what he said when you reply.
- **Drag and lock**: with the chat open, drag him anywhere. The lock button pins him and the chat on top of every
  window; unlocked, he teleports back to the wallpaper when the chat closes.
- **Models & updates** (☰ menu): install any provider in one click (a window runs its official installer, then its
  sign-in), download Ollama models (on your PC, or cloud ones such as DeepSeek, Kimi and GLM with a free ollama.com
  login), and update each one. New Claude models are found in Anthropic's public model list and added with one click. The menus only list what you have installed. It also updates the companion itself to
  the latest commit on `main`, keeping a backup of every file it replaces.
- **Keyboard**: Esc leaves the text box, then arrows / WASD move around every button (Enter clicks). Esc always goes
  back one level. Closing the chat
  puts the keyboard straight back in the app you came from (`tools/focus-back.ps1`). **Alt + right-click** or **Alt + drag** anywhere on the PC opens a menu at the cursor (explain,
  fix, translate, search, snip, add to chat).

### Picking the next songs

Ask for something like what is playing, say "queue it", and it is in your Spotify queue:

<img src="companion/chat.png" width="560" alt="Asked for something like Nightcall, he queues three songs">

<img src="companion/spotify.png" width="560" alt="The Spotify hub in the big window">

<img src="companion/menu.png" width="216" alt="Settings menu"> <img src="companion/models.png" width="216" alt="Models and updates">

## Look and motion

The chat box powers on and off like a hologram: a bright line, a scanlined flicker, then the box.

![Hologram power-on, frame by frame](companion/holo.png)

He teleports with a red/cyan glitch, has a round pixel shadow, and changes pose with his mood: listening, thinking
(he throws a ball), working at a desk, napping after a long quiet spell.

![His poses](companion/poses.png)

## Speed

- Everyday messages go to a **warm Claude process** that's already running, so a short reply starts in about
  1 second instead of about 6.
- Only the MCP servers a message needs are loaded: just the companion's own tools for everyday chat, plus
  Spotify for music, and everything for mail. Loading all of them costs about 12 seconds per message.
- Background lines (wallpaper quips, song comments) are written by a small **local model** (Qwen 3.5 4B on Ollama)
  so they don't use your Claude limit.

## What stays loaded

Only the overlay and a small input helper. Everything heavy starts on use and goes again:

| Part | Starts | Stops |
|---|---|---|
| Whisper voice server (~530 MB) | off by default: set `VOICE = true` in `main.js`, then hold Right Alt | 1 min after the last recording |
| Ollama server and models | a Local chat, autocomplete, or a slang reply to log | model after 15 s to 1 min, server about a minute after that |
| Warm Claude process (~250 MB) | when you open the chat | after 1 idle min |
| claude.ai page (~450 MB) | when you show it | 30 s after you hide it, never mid-reply |
| Alt + cursor popup | when you use it | after 15 s hidden |

Background lines (quips, song comments) never load a model: they are only written while one is already up.

## Files

| File | What it is |
|---|---|
| `companion/main.js` | Electron main process: Claude Code / API / Ollama providers, bridge to the wallpaper (`127.0.0.1:8766`), hotkeys, Spotify, updates |
| `companion/index.html` | The overlay: chat box, tabs, menu, on-top copy of him, animations |
| `companion/preload.js` | The page's bridge to the main process |
| `companion/stage.js`, `stage-sets.js`, `tools/stage.cs` | The sound stage: its menu, its sound systems, and the sound itself (inside `vinyl.exe`) |
| `companion/apps.js` | The Apps menu: one line per app |
| `companion/panel.js` | The panel over the chat, and the Graphics menu |
| `companion/pc.js`, `pc.html`, `pc.css`, `health.js`, `tools/pcstat.cs` | PC health, in the chat and in its own window: what you see, its commands, and the small program that reads the PC |
| `companion/vis.html`, `holo.html`, `holo.js` | The visualiser full screen, and the hologram |
| `wallpaper/vis-src/` | The visualiser's source; `node build.mjs` makes `wallpaper/vis.js` |
| `companion/guard.js` | Decides which commands and file changes ask first |
| `companion/approve-mcp.js` | Small MCP server: permission prompts in the bubble, `set_model`, `screenshot` |
| `companion/sp.js` | The big window's Spotify panel |
| `companion/spmini.html`, `spmini.js` | The small Spotify: right-click the Spotify logo in the chat and it pops out |
| `companion/lyrics.js` | Finds timed lyrics for the wallpaper (LRCLIB) |
| `companion/sp-social.js`, `tools/spsocial.cs` | Followers, friends' profiles and listening activity, and the lower shelves of artist pages, read from the Spotify app's own pages out of sight |
| `companion/sp-watch.js` | Notices Spotify updates: app version, news, and Web API features that open or close |
| `companion/tools/focusmode.cs`, `focus-apps.ps1` | Focus mode: Do Not Disturb and blocking apps; and the list of apps on the PC |
| `companion/tools/screen.cs` | Monitor brightness, Night Shift's warm tint and the vignette |
| `companion/night.js` | Bedtime and wake-up times: when it's night, when the reminder is due |
| `companion/tools/spmix.ps1`, `sptrans.cs` | Work Spotify's own Mix in its app: the switch, and each transition's settings |
| `companion/tools/spghost.cs` | Keeps the Spotify app invisible while the companion changes something in it (equalizer, Mix, starting it to play), then puts its window back |
| `companion/mix.js` | Playlist orders: sorting and Smart Reorder |
| `companion/tools/spfade.cs` | The sleep timer's fade, on Spotify's own sound |
| `companion/models.js` | The Claude models on offer (menu, new-tab picker, `/model`, `set_model`), and how new releases are picked up |
| `companion/persona.md` | His system prompt |
| `companion/tools/althook.cs` | Small helper, compiled on first launch: Alt + cursor menu, foreground window (desktop, app, full screen) and push-to-talk |
| `companion/voice/server.py` | Local voice input: Whisper speech-to-text, running only around a recording |
| `companion/music-lines.json` | Song comments by genre |
| `wallpaper/walkman.js` | The character himself (drawn in the wallpaper and in the overlay) |

## Setup

The [installer](../README.md#install) does steps 1 and 2, and adds him to the Start menu and sign-in. By hand:

1. Install [Node.js](https://nodejs.org), [Claude Code](https://claude.com/claude-code) (signed in) and the wallpaper from [wallpaper.md](wallpaper.md).
2. Copy `wallpaper/walkman.js` next to `companion/index.html`, then in `companion/`: `npm install` and `npm start`.
3. Optional voice input: in `companion/voice/`, create a venv called `.venv` and `pip install faster-whisper` in it. Needs `ffmpeg` on the PATH.
4. Other providers and models: ☰ menu, **Models & updates**, then Install / Download.
5. Optional Spotify: a Spotify developer app and the [spotify-mcp](https://github.com/varunneal/spotify-mcp) server
   added to Claude Code as `spotify`.


## Safety

Once a Claude or local-model chat has read a web page or an email, commands and file changes in it ask first, because that text could be trying to trick him (`companion/guard.js`; the bypass mode skips this). A new chat starts clean.
Commands that delete, overwrite, uninstall or shut something down ask every time, in every chat and every mode, and have no "don't ask again". It goes by the words of the command, so a script that deletes from inside its own file isn't caught: read what he wants to run.
In a clean chat, shell commands he runs are auto-approved so screen and PC questions need no clicks, so his persona tells him to
confirm anything hard to undo (deleting, sending, pushing, buying) before doing it. Other tools ask in the bubble
(Allow / Always / Deny).
