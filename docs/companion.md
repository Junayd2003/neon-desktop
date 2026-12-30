# Neon Companion (xxtremegoku)

The wallpaper's pixel character, turned into a desktop assistant. He lives on the Wallpaper Engine wallpaper,
and an Electron overlay gives him a chat box. The brain is **Claude Code** running headless, with the same tools,
skills and MCP servers as the terminal. ChatGPT (Codex), Gemini (Antigravity), Grok (Grok Build), GitHub Copilot and
local or cloud models through Ollama are optional extra providers, each signed in with your own account: no API keys.

<img src="companion/chat.png" width="560" alt="The big window: his stage with the Spotify bar, and the chat">

## What he does

- **Chat box**: open it with the hotkey (`Ctrl+Alt+Space`) or right-click him. Replies stream in word by word,
  with a typewriter cursor. A dim line at the bottom shows what tool he's running (`▸ Glob: …`).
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
  - *Mix*: on playlists you made, the Mix button turns on **Spotify's own Mix** (songs overlap, with EQ, filters and effects).
    Spotify gives apps no access to it, so `tools/spmix.ps1` presses the switch in the Spotify app, which has to be open and in
    English. Its window shows for about 15 seconds, because Spotify doesn't save the switch while minimised. Transitions are edited in Spotify; the menu takes you there. Other lists can be copied to a playlist Spotify can mix.
    *Tempo, key and Smart Reorder* works on any list: tempo and key are worked out on your PC from 30-second Deezer clips, looked up
    by recording code, for the first 100 songs. Its own transitions only move the volume; with Spotify's Mix on, **Hear transition** plays
    the real one. On other people's playlists, **Save as playlist** keeps that order as one of yours.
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
- **Modes**: the MODE button in the header (or ☰ > Modes & brightness) switches between normal, focus and game mode, one at a time. It also has a slider for the monitor's own brightness (`.bright 40`).
- **Search box** (Ctrl+Space while the chat is open, or FIND in the tab row): finds apps, files and Obsidian notes (names and text), flips modes, does sums (`2(3+4)^2`) and draws graphs (`sin(x)/x`), or passes your words to him or to a web search.
  Apps blocked by focus mode say so. A script or program file is shown in its folder, not started.
- **Today** (the search box with nothing typed, or MODE button > Today & search): what's in your Canvas calendar for the next 14 days. Paste the private link from Canvas (Calendar > Calendar feed) once; it is stored encrypted for your Windows account and never shown again.
- **PC health** (search box): CPU, memory, disk space, and the open apps using the most memory. Close asks the app to close like its X button does, so it can still offer to save.
- **Music visualiser** (search box): three scenes that move to whatever this PC is playing. The sound is only measured, never recorded or sent anywhere.
- **Ice Runner** (search box): a small dodging game. Off in Focus mode.
- **Quick notes** (search box): type something and pick *Save as a note*. It is added to `Quick notes.md` in your Obsidian vault's inbox; nothing already there is changed.
- **Night Shift & bedtime** (MODE button): set bedtime and wake-up on a 24-hour dial like the iPhone's (10 PM to 7 AM to start with; drag a handle, or the band to move both). Between them the screen turns warmer, with less blue light;
  at bedtime he comes up over whatever is open, says it's time to sleep and goes to bed to a two-second lullaby (one bar of [berceuse à cologne](https://freesound.org/s/527218/) by rap2h, CC0). Each part has its own switch, and warmth has a slider. Both start switched on.
- **Vignette** (MODE button): darkens everything behind the chat while it's open, fading in. Focus mode switches it on by itself (you can still turn it off), and back to how it was when it ends.
- **Focus mode**: `.focus`, `.focus 50` (minutes), `.focus off`, the MODE button (a crescent moon while it's on) or the tray. Turns on Windows' Do Not Disturb (alarms still ring), blocks the apps you choose
  and darkens everything behind the chat while the chat is open. "Focus settings & blocked apps" lists every app and game on the PC with a switch; games and Discord start switched on. A blocked app that's open is asked to close,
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

Kino was playing. Asked for night-drive suggestions, he picked Tricky, Massive Attack, Portishead, Burial and Lamb,
then queued all five in Spotify when told "sure queue them":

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
| `companion/find.js`, `finder.js` | The search box: the interface, and the part that looks for things |
| `companion/play.js`, `health.js` | PC health, the visualiser and the game; `health.js` reads the PC |
| `companion/notes.js` | Adds quick notes to the vault |
| `companion/calendar.js` | Reads the calendar link for Today |
| `companion/guard.js` | Decides which commands and file changes ask first |
| `companion/approve-mcp.js` | Small MCP server: permission prompts in the bubble, `set_model`, `screenshot` |
| `companion/sp.js` | The big window's Spotify panel |
| `companion/lyrics.js` | Finds timed lyrics for the wallpaper (LRCLIB) |
| `companion/sp-social.js`, `tools/spsocial.cs` | Followers, friends' profiles and listening activity, and the lower shelves of artist pages, read from the Spotify app's own pages out of sight |
| `companion/sp-watch.js` | Notices Spotify updates: app version, news, and Web API features that open or close |
| `companion/tools/focusmode.cs`, `focus-apps.ps1` | Focus mode: Do Not Disturb and blocking apps; and the list of apps on the PC |
| `companion/tools/screen.cs` | Monitor brightness, Night Shift's warm tint and the vignette |
| `companion/night.js` | Bedtime and wake-up times: when it's night, when the reminder is due |
| `companion/tools/spmix.ps1` | Presses Spotify's own Mix switch for a playlist |
| `companion/tools/spghost.cs` | Keeps the Spotify app invisible while the companion changes something in it (equalizer, Mix, starting it to play), then puts its window back |
| `companion/mix.js`, `companion/tools/spfade.cs` | Mix: tempo / key readings, order, transitions, and the volume moves on Spotify's own sound |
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

Once a Claude or local-model chat has read a web page or an email, commands and file changes in it ask first, because that text could be trying to trick him (`companion/guard.js`; the bypass mode still never asks). A new chat starts clean.
In a clean chat, shell commands he runs are auto-approved so screen and PC questions need no clicks, so his persona tells him to
confirm anything hard to undo (deleting, sending, pushing, buying) before doing it. Other tools ask in the bubble
(Allow / Always / Deny).
