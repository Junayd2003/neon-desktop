# Neon Companion (xxtremegoku)

The wallpaper's pixel character, turned into a desktop assistant. He lives on the Wallpaper Engine wallpaper,
and an Electron overlay gives him a chat box. The brain is **Claude Code** running headless, with the same tools,
skills and MCP servers as the terminal. ChatGPT and Gemini (your own API keys) and local models (Ollama) are
optional extra providers.

<img src="companion/chat.png" width="340" alt="Chat box over the wallpaper">

## What he does

- **Chat box**: open it with the hotkey (`Ctrl+Alt+Space`) or right-click him. Replies stream in word by word,
  with a typewriter cursor. A dim line at the bottom shows what tool he's running (`▸ Glob: …`).
- **Tabs**: each tab is its own conversation. `Ctrl+T` new, `Ctrl+W` close, `Ctrl+←/→` switch. These keys only
  work while the chat window has focus, so they never fire in other apps.
- **Look at my screen**: he hides with an animation, takes a screenshot, comes back and answers about it.
- **Spotify**: now-playing strip with controls, plus play/skip/queue by asking (Spotify MCP).
- **Song suggestions straight into your queue**: ask for songs that fit what's playing, say "queue them", and he
  adds them to your Spotify queue himself. The tool line shows him doing it (`▸ spotify__SpotifyQueue`).
- **Usage gauge**: Claude's 5-hour usage window, live.
- **Talking styles**: *Neutral* (plain English) or *Cyberpunk* (a laconic Night City merc: preem, nova, delta,
  flatline, eddies… used sparingly and correctly).
- **Greets you** once per conversation (time of day and weekend aware), and knows what he said when you reply.
- **Drag and lock**: with the chat open, drag him anywhere. The lock button pins him and the chat on top of every
  window; unlocked, he teleports back to the wallpaper when the chat closes.
- **Update** button: lights up only when Claude Code, Codex, Ollama or a local model has a newer version.

### Picking the next songs

Kino was playing. Asked for night-drive suggestions, he picked Tricky, Massive Attack, Portishead, Burial and Lamb,
then queued all five in Spotify when told "sure queue them":

<img src="companion/spotify-queue.png" width="460" alt="He queues his own song suggestions in Spotify">

<img src="companion/menu.png" width="340" alt="Settings menu">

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

## Files

| File | What it is |
|---|---|
| `companion/main.js` | Electron main process: Claude Code / API / Ollama providers, bridge to the wallpaper (`127.0.0.1:8766`), hotkeys, Spotify, updates |
| `companion/index.html` | The overlay: chat box, tabs, menu, on-top copy of him, animations |
| `companion/preload.js` | The page's bridge to the main process |
| `companion/approve-mcp.js` | Small MCP server: permission prompts in the bubble, `set_model`, `screenshot` |
| `companion/persona.md` | His system prompt |
| `companion/fg.ps1` | Watches the foreground window (desktop vs. app) |
| `companion/voice/server.py` | Local voice: Whisper speech-to-text and Kokoro text-to-speech |
| `companion/music-lines.json` | Song comments by genre |
| `wallpaper/walkman.js` | The character himself (drawn in the wallpaper and in the overlay) |

## Setup

1. Install [Node.js](https://nodejs.org), [Claude Code](https://claude.com/claude-code) (signed in) and the wallpaper from [wallpaper.md](wallpaper.md).
2. Copy `wallpaper/walkman.js` next to `companion/index.html`, then in `companion/`: `npm install` and `npm start`.
3. Optional voice: `pip install faster-whisper kokoro-onnx` and put `kokoro-v1.0.int8.onnx` and `voices-v1.0.bin`
   (from the [kokoro-onnx releases](https://github.com/thewh1teagle/kokoro-onnx/releases)) in `companion/voice/`.
4. Optional local models: [Ollama](https://ollama.com), then `ollama pull qwen3.5:4b qwen3.5:9b gemma3:4b`.
5. Optional Spotify: a Spotify developer app and the [spotify-mcp](https://github.com/varunneal/spotify-mcp) server
   added to Claude Code as `spotify`.

API keys you add in the menu are encrypted with Windows DPAPI (Electron `safeStorage`) and never written in plain text.

## Safety

Shell commands he runs are auto-approved so screen and PC questions need no clicks, so his persona tells him to
confirm anything hard to undo (deleting, sending, pushing, buying) before doing it. Other tools ask in the bubble
(Allow / Always / Deny).
