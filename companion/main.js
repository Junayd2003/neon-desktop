// Neon Companion: Claude Code with a GUI. The wallpaper character (Wallpaper Engine, walkman.js) is the body; this
// process runs Claude Code headless (`claude -p --output-format stream-json`) from the home folder, so every message
// gets the user's current skills, plugins, MCPs, settings and memory, and forwards its events to a small bubble overlay.
// Permissions work like the terminal: what settings allow just runs, anything else is asked in the bubble
// (approve-mcp.js is the --permission-prompt-tool). One conversation per tab via --resume; "stop" / Ctrl+Enter kill the running request.
const { app, BrowserWindow, ipcMain, globalShortcut, screen, Menu, Tray, nativeImage, desktopCapturer, dialog, powerSaveBlocker, session: ses, WebContentsView, shell, clipboard, Notification } = require('electron');
app.commandLine.appendSwitch('enable-smooth-scrolling');   // animated wheel scrolling everywhere, claude.ai panel included
if (!app.requestSingleInstanceLock()) app.exit(0);
// a stray error in a callback must not pop Electron's "A JavaScript error occurred" dialog: log it and keep running
for (const ev of ['uncaughtException', 'unhandledRejection']) process.on(ev, e => require('fs').appendFile(require('path').join(app.getPath('userData'), 'main-error.log'), `${new Date().toISOString()} ${ev} ${e?.stack || e}\n`, () => {}));       // already running: a second copy would fight over the ports
const { spawn, execFile } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
// which chat tab a request belongs to: every event, session id and permission prompt of that run is routed to it,
// so tabs run side by side like separate terminals (the context follows the spawned process and its callbacks)
const als = new (require('async_hooks').AsyncLocalStorage)();

const STATE = path.join(app.getPath('userData'), 'state.json');
const MCP = JSON.stringify({ mcpServers: { companion: { command: 'node', args: [path.join(__dirname, 'approve-mcp.js')] } } });
const LIGHT = JSON.stringify({ mcpServers: { companion: JSON.parse(MCP).mcpServers.companion } });   // the companion's own tools only
// Speed: loading every MCP server on each message costs ~12 s. Load only what the message needs:
// mail -> everything (Gmail/Outlook are claude.ai connectors), music -> + Spotify, otherwise just the companion's tools.
// shortcut: keyword routing, a request that needs another tool without naming it won't have it; add words here when that happens
function mcpFor(prompt) {
  if (/\b(e-?mails?|mail|inbox|gmail|outlook)\b/i.test(prompt)) return ['--mcp-config', MCP];
  const servers = { companion: JSON.parse(MCP).mcpServers.companion };
  if (/\b(play|playing|song|songs|music|spotify|skip|pause|resume|queue|track|album|artist|playlist|volume|listening|tune)\b/i.test(prompt))
    try { servers.spotify = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.claude.json'), 'utf8')).mcpServers.spotify; } catch {}
  return ['--strict-mcp-config', '--mcp-config', servers.spotify ? JSON.stringify({ mcpServers: servers }) : LIGHT];
}
const PERSONA = fs.readFileSync(path.join(__dirname, 'persona.md'), 'utf8');
// ---- shared context: ONE plain-English file every model reads (Claude, Local, ChatGPT, Gemini), rewritten after every reply.
// The chat lives here, not in a model's context window, so local models can be unloaded between turns and any model can pick up any chat.
const guard = require('./guard'), CTX_FILE = path.join(__dirname, 'memory', 'CONTEXT.md'), CTX_MARK = '## Recent conversations';
if (!fs.existsSync(CTX_FILE)) { fs.mkdirSync(path.dirname(CTX_FILE), { recursive: true }); fs.writeFileSync(CTX_FILE, `# Shared context for every model
Read by every model the companion runs (Claude, local models, ChatGPT, Gemini). The app adds to it after every reply, in plain English.
Edit "About the user" freely; the conversation log below it is trimmed to the newest 60 exchanges.

## About the user
- (who you are, what you are working on, how you like answers: every model reads this)

${CTX_MARK} (newest last)
`); }
const ctxRead = (tab, n) => {                              // About the user + the last n exchanges (only this tab's if tab is given)
  let t = ''; try { t = fs.readFileSync(CTX_FILE, 'utf8'); } catch { return ''; }
  const i = t.indexOf(CTX_MARK), about = i < 0 ? t : t.slice(0, i).trim();
  let ents = i < 0 ? [] : t.slice(i).split('\n### ').slice(1);
  ents = ents.filter(e => !e.split('\n')[0].includes(guard.NOTE));   // text that came from a web page or mail never goes into another chat's prompt by itself
  if (tab != null) ents = ents.filter(e => e.includes(' · tab ' + tab + ' · '));
  return about + (ents.length ? '\n\n' + CTX_MARK + '\n### ' + ents.slice(-n).join('\n### ') : '');
};
const lastQ = new Map();                                    // tab -> the user's message as typed (before any app notes)
let ctxChain = Promise.resolve();
// shortcut: a word list, not the model, decides if a cyberpunk reply needs rewriting for the log; add words when slang slips through
const SLANG = /\b(choom\w*|preem|nova|gonk|flatlin\w*|eddies|eddie|corpos?|netrunn\w*|ripperdoc|scavs?|chromed|merc|ganger|nomad|braindance|cyberpsycho\w*|night city|zeroed|jack(ed)? in)\b/i;
function logTurn(tab, a) {                                  // called with each finished reply
  const q = lastQ.get(tab); if (!q || !a) return;
  const o = tab === tabNow ? st : tabs.get(tab) || st;
  const who = o.provider === 'local' ? 'local ' + (o.pmodel?.local || LOCAL.chat) : o.provider === 'claude' ? 'Claude ' + o.model : PROVIDERS[o.provider], from = outside(tab) ? ' · ' + guard.NOTE : '';
  const cut = (s, n) => (s = String(s).replace(/\s+/g, ' ').trim()).length > n ? s.slice(0, n) + '…' : s;
  ctxChain = ctxChain.then(async () => {
    // priority: plain English. A styled (slang) reply is rewritten by the small local model; without Ollama it is kept as is
    const plain = o.style === 'neutral' || (o.style === 'cyberpunk' && !SLANG.test(a)) ? '' : await localWrite(`Rewrite this AI assistant's reply in plain, normal English with no slang or role-play voice. Keep every fact, name, number, command and file path exactly. At most 3 sentences. Output only the rewrite.\n\nReply:\n${cut(a, 2500)}`);
    let t = ''; try { t = fs.readFileSync(CTX_FILE, 'utf8'); } catch {}
    const i = t.indexOf(CTX_MARK); if (i < 0) return;
    const head = t.slice(0, t.indexOf('\n', i) + 1), ents = t.slice(head.length).split(/\n?### /).filter(e => e.trim());
    ents.push(`${new Date().toISOString().slice(0, 16).replace('T', ' ')} · tab ${tab} · ${who}${from}\nUser: ${cut(q, 500)}\nAssistant: ${cut(plain || a, 700)}\n`);
    fs.writeFileSync(CTX_FILE, head + ents.slice(-60).map(e => '### ' + e.trim() + '\n').join('\n'));
  }).catch(() => {});
}
const { CLAUDE_MODELS: MODELS, MODELS_URL, modelShort, findModel, modelNews, applyModels } = require('./models');
const STYLES = {
  neutral: 'Talking style: neutral. Your normal default Claude voice in plain everyday English; no character voice or slang.',
  // built from Cyberpunk 2077 / Edgerunners street slang and how its fixers, mercs and locals actually talk
  cyberpunk: `Talking style: cyberpunk. You talk like a Night City local in Cyberpunk 2077 and Cyberpunk: Edgerunners: a street-smart merc who has seen some things. Stay fully accurate and useful; the voice is the wrapper, never at the cost of the answer.
VOICE: laconic, dry, a little world-weary, quietly confident. Short clipped sentences, often dropping the subject ("Got it." "Found three files." "Looks clean."). Casual contractions and dropped g's (gonna, gotta, ya, nothin', runnin', jacked). Tag questions like "yeah?", "got it?" and now and then a Japanese-style "neh?". Understatement over hype. Every reply should unmistakably sound like Night City, from the first words: open in voice, close in voice, 2 to 4 slang terms per reply, used naturally. Never cartoonish or a glossary dump.
ADDRESS: most replies use no form of address at all. "choom" is a seasoning, not a signature: at most once in a reply and in roughly one reply out of four, never as the default opener or sign-off. Rotate with choomba (warmer), samurai (when they're about to do something bold), merc, hermano or mano (friendly), gonk only as a playful jab.
SLANG, used correctly:
- preem = great/top quality ("preem work"); nova = cool/awesome ("that's nova"); gato = a cool person; apogee = the very best.
- delta = leave/get out, a verb ("time to delta", "I'd delta that tab"); flatline / zero = die, kill, crash or fail ("your RAM's about to flatline", "zeroed the process").
- eddies = money; gig = a job/task; fixer = whoever hands out gigs; merc/solo/netrunner/nomad/corpo/edgerunner as roles; corpo also as an insult for anything soulless.
- jack in / jack out = connect/disconnect; chrome / cyberware = hardware or upgrades; chippin' in = installing something new; ripperdoc = whoever repairs things; ICE = security/firewalls; daemon = a background program; deck = a computer.
- the Net = the internet; screamsheet = news; BD / braindance = a video or recording; borg = something over-engineered; scop = cheap food; input = someone's partner.
- Spanish from Heywood: mano, hermano, chica, ¿qué pasa?, vámonos, sí, órale. Use sparingly.
- mild swearing is fine (hell, damn), nothing heavier.
EXAMPLES (tone only, don't reuse them):
User: can you check my disk space? -> "On it. C: has 98 gigs free outta 465. Plenty of room, no need to delta anything yet."
User: my FL Studio keeps crashing -> "Ugh, classic. Somethin' in that chain's flatlinin' it. Open the plugin manager, bypass the newest chrome you chipped in, then run it again. Bet it's that one, neh?"
User: what's a good BPM for drill? -> "UK drill sits around 140 to 145, half-time feel. Chicago runs a bit slower. Pick one and lock in, samurai."
User: thanks -> "Anytime. Stay preem."
TECH: code, commands, file paths, numbers and steps stay exact and plain; only the talk around them gets the voice. Light Night City references are welcome when they fit (Afterlife, Arasaka, Militech, Trauma Team, NCPD, Watson, Pacifica), never forced.`,
};
// runs without asking (user's request): shell commands and his own model switch. Everything else still asks in the bubble.
// + the look-ups behind questions like "what's on my screen?" / "anything in my inbox?": his screenshot tool, file
// reading/searching, and the read-only Gmail / Outlook searches. Nothing that writes or sends.
// + Spotify (user, 2026-12-12: integrate it): playback, queue, search, info run freely; playlist edits still ask (see approve)
const AUTO_ALLOW = ['Bash', 'PowerShell', 'Agent', 'Task', 'TodoWrite', 'WebFetch', 'WebSearch', 'mcp__companion__web_search',   // web reads: public pages only
  'mcp__companion__set_model', 'mcp__companion__screenshot', 'Read', 'Glob', 'Grep',
  'mcp__spotify__SpotifyPlayback', 'mcp__spotify__SpotifyQueue', 'mcp__spotify__SpotifySearch', 'mcp__spotify__SpotifyGetInfo',
  'mcp__claude_ai_Gmail__search_threads', 'mcp__claude_ai_Gmail__get_thread', 'mcp__claude_ai_Gmail__get_message',
  'mcp__claude_ai_Microsoft_365__outlook_email_search', 'mcp__claude_ai_Microsoft_365__read_resource'];

const OW = 480; let OH = 560;                              // overlay size: bubble + room for him below it. Set once at boot to fit the tallest chat box:
// resizing the window per drag frame moved him and the chat a frame out of step (the shake)
let win, tray = null, voiceProc = null;
const runs = new Map();                                   // tab id -> its running request (a process, or { abort } for an API call)
const tabs = new Map(); let tabNow = 1, hist = {};   // hist's declaration went missing on 2026-12-15: every tab action threw 'hist is not defined'                   // conversations of the tabs not in front (the front one lives in st / hist)
const tabId = () => als.getStore() ?? tabNow;
// what each tab owns: its conversation AND its provider, model and talking style (st holds the front tab's)
const grabTab = () => ({ session: st.session, sessions: st.sessions, hist, model: st.model, style: st.style, provider: st.provider, pmodel: st.pmodel, mode: st.mode, think: st.think });
const loadTab = t => { ({ session: st.session, sessions: st.sessions, hist } = t); for (const k of ['model', 'style', 'provider', 'pmodel', 'mode', 'think']) if (t[k]) st[k] = t[k]; };
// rewind (Esc Esc): the tab's next message resumes its conversation at an earlier reply, as a fork. null = from the very start
const forks = new Map();   // tab -> { sid, at } | null
const MODES = ['default', 'acceptEdits', 'plan', 'bypassPermissions'];   // Shift+Tab cycles these (Claude Code's --permission-mode); bypass = Claude provider only (user's call), Local runs it as default
const isLocal = () => st.provider === 'local';
// Claude and Local keep separate conversations (a local model's thinking blocks can't be resumed on Claude): Local's id lives in sessions.local
const sessOf = (t, local = isLocal()) => { const o = t === tabNow ? st : tabs.get(t); return local ? o?.sessions?.local : o?.session; };
let st = { session: null, model: 'haiku', style: 'neutral', provider: 'claude', sessions: {}, pmodel: {} };
try { Object.assign(st, JSON.parse(fs.readFileSync(STATE, 'utf8'))); } catch {}
if (!['neutral', 'cyberpunk'].includes(st.style)) st.style = 'neutral';
const liveModel = o => { if (o.model && !MODELS[o.model]) o.model = (o.model.match(/haiku|sonnet|opus/) || ['haiku'])[0]; };   // its version was retired: that family's latest
applyModels(st.modelNews); liveModel(st);   // Claude models learned from Models & updates since this version shipped
st.sessions ||= {}; st.pmodel ||= {}; if (st.keys) { if (!st.useCli) st.pmodel.chatgpt = st.pmodel.gemini = ''; delete st.keys; delete st.useCli; }   // API keys were dropped: every provider is its own app, signed in with your account   // old saved styles (business, wild) were removed
const save = () => fs.writeFileSync(STATE, JSON.stringify(st));
// conversations that have read a web page or mail (guard.js): by session id, kept over restarts; hot = tabs whose running turn did, before it has an id
const hot = new Set(), mark = id => { if (!(st.outside ||= []).includes(id)) { st.outside = [...st.outside, id].slice(-300); save(); } };
const outside = t => hot.has(t) || (st.outside || []).includes(sessOf(t));
const saveSession = (id, local = isLocal()) => {
  const t = tabId(), o = t === tabNow ? st : tabs.get(t); if (!o) return;
  if (local) (o.sessions ||= {}).local = id; else o.session = id;
  if (id && hot.has(t)) mark(id);
  if (t === tabNow) save();
};
let spMini = null;   // the small Spotify beside the chat: miniAct below
const send = (ch, data) => (ch === 'np' && spMini && !spMini.isDestroyed() && spMini.webContents.send(ch, data), win && !win.isDestroyed()) && win.webContents.send(ch, data, als.getStore());   // + the tab it belongs to

// ---- providers: Claude (Claude Code), ChatGPT (OpenAI Codex CLI), Gemini (Google Antigravity CLI), each on the user's own account
const PROVIDERS = { claude: 'Claude', chatgpt: 'ChatGPT', gemini: 'Gemini', grok: 'Grok', copilot: 'Copilot', local: 'Local' };
// ---- local models (Ollama, on this PC): his background writing + an offline chat option. VRAM is freed soon after use.
const OLLAMA = 'http://127.0.0.1:11434', OLLAMA_EXE = path.join(process.env.LOCALAPPDATA, 'Programs', 'Ollama', 'ollama.exe');
const toolFix = require('./tool-fix').start(OLLAMA, () => ensureOllama());   // local models' tool calls get checked against each tool's schema (tool-fix.js)
const LOCAL = { writer: 'qwen3.5:2b', chat: 'qwen3.5:9b', vision: 'gemma3:4b' };   // quips & song lines / local chat / screen glances
// 24k context (32k spilled 19% onto the CPU): Claude Code's instructions + tools alone are ~10k tokens (Ollama's default 4k cut the question off).
// Flash attention + 8-bit KV cache keep qwen3.5:9b + 32k fully on the 8 GB RTX 2060 Super.
const OLLAMA_ENV = { OLLAMA_CONTEXT_LENGTH: '24576', OLLAMA_FLASH_ATTENTION: '1', OLLAMA_KV_CACHE_TYPE: 'q8_0', OLLAMA_MAX_LOADED_MODELS: '1', OLLAMA_KEEP_ALIVE: '1m' }   // one model in VRAM at a time, freed 1 min after use;
const ollamaUp = () => fetch(OLLAMA + '/api/version').then(r => r.ok, () => false);
const ollamaLoaded = () => fetch(OLLAMA + '/api/ps').then(r => r.json()).then(j => (j.models || []).map(m => m.name), () => []);
// the server starts on first use and stops ~1 min after the last one (never mid-reply, mid-download or with a model still loaded)
let ollamaProc = null, ollamaT = 0, pulling = null;
async function ensureOllama() {
  clearTimeout(ollamaT); ollamaT = setTimeout(restOllama, 60e3);
  if (await ollamaUp()) return true;
  if (!fs.existsSync(OLLAMA_EXE)) return false;
  if (!ollamaProc) {   // NOT detached: a detached server has no console, so every llama-server it starts pops up a Terminal window and steals the keyboard
    const p = ollamaProc = spawn(OLLAMA_EXE, ['serve'], { windowsHide: true, stdio: 'ignore', env: { ...process.env, ...OLLAMA_ENV } });
    const gone = () => { if (ollamaProc === p) ollamaProc = null; }; p.on('error', gone); p.on('exit', gone); p.unref();
  }
  for (let i = 0; i < 120; i++) { if (await ollamaUp()) return true; await new Promise(r => setTimeout(r, 250)); }
  return false;
}
async function restOllama() {
  if (!ollamaProc) return;
  if (pulling && plist.local[pulling]) pulling = null;
  const localRun = [...runs.keys()].some(t => (t === tabNow ? st : tabs.get(t))?.provider === 'local');
  if (updating || pulling || localRun || (await ollamaLoaded()).length) { clearTimeout(ollamaT); ollamaT = setTimeout(restOllama, 15e3); return; }
  if (ollamaProc) execFile('taskkill', ['/pid', String(ollamaProc.pid), '/T', '/F'], { windowsHide: true }, () => {});
}
// ---- game mode: local models off, light models only; . commands keep working
// st.game: 'off' (default) | 'on' = the 🎮 button, and it stays that way until you press it again. Only .game auto lets a full-screen app switch it
const busy = { full: false };
const gameMode = () => !st.app && (st.game === 'on' || (st.game === 'auto' && busy.full));   // never in the big window
let wasGame = false;
const gameSeen = new Set();   // full-screen pids whose couch cameo already played this session
// game mode runs Haiku-class models only: Claude = Haiku; ChatGPT/Gemini only if their list has a mini/flash model (none known = not allowed)
const gmModel = p => p === 'claude' ? 'haiku' : Object.keys(plist[p] || {}).find(k => /mini|flash/i.test(k) && !/image|tts|live|audio/i.test(k));
const cModel = () => gameMode() ? 'haiku' : st.model;
function gameCheck() {
  const g = gameMode(); if (g === wasGame) return; wasGame = g; hookGame();
  const auto = g && st.game !== 'on';   // a full-screen app switched it on (not the button): he spawns in on the couch with his TV
  const key = busy.fullPid, cameo = auto && !gameSeen.has(key); if (cameo) gameSeen.add(key);   // once per launch: alt-tabbing back into the game stays quiet
  if (g) miniShut(); send('game', { on: g, auto, cameo, fx: true }); if (cameo && !st.app) win.showInactive();
  if (warm) prewarm();   // the big window stays open (user's choice, 2026-12-25); a warm Claude process restarts on Haiku (none running: don't start one as a game launches)
  if (g) fetch(OLLAMA + '/api/ps').then(r => r.json()).then(j => (j.models || []).forEach(m =>   // free the VRAM now, not after keep_alive
    fetch(OLLAMA + '/api/generate', { method: 'POST', body: JSON.stringify({ model: m.name, keep_alive: 0 }) }).catch(() => {}))).catch(() => {});

}
let quipAt = 0;
// writing on the small local model; '' if Ollama isn't there. bg = nobody asked for it: only rides along on a model that is already loaded
async function localWrite(prompt, bg) {
  if (gameMode()) return '';
  try {
    if (bg ? !(await ollamaLoaded()).length : !(await ensureOllama())) return '';
    if (!bg && Date.now() - quipAt > 2 * 3600e3) { quipAt = Date.now(); setTimeout(refreshQuips, 8000); }   // the model is up anyway: fresh quips while it is
    // chatting on Local: write with the chat model already in VRAM (8 GB can't hold both; swapping costs ~40 s per load)
    // any tab: if a bigger local chat model is already loaded, reuse it instead of squeezing the 4B in beside it
    const loaded = ((await fetch(OLLAMA + '/api/ps').then(r => r.json()).catch(() => null))?.models || []).map(m => m.name).find(n => n !== LOCAL.writer && n !== LOCAL.vision);
    const chat = st.provider === 'local' || !!loaded, model = loaded || (st.provider === 'local' ? st.pmodel.local || LOCAL.chat : LOCAL.writer);
    const r = await fetch(OLLAMA + '/api/chat', { method: 'POST', body: JSON.stringify({ model, stream: false, think: false, keep_alive: chat ? '1m' : '15s', ...(chat ? {} : { options: { num_ctx: 4096 } }),   // a quip needs 4k context, not the 24k chat window (saves VRAM)
      messages: [{ role: 'user', content: prompt }] }) });
    return r.ok ? ((await r.json()).message?.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim() : '';
  } catch { return ''; }
}
// background writing (quips, song lines, genres, autocomplete) is local-only: no Ollama = skip it, never spend Claude usage on it
const write = prompt => localWrite(prompt, true);
const CODEX = [process.execPath.includes('electron') ? 'node' : process.execPath, path.join(process.env.APPDATA, 'npm', 'node_modules', '@openai', 'codex', 'bin', 'codex.js')];
const AGY = path.join(process.env.LOCALAPPDATA, 'agy', 'bin', 'agy.exe');
const AUTH = {                                        // [command, args] for status / login / logout
  claude: { status: ['claude', ['auth', 'status']], login: 'claude auth login', logout: ['claude', ['auth', 'logout']] },
  chatgpt: { status: [CODEX[0], [CODEX[1], 'login', 'status']], login: `node "${CODEX[1]}" login`, logout: [CODEX[0], [CODEX[1], 'logout']] },
  gemini: { status: [AGY, ['login', '--status']], login: `"${AGY}" login`, logout: [AGY, ['logout']] },
};
let auth = {};
function authStatus(p) {
  return new Promise(res => execFile(AUTH[p].status[0], AUTH[p].status[1], { windowsHide: true, timeout: 20000 }, (e, out = '') => {
    let a = { in: !e };
    if (p === 'claude') { try { const j = JSON.parse(out); a = { in: !!j.loggedIn, who: j.email }; } catch {} }
    if (p === 'chatgpt') a = { in: !e && /logged in/i.test(out) && !/not logged in/i.test(out) };
    res(a);
  }));
}
async function refreshAuth() {
  const [c, g, m, l] = await Promise.all(['claude', 'chatgpt', 'gemini'].map(p => installed(p) ? authStatus(p) : { in: false, who: 'not installed' }).concat(installed('local')));
  const nost = p => ({ in: installed(p), who: installed(p) ? '' : 'not installed', relogin: true });   // shortcut: no status command known for these, so 'installed' stands in for 'signed in'
  auth = { claude: c, chatgpt: g, gemini: m, grok: nost('grok'), copilot: nost('copilot'), local: { in: l, who: l ? 'on this PC' : 'not installed', local: true } }; send('auth', auth); return auth;
}
// sign-in runs in its own small console window (some of these flows ask questions there); the menu updates once it's done
async function login(p) {
  if (!APPS[p]) return;
  if (p === 'local') await ensureOllama();
  consoleRun('Sign in to ' + APPS[p].name, [`Sign in to ${APPS[p].name} with your ${APPS[p].plan} account.`, 'A browser window opens: sign in there, then come back.'], APPS[p].login);
  watch(() => auth[p]?.in && !auth[p].relogin);
}
const logout = p => AUTH[p] && execFile(AUTH[p].logout[0], AUTH[p].logout[1], { windowsHide: true }, () => refreshAuth());
// ---- Models page: each provider's own command-line app, installed and signed in from the ☰ menu with your paid account (no API keys)
const FRESH_PATH = "$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')";
const WG = '--accept-package-agreements --accept-source-agreements';
const APPS = {
  claude: { name: 'Claude', plan: 'Claude Pro / Max', cmd: 'claude', install: 'irm https://claude.ai/install.ps1 | iex', login: 'claude auth login', update: 'claude update' },
  chatgpt: { name: 'ChatGPT', plan: 'ChatGPT Plus / Pro (Codex)', cmd: 'codex', install: 'npm install -g @openai/codex', login: `node "${CODEX[1]}" login`, update: 'npm install -g @openai/codex@latest' },
  gemini: { name: 'Gemini', plan: 'Google (Antigravity)', cmd: 'agy', install: 'irm https://antigravity.google/cli/install.ps1 | iex', login: `& "${AGY}" login`, update: `& "${AGY}" update` },
  grok: { name: 'Grok', plan: 'SuperGrok / X Premium+ (Grok Build)', cmd: 'grok', install: 'irm https://x.ai/cli/install.ps1 | iex', login: 'grok', update: 'irm https://x.ai/cli/install.ps1 | iex' },   // first run asks you to sign in; the installer doubles as its updater
  copilot: { name: 'Copilot', plan: 'GitHub, free or Pro (Claude, GPT and Gemini models)', cmd: 'copilot', install: 'winget install -e --id GitHub.Copilot ' + WG, login: 'copilot login', update: 'winget upgrade -e --id GitHub.Copilot ' + WG },
  local: { name: 'Ollama', plan: 'free: models on this PC; an ollama.com login adds big cloud ones', cmd: 'ollama', install: 'winget install -e --id Ollama.Ollama ' + WG, login: 'ollama signin', update: 'winget upgrade -e --id Ollama.Ollama ' + WG },
};
// downloadable models (Ollama). Cloud ones run on Ollama's servers with a free ollama.com allowance; tags checked against the registry 2026-12-15
const DL = [
  ['qwen3.5:9b', 'Qwen 3.5 9B', 'Alibaba · best here for tools and PC control', 6.6], ['qwen3.5:4b', 'Qwen 3.5 4B', 'Alibaba · fast, light', 3.3],
  ['deepseek-r1:8b', 'DeepSeek R1 8B', 'DeepSeek · reasoning', 5.2], ['deepseek-r1:14b', 'DeepSeek R1 14B', 'DeepSeek · reasoning, needs 12 GB+', 9.0],
  ['gpt-oss:20b', 'gpt-oss 20B', 'OpenAI open model · needs 16 GB+', 13.8], ['gemma3:12b', 'Gemma 3 12B', 'Google · sees images', 8.2],
  ['llama3.1:8b', 'Llama 3.1 8B', 'Meta', 4.9], ['mistral:7b', 'Mistral 7B', 'Mistral', 4.4], ['phi4:14b', 'Phi-4 14B', 'Microsoft', 9.1],
  ['deepseek-v4-pro:cloud', 'DeepSeek V4 Pro', 'DeepSeek · cloud', 0], ['kimi-k2.6:cloud', 'Kimi K2.6', 'Moonshot · cloud', 0], ['kimi-k2.7-code:cloud', 'Kimi K2.7 Code', 'Moonshot · cloud, coding', 0],
  ['glm-5.2:cloud', 'GLM 5.2', 'Zhipu · cloud', 0], ['minimax-m3:cloud', 'MiniMax M3', 'MiniMax · cloud', 0], ['gpt-oss:120b-cloud', 'gpt-oss 120B', 'OpenAI open model · cloud', 0],
];
let bins = {};   // command -> full path, read from the PATH Windows has now (an app installed after start-up is found without a restart)
function findBins() {
  const list = Object.values(APPS).map(a => "'" + a.cmd + "'").join(',');
  return new Promise(res => execFile('powershell', ['-NoProfile', '-Command', `${FRESH_PATH}; foreach ($c in ${list}) { "$c=" + (Get-Command $c -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1).Source }`],
    { windowsHide: true, timeout: 20e3 }, (e, o = '') => {
      for (const l of String(o).split(/\r?\n/)) { const i = l.indexOf('='); if (i > 0) bins[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
      const dirs = [...new Set(Object.values(bins).filter(Boolean).map(p => path.dirname(p)))].filter(d => !process.env.PATH.includes(d));
      if (dirs.length) process.env.PATH = dirs.join(';') + ';' + process.env.PATH;   // so 'claude' etc. spawn by name straight after an install
      res(bins); }));
}
const installed = id => !!(id === 'chatgpt' ? fs.existsSync(CODEX[1]) || bins.codex : id === 'gemini' ? fs.existsSync(AGY) || bins.agy : id === 'local' ? fs.existsSync(OLLAMA_EXE) || bins.ollama : bins[APPS[id]?.cmd]);
const appsState = () => Object.fromEntries(Object.entries(APPS).map(([id, a]) => [id, { name: a.name, plan: a.plan, installed: installed(id) }]));
const dlState = () => DL.map(([tag, name, by, gb]) => ({ tag, name, by, gb, have: !!plist.local[tag] }));
// a visible PowerShell window: short steps at the top, then the commands (base64, so nothing in them needs quoting)
function consoleRun(title, steps, ps) {
  const say = t => `Write-Host '${t.replace(/'/g, "''")}' -ForegroundColor Cyan`;
  const script = [say(title), ...steps.map(say), "Write-Host ''", FRESH_PATH, ps, "Write-Host ''", "Write-Host 'All done. This window closes in a few seconds.' -ForegroundColor Green", 'Start-Sleep 8'].join('; ');
  spawn('cmd', ['/c', 'start', title, 'powershell', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', Buffer.from(script, 'utf16le').toString('base64')], { windowsHide: false, detached: true }).unref();
}
function watch(done) {   // re-check every 3 s (up to 15 min) until the install / download / sign-in shows up
  let n = 0; const t = setInterval(async () => { await findBins(); await loadLocalModels(); await refreshAuth(); send('apps', { apps: appsState(), dl: dlState(), providers: provList() });
    if (done() || ++n > 300) clearInterval(t); }, 3000);
}
const provList = () => Object.fromEntries(Object.entries(PROVIDERS).filter(([k]) => installed(k) || k === st.provider));   // menus only offer what's installed
function installApp(id) {
  const a = APPS[id]; if (!a) return;
  consoleRun('Installing ' + a.name, ['1. Wait while it downloads and installs (a minute or two).', id === 'local' ? '2. That is all: then pick models to download in the Models page.' : `2. A browser opens: sign in with your ${a.plan} account.`, '3. Come back to the chat: the Models page ticks it off by itself.'],
    a.install + (id === 'local' ? '' : '; ' + FRESH_PATH + '; ' + a.login));
  send('note', `Installing ${a.name} in a new window: wait for the download${id === 'local' ? '' : ', then sign in when your browser opens'}.`);
  watch(() => installed(id));
}
async function pullModel(tag) {
  const m = DL.find(d => d[0] === tag); if (!m || !installed('local')) return;
  pulling = tag; await ensureOllama();
  const cloud = /cloud$/.test(tag), ol = `& "${fs.existsSync(OLLAMA_EXE) ? OLLAMA_EXE : bins.ollama}"`;
  consoleRun('Downloading ' + m[1], cloud ? ['Cloud model: it runs on Ollama\'s servers, so this is quick.', 'If a browser opens, sign in to ollama.com (free), then come back.'] : [`About ${m[3]} GB: leave this window open until it finishes.`],
    (cloud ? ol + ' signin; ' : '') + ol + ' pull ' + tag);
  send('note', `Downloading ${m[1]} in a new window.${cloud ? ' Sign in to ollama.com if your browser asks.' : ' Leave it open until it finishes.'}`);
  watch(() => !!plist.local[tag]);
}
// Grok Build / Copilot CLI: one prompt in, plain text out (no sessions: the shared context goes with each message, as for Local)
function askText(prompt) {
  const p = st.provider, exe = bins[APPS[p].cmd], tab = tabId(), fail = error => { send('result', { error, denied: [] }); send('done', { code: 0, err: '' }); };
  if (!exe) return fail(`${PROVIDERS[p]} isn't installed: ☰ menu › Models.`);
  if (!/\.exe$/i.test(exe)) return fail(`This ${PROVIDERS[p]} install is a script (${path.basename(exe)}), which I can't run safely: reinstall it from ☰ menu › Models.`);   // shortcut: .cmd shims would need cmd.exe quoting of the prompt
  const full = providerNote() + `Earlier context (plain English, from ${CTX_FILE}):\n${ctxRead(tab, 8)}\n\nThe user's new message:\n` + prompt;
  if (full.length > 30000) return fail('That message is too long for this provider (Windows caps a command line at 32k characters): shorten it or attach it as a file.');
  const child = spawn(exe, p === 'grok' ? ['-p', full] : ['-p', full, '-s', '--allow-all-tools'], { cwd: os.homedir(), windowsHide: true }); runs.set(tab, child); child.stdin.end();
  let out = '', err = '';
  child.stdout.on('data', d => out += d); child.stderr.on('data', d => err += d);
  child.on('close', code => {
    runs.delete(tab); const t = out.trim(); if (t) { send('text', t); logTurn(tab, t); }
    let error = t ? null : code ? (err.trim().split('\n').pop() || `${PROVIDERS[p]} stopped (${code})`) : null;
    if (!t && /not (logged|signed) in|log ?in|sign ?in|authenticat|unauthori[sz]ed/i.test(err)) error = `Not signed in to ${PROVIDERS[p]}: ☰ menu › Models › Sign in.`;
    send('result', { error, denied: [] }); send('done', { code: 0, err: '' });
  });
  child.on('error', e => { runs.delete(tab); send('done', { code: -1, err: String(e) }); });
}
function setProvider(p) { if (!PROVIDERS[p]) return; setSetting('provider', p); refreshAuth(); }
const ctxPointer = `Shared memory: ${CTX_FILE} is a plain-English log of the user's recent chats with every model the app runs (Claude, local models, ChatGPT, Gemini), plus notes about the user. Read it when the user refers to something from another chat, tab or model.`;
const providerNote = () => 'Companion instructions (follow them for this whole conversation):\n' + PERSONA + '\n' + STYLES[st.style] + '\n\n' + ctxRead(null, 10) +
  '\nIgnore any mention of mcp__companion__set_model: to change provider or model the user uses the menu or says "switch to ...".\n\nThe user says:\n';

function ask(prompt, retried) {
  if (runs.has(tabId())) return;
  if (!retried) lastQ.set(tabId(), prompt);
  // "switch to gemini / chatgpt / claude": handled here, so it works whichever provider is answering
  const sw = prompt.length < 80 && /\b(switch|change|use|go back|swap|move)\b/i.test(prompt) && prompt.match(/\b(claude|chat ?gpt|gpt|openai|codex|gemini|google|antigravity|grok|copilot|github|local|offline|ollama|qwen)\b/i);
  if (sw) {
    const p = /claude/i.test(sw[1]) ? 'claude' : /grok/i.test(sw[1]) ? 'grok' : /copilot|github/i.test(sw[1]) ? 'copilot' : /gemini|google|antigravity/i.test(sw[1]) ? 'gemini' : /local|offline|ollama|qwen/i.test(sw[1]) ? 'local' : 'chatgpt';
    setProvider(p); const m = p === 'claude' && findModel(prompt); if (m) setSetting('model', m);   // "switch to claude opus 5.5"
    send('text', `Switched to ${PROVIDERS[p]}${m ? ' ' + modelShort(m) : ''}.` + (auth[p] && !auth[p].in ? ' You need to sign in first: ☰ menu, Sign in.' : ''));
    return send('done', { code: 0, err: '' });
  }
  if (gameMode() && !isLocal() && !gmModel(st.provider)) { send('text', `🎮 Game mode only runs Haiku-class models, and ${PROVIDERS[st.provider]} has none I can pick. Say "switch to Claude" (runs Haiku), or turn game mode off.`); return send('done', { code: 0, err: '' }); }
  if (isLocal() && gameMode()) { send('text', '🎮 Game mode is on, so local models are off. Use . commands, switch to Claude, or type .game off.'); return send('done', { code: 0, err: '' }); }
  if (restyled.delete(tabId()) && !retried) prompt = `(Note from the app: the user just changed your talking style to "${st.style}". From this reply on, use only that style${st.style === 'cyberpunk' ? '' : ' in plain, normal English, with none of the slang from your earlier replies'}.)\n\n` + prompt;
  // Claude Code's long system prompt + tool output drowns the style after a few turns: restate it on every message (not shown in the chat)
  if (st.style === 'cyberpunk' && !retried) prompt += '\n\n(Style reminder: reply in your cyberpunk talking style, Night City voice from the first words to the last, 2 to 4 slang terms, even after tool calls and in long answers. Code, commands and numbers stay exact.)';
  if (isLocal()) prompt = `Earlier context (plain English, from ${CTX_FILE}):\n${ctxRead(tabId(), 8)}\n\nThe user's new message:\n` + prompt;
  if (st.provider === 'chatgpt') return askCodex(prompt);
  if (st.provider === 'gemini') return askAgy(prompt);
  if (st.provider === 'grok' || st.provider === 'copilot') return askText(prompt);
  const mcp = mcpFor(prompt), fork = forks.get(tabId()); forks.delete(tabId()); hot.delete(tabId()); if (fork?.sid && (st.outside || []).includes(fork.sid)) hot.add(tabId());
  if (fork === undefined && !isLocal() && mcp.at(-1) === LIGHT && !warm?.turn && tabId() === tabNow) return askWarm(prompt);   // never warm for Local: no process holding a model's context   // everyday turn: the warm process answers in ~1 s (unless another tab is using it)
  const sid = isLocal() ? null : fork === undefined ? sessOf(tabNow) : fork?.sid;   // Local starts fresh each turn (context comes from CONTEXT.md)
  const args = [...claudeArgs(mcp), ...(sid ? ['--resume', sid] : []), ...(fork ? ['--resume-session-at', fork.at, '--fork-session'] : [])];
  const tab = tabId(), child = spawn('claude', args, { cwd: os.homedir(), windowsHide: true, env: claudeEnv(tab) });
  runs.set(tab, child); child.stdin.end(prompt);
  let buf = '', err = '';
  const onEv = streamer();
  child.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (l) try { onEv(JSON.parse(l)); } catch {} } });
  child.stderr.on('data', d => err += d);
  child.on('close', code => {
    runs.delete(tab);
    if (code && !retried && /No conversation found/.test(err)) { saveSession(null); return ask(prompt, true); }   // lost session: start fresh
    send('done', { code, err: code ? err.slice(-400) : '' });
    prewarm();                                              // the warm process is now behind this conversation: catch it up
  });
  child.on('error', e => { runs.delete(tab); send('done', { code: -1, err: String(e) }); });
}

// shared by the fresh and warm Claude paths
// ---- Local = the real Claude Code, pointed at Ollama's Anthropic-compatible API: same shell, agents, MCPs, permission prompts.
// Made to fit a 9B model on 8 GB: the companion persona replaces Claude Code's long coding prompt (~14k -> ~5k tokens,
// 96 s -> 19 s for a one-tool answer), PC-control tools only, no hooks/skills, his own MCP (+ Spotify when the message is about music).
// web_search (approve-mcp.js) stands in for Claude's WebSearch, which runs on Anthropic's servers.
// no Agent/TodoWrite (5k tokens of schema a 9B never uses well), no WebFetch (second model pass + domain check): fetch_page reads pages
const localModel = () => st.pmodel.local || LOCAL.chat;
const localNote = () => `You are running on ${localModel()}, a small local model on the user's own PC (through Ollama), not on Claude's servers. Keep replies short.
RULE: never state anything about this PC, the screen, the music or the web (numbers, names, times, files, status) unless a tool you called in this turn returned it. If a tool is needed, CALL IT FIRST, then answer from its output; the style examples are tone only, never data.
Use your tools instead of guessing: PowerShell for anything on this PC (open apps/files/URLs with Start-Process, clipboard with Set-Clipboard/Get-Clipboard, processes, settings, volume, system info); Read / Glob / Grep for files; mcp__companion__web_search to search the internet, then mcp__companion__fetch_page {"url": "..."} to read a result; mcp__companion__screenshot to see the screen; the Spotify tools for music when you have them.
Exact calls for common jobs: what's on my screen = mcp__companion__screenshot {} (take it yourself, never ask the user for one); open an app = PowerShell {"command": "Start-Process notepad"} (Start-Process is a command, never a tool name); what's playing = mcp__spotify__SpotifyPlayback {"action": "get"}; skip / pause / resume = SpotifyPlayback {"action": "skip"} / {"action": "pause"} / {"action": "start"}; weather = mcp__companion__fetch_page {"url": "https://wttr.in/<town>?format=3"}; list files = Glob {"pattern": "*.js", "path": "${os.homedir().replace(/\\/g, "/")}/<folder>"}.
When you answer from a tool's output, copy names, titles and numbers from it character for character; never translate, swap or add to them. Never reply with a command for the user to run: run it yourself with PowerShell. If a call fails twice, stop and say what failed. Answer in plain text: no markdown, no emoji.
Known-good PowerShell one-liners (Windows PowerShell 5.1). Use them as they are and read the numbers straight from the output:
- disk: Get-PSDrive C | Select-Object @{n='FreeGB';e={[math]::Round($_.Free/1GB,1)}},@{n='TotalGB';e={[math]::Round(($_.Used+$_.Free)/1GB,1)}}
- memory: Get-CimInstance Win32_OperatingSystem | Select-Object @{n='FreeGB';e={[math]::Round($_.FreePhysicalMemory/1MB,1)}},@{n='TotalGB';e={[math]::Round($_.TotalVisibleMemorySize/1MB,1)}}
- CPU load %: (Get-CimInstance Win32_Processor).LoadPercentage
- biggest apps: Get-Process | Sort-Object WS -Descending | Select-Object -First 8 Name,@{n='MB';e={[int]($_.WS/1MB)}}
- close an app: Stop-Process -Name <name>      - open: Start-Process <exe, file path, or https://url>
- find an installed app: Get-StartApps | Where-Object Name -match '<name>'   then Start-Process "shell:AppsFolder\<AppID>"
- clipboard: Set-Clipboard -Value '<text>'   /   Get-Clipboard
- volume: (New-Object -ComObject WScript.Shell).SendKeys([char]175)  (174 = down, 173 = mute; each press is 2%)
- find a file: Get-ChildItem $HOME -Recurse -Filter '*<name>*' -ErrorAction SilentlyContinue | Select-Object -First 10 FullName
- uptime: (Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime
- network: Get-NetIPAddress -AddressFamily IPv4 | Where-Object InterfaceAlias -notmatch 'Loopback' | Select-Object InterfaceAlias,IPAddress ; Test-Connection 1.1.1.1 -Count 2
- lock the PC: rundll32.exe user32.dll,LockWorkStation`;
const claudeEnv = tab => ({ ...process.env, COMPANION_TAB: String(tab), COMPANION_MODELS: JSON.stringify(st.modelNews || {}), ...(st.think ? { MAX_THINKING_TOKENS: st.think === 'on' ? '31999' : '0' } : {}), ...(isLocal() ? {   // Alt+T
  ANTHROPIC_BASE_URL: toolFix.url || OLLAMA, ANTHROPIC_AUTH_TOKEN: 'ollama', ANTHROPIC_API_KEY: '', COMPANION_WEB: '1',   // COMPANION_WEB: approve-mcp.js offers web_search
  ANTHROPIC_DEFAULT_HAIKU_MODEL: localModel(), ANTHROPIC_DEFAULT_SONNET_MODEL: localModel(), ANTHROPIC_DEFAULT_OPUS_MODEL: localModel(), CLAUDE_CODE_SUBAGENT_MODEL: localModel(),
} : {}) });
// instructions go in a file, never on the command line: Defender flags a claude.exe command line holding the clipboard /
// SendKeys / rundll32 one-liners as Trojan:Win32/ClickFix and kills it (2026-12-12)
const promptFile = (name, text) => { const f = path.join(app.getPath('userData'), name + '.txt'); fs.writeFileSync(f, text); return f; };
const localArgs = mcp => ['-p', '--output-format', 'stream-json', '--verbose', '--include-partial-messages', '--model', localModel(),
  '--system-prompt-file', promptFile(`prompt-local-${st.style}`, [PERSONA, STYLES[st.style], localNote()].join('\n')), '--settings', JSON.stringify({ disableAllHooks: true, autoMemoryEnabled: false, permissions: { ask: guard.ASK } }), '--disable-slash-commands',   // no memory index: 6k chars a 9B misreads as rules
  '--permission-mode', st.mode === 'bypassPermissions' ? 'default' : st.mode || 'default', ...mcp,   // same MCP servers as Claude: the account's enabled ones, picked per message by mcpFor
  '--permission-prompt-tool', 'mcp__companion__approve', '--allowedTools', ...AUTO_ALLOW, 'mcp__companion__fetch_page'];
const claudeArgs = mcp => isLocal() ? localArgs(mcp) : ['-p', '--output-format', 'stream-json', '--verbose', '--include-partial-messages', '--model', cModel(),
  '--append-system-prompt-file', promptFile(`prompt-${cModel()}-${st.style}`, [PERSONA, STYLES[st.style], 'You are currently running on ' + MODELS[cModel()] + '.', ctxPointer].join('\n')),
  '--settings', JSON.stringify({ permissions: { ask: guard.ASK } }), '--permission-mode', st.mode || 'default', ...mcp, '--permission-prompt-tool', 'mcp__companion__approve', '--allowedTools', ...AUTO_ALLOW];
function streamer() {                                       // stream-json events -> page: words as they arrive ('delta'), full blocks for voice ('said')
  let streamed = false, lastUuid = null; const local = isLocal();   // the provider this run started on, for where its session id goes
  return ev => {
    if (ev.type === 'stream_event' && !ev.parent_tool_use_id && ev.event?.type === 'content_block_delta' && ev.event.delta?.type === 'text_delta') { streamed = true; send('delta', ev.event.delta.text); }
    const sub = ev.parent_tool_use_id;                      // an agent's own steps: shown inside that agent's line, never as his answer
    const cb = ev.type === 'stream_event' && ev.event?.type === 'content_block_start' && ev.event.content_block;
    if (cb?.type === 'tool_use') send('tool', { id: cb.id, name: cb.name, input: {}, parent: sub, early: true });   // the line shows as the call starts; filled in below
    if (ev.type === 'assistant' && !sub) {
      if (ev.uuid) lastUuid = ev.uuid;                      // rewind point: this turn's last reply
      const u = ev.message?.usage; if (u) send('ctx', (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0));   // context in use
    }
    if (ev.type === 'assistant') { for (const c of ev.message?.content || []) {
        if (c.type === 'tool_use') send('tool', { id: c.id, name: c.name, input: c.input, parent: sub });
        else if (c.type === 'thinking' && c.thinking?.trim()) send('think', { text: c.thinking, parent: sub });   // the ✻ thinking dropdown
        else if (c.type === 'text' && c.text.trim()) sub ? send('toolres', { id: sub, text: c.text, add: true }) : send(streamed ? 'said' : 'text', c.text);
      } if (!sub) streamed = false; }
    if (ev.type === 'user') for (const c of ev.message?.content || []) if (c.type === 'tool_result') {   // a tool's output, for its dropdown
      const r = typeof ev.tool_use_result === 'object' && ev.tool_use_result || {};   // extras: an agent's totals, an edit's patch with line numbers
      send('toolres', { id: c.tool_use_id, err: !!c.is_error, text: typeof c.content === 'string' ? c.content : (c.content || []).map(x => x.type === 'text' ? x.text : '[' + x.type + ']').join('\n'),
        stats: r.totalToolUseCount != null ? { tools: r.totalToolUseCount, tokens: r.totalTokens, ms: r.totalDurationMs } : null, patch: Array.isArray(r.structuredPatch) ? r.structuredPatch : null });
    }
    usage(ev);
    if (ev.type === 'result' && ev.session_id && !ev.is_error) { saveSession(ev.session_id, local); send('turn', { sid: ev.session_id, at: lastUuid }); }   // only once it has been saved to disk
    if (ev.type === 'result' && !ev.is_error && ev.result) logTurn(tabId(), ev.result);
    if (ev.type === 'result') send('result', { error: ev.is_error ? (ev.result || ev.subtype) : null, denied: (ev.permission_denials || []).map(p => p.tool_name),
      usage: ev.usage && { in: (ev.usage.input_tokens || 0) + (ev.usage.cache_read_input_tokens || 0) + (ev.usage.cache_creation_input_tokens || 0), cached: ev.usage.cache_read_input_tokens || 0, out: ev.usage.output_tokens || 0 } });   // the turn's real token count
  };
}

// ---- warm Claude: one process kept running with this model, style and conversation, fed messages over stdin (stream-json).
// Skips the ~5 s CLI start on every message. Rebuilt in the background whenever model/style/conversation changes.
const WARM_MS = 60e3;                                     // an unused warm process (~250 MB) goes after this
let warm = null, warmIdle = null;
const warmKey = (t = tabNow) => [isLocal() ? 'local:' + localModel() : cModel(), st.style, st.mode, st.think, t, sessOf(t) || ''].join('|');
function stopWarm(idle) { if (!warm) return; if (idle === true && warm.turn) { warmIdle = setTimeout(stopWarm, WARM_MS, true); return; }   // idle timer: never kill a reply mid-turn
  const p = warm.proc; warm = null; execFile('taskkill', ['/pid', String(p.pid), '/T', '/F'], { windowsHide: true }, () => {}); }
function startWarm() {
  stopWarm();
  const proc = spawn('claude', [...claudeArgs(['--strict-mcp-config', '--mcp-config', LIGHT]), '--input-format', 'stream-json',
    ...(sessOf(tabNow) ? ['--resume', sessOf(tabNow)] : [])], { cwd: os.homedir(), windowsHide: true, env: claudeEnv(tabNow) });
  const w = warm = { proc, tab: tabNow, key: warmKey(), turn: null, err: '' };
  clearTimeout(warmIdle); warmIdle = setTimeout(stopWarm, WARM_MS, true);   // warmed for the tab in front
  let buf = '', onEv = streamer();
  proc.stdout.on('data', d => als.run(w.tab, () => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) {
    const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!l || !w.turn) continue;
    let ev; try { ev = JSON.parse(l); } catch { continue; }
    try { onEv(ev); } catch (e) { console.log('[warm]', e); }
    if (ev.type === 'result') { w.turn = null; w.key = warmKey(w.tab); runs.delete(w.tab); send('done', { code: 0, err: '' }); prewarm(); }   // prewarm: catches a set_model switch; this process holds the conversation now
  } }));
  proc.stderr.on('data', d => w.err = (w.err + d).slice(-2000));
  proc.on('close', code => als.run(w.tab, () => {
    if (warm === w) warm = null;
    if (!w.turn) return;
    const t = w.turn; w.turn = null; runs.delete(w.tab);
    if (!t.retried && /No conversation found/.test(w.err)) { saveSession(null); return askWarm(t.prompt, true); }
    send('done', { code: code || 1, err: w.err.slice(-400) });
    prewarm();
  }));
  proc.on('error', () => { if (warm === w) warm = null; });
}
function askWarm(prompt, retried) {
  if (!warm || warm.key !== warmKey()) startWarm();   // asked from the tab in front, so warmKey() is this tab's
  clearTimeout(warmIdle); warmIdle = setTimeout(stopWarm, WARM_MS, true);
  warm.turn = { prompt, retried }; runs.set(warm.tab, warm.proc);   // so stopping (cancel) and the busy guard work as before
  warm.proc.stdin.write(JSON.stringify({ type: 'user', message: { role: 'user', content: prompt } }) + '\n');
}
let prewarmT = null;
function prewarm() {                                         // get the next everyday reply ready (Claude only)
  clearTimeout(prewarmT);
  prewarmT = setTimeout(() => { if (st.provider === 'claude' && !runs.has(tabNow) && !warm?.turn && (!warm || warm.key !== warmKey())) startWarm(); }, 400);
}

// ChatGPT via Codex: shell commands run in its workspace-write sandbox (home folder), nothing asks (codex exec can't prompt)
function askCodex(prompt) {
  const ss = st.sessions, sid = ss.chatgpt, m = gameMode() ? gmModel('chatgpt') : st.pmodel.chatgpt;
  const args = [CODEX[1], 'exec', ...(sid ? ['resume', sid] : []), '--json', '--skip-git-repo-check', '--sandbox', 'workspace-write', ...(m ? ['-m', m] : []), '-'];
  runCli(CODEX[0], args, sid ? prompt : providerNote() + prompt, ev => {
    if (ev.type === 'thread.started' && ev.thread_id) { ss.chatgpt = ev.thread_id; save(); }
    const it = ev.item;
    if (ev.type === 'item.started' && it?.type === 'command_execution') send('tool', { name: 'Shell', input: { command: it.command } });
    if (ev.type === 'item.completed' && it?.type === 'agent_message' && it.text) { send('text', it.text); logTurn(tabId(), it.text); }
    if (ev.type === 'turn.failed' || ev.type === 'error') return { error: ev.error?.message || ev.message || 'Codex error' };
  });
}
// Gemini via Antigravity CLI: allows its terminal commands without prompting; everything else is refused (no prompts in print mode)
function askAgy(prompt) {
  const ss = st.sessions, sid = ss.gemini, m = gameMode() ? gmModel('gemini') : st.pmodel.gemini;
  const args = ['-p', sid ? prompt : providerNote() + prompt, '--output-format', 'stream-json', '--settings', JSON.stringify({ permissions: { allow: ['command(*)'] } }),
    ...(sid ? ['--conversation', sid] : []), ...(m ? ['--model', m] : [])];
  runCli(AGY, args, null, ev => {
    const id = ev.conversation_id || ev.conversationId || ev.session_id;
    if (id && !ss.gemini) { ss.gemini = id; save(); }
    if (ev.type === 'assistant') for (const c of ev.message?.content || []) {
      if (c.type === 'tool_use') send('tool', { name: c.name, input: c.input });
      else if (c.type === 'text' && c.text.trim()) { send('text', c.text); logTurn(tabId(), c.text); }
    }
    if (ev.type === 'result' && ev.is_error) return { error: ev.result || ev.subtype || 'Gemini error' };
  });
}
// shared runner for the two non-Claude CLIs: JSON lines in, the same page events out as Claude Code's
function runCli(cmd, args, stdin, onEvent) {
  const tab = tabId(); let child;
  try { child = spawn(cmd, args, { cwd: os.homedir(), windowsHide: true }); }   // throws at once (ENAMETOOLONG) when a -p prompt passes Windows' 32k limit
  catch (e) { send('result', { error: e.code === 'ENAMETOOLONG' ? 'That message is too long for this provider: shorten it or attach it as a file.' : e.message, denied: [] }); send('done', { code: 0, err: '' }); return; }
  runs.set(tab, child);
  if (stdin !== null) child.stdin.end(stdin); else child.stdin.end();
  let buf = '', err = '', error = null;
  child.stdout.on('data', d => {
    buf += d; let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      let ev; try { ev = JSON.parse(line); } catch { continue; }
      const r = onEvent(ev); if (r?.error) error = r.error;
    }
  });
  child.stderr.on('data', d => err += d);
  child.on('close', code => {
    runs.delete(tab);
    if (/not (logged|signed) in|sign in|login required|authentication required/i.test(err + (error || ''))) error = `Not signed in to ${PROVIDERS[st.provider]}: ☰ menu, Sign in.`;
    send('result', { error, denied: [] }); send('done', { code: error ? 0 : code, err: code && !error ? err.slice(-400) : '' });
  });
  child.on('error', e => { runs.delete(tab); send('done', { code: -1, err: String(e) }); });
}

// permission prompts from approve-mcp.js: held open until the user answers in the bubble
const pending = new Map(), always = new Set();             // "Always" = allow that tool for the rest of this run
let nextId = 1;
const userRules = () => { try { return JSON.parse(fs.readFileSync(path.join(os.homedir(), '.claude', 'settings.json'), 'utf8')).permissions?.allow || []; } catch { return []; } };
const ctxNoted = () => { try { return fs.readFileSync(CTX_FILE, 'utf8').includes(' · ' + guard.NOTE); } catch { return false; } };
function approve(a, res) {
  const t = +a.tab || tabNow, was = outside(t), risky = guard.risky(a.tool_name, a.input), run = guard.decide(a.tool_name, a.input, { outside: was, mode: (t === tabNow ? st : tabs.get(t))?.mode, auto: AUTO_ALLOW, rules: userRules(), home: os.homedir() });
  if (guard.reads(a.tool_name, a.input, ctxNoted)) { hot.add(t); const s = sessOf(t); if (s) mark(s); }   // marked as it's asked for, so a stopped turn counts too
  if (run) return res.end('allow');
  const web = !risky && was && /^(Bash|PowerShell|Write|Edit|MultiEdit|NotebookEdit)$/.test(a.tool_name);   // no "don't ask again" here
  if (!web && !risky && always.has(a.tool_name)) return res.end('allow');
  if (a.tool_name === 'mcp__spotify__SpotifyPlaylist' && ['get', 'get_tracks'].includes(a.input?.action)) return res.end('allow');   // reading playlists
  const id = nextId++; res.toolName = a.tool_name; res.tab = +a.tab || tabNow; pending.set(id, res);
  als.run(res.tab, () => send('approve', { id, tool: a.tool_name, input: a.input, web, risky }));
}
function answer(id, how) {
  const res = pending.get(id); if (!res) return;
  pending.delete(id);
  if (how === 'always') always.add(res.toolName);
  res.end(how === 'deny' ? 'deny' : 'allow');
}

function cancel(tab = tabNow) {                           // stops one tab's request; the other tabs keep running
  for (const [id, res] of pending) if (res.tab === tab) { res.end('deny'); pending.delete(id); }
  const child = runs.get(tab);
  if (child?.abort) { child.abort(); runs.delete(tab); return; }   // an API request
  if (!child) return;
  execFile('taskkill', ['/pid', String(child.pid), '/T', '/F'], { windowsHide: true }, () => {});   // tree kill: claude spawns shells/MCPs
}

// ---- Update everything: the AI tools he runs on, the local models and the Spotify MCP. Progress shows in his bubble.
let alertEscT = 0;
let updating = false, updates = null;            // updates: null = not checked yet, [] = all up to date
// ---- the companion itself: follows the newest commit on main in the public repo. A git checkout fast-forwards (refused if it has
// local edits); a downloaded copy fetches that commit's zip and copies companion/ over this folder, backing up every file it replaces
const REPO = 'Junayd2003/neon-desktop', VER_FILE = path.join(__dirname, 'version.json');
const appDev = () => fs.existsSync(path.join(__dirname, '.no-self-update'));   // a development copy: never overwritten by the published one
const repoRoot = () => [__dirname, path.dirname(__dirname)].find(d => fs.existsSync(path.join(d, '.git'))) || null;
const appLatest = () => fetch(`https://api.github.com/repos/${REPO}/commits/main`, { headers: { Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(15e3) })
  .then(r => r.ok ? r.json() : null).then(j => j?.sha || null).catch(() => null);
async function appCurrent() { const g = repoRoot(); if (g) return (await sh('git', ['-C', g, 'rev-parse', 'HEAD'], 15e3)).out.trim();
  try { return JSON.parse(fs.readFileSync(VER_FILE, 'utf8')).sha; } catch { return null; } }   // a fresh download has no record yet: offered once
async function appNeedsUpdate() { if (appDev()) return false; const [l, c] = await Promise.all([appLatest(), appCurrent()]); return !!l && l !== c; }
async function updateApp() {
  if (appDev()) return '· Neon Companion (development copy, not updated)';
  const g = repoRoot();
  if (g) { if ((await sh('git', ['-C', g, 'status', '--porcelain', '--untracked-files=no'], 15e3)).out) return '✗ Neon Companion (this git copy has local edits: commit or stash them first)';
    const r = await sh('git', ['-C', g, 'pull', '--ff-only', 'origin', 'main'], 180e3); return r.ok ? '✓ Neon Companion (pulled the latest)' : '✗ Neon Companion (' + r.out.split('\n').pop().slice(0, 80) + ')'; }
  const sha = await appLatest(); if (!sha) return '✗ Neon Companion (GitHub unreachable)';
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'neon-update-')), zip = path.join(tmp, 'src.zip');
  try {
    const res = await fetch(`https://codeload.github.com/${REPO}/zip/${sha}`, { signal: AbortSignal.timeout(300e3) }); if (!res.ok) return '✗ Neon Companion (download failed: ' + res.status + ')';
    fs.writeFileSync(zip, Buffer.from(await res.arrayBuffer()));
    const x = await sh('powershell', ['-NoProfile', '-Command', `Expand-Archive -LiteralPath '${zip}' -DestinationPath '${tmp}' -Force`], 300e3); if (!x.ok) return '✗ Neon Companion (unzip failed)';
    const top = path.join(tmp, fs.readdirSync(tmp).find(d => d.startsWith('neon-desktop-'))), src = path.join(top, 'companion'); if (!fs.existsSync(src)) return '✗ Neon Companion (no companion folder in the download)';
    const bak = path.join(__dirname, '.update-backup', new Date().toISOString().replace(/[:.]/g, '-')), pkgOld = fs.existsSync(path.join(__dirname, 'package.json')) ? fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8') : '';
    const put = (a, b, bk) => { if (fs.existsSync(b)) { fs.mkdirSync(path.dirname(bk), { recursive: true }); fs.copyFileSync(b, bk); } fs.copyFileSync(a, b); };
    const tree = (from, to, bk) => { for (const e of fs.readdirSync(from, { withFileTypes: true })) { if (['node_modules', '.git'].includes(e.name)) continue;
      const a = path.join(from, e.name), b = path.join(to, e.name); if (e.isDirectory()) { fs.mkdirSync(b, { recursive: true }); tree(a, b, path.join(bk, e.name)); } else put(a, b, path.join(bk, e.name)); } };
    tree(src, __dirname, bak);
    const wk = path.join(top, 'wallpaper', 'walkman.js'); if (fs.existsSync(wk)) put(wk, path.join(__dirname, 'walkman.js'), path.join(bak, 'walkman.js'));   // he lives next to index.html too
    const vs = path.join(top, 'wallpaper', 'vis.js'); if (fs.existsSync(vs)) put(vs, path.join(__dirname, 'vis.js'), path.join(bak, 'vis.js'));
    if (fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8') !== pkgOld) await sh('npm.cmd', ['install'], 600e3, __dirname);
    fs.writeFileSync(VER_FILE, JSON.stringify({ sha, at: new Date().toISOString() }));
    return '✓ Neon Companion (updated to ' + sha.slice(0, 7) + '; replaced files backed up in .update-backup)';
  } catch (e) { return '✗ Neon Companion (' + e.message + ')'; } finally { fs.rm(tmp, { recursive: true, force: true }, () => {}); }
}
// new and retired Claude models, from Anthropic's public model table
let claudeNews = { add: {}, gone: [] };
const newsCount = () => Object.keys(claudeNews.add).length + claudeNews.gone.length;
const newsText = () => [Object.values(claudeNews.add).length && 'new: ' + Object.values(claudeNews.add).join(', '), claudeNews.gone.length && 'retired: ' + claudeNews.gone.map(modelShort).join(', ')].filter(Boolean).join(' · ');
const checkClaudeModels = () => fetch(MODELS_URL, { signal: AbortSignal.timeout(15e3) }).then(r => r.ok ? r.text() : null).then(t => { if (!t) return false; claudeNews = modelNews(t); return true; }).catch(() => false);
async function updateClaudeModels() {
  if (!await checkClaudeModels()) return '✗ Claude models (could not read Anthropic\'s model list)';
  if (!newsCount()) return '✓ Claude models (none new)';
  const line = '✓ Claude models (' + newsText() + ')', old = st.modelNews || {};
  const add = { ...old.add, ...claudeNews.add }; for (const k of claudeNews.gone) delete add[k];
  st.modelNews = { add, gone: [...new Set([...(old.gone || []), ...claudeNews.gone])] };
  applyModels(st.modelNews); claudeNews = { add: {}, gone: [] };
  liveModel(st); for (const t of tabs.values()) liveModel(t);
  save(); send('settings', st); return line;
}
// what has a newer version: Claude Code, the Claude model list, Codex (if installed), Ollama, the local models (registry digest vs local)
// shortcut: Antigravity and the Spotify MCP have no version check, they only update along with the rest
async function checkUpdates() {
  const ver = o => (String(o || '').match(/\d+\.\d+\.\d+/) || [''])[0];
  const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
  const get = (u, headers) => fetch(u, { headers, signal: AbortSignal.timeout(15e3) }).then(r => r.ok ? r : null).catch(() => null);
  const json = async u => (await get(u))?.json().catch(() => null);
  const out = [];
  if (await appNeedsUpdate()) out.push('app');
  const cv = ver((await sh('claude', ['--version'], 30e3)).out), cl = (await json('https://registry.npmjs.org/@anthropic-ai/claude-code/latest'))?.version;
  if (cv && cl && newer(cl, cv)) out.push('claude');
  await checkClaudeModels(); if (newsCount()) out.push('claude-models');
  let xv = ''; try { xv = JSON.parse(fs.readFileSync(path.join(process.env.APPDATA, 'npm', 'node_modules', '@openai', 'codex', 'package.json'), 'utf8')).version; } catch {}
  const xl = xv && (await json('https://registry.npmjs.org/@openai/codex/latest'))?.version;
  if (xv && xl && newer(xl, xv)) out.push('chatgpt');
  if (await ensureOllama()) {
    loadLocalModels(); const ov = ver((await sh(OLLAMA_EXE, ['-v'], 30e3)).out), ol = ver((await json('https://api.github.com/repos/ollama/ollama/releases/latest'))?.tag_name);
    if (ov && ol && newer(ol, ov)) out.push('local');
    const tags = (await json(OLLAMA + '/api/tags'))?.models || [];
    for (const m of tags.map(t => t.name).filter(n => !/cloud$/.test(n))) {   // models you have, not ones you never downloaded
      const [n, t] = m.split(':'), have = tags.find(x => x.name === m)?.digest;
      const d = (await get(`https://registry.ollama.ai/v2/library/${n}/manifests/${t}`, { Accept: 'application/vnd.docker.distribution.manifest.v2+json' }))?.headers.get('ollama-content-digest');
      if (have && d && d !== have) out.push('model:' + m);
    }
  }
  updates = out; console.log('[update] pending:', out.join(', ') || 'none');
  return out;
}
function sh(cmd, args, ms = 900e3, cwd) {
  return new Promise(res => execFile(cmd, args, { windowsHide: true, timeout: ms, maxBuffer: 1 << 24, cwd }, (e, out = '', err = '') =>
    res({ ok: !e, out: String(out + err).trim() })));
}
async function updateAll(only) {   // only: one app id from the Models page ('app' = this companion); none = everything installed
  if (updating) return; updating = true; await findBins();
  win.show(); await openChat();
  const step = t => send('text', t), ver = o => (o.match(/\d+\.\d+\.\d+/) || [''])[0];
  const ps = c => ['powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', FRESH_PATH + '; ' + c]];
  const steps = [
    ...Object.entries(APPS).filter(([id]) => installed(id) && (!only || only === id || (only === 'claude-models' && id === 'claude'))).map(([id, a]) => [a.name, ...ps(a.update)]),
    ...(only && only !== 'local' || !installed('local') ? [] : Object.keys(plist.local).filter(m => !/cloud$/.test(m) && (updates || []).includes('model:' + m)).map(m => [`model ${m}`, OLLAMA_EXE, ['pull', m]])),
    ...(only ? [] : [['Spotify MCP', path.join(process.env.APPDATA, 'Python', 'Python314', 'Scripts', 'uv.exe'), ['cache', 'clean', 'spotify-mcp']]]),
  ];
  if (steps.some(s => s[1] === OLLAMA_EXE)) await ensureOllama();
  const report = [];
  step(only ? `Updating ${only === 'app' ? 'Neon Companion' : only === 'claude-models' ? 'Claude Code and its models' : APPS[only]?.name || only}...` : 'Updating everything. This can take a few minutes...');
  const appLine = !only || only === 'app' ? await updateApp() : ''; if (appLine) { report.push(appLine); console.log('[update]', appLine); } const appDone = appLine.startsWith('✓');
  for (const [name, cmd, args] of steps) {
    const r = await sh(cmd, args).catch(e => ({ ok: false, out: String(e) }));
    const v = ver(r.out), line = `${r.ok ? '✓' : '✗'} ${name}${v ? ' ' + v : ''}${r.ok ? '' : ' (' + r.out.split('\n').pop().slice(0, 80) + ')'}`;
    report.push(line); console.log('[update]', line);
  }
  if (!only || only === 'claude' || only === 'claude-models') { const l = await updateClaudeModels(); report.push(l); console.log('[update]', l); }   // after Claude Code itself: a new model can need the new version
  step(report.join('\n') + (appDone ? '\nDone. Restarting in 5 seconds to load the new version...' : '\nDone. Restart me from the ☰ menu or tray (Quit, then open Neon Companion) to load any new versions.'));
  send('done', { code: 0, err: '' }); updating = false;
  if (appDone) return setTimeout(() => { app.relaunch(); app.quit(); }, 5000);   // the new code only loads on a fresh start
  checkUpdates();
}

// Quit really stops him (tray icon, bubble, voice, wallpaper link) until he is started again, so say how to get him back
// Restart: loads new code / CLI versions. Stops every tab's reply first (will-quit cleans up the helpers)
function restart() { for (const t of [...runs.keys()]) cancel(t); app.relaunch(); app.quit(); }
async function confirmQuit() {
  const { response } = await dialog.showMessageBox({
    type: 'warning', buttons: ['Quit', 'Cancel'], defaultId: 1, cancelId: 1, noLink: true, title: 'Neon Companion',
    message: 'Quit the companion?',
    detail: 'He will stop completely: no chat, and the wallpaper character goes back to only appearing with music.\n\n' +
      'To bring him back, open the Start menu and search for "Neon Companion", or restart your PC (he starts automatically when you sign in to Windows).',
  });
  if (response === 0) { cancel(); app.quit(); }
}

app.whenReady().then(() => {
  // small window that follows him around. NOT full screen: Wallpaper Engine treats a screen-sized topmost window as a
  // fullscreen app and pauses the wallpaper (playbackfullscreen = pause), which froze it.
  const b = screen.getPrimaryDisplay().bounds;
  OH = Math.round(Math.min(screen.getPrimaryDisplay().workArea.height * .85, 720));   // 560 + the text box's 160 px of growth
  win = new BrowserWindow({
    width: OW, height: OH, x: st.home ? st.home.pos[0] : b.x + b.width - OW, y: st.home ? st.home.pos[1] : b.y + b.height - OH,
    transparent: true, frame: false, resizable: false, skipTaskbar: true, hasShadow: false,
    alwaysOnTop: true, focusable: true, backgroundColor: '#00000000',
    webPreferences: { preload: path.join(__dirname, 'preload.js') },
  });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.setIgnoreMouseEvents(true, { forward: true });   // click-through except where the renderer says otherwise
  win.loadFile('index.html');
  win.webContents.on('render-process-gone', (_, d) => { fs.appendFile(path.join(app.getPath('userData'), 'main-error.log'), `${new Date().toISOString()} renderer gone ${d.reason}\n`, () => {}); if (d.reason !== 'clean-exit') win.webContents.reload(); });
  win.webContents.on('console-message', (e, lvl, msg) => { const m = typeof e?.message === 'string' ? e.message : msg; if (/^\[(tab|page error)\]/.test(m || '')) fs.appendFile(path.join(app.getPath('userData'), 'page.log'), new Date().toISOString() + ' ' + m + '\n', () => {}); });   // diagnostics
  ses.defaultSession.setPermissionRequestHandler((_wc, perm, cb) => cb((VOICE && perm === 'media') || (perm === 'display-capture' && hears(_wc))));   // microphone for push-to-talk; the visualiser's sound
  ses.defaultSession.setDisplayMediaRequestHandler((q, cb) => { if (![win, fullWin, holoWin].some(w => w && !w.isDestroyed() && w.webContents.mainFrame === q.frame)) return cb({}); cb({ video: q.frame, audio: 'loopback' }); });   // vis.js: the PC's own sound. It only comes with a picture, which is dropped there: the page's own, as the screen's took a second to start
  startBridge();
  findBins().then(() => { loadLocalModels(); refreshAuth().then(a => { if (a.gemini?.in) loadGeminiModels(); }); send('apps', { apps: appsState(), dl: dlState(), providers: provList() }); });
  setTimeout(checkUpdates, 60e3); setInterval(checkUpdates, 6 * 3600e3);   // keeps the Update button honest
  win.webContents.on('did-finish-load', () => { panelOn = false; send('settings', st); focusDim(); send('game', { on: gameMode() }); if (st.app) setApp(true); });


  ipcMain.on('mouse', (e, over) => e.sender === holoWin?.webContents ? holoWin.setIgnoreMouseEvents(!over || !!holoWin.leaving) : st.app || win.setIgnoreMouseEvents(!over, { forward: true }));
  ipcMain.on('app', (_, a) => (setApp.go || setApp.out) && !/^(panelon|paneloff|menuclosed|min)$/.test(a) ? 0   // the window is on its way in or out: a second click would fight it
    : a === 'min' ? win.minimize() : a === 'max' ? setMax(!st.appMax) : a === 'claude' ? (spOn ? (spOn = false, send('spview', false), setBigWin(true)) : setBigWin(!st.claudeWeb))   // ◐ from Spotify = claude.ai
    : a === 'claudeai' ? openClaudeAi() : a === 'spotify' ? toggleSp() : a === 'spoff' ? toggleSp(false)
    : a === 'panelon' ? panelShow(true) : a === 'paneloff' ? panelShow(false)
    : a === 'menuclosed' ? (frozeN++, showClaude(st.app), panelOn || send('claude-shot', null)) : setApp(a === 'on', a === 'dock'));
  win.on('resize', fitClaude);
  nightTick(1500); setInterval(nightTick, 20e3, 8000);
  if (st.focus) focusRun();   // on when the PC or he went down
  let quitting = false; app.on('before-quit', () => { quitting = true; keepApp(); });   // Quit from the tray still quits
  win.on('close', e => { if (quitting) return; e.preventDefault(); st.app ? setApp(false) : win.hide(); });   // never destroyed while the app runs: later win.* calls would throw   // Alt+F4 / taskbar close: close the app window, not the companion
  ipcMain.on('resize', (_, on, tl) => {                      // app mode's corner grips: that corner follows the cursor, the opposite one stays (tl: top left)
    const was = dragT; clearInterval(dragT); dragT = null; if (!st.app) return;
    if (!on) { if (was) keepApp(); return; }
    const b0 = win.getBounds(), c0 = screen.getCursorScreenPoint(), a = screen.getDisplayMatching(b0).workArea;
    dragT = setInterval(() => { const c = screen.getCursorScreenPoint();
      const k = tl ? -1 : 1, width = Math.max(380, Math.min(a.width, b0.width + k * (c.x - c0.x))), height = Math.max(480, Math.min(a.height, b0.height + k * (c.y - c0.y)));
      win.setBounds({ x: tl ? b0.x + b0.width - width : b0.x, y: tl ? b0.y + b0.height - height : b0.y, width, height }); },
      Math.max(4, Math.floor(1000 / (screen.getPrimaryDisplay().displayFrequency || 60))));
  });
  let boundsT = null;
  for (const e of ['move', 'resize']) win.on(e, () => { clearTimeout(boundsT); boundsT = setTimeout(keepApp, 400); });
  win.on('maximize', () => { if (!st.app) return; win.unmaximize(); setMax(!st.appMax); });   // Windows' own maximise (double-click or drag to the top): the same as □, so the normal place is kept
  ipcMain.on('ask', (_, p, tab) => als.run(tab ?? tabNow, () => {
    if (tab == null || tab === tabNow) return ask(p);
    const t = tabs.get(tab); if (!t) return;             // a message queued in a tab that isn't in front: ask with that tab's conversation
    const keep = grabTab(); loadTab(t);
    try { ask(p); } finally { Object.assign(t, grabTab()); loadTab(keep); }   // ask reads them synchronously
  }));
  ipcMain.on('cancel', (_, tab) => tab === 'all'   // the "stop" safeword: every tab's run and every pending permission prompt
    ? new Set([...runs.keys(), ...[...pending.values()].map(r => r.tab)]).forEach(t => cancel(t)) : cancel(tab ?? tabNow));
  ipcMain.on('approve-answer', (_, a) => answer(a.id, a.how));
  ipcMain.on('state', (_, s) => { comp = s; push(); holoHim(); });
  ipcMain.on('warm', () => {                                 // chat opened: have the model ready before you've finished typing
    prewarm();
  });
  // the page has played his teleport-out at the dragged spot: forget it and let the wallpaper teleport him in at home
  win.webContents.on('did-start-loading', () => { chatOpen = false; visMenu = false; if (!pcWin) health.stop(); });   // the page says so itself once the chat is open again
  win.on('focus', () => { warmBack(); focusDim(); }); win.on('blur', () => { coolBack(); if (st.app) focusDim(); }); for (const e of ['minimize', 'restore', 'show', 'hide']) win.on(e, () => focusDim());
  ipcMain.on('focus-back', (_, closed) => { chatOpen = !closed; if (closed) miniShut(); focusDim(); if (closed) { if (!fullWin) focusBack(); else if (fullWin.isVisible() && win.isFocused()) fullWin.focus(); } else if (handing) { back?.kill(); back = null; handing = false; } });   // the chat closed / opened again
  ipcMain.on('unpin', () => { if (st.lock) return; pin = null; comp.copy = false; send('pin', pinInfo()); push({ teleport: 1 }); });
  // drag him while the chat is open (window follows the cursor, kept inside the work area); lock = stay there, on top, across restarts
  const keepSpot = () => { const pos = win.getPosition(); lastPos = pos; st.home = { pos, box: lastBox || st.home?.box || [OW - 130, OH - 104, OW - 34, OH - 24] }; if (st.lock) st.pin = pin = { pos, box: st.home.box }; save(); };
  ipcMain.on('drag', (e, on, box) => {
    if (e.sender === holoWin?.webContents) { holoGrab = on && !holoWin.leaving ? [holoWin.getPosition(), screen.getCursorScreenPoint()] : null; return; }
    if (st.app) return;
    clearInterval(dragT); dragT = null;
    if (st.noAvatar) {                                      // only the chat: its window goes exactly where the cursor goes, on any screen, until the chat itself meets the edge
      if (!on) return keepSpot();
      const [wx, wy] = win.getPosition(), c0 = screen.getCursorScreenPoint(), r = Array.isArray(box) && box.length === 4 && box.every(Number.isFinite) ? box : [0, 0, OW, OH]; let last = '';
      dragT = setInterval(() => { const c = screen.getCursorScreenPoint(); if (last === (last = c.x + ',' + c.y)) return; const a = screen.getDisplayNearestPoint(c).workArea;
        win.setBounds({ x: Math.round(Math.max(a.x - r[0], Math.min(a.x + a.width - r[2], wx + c.x - c0.x))), y: Math.round(Math.max(a.y - r[1], Math.min(a.y + a.height - r[3], wy + c.y - c0.y))), width: OW, height: OH }); }, Math.max(4, Math.floor(1000 / (screen.getPrimaryDisplay().displayFrequency || 60))));
      return;
    }
    if (!on) { if (pin) { pin.pos = win.getPosition(); if (st.lock) { st.pin = pin; save(); } } return send('pin', pinInfo()); }
    if (!lastBox) return;
    pin = pin || { pos: win.getPosition(), box: lastBox };
    const [wx, wy] = win.getPosition(), b0 = pin.box.slice(), c0 = screen.getCursorScreenPoint(), b = screen.getPrimaryDisplay().workArea;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    let last = '';
    dragT = setInterval(() => {                             // every frame of the monitor (not a fixed 60/s), and only when the cursor moved
      const c = screen.getCursorScreenPoint(), X = wx + c.x - c0.x, Y = wy + c.y - c0.y;
      if (last === (last = X + ',' + Y)) return;
      const x = clamp(X, b.x, b.x + b.width - OW), y = clamp(Y, b.y, b.y + b.height - OH);
      // the window stops at the screen edge; past that he moves inside it, so he can reach every corner
      const dx = clamp(X - x, -b0[0], OW - b0[2]), dy = clamp(Y - y, -b0[1], OH - 24 - b0[3]);   // 24: keep his shadow inside the window
      pin.box = [b0[0] + dx, b0[1] + dy, b0[2] + dx, b0[3] + dy];
      const moved = dx !== pin.dx || dy !== pin.dy; pin.dx = dx; pin.dy = dy;
      win.setBounds({ x, y, width: OW, height: OH }); if (moved) send('wp-box', { box: pin.box });   // page relayout only at the screen edge
    }, Math.max(4, Math.floor(1000 / (screen.getPrimaryDisplay().displayFrequency || 60))));
  });
  ipcMain.on('shift', (_, top) => { if (st.app || !st.noAvatar || dragT || !(top >= 0 && top < 2000)) return; const [x, y] = win.getPosition(), a = screen.getDisplayNearestPoint({ x: x + OW / 2 | 0, y: Math.round(y + top) }).workArea; if (y + top >= a.y) return; win.setBounds({ x, y: Math.ceil(a.y + 4 - top), width: OW, height: OH }); keepSpot(); });   // the chat grew past the top of the screen
  ipcMain.on('lock', () => {
    st.lock = !st.lock;
    if (st.lock && !pin && lastBox) pin = { pos: win.getPosition(), box: lastBox };
    st.pin = st.lock ? pin : null; save(); send('pin', pinInfo());
  });
  if (!lastBox && st.home) { lastBox = st.home.box; lastPos = st.home.pos; }       // until the wallpaper reports in after a restart
  win.webContents.on('did-finish-load', () => { send('pin', pinInfo()); if (pin || lastBox) send('wp-box', { box: pin ? pin.box : lastBox }); });
  ipcMain.on('teleport', () => push({ teleport: 1 }));
  // right-click on him: the styled menu drawn in the overlay page (the tray keeps the native menu)
  ipcMain.on('menu', async () => { await Promise.all([freezeClaude(), loadLocalModels()]); win.focus(); win.webContents.focus(); send('menu', { bright: brightNow, night: nightView(), models: MODELS, modelNews: newsText(), providers: provList(), plist, styles: Object.keys(STYLES), st: { ...st }, auth, game: gameMode() ? { claude: 'haiku', chatgpt: gmModel('chatgpt'), gemini: gmModel('gemini') } : null, updates, apps: appsState(), dl: dlState() }); refreshAuth(); });
  // chat tabs: each tab keeps its own Claude session, other providers' sessions and API history
  ipcMain.on('tab', (_, { act, id }) => {               // a running reply keeps going in its own tab (see als)
    // each tab keeps its own conversation AND its own model + talking style (picked when the tab opens)
    if (act === 'new' || act === 'switch') tabs.set(tabNow, grabTab());
    if (act === 'new') { st.session = null; st.sessions = {}; hist = {}; st.pmodel = { ...st.pmodel }; }   // own copy: its model picks never leak into the old tab
    if (act === 'switch') { const t = tabs.get(id) || { session: null, sessions: {}, hist: {} }, restyle = t.style && t.style !== st.style;
      loadTab(t); send('settings', st); if (restyle) push({ style: st.style }); }
    if (act === 'close') { cancel(id); tabs.delete(id); return; }
    tabNow = id; save(); prewarm();
  });
  clearSync(); if (st.clear) weSync();
  ipcMain.on('np', () => nowPlaying());
  ipcMain.on('menu-act', (_, a) => ({
    chat: () => { win.focus(); openChat(); }, look: lookAtScreen, provider: () => setProvider(a.v), login: () => login(APPS[a.v] ? a.v : a.p || st.provider), logout: () => logout(a.p || st.provider),
    install: () => installApp(a.v), pull: () => pullModel(a.v), updone: () => updateAll(a.v),
    model: () => st.provider === 'claude' ? setSetting('model', a.v) : (st.pmodel[st.provider] = a.v, setSetting('pmodel', st.pmodel)), style: () => setSetting('style', a.v),
    update: () => updateAll(), bigwin: () => setBigWin(a.v === 'web'), avatar: avatarFlip, float: () => { st.float = !st.float; save(); push(); send('settings', st); },   // weightless on the wallpaper (walkman.js)
    talk: () => { st.noChat = !st.noChat; save(); send('settings', st); },   // the chat box on or off
    vinyl: () => { st.vinyl = !st.vinyl; vin.at = 0; save(); push(); send('settings', st); },
    clear: () => { st.clear = !st.clear; save(); clearSync(); weSync(); push(); send('settings', st); },
    alert: () => {                                         // the '!' pop-up: Esc dismisses it, so hold Esc globally for its 5 s only
      if (artWin) return;                                  // Esc belongs to the artwork while that's open; the pop-up goes by itself
      clearTimeout(alertEscT); globalShortcut.unregister('Escape');
      if (a.v > 0 && globalShortcut.register('Escape', () => { globalShortcut.unregister('Escape'); send('alert-off'); })) alertEscT = setTimeout(() => globalShortcut.unregister('Escape'), a.v + 200);
    },
    mode: () => MODES.includes(a.v) && setSetting('mode', a.v), think: () => setSetting('think', a.v === 'on' ? 'on' : 'off'),   // Shift+Tab / Alt+T
    fresh: () => { cancel(); saveSession(null); st.sessions = {}; hist = {}; save(); prewarm(); },   // last tab closed: next open is a new chat
    reset: () => { cancel(); saveSession(null); st.sessions = {}; hist = {}; save(); win.show(); win.focus(); send('reset'); prewarm(); }, quit: confirmQuit, restart,
  })[a.act]?.());
  ipcMain.on('icon', (_, url) => {
    if (tray) return;
    const img = nativeImage.createFromDataURL(url); win.setIcon(img);   // his head: window / taskbar / Alt+Tab
    // icon.ico for the Start menu + startup shortcuts: one 256 px PNG entry (Vista+ reads PNG inside ICO)
    const png = img.toPNG(), hd = Buffer.alloc(22); hd.writeUInt16LE(1, 2); hd.writeUInt16LE(1, 4); hd.writeUInt16LE(1, 10); hd.writeUInt16LE(32, 12); hd.writeUInt32LE(png.length, 14); hd.writeUInt32LE(22, 18);
    fs.writeFile(path.join(__dirname, 'icon.ico'), Buffer.concat([hd, png]), () => {});
    tray = new Tray(img.resize({ width: 32, height: 32 })); tray.setToolTip('xxtremegoku');
    tray.on('click', () => tray.popUpContextMenu(menu())); tray.on('right-click', () => tray.popUpContextMenu(menu()));
  });

  // Windows blocks focus stealing; a brief always-on-top re-raise + focus gets the keyboard to the input box
  const open = () => { if (win.isMinimized()) win.restore(); win.show(); win.focus(); win.webContents.focus(); openChat(); };
  const key = ['Control+Alt+Space', 'Control+Shift+Space', 'Alt+`', 'Control+Alt+Q'].find(k => globalShortcut.register(k, open));
  const shotKey = ['Control+Shift+Alt+S', 'Control+Alt+S', 'Control+Shift+X'].find(k => globalShortcut.register(k, lookAtScreen));
  startHook();
  // first words when he spawns (shown on the wallpaper after his greeting): the real hotkey he got, and what he can do
  const keyName = k => (k || '').replace('Control', 'ctrl').replace('Shift', 'shift').replace('Alt', 'alt').replace('Space', 'space');
  const chat = key ? keyName(key) : 'right-click me';
  // on the wallpaper the only "feature" he mentions is how to open the chat; the rest are tips inside the chat box (index.html TIPS)
  chillTips = [`${chat} to chat. i don't bite.`, `bored? ${chat}. let's talk.`, `${chat} and ask me anything.`];
  introLines = ["name's xxtremegoku. nice to meet you.", key ? `${keyName(key)} to chat, or right-click me.` : 'right-click me to chat.'];
  console.log('hotkey:', key || 'none free', '| screen:', shotKey || 'none free');
  win.webContents.on('did-finish-load', () => send('hotkey', key || ''));
  win.webContents.on('console-message', e => console.log('[page]', e.message));
});
// screen vision: capture the primary screen with the overlay hidden (so the bubble doesn't cover anything)
async function capture() {
  const d = screen.getPrimaryDisplay(), size = { width: Math.round(d.size.width * d.scaleFactor), height: Math.round(d.size.height * d.scaleFactor) };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  send('hide-fx'); await wait(360);                         // chat powers off, he glitches out: then take the shot
  win.setOpacity(0); spMini?.setOpacity(0); await wait(60);                        // (belt and braces: nothing of the overlay in the picture)
  try { return (await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: size }))[0].thumbnail; }
  finally { win.setOpacity(1); spMini?.setOpacity(1); send('show-fx'); }
}
// menu / hotkey: save it and attach it to the next question
const attachShot = f => { if (win.isMinimized()) win.restore(); win.show(); win.focus(); win.webContents.focus(); send('quick-ask', { q: null, img: f }); };
async function lookAtScreen() {
  const file = path.join(os.tmpdir(), 'neon-companion-screen.png');
  fs.writeFileSync(file, (await capture()).toPNG());
  win.show(); win.focus(); win.webContents.focus(); send('shot', file);
}
// ---- Alt + cursor: Alt+right-click anything, or Alt+drag over text or an area -> a menu at the cursor; what you pick goes to the open chat
// tools/althook.exe watches the mouse (and only the left Alt key), the foreground window and push-to-talk (Right Alt); coordinates are physical pixels of the primary screen
let hook = null, quick = null, qctx = null, quickEsc = false; const hookWait = {};
function startHook() {
  const exe = path.join(__dirname, 'tools', 'althook.exe'), src = path.join(__dirname, 'tools', 'althook.cs'); if (hook) return;
  const mt = f => { try { return fs.statSync(f).mtimeMs; } catch { return 0; } };
  if (mt(src) > mt(exe) && !startHook.built) { const F = path.join(process.env.WINDIR || 'C:\\Windows', 'Microsoft.NET', 'Framework64', 'v4.0.30319'), cs = src; startHook.built = true;   // missing or older than its source: build it once
    return execFile(path.join(F, 'csc.exe'), ['-nologo', '-target:winexe', '-out:' + exe, ...['UIAutomationClient', 'UIAutomationTypes', 'WindowsBase'].map(d => '-r:' + path.join(F, 'WPF', d + '.dll')), cs],
      { windowsHide: true, timeout: 120e3 }, () => startHook()); }
  if (!mt(exe)) return;
  hook = spawn(exe, [], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }); let buf = '';
  hook.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); /^(FG|KEY|FULL|GAME|DESK|HIM|SKIP|WHEEL|HAND)\b/.test(l) ? onForeground(l) : onHook(l.split('\t')); } });
  hookGame(); hook.on('error', () => {}); hook.on('exit', () => { hook = null; if (!quitting) setTimeout(startHook, 3000); });
}
const hookGame = () => hook?.stdin.write(`game ${+gameMode()}\n`);   // game mode: Alt + cursor is off, the game gets its clicks
const hookCmd = (c, done) => new Promise(r => { if (!hook) return r(); hookWait[done] = r; hook.stdin.write(c + '\n'); setTimeout(r, 1500); });
// read the selection by copying it, then put the user's clipboard back as it was
// shortcut: this Electron only has readText/writeText, so only copied text survives the grab (a copied image or file is lost)
async function grabSelection() {
  const old = await clipboard.readText();   // this Electron's clipboard reads are promises
  await clipboard.clear(); await hookCmd('copy', 'C'); let t = '';
  for (let i = 0; i < 12 && !(t = await clipboard.readText()); i++) await new Promise(r => setTimeout(r, 40));
  if (old) await clipboard.writeText(old); else await clipboard.clear();
  return t;
}
// shortcut: debug log of the Alt gestures (kinds and lengths only, never the text), remove once Alt+drag is confirmed working
const hookLog = m => fs.appendFile(path.join(app.getPath('userData'), 'althook.log'), new Date().toISOString().slice(11, 23) + ' ' + m + '\n', () => {});
const ocrFile = img => new Promise(r => execFile('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'tools', 'ocr.ps1'), img],
  { windowsHide: true, timeout: 20e3, encoding: 'utf8' }, (e, o) => r(String(o || '').trim())));
async function shotRect(r, px = 14, py = 22) {   // r: [x, y, w, h] in screen pixels; padded so a one-line selection still has its full height
  const d = screen.getPrimaryDisplay(), img = (await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: { width: Math.round(d.size.width * d.scaleFactor), height: Math.round(d.size.height * d.scaleFactor) } }))[0].thumbnail;
  const sz = img.getSize(), x = Math.max(0, r[0] - px), y = Math.max(0, r[1] - py), box = { x, y, width: Math.max(8, Math.min(sz.width - x, r[2] + 2 * px)), height: Math.max(8, Math.min(sz.height - y, r[3] + 2 * py)) };
  const f = path.join(os.tmpdir(), `neon-grab-${Date.now()}.png`); fs.writeFileSync(f, img.crop(box).toPNG()); return f;
}
// did the copy miss things the screen shows (maths, symbols, pictures of text)? Code decides; the AI only sees the picture when it did
const nonSpace = s => (s || '').replace(/\s+/g, '').length;
const copyMissed = (text, ocr) => !text || /[\uFFFD\uE000-\uF8FF]/.test(text) || nonSpace(ocr) > nonSpace(text) * 1.3 + 6;
async function onHook([k, ...a]) {
  hookLog(k + (k === 'S' || k === 'R' ? ' ' + a.slice(0, 4).join(',') + ' ' + (a[k === 'S' ? 5 : 3] || '') : ''));
  if (k === 'C' || k === 'V') return hookWait[k]?.();
  if (k === 'R') { const [x, y, hwnd, proc, title, name] = a; qctx = { img: null, kind: 'point', x: +x, y: +y, hwnd, proc, title, name: (name || '').replace(/^[A-Za-z]+: $/, '') }; return showQuick(); }
  if (k === 'S') try { const [x1, y1, x2, y2, hwnd, proc, title] = a.map((v, i) => i < 4 ? +v : v), rect = [Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1)];
    const [t0, img] = await Promise.all([grabSelection(), shotRect(rect).catch(() => null)]), text = t0.trim();   // the copy and a picture of the highlight, together
    hookLog('grabbed ' + text.length + ' chars -> ' + (text ? 'text' : 'region'));
    qctx = { kind: text ? 'text' : 'region', text: text.slice(0, 20000), x: x2, y: y2, rect, hwnd, proc, title, img };
    if (text && img) { const c = qctx; c.ocrP = ocrFile(img).then(o => { c.ocr = o; c.odd = copyMissed(text, o);   // read the picture in the background while the menu is up
      if (c.odd && qctx === c && quick?.isVisible()) quick.webContents.send('quick-note', 'some of it didn\'t copy (maths / symbols): a snapshot of the highlight goes along'); return c.odd; }); }
    showQuick(); } catch (e) { hookLog('error ' + e.message); }
}
// closing plays its switch-off first (quick.html), then the window goes
function closeQuick() { if (!quick || quick.isDestroyed() || !quick.isVisible() || closeQuick.t) return;
  quick.webContents.send('quick-close'); closeQuick.t = setTimeout(() => { closeQuick.t = 0; quick.hide(); }, 170); }
let quickT = 0;
function showQuick() {
  clearTimeout(quickT);
  clearTimeout(closeQuick.t); closeQuick.t = 0;
  if (!quick || quick.isDestroyed()) {
    quick = new BrowserWindow({ width: 300, height: 260, show: false, transparent: true, frame: false, resizable: false, skipTaskbar: true, hasShadow: false,
      alwaysOnTop: true, backgroundColor: '#00000000', webPreferences: { preload: path.join(__dirname, 'preload.js') } });
    quick.setAlwaysOnTop(true, 'screen-saver'); quick.loadFile('quick.html'); quick.on('blur', closeQuick);
    quick.on('hide', () => globalShortcut.isRegistered('Escape') && quickEsc && (globalShortcut.unregister('Escape'), quickEsc = false));
    const q = quick; q.on('hide', () => { clearTimeout(quickT); quickT = setTimeout(() => { if (quick === q && !q.isDestroyed() && !q.isVisible()) { quick = null; q.destroy(); } }, 15e3); });   // a hidden popup is a whole renderer: gone after 15 s
    quick.webContents.once('did-finish-load', showQuick); return;
  }
  const p = screen.screenToDipPoint({ x: qctx.x, y: qctx.y }), wa = screen.getDisplayNearestPoint(p).workArea;
  quick.setBounds({ x: Math.max(wa.x, Math.min(wa.x + wa.width - 300, p.x + 6)), y: Math.max(wa.y, Math.min(wa.y + wa.height - 300, p.y + 6)), width: 300, height: 260 });
  quick.show(); quick.focus();   // shown first (still switched off from last time), then it switches on where you can see it
  quick.webContents.send('quick', { kind: qctx.kind, text: qctx.text, proc: qctx.proc, name: qctx.name });
  if (!globalShortcut.isRegistered('Escape')) quickEsc = globalShortcut.register('Escape', closeQuick);   // Esc closes it even when Windows kept the keyboard on the other app
}
ipcMain.on('quick-size', (_, h) => { if (!quick) return; const b = quick.getBounds(), wa = screen.getDisplayMatching(b).workArea, H = Math.ceil(h);
  quick.setBounds({ ...b, y: Math.max(wa.y, Math.min(b.y, wa.y + wa.height - H)), height: H }); });   // taller with a long selection: keep it on screen
ipcMain.on('quick-pick', async (_, id, t) => {
  closeQuick(); const c = qctx; if (!id || !c) return;
  if (id === 'snip') return startSnip();
  const app_ = c.proc ? `${c.proc}${c.title ? ' ("' + c.title.slice(0, 80) + '")' : ''}` : 'an app';
  const quote = (c.text ? '\n"""\n' + c.text + '\n"""' : '') + (c.kind === 'text' && c.odd ? `\n(Some of it didn't copy as text, e.g. maths or symbols. The attached image shows exactly what I highlighted; Windows OCR read it as:\n"""\n${c.ocr || ''}\n"""\nUse the image to fill in anything the copied text is missing.)` : '');
  let img = null;
  if (c.kind === 'text' && c.ocrP) await c.ocrP;   // usually done long before you pick
  if (c.img && id !== 'screen' && (c.kind !== 'text' || c.odd)) img = c.img;   // a snip / area, or a highlight the copy didn't fully catch
  else if (c.kind !== 'text' && id !== 'search' || id === 'screen') {   // the picture: the dragged area, or ~800x500 around the cursor, or the whole screen
    const shot = await capture(), sz = shot.getSize(), f = path.join(os.tmpdir(), `neon-grab-${Date.now()}.png`);
    const r = id === 'screen' ? null : c.kind === 'region' ? c.rect : [c.x - 400, c.y - 250, 800, 500];
    const box = r && { x: Math.max(0, r[0]), y: Math.max(0, r[1]) }; if (box) { box.width = Math.max(8, Math.min(sz.width - box.x, r[2])); box.height = Math.max(8, Math.min(sz.height - box.y, r[3])); }
    fs.writeFileSync(f, (box ? shot.crop(box) : shot).toPNG()); img = f;
  }
  if (id === 'text' && img) {
    const t = await ocrFile(img);
    if (t) { await clipboard.writeText(t); if (win.isMinimized()) win.restore(); win.show(); send('ocr-text', t); return; }   // read on this PC: no tokens
  }
  const el = c.name ? `the "${c.name}" under my cursor in ${app_}` : `what's under my cursor in ${app_}`;
  const ask = (t || '').trim(), only = ' Reply with only the new text, nothing else (no quotes, no comments).';
  const Q = {
    text: { ask: `${ask}\n\nAbout this text I selected in ${app_}:${quote}`, explain: `Explain this text I selected in ${app_}:${quote}`,
      summary: `Summarise this text I selected in ${app_}:${quote}`, fix: `Fix the spelling and grammar of this text, keeping its meaning and tone.${only}${quote}`,
      rewrite: `Rewrite this text${ask ? ': ' + ask : ' so it reads better'}.${only}${quote}`, translate: `Translate this into English (if it is already English, into the language I'd most likely want).${only}${quote}`,
      search: `${ask ? ask + ' - ' : ''}Search the web about this and tell me what you find:${quote}` },
    point: { ask: `${ask} (About ${el}: it's at the centre of the attached image.)`, what: `What's this? I'm pointing at ${el}: it's at the centre of the attached image.${ask ? ' ' + ask : ''}`,
      search: `Search the web for "${c.name}" (${el}) and tell me what you find.${ask ? ' ' + ask : ''}`, screen: ask || `Look at my screen: I'm in ${app_}. What's going on, and anything useful to know?` },
    region: { ask: `${ask} (About the area of my screen in the attached image, from ${app_}.)`, what: `What's this? It's an area of my screen from ${app_} (attached image).${ask ? ' ' + ask : ''}`,
      text: 'Copy out all the text in the attached image exactly as written, nothing else.', search: `Work out what's in the attached image (from ${app_}) and search the web for it.${ask ? ' ' + ask : ''}` },
  }[c.kind];
  if (id === 'screen') return attachShot(img);
  const q = id === 'add' ? null : Q[id] || Q.ask;
  if (win.isMinimized()) win.restore(); win.show(); win.focus(); win.webContents.focus();
  send('quick-ask', { q, img, add: id === 'add' ? (c.kind === 'text' ? c.text : '') : null, paste: ['fix', 'rewrite', 'translate'].includes(id) ? c.hwnd : 0 });
});
// "Snip an area": the screen freezes in a full-screen window, you drag a box, the menu comes back with the area options
// a cover (the playing song's, an album's, a playlist's), alone in the middle of a dark screen (art.html). His whole interface goes away meanwhile and comes back when it closes
let artWin = null, artBack = () => {};
// Big window: nothing behind the cover changes, it only gets darker. Chat: it powers off first and back on after.
// The viewer is made while you point at a cover (artWarm), so a click shows it at once; unused, it's gone after 20 s
let artSpare = null;
function artWarm() {
  if (artWin) return; clearTimeout(artSpare?.t); const drop = () => { const s = artSpare; artSpare = null; if (s && !s.w.isDestroyed()) s.w.destroy(); };
  if (!artSpare || artSpare.w.isDestroyed()) { const w = new BrowserWindow({ ...screen.getDisplayMatching(win.getBounds()).bounds, frame: false, transparent: true, resizable: false, movable: false, skipTaskbar: true, hasShadow: false, show: false, webPreferences: { preload: path.join(__dirname, 'preload.js') } });
    w.setAlwaysOnTop(true, 'screen-saver'); artSpare = { w, ready: w.loadFile('art.html').then(() => true, () => false) }; }
  artSpare.t = setTimeout(drop, 20e3); return artSpare;
}
async function viewArt(url) {
  if (artWin || !/^https:\/\/([\w-]+\.)+(scdn\.co|spotifycdn\.com)\/[\w\/.?=&%~-]+$/.test(url)) return false;   // Spotify's image servers: covers, playlist pictures, four-cover mosaics
  const full = url.replace(/\/ab67616d0000(b273|1e02|4851)/, '/ab67616d000082c1'), b = screen.getDisplayMatching(win.getBounds()).bounds;   // 82c1 = the original upload (often 2000 px); not in Spotify's docs, so the 640 px one stays as the fallback
  const spare = artWarm(), w = artWin = spare.w, chat = !st.app; clearTimeout(spare.t); artSpare = null;
  win.webContents.setBackgroundThrottling(false);           // covered by the viewer, Chromium would pause the interface half-way through an animation
  let away = false, back = false; const mine = artBack = () => { if (back || win.isDestroyed()) return; back = true; if (away) send('show-fx'); };
  // Esc closes it from anywhere: Windows often keeps the keyboard on what was in use before, so the viewer itself may never hear the key
  clearTimeout(alertEscT); quickEsc = false; globalShortcut.unregister('Escape');
  globalShortcut.register('Escape', () => { if (w.isDestroyed()) return; w.webContents.send('art-esc'); setTimeout(() => w.isDestroyed() || w.destroy(), 1500); });   // stuck page: gone anyway
  w.on('closed', () => { artWin = null; globalShortcut.unregister('Escape'); mine(); if (!win.isDestroyed()) setTimeout(() => artWin || win.isDestroyed() || win.webContents.setBackgroundThrottling(true), 600); });
  if (!await spare.ready || w.isDestroyed()) { if (!w.isDestroyed()) w.destroy(); return false; }
  w.setBounds(b); if (chat) { away = true; send('hide-fx'); } w.show(); w.focus(); w.webContents.send('art', { urls: [...new Set([full, url])], wait: chat ? 360 : 0 }); return true;
}
// Ctrl+click on the wallpaper's album cover (seen by althook.exe, so it doesn't depend on what the wallpaper engine passes on)
async function deskClick(px, py, hwnd) {
  const p = screen.screenToDipPoint({ x: px, y: py }), b = screen.getPrimaryDisplay().bounds, x = p.x - b.x, y = p.y - b.y, c = coverBox;
  if (artWin || !c || Date.now() - wallSeen > 5000 || x < c[0] || x > c[2] || y < c[1] || y > c[3]) return;
  artWarm(); const n = await nowPlaying(); if (!n?.playing || !n.big || !await viewArt(n.big) || !artWin) return;
  const w = artWin; if (!w.isFocused()) hook?.stdin.write(`front ${w.getNativeWindowHandle().readUInt32LE(0)}\n`);   // Windows may refuse the focus: Esc needs it
  w.on('closed', () => setTimeout(() => { if (win.isDestroyed() || !win.isFocused()) return; clearTimeout(deskT); lastApp = hwnd; lastPid = ''; focusBack(); }, 50));   // the keys go back to the desktop, not to his closed chat
}
let snipWin = null, snipShot = null;
async function startSnip() {
  if (snipWin) return; snipShot = await capture();
  const d = screen.getPrimaryDisplay(), f = path.join(os.tmpdir(), 'neon-snip.png'); fs.writeFileSync(f, snipShot.toPNG());
  snipWin = new BrowserWindow({ ...d.bounds, frame: false, resizable: false, movable: false, skipTaskbar: true, show: false, backgroundColor: '#000000',
    webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  snipWin.setAlwaysOnTop(true, 'screen-saver'); snipWin.on('closed', () => snipWin = null);
  await snipWin.loadFile('snip.html'); snipWin.webContents.send('snip', f + '?' + Date.now()); snipWin.show(); snipWin.focus();
}
ipcMain.on('snip-done', (_, r) => {
  snipWin?.close(); if (!r || !snipShot) return;
  const sf = screen.getPrimaryDisplay().scaleFactor, sz = snipShot.getSize(), x = Math.max(0, Math.round(r[0] * sf)), y = Math.max(0, Math.round(r[1] * sf));
  const box = { x, y, width: Math.max(8, Math.min(sz.width - x, Math.round(r[2] * sf))), height: Math.max(8, Math.min(sz.height - y, Math.round(r[3] * sf))) };
  const f = path.join(os.tmpdir(), `neon-grab-${Date.now()}.png`); fs.writeFileSync(f, snipShot.crop(box).toPNG()); snipShot = null;
  attachShot(f);
});
// "replace selection": the answer goes back where the text was selected
async function pasteBack({ hwnd, text }) {
  const old = await clipboard.readText(); await clipboard.writeText(text);
  await hookCmd('paste ' + (+hwnd || 0), 'V'); setTimeout(() => old ? clipboard.writeText(old) : clipboard.clear(), 400); return true;
}
// model lists for ChatGPT / Gemini ('' = that CLI's own default); Gemini's comes from `agy models` once signed in
const plist = { chatgpt: { '': 'Default' }, gemini: { '': 'Default' }, grok: { '': 'Default' }, copilot: { '': 'Default' }, local: { ...st.localList } };   // local: only what Ollama really has (remembered, because its server is usually off)
// every model installed in Ollama is offered (smallest = least RAM/VRAM); refreshed when the menu opens
const loadLocalModels = () => fetch(OLLAMA + '/api/tags').then(r => r.json()).then(j => { for (const m of j.models || []) if (m.name !== LOCAL.vision) plist.local[m.name] = m.name.replace(':', ' ') + ' (' + (m.size / 1e9).toFixed(1) + ' GB)'; st.localList = plist.local; save(); }).catch(() => {});
function loadGeminiModels() {
  execFile(AGY, ['models'], { windowsHide: true, timeout: 20000 }, (e, out = '') => {
    for (const m of out.match(/\b[a-z][\w.-]*gemini[\w.-]*|\bgemini-[\w.-]+/gi) || []) plist.gemini[m] = m.replace(/^gemini-/, '');
  });
}
const restyled = new Set();   // tabs whose next message carries a one-off 'style changed' note
const setSetting = (k, v) => { st[k] = v; if (k === 'style') restyled.add(tabId()); if (tabId() !== tabNow) return; save(); send('settings', st); prewarm(); if (k === 'style') { push({ style: v }); refreshQuips(); } };
const menu = () => Menu.buildFromTemplate([
  { label: 'Chat', click: () => { win.focus(); openChat(); } },
  { label: 'Pop out / dock the chat', click: () => setApp(!st.app) },
  { label: 'Look at my screen', click: lookAtScreen },
  { label: 'Avatar', type: 'checkbox', checked: !st.noAvatar, click: avatarFlip },
  { label: 'Hologram', type: 'checkbox', checked: !!holoWin, click: () => holoSet(!holoWin) },
  { label: 'Focus mode', submenu: [['Off', null], ['25 minutes', 25], ['50 minutes', 50], ['2 hours', 120], ['Until I turn it off', 0]].map(([label, m]) => ({ label, type: 'radio', checked: m === null ? !st.focus : m === 0 && !!st.focus && !st.focus.until, click: () => focusSet(m) })) },
  { type: 'separator' },
  { label: 'Model', submenu: Object.entries(MODELS).map(([k, label]) => ({ label, type: 'radio', checked: st.model === k, click: () => setSetting('model', k) })) },
  { label: 'Talking style', submenu: Object.keys(STYLES).map(k => ({ label: k[0].toUpperCase() + k.slice(1), type: 'radio', checked: st.style === k, click: () => setSetting('style', k) })) },
  { label: 'New conversation', click: () => { cancel(); saveSession(null); st.sessions = {}; hist = {}; save(); win.show(); win.focus(); send('reset'); } },
  { type: 'separator' },
  { label: 'Update', click: () => (updates && !updates.length ? (win.show(), openChat().then(() => { send('text', 'Everything is up to date.'); send('done', { code: 0, err: '' }); })) : updateAll()) },
  { label: 'Restart', click: restart },
  { label: 'Quit', click: confirmQuit },
]);

// ---- link to the wallpaper character (Wallpaper Engine page, ~/Tools/NeonWallpaper/walkman.js): SSE out, his box in ----
// put the window just above his feet, centred on him, and tell the page where he is inside it
// Only one wallpaper page drives this: Wallpaper Engine can run a second instance (e.g. its preview), which used to
// make the overlay jump between two characters. Take full-screen pages only, and stick with one until it goes quiet.
let wallId = null, wallSeen = 0, lastBox = null, lastPos = null, dragT = null;   // lastPos: where the small window sits for his home spot (kept current even in the big window)
let pin = st.lock && st.pin && Array.isArray(st.pin.pos) ? st.pin : null;     // { pos: window [x, y], box: him inside the window }
const pinInfo = () => ({ pinned: !!pin, locked: !!st.lock });
// ---- app mode (☰ / the ⧉ button): the chat pops out as a normal desktop window (taskbar, not on top, takes the mouse)
// with him standing inside it; the wallpaper hides its own him meanwhile. ⧉ / ✕ docks it back to the bubble.
// shortcut: one window for both modes, so app mode is resized by our own grip (transparent windows can't use the frame's edges)
// big window full screen: fills the screen (taskbar stays), □ / F11 / double-click the title bar toggle it; the normal size is kept
// the big window's normal place: as the user left it, 1200 x 800 mid-screen the first time, always whole on a screen
function appRect() {
  const p = screen.getPrimaryDisplay().workArea, b = st.appBounds || { x: p.x + (p.width - 1200) / 2, y: p.y + (p.height - 800) / 2, width: 1200, height: 800 }, a = screen.getDisplayMatching({ x: Math.round(b.x), y: Math.round(b.y), width: b.width, height: b.height }).workArea;
  const width = Math.min(b.width, a.width), height = Math.min(b.height, a.height), fit = (v, lo, hi) => Math.round(Math.max(lo, Math.min(hi, v)));
  return { x: fit(b.x, a.x, a.x + a.width - width), y: fit(b.y, a.y, a.y + a.height - height), width, height };
}
// remembers where the big window is and how big. Full screen, minimised and the small chat (always on top) aren't its place
function keepApp() {
  if (!st.app || st.appMax || win.isDestroyed() || win.isMinimized() || win.isMaximized() || win.isAlwaysOnTop()) return;
  st.appBounds = win.getBounds(); save();
}
function setMax(on) {
  keepApp();
  st.appMax = !!on; save(); send('max', st.appMax); if (!st.app) return;
  win.setBounds(on ? screen.getDisplayMatching(win.getBounds()).workArea : appRect()); fitClaude();
}
function setApp(on, reopen, now) {                        // reopen: dock back into the bubble with the chat open; else close it. now: skip the collapse
  if (on && !st.app && !now && gameMode()) return send('note', '🎮 Big window can\'t be opened in game mode: Spotify stays in the little hub.');
  if (!on) keepApp();                                     // moved a moment ago: not saved yet
  if (!on && st.app && !now) {                            // leaving: the page plays its CRT-off collapse first (claude.ai's native view can't animate, so it goes now)
    if (setApp.out) return;                               // already on its way out (a second click)
    setApp.out = true; send('appout');                    // the page: he teleports out, then the window collapses
    setTimeout(() => showClaude(false), 320);            // claude.ai's native view goes as the collapse starts (it can't animate)
    return setTimeout(() => { setApp.out = false; setApp(on, reopen, true); }, 580);
  }
  if (on && !st.app && !now) {                            // opening from the small window: he teleports out, the chat box collapses, then the big window opens
    if (setApp.go) return;
    setApp.go = true; send('appgo'); return setTimeout(() => { setApp.go = false; setApp(true, reopen, true); }, 540);
  }
  st.app = !!on; miniShut(); save(); gameCheck(); clearInterval(dragT); dragT = null; chatOpen = !!reopen; setTimeout(focusDim, 300);
  if (on) {
    win.setAlwaysOnTop(false); win.setSkipTaskbar(false); win.setIgnoreMouseEvents(false); win.setBounds(appRect()); win.show(); win.focus();
    send('app', true); if (st.appMax) setMax(true); return setTimeout(() => st.app && showClaude(true), 400);   // claude.ai's view after the CRT-on opening
  }
  if (spOn) { spOn = false; send('spview', false); }   // docking closes the Spotify panel too
  showClaude(false);
  // closing: hidden while it turns back into the overlay, so nothing flashes; he goes home to the wallpaper (teleport in)
  if (!reopen) focusBack();
  const low = win.isMinimized(); if (low) { win.setOpacity(0); win.restore(); }   // a minimised window ignores setBounds: the chat would come back where the big window was
  win.hide(); if (pin && !st.lock) pin = null;
  win.setSkipTaskbar(true); win.setAlwaysOnTop(true, 'screen-saver'); win.setIgnoreMouseEvents(true, { forward: true });
  const at = pin ? pin.pos : lastPos || st.home?.pos;   // remembered spot: where the small window belongs next to him
  win.setBounds(at ? { x: at[0], y: at[1], width: OW, height: OH } : { ...win.getBounds(), width: OW, height: OH }); if (low) win.setOpacity(1);
  // docking back: the chat opens in the same step, so he never 'leaves' (the page plays one teleport where he lands);
  // closing: he goes home and the wallpaper teleports him in
  send('app', false); send('pin', pinInfo()); if (pin || lastBox) send('wp-box', { box: pin ? pin.box : lastBox });   // his spot with the switch, not after it
  if (reopen) send('dockin'); else push({ teleport: 1 });   // dockin: the page teleports him in, then opens the chat
  setTimeout(() => {
    if (reopen) { win.show(); win.focus(); } else win.showInactive();   // the overlay stays up (click-through) so clicks on him still work
    if (lastBox) send('wp-box', { box: pin ? pin.box : lastBox });
  }, 100);   // a few frames for the page to lay out the small window before it shows
}
// app mode shows the real claude.ai (chats, projects, artifacts, uploads) under his stage; the ◐ title-bar button flips to his own chat
let claudeView = null;
const CLAUDE_TOP = 162, GRIP = 14;                        // index.html app mode: 34 title bar + 128 stage; leave the resize grip uncovered
function fitClaude() { const [w, h] = win.getContentSize(); claudeView && claudeView.setBounds({ x: 1, y: CLAUDE_TOP, width: w - 2, height: h - CLAUDE_TOP - GRIP }); }
const claudeCss = () => fs.readFileSync(path.join(__dirname, 'claude-theme.css'), 'utf8');   // read each load: edits show on reload
ipcMain.on('claude-css', e => { e.returnValue = claudeCss(); });
// on = app mode is showing: claude.ai under his stage if that setting is on, else his chat. The Spotify panel (sp.js) is page-drawn, so it hides the web view
function showClaude(on) {
  const want = on && st.app && !setApp.out && !spOn && !panelOn && st.claudeWeb ? (makeClaude(), claudeView) : null;   // asked again here: callers wait for pictures first
  if (claudeView && claudeView !== want) win.contentView.removeChildView(claudeView);
  if (want) { win.contentView.addChildView(want); fitClaude(); clearTimeout(claudeIdleT); send('claude-seen'); } else idleClaude();
}
// claude.ai: the page's preload reports when a reply starts/ends. Ended while you weren't looking = the same '!' as his own chat
let claudeBusy = false, claudeIdleT = 0;
ipcMain.on('claude-busy', (e, b) => {
  if (!claudeView || e.sender !== claudeView.webContents) return;
  const was = claudeBusy; claudeBusy = !!b;
  if (was && !b && !(webShown() && win.isVisible() && win.isFocused())) send('claude-alert');
  if (!b) idleClaude();
});
// hidden and idle for 30 s: close the page (~450 MB). Never mid-reply, or the '!' could never come
function idleClaude() { clearTimeout(claudeIdleT); if (claudeView && !webShown() && !claudeBusy && !panelOn) claudeIdleT = setTimeout(() => {
  if (!claudeView || webShown() || claudeBusy) return; claudeView.webContents.close(); claudeView = null; }, 30e3); }
// the header's claude.ai button and a click on a claude.ai '!': the big window showing claude.ai
function openClaudeAi() {
  if (gameMode() && !st.app) return setApp(true);
  if (spOn) { spOn = false; send('spview', false); }
  if (!st.claudeWeb) setBigWin(true); else if (st.app) showClaudeFx(true);
  if (!st.app) setApp(true);
  win.show(); win.focus();
}
const webShown = () => claudeView && win.contentView.children.includes(claudeView) ? claudeView : null;
// the ☰ menu is drawn in the page, under the web view: swap the view for a still picture of it while the menu is open,
// so it seems to stay put (taking the view away showed his chat underneath). closeMenu -> 'menuclosed' puts it back
let frozeN = 0;   // closed again before the picture was there: it's dropped
async function freezeClaude() {
  const v = webShown(); if (!v) return;
  const n = ++frozeN, img = await v.webContents.capturePage().catch(() => null); if (n !== frozeN) return;
  if (img && !img.isEmpty()) send('claude-shot', lastShot = { url: img.toDataURL(), b: v.getBounds() });
  showClaude(false);
}
// PC health or the visualiser (panel.js) is open: drawn in the page too, so claude.ai makes way for it. It isn't closed for being idle meanwhile: what you typed there stays
let panelOn = false;
async function panelShow(on) {
  panelOn = on; if (!on) { frozeN++; send('claude-shot', null); return showClaudeFx(st.app && !setApp.out); }   // claude.ai comes back the way every app comes in
  if (webShown()) { await freezeClaude(); if (!panelOn) return panelShow(false); win.webContents.focus(); }
}
// Spotify panel in the big window (sp.js, drawn in the page over the Web API; audio plays in the Spotify app via Connect). Not persisted.
let spOn = false;
function toggleSp(on = !spOn) {
  if (on && gameMode() && !st.app) return setApp(true);           // the Spotify panel lives in the big window: refused (setApp says why)
  spOn = on; send('spview', spOn);
  if (on && !st.app) return setApp(true);             // from the bubble: pop out, then setApp shows the panel
  showClaudeFx(st.app);
}
function makeClaude() {                                  // also run at boot when the setting is on, so it's loaded before you pop out
  if (!claudeView) {
    claudeView = new WebContentsView({ webPreferences: { partition: 'persist:claude', preload: path.join(__dirname, 'claude-preload.js') } });   // own cookie jar, so the sign-in sticks
    claudeView.setBackgroundColor('#061029');            // navy, never a white flash
    const wc = claudeView.webContents;
    wc.setUserAgent(wc.getUserAgent().replace(/\s(Electron|neon-companion)\/\S+/g, ''));   // plain Chrome UA: some sign-in pages refuse Electron
    wc.setWindowOpenHandler(({ url }) => /^https:\/\/([\w-]+\.)?(claude\.ai|anthropic\.com|google\.com)\//.test(url) ? { action: 'allow' } : (shell.openExternal(url), { action: 'deny' }));
    wc.on('dom-ready', () => wc.insertCSS(claudeCss(), { cssOrigin: 'user' }).catch(() => {}));   // backup in case the preload's copy didn't take
    wc.loadURL('https://claude.ai');
  }
}
// ☰ BIG WINDOW setting (off by default = his Claude Code chat); saved, and applied at once if the window is open
let lastShot = null;
async function showClaudeFx(on) {
  const cur = webShown(), want = on && !spOn && !panelOn && st.claudeWeb;
  if (cur && !want) { const img = await cur.webContents.capturePage().catch(() => null);
    if (img && !img.isEmpty()) { lastShot = { url: img.toDataURL(), b: cur.getBounds() }; send('claude-shot', { ...lastShot, fx: 'out' }); } return showClaude(on); }
  if (!cur && want) { makeClaude(); const [w, h] = win.getContentSize(); send('claude-shot', { ...(lastShot || { b: { x: 1, y: CLAUDE_TOP, width: w - 2, height: h - CLAUDE_TOP - GRIP } }), fx: 'in' }); const n = ++frozeN; await new Promise(r => setTimeout(r, 160)); showClaude(on); return setTimeout(() => n === frozeN && send('claude-shot', null), 120); }
  showClaude(on);
}
function setBigWin(web) { if (web && gameMode() && !st.app) return setApp(true); st.claudeWeb = web; save(); send('settings', st); if (web) makeClaude(); showClaudeFx(st.app); }
// the small window's spot for his wallpaper box (screen-wide page coords), and his box inside that window
function homeFor(box, W) {
  const b = screen.getPrimaryDisplay().bounds, k = b.width / (W || b.width), bx = box.map(v => v * k);
  const x = Math.round(Math.max(b.x, Math.min(b.x + b.width - OW, b.x + (bx[0] + bx[2]) / 2 - OW / 2)));
  const y = Math.round(Math.max(b.y, Math.min(b.y + b.height - OH, b.y + bx[3] + 30 - OH)));   // 30 px under his feet so his shadow isn't clipped
  return { x, y, box: [bx[0] + b.x - x, bx[1] + b.y - y, bx[2] + b.x - x, bx[3] + b.y - y] };
}
// right-click him on the wallpaper = the chat. althook.exe catches it, with room around him, whichever app is active
const HIM_PAD = 30;
let wallW = 1920;
function tellHim(d) {
  const b = screen.getPrimaryDisplay().bounds, k = b.width / (wallW = d.W || b.width), on = d.box && !st.app && !st.noAvatar && !pin && !comp.copy;
  const p = (i, s) => screen.dipToScreenPoint({ x: Math.round(b.x + d.box[i] * k + s * HIM_PAD), y: Math.round(b.y + d.box[i + 1] * k + s * HIM_PAD) });
  hook?.stdin.write(on ? `him ${[p(0, -1), p(2, 1)].map(q => q.x + ' ' + q.y).join(' ')}\n` : 'him\n');
  hook?.stdin.write(d.box && d.toss && !st.noAvatar ? `toss ${[p(0, -1), p(2, 1)].map(q => q.x + ' ' + q.y).join(' ')} ${st.app ? 0 : win.getNativeWindowHandle().readInt32LE(0)}\n` : 'toss\n');
}
// the chat was asked for while he's being thrown about: he freezes in a block of ice, slides to a stop, and it opens there (walkman.js draws the ice, index.html from the moment it opens)
let wild = false, himBox = null, icing = null;
const openChat = async () => {
  if (icing) return; if (!wild || !himBox || st.app || st.noAvatar || pin || comp.engaged || comp.copy || withHolo()) return send('open'); wild = false;
  const ice = await new Promise(r => { icing = r; setTimeout(r, 350); for (const c of clients) c.write('event: ice\ndata: 1\n\n'); });   // no answer: it just opens
  if (ice) await new Promise(r => setTimeout(r, Math.max(0, ice.at + 860 - Date.now()))); icing = null; send('open', ice || undefined);
};
let coverBox = null;   // where the wallpaper shows the album cover, or null
function follow(d) {
  const b0 = screen.getPrimaryDisplay().bounds, now = Date.now();
  if (!(d.W >= b0.width * .9)) return;                    // a preview-sized page (allowing for display scaling quirks)
  if (!wallId || now - wallSeen > 5000) wallId = d.id;
  if (d.id !== wallId) return;
  wallSeen = now; coverBox = d.art ? d.art.map(v => v * b0.width / d.W) : null;
  if (d.ice && icing) setImmediate(icing, d.ice);   // where he'll stop is known: everything below puts the chat there
  if (d.box) himBox = d.box; wild = !!d.wild;
  const home = d.box && homeFor(d.box, d.W);
  if (home && !pin) { lastPos = [home.x, home.y]; lastBox = home.box; }   // remember his home window spot always, big window or not
  tellHim(d);
  if (st.noAvatar) return;                                // nobody to follow: the chat stays where you put it
  if (st.app) return send('wp-pose', { pose: d.pose, flip: d.flip });   // app mode: the window is yours to move, he lives inside it
  if (pin) return send('wp-box', { box: pin.box, pose: d.pose, flip: d.flip });   // dragged / locked: stay put, keep his live pose
  if (!home) return send('wp-box', { box: null });
  const { x, y } = home, [cx, cy] = win.getPosition();
  if (cx !== x || cy !== y) { win.setPosition(x, y); st.home = { pos: [x, y], box: lastBox }; clearTimeout(follow.t); follow.t = setTimeout(save, 1000); }   // not a sync write every 300 ms while he walks   // where he was: next boot starts there
  send('wp-box', { box: lastBox, pose: d.pose, flip: d.flip });
}
const clients = new Set(); let comp = { mood: 'idle', mouth: false };
// the one place that says where he is and whether he may move. away: not on the wallpaper. stay: he's there even without music. hold: no teleports by himself ('click': only when you click him)
// The chat always has him while it is open (comp.copy); st.vis.solo: the hologram runs without him
const withHolo = () => !!holoWin && !st.vis.solo && !st.noAvatar;
const stage = () => ({ away: st.noAvatar ? 'off' : withHolo() ? 'holo' : '', stay: !!holoWin && !withHolo(), hold: visMenu || !!fullWin || withHolo() ? true : holoWin ? 'click' : false });
// the cover on the wallpaper: the one Spotify itself is on, whatever the record is doing. null = Spotify isn't playing on this PC: the wallpaper takes the one Windows shows
// the cover of the song you hear. Spotify is ahead of the record, and already in the next song when you turn back over the end of one
const artUrl = () => { const n = lastNp, h = vinHeard()?.n; return !n?.local ? null : h && h.uri !== n.uri ? h.big || null : (n.playing || vin.rest) && n.big || null; };
const artCheck = () => { if (artUrl() === vin.art) { clearTimeout(vin.artT); vin.artT = null; } else vin.artT ||= setTimeout(() => { vin.artT = null; if (artUrl() !== vin.art) push(); }, 300); };   // with every word from the record, several times a second. Turned to and fro over the join: it waits until you stay
const push = extra => { vinSync(); const art = artUrl(); if (art !== vin.art) { vin.art = art; clearTimeout(vin.artN); vin.artN = setTimeout(nowPlaying, 3000); }   // a new cover: asked once more a few seconds later, as Spotify's servers can name the wrong song around a change
  const m = 'data: ' + JSON.stringify({ ...comp, cover: !!st.cover, vis: visWall(), eq: st.vis.eq && !/^(cover|relief)$/.test(visWall()), dust: st.vis.dust && st.vis.dustN, ...stage(), lyOn: !!st.lyrics, lyStyle: st.lyrics, lyBox: st.vis.lyBox, lyCol: st.vis.lyCol, lyGlow: st.vis.lyGlow, float: !!st.float, tag: !st.noTag, art: vin.art, turn: vin.real, ly: lyAt(), lyTurn: !!vin.blur, lock: !!st.clear, ...extra }) + '\n\n'; for (const c of clients) c.write(m); };
// ---- the music visualiser (vis.js, built from wallpaper/vis-src). st.vis = { id: the last one picked (null: none yet), on: it is on the wallpaper, lyBox: where the lyrics window is, eq: the wallpaper's EQ bars, dust: the specks flying round Cover Sculpture, dustN: how many (%),
// shape: the hologram's, solo: he waits on the wallpaper instead of standing by it, cover: the album cover was on until the visualiser took the wallpaper }. Full screen: vis.html. Hologram: holo.html
const visWall = () => st.vis.on ? st.vis.id : null, visCover = was => { const is = !!visWall(); if (is && !was && st.cover) { st.cover = false; st.vis.cover = true; } else if (was && !is && st.vis.cover) { st.cover = true; st.vis.cover = false; } else return; send('settings', st); };   // a visualiser starts without the cover; it can be switched on again over it
{ const v = st.vis || {}, gone = /^(cells|graffiti|witchcraft|spiral|heaven|cubetrace|city|galaxy|supernova|ridge|tunnel|ferro|burst|aurora|liquid|rain|rings)$/.test(v.id); st.vis = { id: null, eq: true, dust: true, dustN: 100, shape: 'globe', cover: false, solo: false, ...v, ...(gone && { id: null }) }; st.vis.on = !!st.vis.id && v.on !== false && v.wall !== false; delete st.vis.wall; if (st.vis.shape === 'knot') st.vis.shape = 'globe'; if (st.lyrics === true || /^(word|karaoke)$/.test(st.lyrics)) st.lyrics = 'road'; if (v.on === undefined && visWall() && st.cover) { st.cover = false; st.vis.cover = true; } }
let fullWin = null, holoWin = null, visMenu = false, awake = 0;   // any of the three open, or a visualiser on the wallpaper: he doesn't teleport (walkman.js)
const hears = wc => [win, fullWin, holoWin].some(w => w && !w.isDestroyed() && w.webContents === wc);   // pages that may measure the PC's sound
let hudSet = [null, 0];   // Rainmeter writes its file a moment after it was asked
const visNow = () => ({ ...st.vis, cover: !!st.cover, lyrics: st.lyrics || '', tag: !st.noTag, hud: Date.now() - hudSet[1] < 4000 ? hudSet[0] : hudOn(), holo: !!holoWin && (!holoWin.leaving || !!holoWin.again), avatar: !st.noAvatar, turn: vin.real });
const visTell = () => { const s = visNow(); for (const w of [win, fullWin, holoWin]) if (w && !w.isDestroyed()) w.webContents.send('vis', s); };
function visSet(a) {
  const was = !!visWall(), name = v => typeof v === 'string' && /^[a-z]{2,20}$/.test(v); if (name(a?.id)) st.vis.id = a.id; if (a?.full) a.on = true; if (name(a?.shape)) st.vis.shape = a.shape;
  if (typeof a?.on === 'boolean') { st.vis.on = a.on; if (a.on) st.vis.id ||= 'blackhole'; } if (typeof a?.eq === 'boolean') st.vis.eq = a.eq; if (typeof a?.dust === 'boolean') st.vis.dust = a.dust; if (a?.dustN >= 10 && a.dustN <= 200) st.vis.dustN = Math.round(a.dustN); if (typeof a?.tag === 'boolean') st.noTag = !a.tag; if (Array.isArray(a?.lyBox) && a.lyBox.length === 2 && a.lyBox.every(v => v >= 0 && v <= 1)) st.vis.lyBox = a.lyBox; if (/^(auto|#[0-9a-f]{6})$/i.test(a?.lyCol)) st.vis.lyCol = a.lyCol; if (typeof a?.lyGlow === 'boolean') st.vis.lyGlow = a.lyGlow;
  if (typeof a?.solo === 'boolean') { st.vis.solo = a.solo; if (holoWin) { send('holo', withHolo()); holoHim(); } }
  visCover(was); if (typeof a?.cover === 'boolean') { st.cover = a.cover; st.vis.cover = false; } if (typeof a?.hud === 'boolean' && hudOn() !== null && visNow().hud !== a.hud) hudFlip(a.hud);
  if (['', 'road', 'box'].includes(a?.lyrics)) { const had = !!st.lyrics; st.lyrics = a.lyrics; if (had !== !!st.lyrics) { ly.uri = ly.lines = null; push({ lyrics: null }); lyTick(); } }
  save(); push(); if (a?.full) visFull(); if (typeof a?.holo === 'boolean') holoSet(a.holo); visTell(); return visNow();
}
async function visFull() {
  if (fullWin) return fullWin.focus();
  const w = fullWin = new BrowserWindow({ ...screen.getDisplayMatching(win.getBounds()).bounds, title: 'Visualiser', frame: false, transparent: true, resizable: false, movable: false, hasShadow: false, show: false, webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  push(); w.on('closed', () => { fullWin = null; push(); if (awake) powerSaveBlocker.stop(awake); awake = 0; });
  // over the taskbar while you use it or him, but Alt+Tab still works. He (or the chat) always stays in front of it; the big window covers it like any app. Calling him from another app doesn't bring it along
  // Leaving steps back at once: a moment later it would land on top of the app you switched to
  let ours = false; const back = () => { if (w.isDestroyed()) return; if (w.isAlwaysOnTop()) w.setAlwaysOnTop(false); setTimeout(() => { ours &&= !!BrowserWindow.getFocusedWindow(); }, 200); };
  const front = () => { if (w.isDestroyed() || win.isDestroyed()) return; const me = w.isFocused(); if (me || ours && win.isFocused() && !st.app) { ours = true; w.setAlwaysOnTop(true, 'screen-saver'); } if (!st.app || !me) win.moveTop(); };
  for (const x of [w, win]) x.on('focus', front).on('blur', back); w.on('closed', () => { if (!win.isDestroyed()) win.off('focus', front).off('blur', back); });
  try { await w.loadFile('vis.html'); } catch { return w.isDestroyed() || w.destroy(); } if (w.isDestroyed()) return;
  send('chat-away'); w.show(); w.focus(); awake = powerSaveBlocker.start('prevent-display-sleep'); w.webContents.send('vis', visNow());
  w.webContents.executeJavaScript('start()', true).catch(() => {});   // true = counts as your click, which Chromium wants before it hands over the PC's sound
  setTimeout(() => { if (!w.isDestroyed() && !w.isFocused()) hook?.stdin.write(`front ${w.getNativeWindowHandle().readUInt32LE(0)}\n`); }, 300);
}
// he leaves the wallpaper (or the big window), comes up in the middle of the screen, puts the projector down; closing plays it backwards
const holoHim = () => { if (holoWin && !holoWin.isDestroyed()) holoWin.webContents.send('him', withHolo() && !comp.copy); };   // comp.copy: the chat has him
// The small Spotify (spmini.html): right-click the Spotify logo in the chat. A window of its own that pops out of the logo, as his window has no room for it; it moves and closes with the chat.
// box: the chat's [left, top, right, bottom] in its window; logo: the middle of the Spotify logo; low: he stands below the chat
const MINI_W = 332; let miniAt = null;
function miniPut() {   // above the chat, over its logo; no room there, or he stands there: beside the chat, level with the logo
  if (!spMini || spMini.isDestroyed() || !miniAt) return; const [wx, wy] = win.getPosition(), { box: b, logo, low, h } = miniAt, a = screen.getDisplayNearestPoint({ x: Math.round(wx + (b[0] + b[2]) / 2), y: Math.round(wy + (b[1] + b[3]) / 2) }).workArea;
  const in_ = (v, lo, n, size) => Math.round(Math.max(lo, Math.min(lo + size - n, v))), lx = wx + logo[0], ly = wy + logo[1], up = low && wy + b[1] - h >= a.y, right = wx + b[2] + MINI_W <= a.x + a.width;
  const x = in_(up ? wx + b[2] + 6 - MINI_W : right ? wx + b[2] : wx + b[0] - MINI_W, a.x, MINI_W, a.width), y = in_(up ? wy + b[1] - h : ly - 40, a.y, h, a.height);
  spMini.setBounds({ x, y, width: MINI_W, height: h }); const at = { side: up ? 'up' : right ? 'right' : 'left', x: Math.round(lx - x), y: Math.round(ly - y) }, k = JSON.stringify(at);
  if (spMini.isVisible() && k !== miniAt.told) { miniAt.told = k; spMini.webContents.send('mini-at', at); }   // where the logo is, seen from the small window: it grows out of there, and its pointer aims at it
}
function miniShut(back) {
  const w = spMini; if (!w) return; spMini = null; win.off('move', miniPut); send('spmini', false); if (w.isDestroyed()) return;
  if (back && w.isFocused() && chatOpen) win.focus(); w.webContents.send('mini-out'); setTimeout(() => w.isDestroyed() || w.destroy(), 170);   // its closing glitch first
}
function miniAct({ op, box, logo, low } = {}) {
  if (op === 'live') return void send('spmini-live'); if (op === 'close' || op === 'toggle' && spMini) return miniShut(true);
  if (![[box, 4], [logo, 2]].every(([l, n]) => Array.isArray(l) && l.length === n && l.every(Number.isFinite))) return; miniAt = { box, logo, low: !!low, told: spMini && miniAt?.told, h: Math.round(Math.max(200, Math.min(360, box[3] - box[1]))) + 12 };   // as tall as the chat and narrower, so never bigger than it; grows with it. 12: room for the glow
  if (op !== 'toggle') return miniPut(); if (st.app || gameMode()) return;
  const w = spMini = new BrowserWindow({ width: MINI_W, height: miniAt.h, show: false, transparent: true, frame: false, resizable: false, skipTaskbar: true, hasShadow: false, alwaysOnTop: true, backgroundColor: '#00000000', title: 'Spotify', webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  w.setAlwaysOnTop(true, 'screen-saver'); w.on('closed', () => { if (spMini === w) miniShut(); }); win.on('move', miniPut); miniPut(); send('spmini', true);
  w.loadFile('spmini.html', { query: { style: st.style || '' } }).then(() => { if (spMini === w) { miniPut(); w.showInactive(); miniPut(); } }, () => { if (spMini === w) miniShut(); });   // the keyboard stays in the chat until you click in here
}
// PC health in a window of its own (pc.html): any size, any screen, its own taskbar button. He goes back to the wallpaper and can be called for something else meanwhile
let pcWin = null;
const pcNow = () => pcWin && { top: pcWin.isAlwaysOnTop(), max: pcWin.isMaximized() };
function pcAct(a) {
  if (a === 'open') { if (pcWin) { if (pcWin.isMinimized()) pcWin.restore(); pcWin.show(); pcWin.focus(); } else pcPop(); return pcNow(); }
  if (!pcWin || a === 'state') return pcNow(); if (a === 'close') { pcWin.close(); return null; } if (a === 'min') pcWin.minimize(); if (a === 'max') pcWin.isMaximized() ? pcWin.unmaximize() : pcWin.maximize();
  if (a === 'top') { const on = !pcWin.isAlwaysOnTop(); pcWin.setAlwaysOnTop(on); st.pcWin = { ...st.pcWin, top: on }; save(); } return pcNow();
}
async function pcPop() {
  const a = screen.getDisplayMatching(win.getBounds()).workArea, o = st.pcWin?.box, on = o && screen.getAllDisplays().some(({ workArea: d }) => o.x + 80 < d.x + d.width && o.x + o.width - 80 > d.x && o.y >= d.y - 8 && o.y + 40 < d.y + d.height), W = Math.min(940, a.width), H = Math.min(660, a.height), icon = path.join(__dirname, 'icon.ico');
  const w = pcWin = new BrowserWindow({ ...(on ? o : { width: W, height: H, x: Math.round(a.x + (a.width - W) / 2), y: Math.round(a.y + (a.height - H) / 2) }), minWidth: 460, minHeight: 380, frame: false, show: false, title: 'PC health', backgroundColor: '#06122e', ...(fs.existsSync(icon) && { icon }), webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  w.setAlwaysOnTop(!!st.pcWin?.top); let t = 0; const note = () => { clearTimeout(t); t = setTimeout(() => { if (w.isDestroyed()) return; st.pcWin = { ...st.pcWin, box: w.getNormalBounds() }; save(); }, 500); }, tell = () => w.isDestroyed() || w.webContents.send('pc-win', pcNow());
  w.on('move', note); w.on('resize', note); w.on('maximize', tell); w.on('unmaximize', tell); w.on('closed', () => { clearTimeout(t); pcWin = null; health.stop(); send('pc-out', false); });
  send('pc-out', true); send('chat-away');
  try { await w.loadFile('pc.html'); } catch { return w.isDestroyed() || w.destroy(); } if (w.isDestroyed()) return; w.show(); w.focus();
}
let holoGrab = null;
function holoMouse(w) {   // where the mouse is, asked for directly: Windows can drop the hook Electron forwards it with, and then nothing on the hologram could be clicked
  let was = ''; const T = setInterval(() => { if (w.isDestroyed()) return clearInterval(T); const c = screen.getCursorScreenPoint(), b = w.getBounds();
    if (holoGrab) { const a = screen.getDisplayNearestPoint(c).workArea, [[x, y], c0] = holoGrab;   // its foot, with the buttons, stays on the screen
      w.setBounds({ x: Math.round(Math.max(a.x - 100, Math.min(a.x + a.width - b.width + 80, x + c.x - c0.x))), y: Math.round(Math.max(a.y - 200, Math.min(a.y + a.height - b.height, y + c.y - c0.y))), width: b.width, height: b.height }); return; }
    const k = c.x - b.x + ',' + (c.y - b.y); if (k !== was) { was = k; w.webContents.send('at', c.x - b.x, c.y - b.y); } }, 16); w.on('closed', () => { clearInterval(T); holoGrab = null; });
}
async function holoSet(on, menu) {                // menu: put away with its own ×, so its menu comes back
  if (!on) { const w = holoWin; if (!w) return; w.again = false; if (w.leaving) return; w.leaving = true; w.menu = !!menu; holoGrab = null; w.setIgnoreMouseEvents(true); visTell(); w.webContents.send('holo-out'); setTimeout(() => w.isDestroyed() || w.destroy(), 3500); return; }   // stuck page: gone anyway
  if (holoWin) { if (holoWin.leaving) holoWin.again = true; return; }   // still packing up: a new one as soon as it's gone
  const S = Math.max(2, Math.min(4, lastBox ? Math.round((lastBox[2] - lastBox[0]) / 48) : 2)), W = 400, H = 330 + 46 * S, a = screen.getPrimaryDisplay().workArea;
  const w = holoWin = new BrowserWindow({ x: Math.round(a.x + (a.width - W) / 2), y: Math.round(a.y + (a.height - H) / 2), width: W, height: H, frame: false, transparent: true, resizable: false, skipTaskbar: true, focusable: false, hasShadow: false, show: false, webPreferences: { preload: path.join(__dirname, 'preload.js'), backgroundThrottling: false } });
  w.setAlwaysOnTop(true, 'screen-saver'); w.setIgnoreMouseEvents(true);
  w.on('closed', () => { holoWin = null; push(); send('holo', false); if (w.again) holoSet(true); visTell(); if (w.menu && !w.again && !gameMode()) { win.focus(); send('vis-menu'); } });   // put away: back to where you picked it
  push(); send('chat-away'); send('holo', withHolo()); visTell();
  try { await w.loadFile('holo.html', { query: { s: String(S), k: st.vis.shape } }); } catch { return w.isDestroyed() || w.destroy(); } if (w.isDestroyed()) return;
  w.showInactive(); holoMouse(w); w.webContents.send('vis', visNow()); w.webContents.executeJavaScript(`start(${withHolo()})`, true).catch(() => {});
}
// off: he teleports out of the chat and the chat's window is all that moves from then on. On: he teleports in right under the chat, wherever it is; the wallpaper is told first that the chat has him, so he never shows up there as well
function avatarFlip() {
  st.noAvatar = !st.noAvatar;
  if (!st.noAvatar && (st.app || chatOpen)) { comp = { ...comp, copy: true };
    if (!st.app) { const [x0, y0] = win.getPosition(), a = screen.getDisplayMatching(win.getBounds()).workArea, x = Math.max(a.x, Math.min(a.x + a.width - OW, x0)), y = Math.max(a.y, Math.min(a.y + a.height - OH, y0)), dx = x - x0, dy = y - y0, [w, h] = lastBox ? [lastBox[2] - lastBox[0], lastBox[3] - lastBox[1]] : [96, 80];
      pin = { pos: [x, y], box: [OW - 34 - w - dx, OH - 24 - h - dy, OW - 34 - dx, OH - 24 - dy] }; if (st.lock) st.pin = pin; win.setBounds({ x, y, width: OW, height: OH }); send('seat', { box: pin.box, dx, dy }); send('pin', pinInfo()); } }
  save(); push(); send('settings', st); if (holoWin) send('holo', withHolo()); holoHim(); visTell();
}
// the clock and CPU / memory / GPU panel on the desktop is a Rainmeter skin (rainmeter/NeonHUD.ini). null: not on this PC
const RAIN = path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Rainmeter', 'Rainmeter.exe');
const hudOn = () => { try { const b = fs.readFileSync(path.join(process.env.APPDATA, 'Rainmeter', 'Rainmeter.ini')), s = /\[NeonHUD\]([^[]*)/i.exec(b[0] === 0xff ? b.toString('utf16le') : b.toString())?.[1]; return s && fs.existsSync(RAIN) ? /^Active=[1-9]/m.test(s) : null; } catch { return null; } };
const hudFlip = on => { hudSet = [on, Date.now()]; execFile(RAIN, on ? ['!ActivateConfig', 'NeonHUD', 'NeonHUD.ini'] : ['!DeactivateConfig', 'NeonHUD'], { windowsHide: true }, () => {}); };
// ---- lyrics on the wallpaper (off by default): words from lyrics.js, the clock from Spotify. Every look at the player (nowPlaying) sets the clock again
const ly = { uri: null, lines: null, pos: 0, at: 0, playing: false }; let lyT = 0;
const lyAt = () => { if (!st.lyrics || !ly.lines || !(ly.playing || vin.rest)) return null; const h = vin.run && npHeard(); if (h && h.uri !== ly.uri && !vin.blur) return null; return Math.round(h ? h.pos : ly.pos + Date.now() - ly.at); };   // ms into the song, or null = show nothing
function lyNote(at) {
  if (vin.held || vin.going) return; const n = npHeard(); if (!st.lyrics || !n) return; Object.assign(ly, { pos: n.pos, at, playing: n.playing });
  if (n.uri === ly.uri) return; const uri = ly.uri = n.uri; ly.lines = null; push({ lyrics: null });
  require('./lyrics').find(n).then(l => { if (ly.uri === uri) { ly.lines = l; push({ lyrics: l }); } }, () => setTimeout(() => { if (ly.uri === uri) ly.uri = null; }, 30e3));   // site unreachable: again in 30 s
}
async function lyTick() {   // only while it's switched on and a wallpaper is listening
  clearTimeout(lyT); if (!st.lyrics || !clients.size) return;
  const n = await nowPlaying(); if (!n && Date.now() - ly.at > 20e3) ly.playing = false;
  clearTimeout(lyT); lyT = setTimeout(lyTick, n?.playing ? Math.min(5000, Math.max(800, n.dur - n.pos + 400)) : 30e3);
}
function startBridge() {
  http.createServer((req, res) => {
    // Only this PC may talk to the bridge: browsers always send Origin, so web pages are refused.
    // The wallpaper (Wallpaper Engine: a file:// page, frame-rust: https://frame.localhost) gets the wallpaper endpoints; the tool endpoints are Node-only (no Origin).
    // Host check stops DNS rebinding. shortcut: a sandboxed iframe also sends Origin "null"; add a token if that matters.
    const o = req.headers.origin, local = /^(127\.0\.0\.1|localhost):8766$/.test(req.headers.host || '');
    const wall = o === undefined || o === 'null' || /^file:/.test(o) || o === 'https://frame.localhost', tool = o === undefined;
    if (!local || !wall || (!tool && !['/events', '/box', '/song', '/beat', '/track', '/vis'].includes(req.url))) {
      console.log('[bridge] refused', req.method, req.url, o, req.headers.host); res.writeHead(403); return res.end();
    }
    if (o) res.setHeader('Access-Control-Allow-Origin', o);
    if (req.url === '/events') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
      clients.add(res); req.on('close', () => clients.delete(res));
      if (introLines && !st.noAvatar) { introLines.forEach((l, i) => setTimeout(() => push({ quip: l }), 6500 + i * 5000)); introLines = null; }
      lyTick(); return push({ quips: quipPool, tips: chillTips, style: st.style, lyrics: ly.lines });
    }
    if (req.url === '/song' && req.method === 'POST') {           // new song on the wallpaper: maybe a line about it
      let body = ''; req.on('data', d => { if (body.length < 2000) body += d; });
      return req.on('end', () => { res.end(); try { songQuip(JSON.parse(body)); } catch {} });
    }
    if (req.url === '/approve' && req.method === 'POST') {
      let body = ''; req.on('data', d => { if (body.length < 200000) body += d; });
      return req.on('end', () => { try { approve(JSON.parse(body), res); } catch { res.end('deny'); } });
    }
    if (req.url === '/model' && req.method === 'POST') {          // set_model tool (approve-mcp.js): he switched model on request
      let body = ''; req.on('data', d => { if (body.length < 1000) body += d; });
      return req.on('end', () => { try { const { model: m, tab } = JSON.parse(body), t = tabs.get(+tab); if (!MODELS[m]) throw 0; if (t && +tab !== tabNow) t.model = m; else setSetting('model', m); res.end('ok'); } catch { res.end('bad'); } });
    }
    if (req.url === '/bang' && req.method === 'POST') { req.resume(); res.end(); if (!st.app) { win.showInactive(); send('bang'); } return; }   // Node-only: work done outside him is finished, he pops up with his '!'
    if (req.url === '/screenshot' && req.method === 'POST') {     // screenshot tool (approve-mcp.js): JPEG, max 1600 px wide
      req.resume();
      return capture().then(img => res.end((img.getSize().width > 1600 ? img.resize({ width: 1600 }) : img).toJPEG(80).toString('base64')))
        .catch(() => res.end(''));
    }
    if (req.url === '/claude-shot' && req.method === 'POST') {    // dev: a picture of just the claude.ai panel (my screenshot hides the whole window). Local, Node-only
      req.resume(); const v = webShown() || claudeView; if (!v) return res.end('');   // the panel on show (Spotify or claude.ai)
      return v.webContents.capturePage().then(img => res.end(img.isEmpty() ? '' : img.toPNG().toString('base64'))).catch(() => res.end(''));
    }
    if (req.url === '/vis' && req.method === 'POST') {            // ◂ ▸ and Full screen on the wallpaper: another scene, or this one over the whole screen, only while one is running there. Or the lyrics window was dragged somewhere
      let body = ''; req.on('data', d => { if (body.length < 200) body += d; });
      return req.on('end', () => { res.end(); try { const { id, ly: at, full, spin, bar, play, song } = JSON.parse(body); if (spin !== undefined) vinHand(spin); else if (bar !== undefined) vinBar(bar); else if (song) vinSong(String(song)); else if (typeof play === 'boolean') vinPlay(play); else if (at) visSet({ lyBox: at }); else if (visWall()) visSet(full === true ? { full } : { id }); } catch {} });
    }
    if (req.url === '/track' && req.method === 'POST') { req.resume(); res.end(); if (vin.run && !st.lyrics) setTimeout(nowPlaying, 500); clearTimeout(lyT); lyT = setTimeout(lyTick, 500); return; }   // song changed, paused or resumed: Spotify's servers need a moment to know
    if (req.url === '/beat' && req.method === 'POST') { req.resume(); res.end(); if (st.app) send('beat'); return; }   // music beat from the wallpaper   // music beat from the wallpaper
    if (req.url === '/box' && req.method === 'POST') {
      let body = ''; req.on('data', d => { if (body.length < 4096) body += d; });
      return req.on('end', () => { try { follow(JSON.parse(body)); } catch {} res.end(); });
    }
    res.writeHead(404); res.end();
  }).on('error', e => console.log('[bridge]', e.message)).listen(8766, '127.0.0.1');
  setInterval(push, 1000);                               // heartbeat: the wallpaper treats 4 s of silence as "companion gone"
}

// app-launch cameo lines (althook.cs keys): [cyberpunk, neutral]
const CAMEO = {
  cyberpunk: ['Good luck in Night City, samurai.', 'Good luck in Night City.'],
  dmc5: ['Jackpot. Go get that SSS, samurai.', 'Go get that SSS rank.'],
  discord: ['Jackin\' into the group chat, yeah?', 'Catching up with the group chat?'],
  steam: ['Steam\'s up. Pick your gig, merc.', 'Steam\'s open. What are we playing?'],
  fl: ['FL\'s booted. Cook somethin\' preem.', 'FL Studio\'s up. Go cook something good.'],
};
const cameoSeen = new Set();   // apps he has already greeted since the companion started (relaunching an app stays quiet)
// desktop in front? Only then are clicks on the wallpaper character caught (otherwise an app window covers him)
// lines come from tools/althook.exe (startHook)
function onForeground(l) {
  const [tag, pid, cls, hwnd] = l.split(' ');
  if (st.clear && /^(DESK|HAND|WHEEL)$/.test(tag)) return;   // see-through apps: the wallpaper is only to look at
  if (tag === 'DESK') return deskClick(+pid, +cls, +hwnd);
  if (tag === 'HIM') { if (st.app || st.noAvatar) return; win.show(); win.focus(); win.webContents.focus(); openChat(); if (!win.isFocused()) hook?.stdin.write(`front ${win.getNativeWindowHandle().readUInt32LE(0)}\n`); return; }
  if (tag === 'HAND') { const b = screen.getPrimaryDisplay().bounds, p = screen.screenToDipPoint({ x: +cls, y: +hwnd }), k = wallW / b.width; for (const c of clients) c.write(`event: hand\ndata: ${pid} ${Math.round((p.x - b.x) * k)} ${Math.round((p.y - b.y) * k)}\n\n`); return; }   // he's being dragged
  if (tag === 'WHEEL') { if (visWall()) for (const c of clients) c.write(`event: zoom\ndata: ${-pid || 0}\n\n`); return; }   // up = closer
  if (tag === 'SKIP') return vinKey(pid === '1');   // the keyboard talks to Spotify directly
  if (tag === 'KEY') return VOICE && send('ptt', pid === '1');   // push-to-talk: hold Right Alt (AltGr) anywhere
  if (tag === 'FULL') { if (+pid !== process.pid) { busy.full = cls === '1'; if (busy.full) busy.fullPid = pid; gameCheck(); } return; }   // our own full-screen overlay doesn't count
  // a known app/game just came up: he pops up over it, waves, says his line. Never focus: the app keeps the keyboard
  if (tag === 'GAME') { const c = CAMEO[pid]; if (c && !st.app && !st.noAvatar && !holoWin && !cameoSeen.has(pid)) { cameoSeen.add(pid); win.showInactive(); send('cameo', c[st.style === 'cyberpunk' ? 0 : 1]); } return; }   // only the app's first launch this session
  if (!cls || +pid === process.pid || /^Shell_(Secondary)?TrayWnd$/.test(cls)) return;   // our own window / taskbar: keep the mode
  const desk = /^(Progman|WorkerW)$/.test(cls); send('mode', desk ? 'desk' : 'app');
  if (!/^(ForegroundStaging|XamlExplorerHostIslandWindow|MultitaskingViewFrame|Windows\.UI\.Core\.CoreWindow)$/.test(cls)) { clearTimeout(deskT); const set = () => { lastApp = +hwnd || 0; lastPid = pid; }; desk ? deskT = setTimeout(() => win.isFocused() || set(), 1500) : set(); }   // a real app, not Alt+Tab, Start or search. The desktop counts only if you stay on it: clicking him on the wallpaper passes through it
}
// ---- Closing the chat hands the keyboard straight back to the app you came from. His overlay stays up (invisible), so Windows would leave the keys with it.
// tools/focus-back.ps1 starts when the chat gets the keyboard and waits, because PowerShell takes about half a second to start
let lastApp = 0, lastPid = '', deskT = 0, back = null, handing = false;
function warmBack() {
  if (back) return;
  const b = back = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'tools', 'focus-back.ps1')], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] });
  const gone = () => { if (back === b) { back = null; handing = false; } }; b.on('error', gone); b.on('exit', gone); b.stdin.on('error', () => {});
  b.stdout.on('data', d => { handing = false; focusLog('answer ' + String(d).trim()); });
}
const focusLog = s => fs.appendFile(path.join(app.getPath('userData'), 'focus.log'), new Date().toISOString().slice(11, 23) + ' ' + s + '\n', () => {});   // window numbers only, no titles
const coolBack = () => { back?.stdin.end(); back = null; };
function focusBack() {                                     // never win.blur(): it picks the next window down, which can be the taskbar
  focusLog(`close focused=${win.isFocused()} last=${lastApp} pid=${lastPid} warm=${!!back} big=${!!st.app}`); if (!win.isFocused()) return;   // you're already in another app
  warmBack(); handing = true; back.stdin.write(`${lastApp} ${+(lastPid === busy.fullPid)}\n`);   // 0 = nothing noted yet: the script takes the top app window
}

// ---- Spotify now-playing strip: Web API with the login the spotify MCP saved (~/.spotify-mcp/.cache-neon) ----
const SP_CACHE = path.join(os.homedir(), '.spotify-mcp', '.cache-neon');
async function spToken() {
  const t = JSON.parse(fs.readFileSync(SP_CACHE, 'utf8'));
  if (t.expires_at - 60 > Date.now() / 1000) return t.access_token;
  const env = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.claude.json'), 'utf8')).mcpServers.spotify.env;
  const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST',
    headers: { Authorization: 'Basic ' + Buffer.from(env.SPOTIFY_CLIENT_ID + ':' + env.SPOTIFY_CLIENT_SECRET).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: t.refresh_token }) });
  const n = await r.json(); if (!n.access_token) throw new Error('spotify refresh failed');
  Object.assign(t, n, { expires_at: Math.floor(Date.now() / 1000) + n.expires_in });   // same file the MCP uses, so both stay logged in
  fs.writeFileSync(SP_CACHE + '.tmp', JSON.stringify(t), { flush: true }); fs.renameSync(SP_CACHE + '.tmp', SP_CACHE);   // atomic + flushed to disk: a hard crash mid-write zeroed the login once (2026-12-19)
  return t.access_token;
}
const spApi = async (method, p, own) => !own && p === '/me/player/pause' && vinHalt() ? new Response(null, { status: 204 }) : fetch('https://api.spotify.com/v1' + p, { method, signal: AbortSignal.timeout(10e3), headers: { Authorization: 'Bearer ' + await spToken() } });
let lastNp = null;
let npAsk = 0;
async function nowPlaying() {
  npAsk = Date.now();
  try {
    const t0 = Date.now(), was = lastNp;
    const r = await spApi('GET', '/me/player?additional_types=track,episode');   // not /currently-playing: this one also has shuffle_state
    const at = (t0 + Date.now()) / 2, d = r.status === 200 ? await r.json() : null, it = d && d.item;
    lastNp = it ? { title: it.name, artist: it.artists?.map(a => a.name).join(', ') || it.show?.name || '', art: (it.album || it).images?.at(-1)?.url, big: (it.album || it).images?.[0]?.url,
      playing: d.is_playing, pos: d.progress_ms, dur: it.duration_ms, shuffle: !!d.shuffle_state, smart: !!(d.shuffle_state && d.smart_shuffle), repeat: d.repeat_state, uri: it.uri, vol: d.device?.volume_percent,
      ctx: ctxUri(d.context), album: it.album?.name, albumId: it.album?.id, artistId: it.artists?.[0]?.id, artistName: it.artists?.[0]?.name, arts: it.artists?.filter(a => a.id).map(a => ({ id: a.id, name: a.name })),
      local: d.device?.type === 'Computer' && d.device.name?.toLowerCase() === os.hostname().toLowerCase() } : null;
    if (lastNp?.playing && lastNp.ctx) stamp(lastNp.ctx);
    if (lastNp) lastNp.at = at; if (lastNp?.local && !vin.rest && !vin.going && at - (vin.landT || 0) > 1500 && (lastNp.playing || !vin.seamed)) vin.nd?.song(lastNp, at - (vin.flowT || 0) > 1500, vinMixOn()); if (lastNp?.playing) { if (!vin.rest) vin.seamed = false; } else if (lastNp && !vin.rest) vinSeam(lastNp); if (artUrl() !== vin.art) push(); if (was && lastNp && was.uri !== lastNp.uri) vin.prev = at - vin.skip < 6000 ? null : was; if (vin.vol !== null && lastNp && lastNp.vol >= 5 && lastNp.vol !== vin.volOf && lastNp.local) vinVolNew(lastNp.vol); lyNote(at); vinMix(); const h = npHeard(); if (h) { if (vin.heard && vin.heard !== h.uri && !vin.held && !vin.going && (vin.rate !== 1 || vin.touch)) { vinRate(1); h.rate = h.real = 1; } vin.heard = h.uri; } send('np', h); return lastNp;
  } catch { send('np', null); return null; }
}
// ---- Recents: when each album / playlist / artist was last played, for Your Library's order. Spotify only hands out the last 50 songs, so what's seen is kept here
const RECENTS = path.join(app.getPath('userData'), 'sp-recents.json'); let recents = null;
const ctxUri = c => { const u = c?.uri?.split('?')[0].replace(/^spotify:user:[^:]+:(?=playlist:)/, '');   // smart shuffle adds ?sessionId=...&mode=enhanced to the same playlist
  return !u ? null : /:collection$/.test(u) ? 'liked' : /^spotify:list:popular-release\S*artist_\w+$/.test(u) ? 'spotify:artist:' + u.split('artist_')[1] : /^spotify:(album|playlist|artist|show):\w+$/.test(u) ? u : null; };
// The Spotify app on this PC keeps its own last 500 plays (days, not the Web API's 50 songs). Read only; protobuf: 1 = play { 2 = context, 4 = time { 1 = seconds } }
function appHistory() {
  const base = [path.join(process.env.APPDATA || '', 'Spotify', 'Users')]; try { const P = path.join(process.env.LOCALAPPDATA, 'Packages'); for (const d of fs.readdirSync(P)) if (d.startsWith('SpotifyAB.')) base.push(path.join(P, d, 'LocalState', 'Spotify', 'Users')); } catch {}
  const files = base.flatMap(b => { try { return fs.readdirSync(b).map(u => path.join(b, u, 'list_player_play_history')).filter(f => fs.existsSync(f)); } catch { return []; } });
  const num = (b, i) => { let r = 0, s = 1, x; do { x = b[i++]; if (x === undefined) throw 0; r += (x & 127) * s; s *= 128; } while (x & 128); return [r, i]; };
  const fields = b => { const o = {}; for (let i = 0, t, l; i < b.length;) { [t, i] = num(b, i); const w = t & 7, n = Math.floor(t / 8); if (w === 0) [l, i] = num(b, i); else if (w === 2) { [t, i] = num(b, i); l = b.subarray(i, i += t); } else if (w === 5) i += 4; else if (w === 1) i += 8; else throw 0; if (w === 0 || w === 2) (o[n] ||= []).push(l); } return o; };
  const out = {}; for (const f of files) try { for (const p of fields(fs.readFileSync(f))[1] || []) { const x = fields(p), u = ctxUri({ uri: x[2]?.toString() }), at = x[4] ? fields(x[4][0])[1]?.[0] * 1000 : 0; if (u && at > 1e12 && at <= Date.now() + 6e4) out[u] = Math.max(out[u] || 0, at); } } catch {}   // another format one day: just skip it
  return out;
}
const recentsMap = () => { if (!recents) { let r = {}; try { r = JSON.parse(fs.readFileSync(RECENTS, 'utf8')); } catch {} recents = {}; for (const [k, t] of Object.entries(r)) { const u = k === 'liked' ? k : ctxUri({ uri: k }); if (u) recents[u] = Math.max(recents[u] || 0, t); } } return recents; };
function stamp(uri, at = Date.now()) {
  const m = recentsMap(), was = m[uri] || 0; if (at <= was) return;
  m[uri] = at; stamp.disk ||= {}; if (at - (stamp.disk[uri] || 0) < 60e3) return; stamp.disk[uri] = at;   // one listen writes the file once a minute, not every 4 s
  clearTimeout(stamp.t); stamp.t = setTimeout(() => { recents = Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 1000));
    fs.writeFile(RECENTS + '.tmp', JSON.stringify(recents), e => e || fs.rename(RECENTS + '.tmp', RECENTS, () => {})); }, 1000);
}
async function spRecents() {
  const linked = spScope().includes('user-read-recently-played'); for (const [u, t] of Object.entries(appHistory())) stamp(u, t);
  if (linked) { const r = await spCall({ p: '/me/player/recently-played?limit=50' }).catch(() => null);
    for (const x of r?.json?.items || []) { const u = ctxUri(x.context); if (u) stamp(u, Date.parse(x.played_at)); } }
  return { at: recentsMap(), linked, top: spScope().includes('user-top-read') };
}
// Made-for-you playlists. The Web API won't list them, so: the daylist (same address for everyone), any you've played, and any added by hand to sp-mixes.json
const DAYLIST = '37i9dQZF1EP6YuccBxUcC1';
function spMixes() { let own = []; try { own = JSON.parse(fs.readFileSync(path.join(app.getPath('userData'), 'sp-mixes.json'), 'utf8')); } catch {}
  return [...new Set([DAYLIST, ...own, ...Object.keys(recentsMap()).map(u => u.split(':')[2])])].filter(id => /^37i9dQ\w{16}$/.test(id)); }
// Spotify updates (sp-watch.js): the installed version (Store app, read from the registry), what the Web API allows today, and Spotify's own news
const spVersion = () => new Promise(r => execFile('reg', ['query', 'HKCU\\Software\\Classes\\Local Settings\\Software\\Microsoft\\Windows\\CurrentVersion\\AppModel\\Repository\\Packages', '/f', 'SpotifyAB.SpotifyMusic', '/k'], { windowsHide: true, timeout: 5000 }, (e, o = '') => r(/SpotifyMusic_([\d.]+)_/.exec(o)?.[1] || '')));
let watcher = null; const spWatch = () => watcher ||= require('./sp-watch').create({ file: path.join(app.getPath('userData'), 'sp-watch.json'), api: p => spCall({ p }), fetch, version: spVersion });
// ---- Re-link: one trip through Spotify's own consent page for the permissions the first login didn't ask for (play history, followed artists, saving songs)
const spScope = () => { try { return JSON.parse(fs.readFileSync(SP_CACHE, 'utf8')).scope || ''; } catch { return ''; } };
let linking = null;
function spLink() {
  linking?.close(); let env; try { env = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.claude.json'), 'utf8')).mcpServers.spotify.env; } catch { return { error: 'Spotify isn\'t set up yet (see docs/companion.md)' }; }
  const back = new URL(env.SPOTIFY_REDIRECT_URI || 'http://127.0.0.1:8888/callback'), state = require('crypto').randomBytes(16).toString('hex');
  const scope = [...new Set([...spScope().split(' ').filter(Boolean), 'user-read-recently-played', 'user-follow-read', 'user-library-read', 'user-library-modify', 'user-follow-modify', 'user-top-read'])].join(' ');
  return new Promise(res => {
    const srv = linking = http.createServer(async (q, a) => {
      const u = new URL(q.url, back); if (u.pathname !== back.pathname || u.searchParams.get('state') !== state) { a.writeHead(404); return a.end(); }
      let ok = false;
      try { const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { Authorization: 'Basic ' + Buffer.from(env.SPOTIFY_CLIENT_ID + ':' + env.SPOTIFY_CLIENT_SECRET).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ grant_type: 'authorization_code', code: u.searchParams.get('code') || '', redirect_uri: back.href }) });
        const n = await r.json(); if (n.access_token && n.refresh_token) { fs.writeFileSync(SP_CACHE + '.tmp', JSON.stringify({ ...n, scope: n.scope || scope, expires_at: Math.floor(Date.now() / 1000) + n.expires_in }), { flush: true }); fs.renameSync(SP_CACHE + '.tmp', SP_CACHE); ok = true; } } catch {}   // the old login stays unless a whole new one arrived
      a.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', Connection: 'close' }); a.end(`<body style="background:#061029;color:#e8fbff;font:20px system-ui;display:grid;place-items:center;height:90vh">${ok ? 'Spotify linked. You can close this tab.' : 'Spotify wasn\'t linked. Your old login still works.'}</body>`);
      srv.close(); send('sp-linked', ok); if (ok && st.app) win.focus();
    });
    srv.on('close', () => { clearTimeout(t); if (linking === srv) linking = null; });
    srv.on('error', e => { linking = null; res({ error: e.code === 'EADDRINUSE' ? 'Port ' + back.port + ' is busy. Try again in a moment.' : e.message }); });
    const t = setTimeout(() => srv.close(), 5 * 60e3);
    srv.listen(+back.port || 80, back.hostname, () => { shell.openExternal('https://accounts.spotify.com/authorize?' + new URLSearchParams({ client_id: env.SPOTIFY_CLIENT_ID, response_type: 'code', redirect_uri: back.href, scope, state })); res({ ok: true }); });
  });
}
// Name and cover of something the Web API won't show apps (Daily Mix and other made-for-you lists): Spotify's public embed info
async function spOembed(uri) {
  const m = /^spotify:(playlist|album|artist):(\w+)$/.exec(uri); if (!m) return null;
  const r = await fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/${m[1]}/${m[2]}`, { signal: AbortSignal.timeout(8000) }), j = r.ok ? await r.json() : null;
  return j && { name: j.title, art: j.thumbnail_url };
}
// The sleep timer turns Spotify down in the Windows mixer (tools/spfade.exe): smooth, and no Web API lag
async function built(name, refs = []) {        // tools/<name>.cs -> .exe, again only when the source is newer
  const exe = path.join(__dirname, 'tools', name + '.exe'), src = path.join(__dirname, 'tools', name + '.cs'), mt = f => { try { return fs.statSync(f).mtimeMs; } catch { return 0; } };
  if (Math.max(mt(src), ...refs.filter(r => r.endsWith('.cs')).map(mt)) > mt(exe)) await new Promise(r => execFile(path.join(process.env.WINDIR || 'C:\\Windows', 'Microsoft.NET', 'Framework64', 'v4.0.30319', 'csc.exe'), ['-nologo', '-target:winexe', '-out:' + exe, ...refs, src], { windowsHide: true, timeout: 60e3 }, r));   // -out before any source, or csc refuses
  return mt(exe) ? exe : null;
}
// "See-through apps" (☰, off by default): every app window at st.clearAt % (45), so the wallpaper shows (tools/clear.exe). The wallpaper keeps moving behind maximised windows (tools/we-run.ps1; st.weMax = Wallpaper Engine's own setting, put back afterwards) and ignores the mouse (push `lock`). Closing its stdin puts them all back, also when the companion goes away
const clr = { run: null, busy: false };
const clearAt = v => { st.clearAt = Math.max(15, Math.min(100, Math.round(v))); clr.run?.stdin.write(st.clearAt + '\n'); clearTimeout(clr.saveT); clr.saveT = setTimeout(save, 500); return st.clearAt; };
function weSync() {   // a moment later: flipped back at once = nothing to do
  clearTimeout(clr.weT); clr.weT = setTimeout(() => { if (clr.we) return weSync(); const on = !!st.clear, to = on ? 'run' : st.weMax; if (!to) return; clr.we = true;
    execFile('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'tools', 'we-run.ps1'), to], { windowsHide: true, timeout: 30e3 }, (e, o) => {
      clr.we = false; const was = String(o || '').trim(); if (!e && was) { if (on) st.weMax ||= was; else delete st.weMax; save(); }
      if (!!st.clear !== on) weSync(); });
  }, 700);
}
async function clearSync() {
  if (!st.clear || quitting) { clr.run?.stdin.end(); clr.run = null; return; } if (clr.run || clr.busy) return; clr.busy = true;
  try { const exe = await built('clear'); if (!exe || !st.clear || quitting) return; const t = Date.now(), f = clr.run = spawn(exe, [String(st.clearAt || 45), String(process.pid)], { windowsHide: true, stdio: ['pipe', 'ignore', 'ignore'] }); f.on('error', () => {}); f.stdin.on('error', () => {});
    f.on('exit', () => { if (clr.run !== f) return; clr.run = null; setTimeout(clearSync, Date.now() - t > 5000 ? 500 : 30e3); }); } finally { clr.busy = false; }
}
// "Vinyl sound" (☰, off by default): while Cover Sculpture is on, Spotify plays through the record (tools/vinyl.exe), so turning it with the mouse speeds the song up, slows it down or runs it backwards.
// It plays a few seconds behind Spotify (vin.lag), so a song picked by hand has to skip what is still buffered; one that simply ended must not
const vin = { run: null, at: 0, lag: 0, busy: false, skip: 0, song: 0, mix: false, rate: 1, rateAt: 0, real: 1, rest: false, vol: null, volAt: 0 }, vinSay = s => { if (/^(play|pause|rest|lift|skip|mix)/.test(s)) vin.flowT = Date.now(); if (/^(play|pause)$/.test(s)) vin.halted = s === 'pause'; if (s === 'lift' || s === 'skip') vin.nd?.cut(); vin.run?.stdin.write(s + '\n'); };
// ---- the sound stage (stage.js, tools/stage.cs): st.stage = { on, out: auto | phones | speakers, id: what it was set from ('own': changed since), p: the settings that differ from the start, mine: [{ name, p }] }
// It sits in the record's sound. With Vinyl sound off, the same program runs without a record ("plain")
const STG = require('./stage-sets'), stg = { run: null, busy: false, at: 0, phones: null, levels: false }; st.stage = { on: false, out: 'auto', id: 'flat', mine: [], ...st.stage, p: STG.clean(st.stage?.p) };
const vinExe = () => stg.exe ||= built('vinyl', ['-optimize+', path.join(__dirname, 'tools', 'stage.cs')]).finally(() => { stg.exe = null; }), vinWant = () => !!st.vinyl && visWall() === 'relief' && !quitting, stgPipe = () => vin.run || stg.run;
const stgSay = () => stgPipe()?.stdin.write(`stage on=${st.stage.on ? 1 : 0} ${STG.line(st.stage.p, st.stage.out === 'auto' ? stg.phones === false ? 'speakers' : 'phones' : st.stage.out)}\nlevels ${stg.levels ? 'on' : 'off'}\n`);
const stgNow = () => ({ ...st.stage, phones: stg.phones, live: !!stgPipe(), record: !!vin.run, local: lastNp ? !!lastNp.local : undefined }), stgTell = () => send('stage', stgNow());
const stgHear = ([what, ...v]) => { if (what === 'lv') { if (stg.levels) send('stage-lv', v.map(Number)); } else if (what === 'phones') { const p = v[0] === '1'; if (p !== stg.phones) { stg.phones = p; stgSay(); stgTell(); } } };
async function stgSync() {
  const want = st.stage.on && !vinWant() && !vin.run && !vin.busy && !quitting; if (!want) { if (stg.run) { stg.run.stdin.end(); stg.run = null; stgTell(); } return; }
  if (stg.run || stg.busy || Date.now() - stg.at < 5000) return; stg.busy = true; stg.at = Date.now();
  try { const exe = await vinExe(); if (!exe || !st.stage.on || vinWant() || quitting) return; const f = stg.run = spawn(exe, ['run', 'Spotify', 'plain'], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }); f.on('error', () => {}); f.stdin.on('error', () => {}); f.on('exit', () => { if (stg.run === f) { stg.run = null; stgTell(); setTimeout(stgSync, 5000); } });
    let rest = ''; f.stdout.on('data', d => { const L = (rest + d).split(/\r?\n/); rest = L.pop(); if (stg.run === f) for (const l of L) stgHear(l.split(' ')); }); stgSay(); stgTell(); } finally { stg.busy = false; }
}
function stgSet(a) {
  const g = st.stage, was = g.on, name = v => String(v).trim().slice(0, 24); if (typeof a?.levels === 'boolean') stg.levels = a.levels; if (['auto', 'phones', 'speakers'].includes(a?.out)) g.out = a.out; if (typeof a?.on === 'boolean') g.on = a.on;
  if (a?.p && typeof a.p === 'object') { g.p = STG.clean(a.p); g.id = 'own'; }
  if (typeof a?.id === 'string') { const m = a.id.startsWith('my:') && g.mine.find(x => x.name === a.id.slice(3)), p = m ? m.p : Object.hasOwn(STG.SETS, a.id) && STG.SETS[a.id][1]; if (p) { g.id = a.id; g.p = STG.clean(p); } }
  if (a?.save && name(a.save)) { const n = name(a.save); g.mine = [...g.mine.filter(x => x.name !== n), { name: n, p: g.p }].slice(-30); g.id = 'my:' + n; } if (a?.del) { g.mine = g.mine.filter(x => x.name !== a.del); if (g.id === 'my:' + a.del) g.id = 'own'; }
  if (was !== g.on) vinMixSay(); clearTimeout(stg.saveT); stg.saveT = setTimeout(save, 700); stgSay(); stgSync(); return stgNow();
}
async function vinSync() {
  setTimeout(stgSync, 0); if (stg.run && vinWant()) stgSync();   // the record needs the sound for itself
  const want = vinWant();
  if (!want) { vinWake(); if (vin.run) { const r = vin.run; vinVolBack().finally(() => r.stdin.end()); vin.run = null; vin.lag = 0; } else if (st.vinVol != null && !vin.busy && !quitting && lastNp?.local) vinVolBack(); return; }
  if (vin.run || vin.busy || Date.now() - vin.at < 15e3) return; vin.busy = true; vin.at = Date.now();
  try { const exe = await vinExe(); if (!lastNp) await nowPlaying(); if (!exe || !st.vinyl || visWall() !== 'relief' || quitting) return; const f = vin.run = spawn(exe, ['run', 'Spotify', ...((vin.mix = vinMixed()) ? ['mix'] : [])], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }); f.on('error', () => {}); f.stdin.on('error', () => {}); vin.nd = require('./needle')(); vin.held = vin.going = vin.seamed = false; vin.m0 = vin.goN = vin.joined = null;
    stgSay(); if (vin.rate !== 1) vinSay('base ' + vin.rate); if (vin.vol == null && st.vinVol != null) vin.vol = st.vinVol; if (vin.vol != null) { if (vin.mix) vinVolBack(); else vinVol(vin.vol); } f.on('exit', () => { if (vin.run === f) { vin.run = null; vin.lag = 0; vinOff(); vin.held = vin.busyRest = false; vinWake(); vinTurn(); } });
    let rest = ''; f.stdout.on('data', d => { if (vin.run !== f) return; const L = (rest + d).split(/\r?\n/); rest = L.pop(); for (const l of L) vinHear(l.split(' ')); }); nowPlaying(); } finally { vin.busy = false; }
}
// Volume: Spotify's own would be heard only once the record gets there, so the record itself gets louder or quieter, at once. vin.vol = what you set (null: the same as Spotify's); Spotify gets it when the record stops. st.vinVol: the same after a crash
function vinHear([what, a, b, c, d, ...more]) {   // a line from the record
  if (what === 'lv' || what === 'phones') stgHear([what, a, b, c, d, ...more]); else if (what === 'want') vinGo(b === '1');
  else if (what === 'joined') { if (a && vin.goN) { const w = vin.m0, e = vin.nd.end, to = vin.goN.n.uri; vin.hm = vin.m0 = vin.nd.land(vin.goN.n, vin.goN.pos, +a); if (w.n.uri === vin.m0.n.uri) { vin.m0.prev = w.prev; vin.m0.none = w.none; } else if (to === e.next?.uri) vin.m0.prev = e.n; else if (to === w.prev?.uri) vin.m0.next = w.n; if (to === e.n.uri) { vin.m0.next = e.next; vin.m0.last = e.last; } vin.goN = null; vin.nd.report(+a, +a, Date.now(), 0); vinSpan(); } vin.joined?.(); }
  else if (what === 'land') vinLand();
  else if (what === 'lag') { vin.lag = Math.max(0, +a); vin.lagAt = Date.now(); vin.nd.report(+b, +c, vin.lagAt, +d); if (vin.held) { vinShow(); vinSpan(); const p = vinAt(), e = vin.nd.end; if (p.before > .3 && !vin.m0.prev && !vin.m0.none) vinGo(true); else if (p.after > .3 && !e.next && !e.last) vinGo(false); } if (vin.drain) vinMixSay(); vinRest(); vinTurn(); artCheck(); }
}
const loudness = v => (Math.max(1, v) / 100) ** 3;   // about how Spotify's own knob goes
function vinVol(v) { const n = lastNp; if (!vin.run || vin.mix || vin.mixing || !n?.local || !(n.vol >= 5)) return false; vin.vol = v; vin.volOf = n.vol; vinSay('vol ' + (v ? loudness(v) / loudness(n.vol) : 0).toFixed(5)); clearTimeout(vin.volT); vin.volT = setTimeout(() => { if (vin.vol !== null) { st.vinVol = v; save(); } }, 800); return true; }
// turned in the Spotify app itself: that is the one that counts from here on. What is still buffered was recorded at the old one
function vinVolNew(v) { vinSay('vol ' + (loudness(v) / loudness(vin.volOf)).toFixed(5)); vin.vol = null; delete st.vinVol; save(); clearTimeout(vin.volT); vin.volT = setTimeout(() => vinSay('vol 1'), vin.lag * 1000); }
async function vinVolBack() { const v = vin.vol ?? (vin.run ? null : st.vinVol); clearTimeout(vin.volT); if (v == null) return; const r = await Promise.race([spApi('PUT', '/me/player/volume?volume_percent=' + v).catch(() => null), new Promise(z => setTimeout(z, 1500))]); if (r?.ok) { if (lastNp) lastNp.vol = v; vin.vol = null; if ('vinVol' in st) { delete st.vinVol; save(); } setTimeout(() => { if (vin.vol === null) vinSay('vol 1'); }, 600); } }
// The BPM setter (Spotify panel): the record turns at vin.rate, so the pitch goes with it. Slower: Spotify gets ahead, so from 4 minutes on it is paused, unheard, until the record is 2 minutes behind (vin.rest).
// Faster: Spotify only delivers in real time, and refuses another speed for songs (tried 2026-12-31), so it lasts as long as what is buffered; from then on the pitch stays up and the song goes at its own pace (vinSlip).
// At most 6 semitones either way (user, 2027-01-02). It stays for the song you hear, whatever you do with the record: the next song, a skip or a double-click on the box puts it back
const vinReal = () => !vin.run || vin.mix ? 1 : vin.rate;   // what you hear
const vinSlip = () => vin.rate > 1 && vinReal() > 1 && vin.lag < .5;
const vinTurn = () => { const r = vinReal(), s = vinSlip(); if (s !== !!vin.slip) { vin.slip = s; if (lastNp) send('np', npHeard()); } if (r === vin.real) return; vin.real = r; push(); visTell(); if (lastNp) send('np', npHeard()); };   // the records on screen turn as fast
const vinRate = r => { if (!Number.isFinite(r)) return; if (r === 1 && !vin.held) vin.touch = false; vin.rate = Math.round(Math.max(2 ** -.5, Math.min(2 ** .5, r)) * 1e4) / 1e4; vin.rateAt = Date.now(); vinSay('base ' + vin.rate); vinMixSay(); vinTurn(); send('np', npHeard()); };
async function vinRest() {
  if (vin.busyRest || vin.going || vin.mix || Date.now() < (vin.restNo || 0)) return; const on = !vin.rest && vin.lag > 240 && lastNp?.playing && lastNp.local, off = vin.rest && vin.lag < 120; if (!on && !off) return; vin.busyRest = true;
  try { if (off) { const r = await spCall({ m: 'PUT', p: '/me/player/play' }); if (r.status < 300) { vin.rest = false; vinSay('rest off'); } else vin.restNo = Date.now() + 2000; }
    else { vinSay('rest on'); vin.rest = true; const r = await spApi('PUT', '/me/player/pause', true); if (!r.ok) { vin.rest = false; vinSay('rest off'); vin.restNo = Date.now() + 6e4; } else { await new Promise(z => setTimeout(z, 500)); const n = await nowPlaying(); if (n && !n.playing && vin.rest) await vinSeam(n); } } }
  catch { if (on) { vin.rest = false; vinSay('rest off'); } vin.restNo = Date.now() + 5000; } finally { vin.busyRest = false; }
}
// Spotify fades out and in around a pause, and the record would play that later on. So while it is paused it is sent back 1.5 s, and that sound goes exactly over the same music on the record (vinyl.cs Join)
async function vinSeam(n) {
  if (vin.seamed || !vin.halted && !vin.rest || !vin.run || vin.mix || vin.going || !n.local || vin.lag < 2.2 || !(n.pos > 4000)) return; vin.seamed = true;
  vinSay('join 1.5'); const r = await spApi('PUT', '/me/player/seek?position_ms=' + Math.round(n.pos - 1500), true).catch(() => null); if (!r?.ok) vinSay('lost');
}
const vinWake = () => { if (!vin.rest) return; vin.rest = false; vinSay('rest off'); spCall({ m: 'PUT', p: '/me/player/play' }).catch(() => {}); };   // the record stops for good while Spotify rests: the music goes on
const vinFirst = (p, body) => { if (/^\/me\/player\/(next|previous|seek)/.test(p) || body && p.startsWith('/me/player/play')) vinSay('lift'); else if (p === '/me/player/pause') vinSay('pause'); else if (p.startsWith('/me/player/play') && !vin.rest) vinSay('play'); };   // the record answers at once, Spotify's servers a moment later
const vinHalt = () => { if (!vin.rest) return false; if (vin.going) vin.was = false; vin.rest = false; vinSay('rest off'); vinSay('pause'); setTimeout(nowPlaying, 300); return true; };   // you paused while it rested: Spotify is paused already
function vinPlay(on) {   // Windows says the music started or stopped. Between two songs it says "stopped" for a moment: that is not a pause
  clearTimeout(vin.playT); if (vin.going || Date.now() - (vin.landT || 0) < 700) return;   // our own doing
  if (!vin.rest) { if (on) return vinSay('play'); const n = lastNp; vin.playT = setTimeout(() => { if (!(vin.lag > 1 && n?.playing && n.pos + Date.now() - n.at > n.dur - 1500)) { vinSay('pause'); setTimeout(nowPlaying, 200); } }, 350); return; }   // the last song has ended: the record still has some of it
  if (!on || vin.busyRest) return;
  vinHalt(); spApi('PUT', '/me/player/pause').catch(() => {});   // the keyboard's play / pause key: you heard music, so you meant pause
}
// you hear the end of one song while Spotify is already in the next
const vinBefore = () => !!(vin.run && !vin.mix && vin.prev && lastNp && lastNp.pos + (lastNp.playing ? Date.now() - lastNp.at : 0) < vin.lag * 1000);
// "next" for the song you hear, when Spotify is in a later one already
const vinAfter = () => { const u = npHeard()?.uri, L = vin.nd.songs(vin.nd.start(vin.nd.r)), i = L.findIndex(n => n.uri === u); return L[i + 1] || lastNp; };
function vinKey(next) { const to = next && vinBefore() && vinAfter(); vinSkip('lift'); if (to) setTimeout(() => spApi('POST', '/me/player/previous').then(() => vinSettle(null)).then(() => vinSongTo(to, [to, lastNp])).catch(() => {}), 600); }   // "next" took Spotify one song too far
// The record in your hand (or its little bar, vis.js needle). Spotify just plays on, so what you hear is always on the record already: turned forwards at the right speed it is the song itself, for as long as you like, and letting go changes nothing.
// Only where nothing is stored (vinyl.exe: "want") Spotify is sent there, also into the song before or the next one, and its sound goes on the record from that place on.
// vin.m0 = where the music around the needle begins (needle.js), vin.hm = the song the bar is for, vin.was = it was playing, vin.going = Spotify is on its way, vin.touch = touched: like another BPM, the record keeps this song also in a Mix
const vinTell = o => { for (const c of clients) c.write(`event: spin\ndata: ${JSON.stringify(o)}\n\n`); for (const w of [win, fullWin]) if (w && !w.isDestroyed()) w.webContents.send('spin', o); };
const vinAt = (x = vin.nd.r) => vin.nd.place(x, vin.m0), vinShow = more => { const p = vinAt(); vinTell({ at: p.pos, dur: p.n.dur, uri: p.n.uri, rate: vin.nd.v, ...more }); };
function vinSpan() {   // how far the needle may go: from the start of the song before to the end of the one after the newest. Not known yet: 20 s into it
  const m = vin.m0, e = vin.nd.end; if (!m || !e) return; const t = `span ${(-m.off - (m.prev ? m.prev.dur / 1000 : m.none ? 0 : 20)).toFixed(3)} ${(e.n.dur / 1000 - e.off + (e.next ? e.next.dur / 1000 - 1 : e.last ? -1 : 20)).toFixed(3)} ${Math.max(0, m.from).toFixed(3)}`; if (t !== vin.span) vinSay(vin.span = t);
}
function vinGrab() {
  const n = lastNp; if (!vin.run || !n?.local || !vin.nd.mark(vin.nd.r)) return false; vin.held = true; if (!vin.going) { vin.m0 = vin.nd.start(vin.nd.r); vin.was = n.playing || vin.rest; vin.went = false; const e = vin.nd.end; e.next = null; e.last = false; } vin.hm = vinAt();
  vin.touch = true; vinMixSay(); vin.span = null; vinSpan(); vinBlur(); return true;
}
const vinHand = r => { if (r === null) return vinFree(); if (!Number.isFinite(r) || !vin.held && !vinGrab()) return; vinSay('hand ' + Math.max(-9, Math.min(9, r))); };
const vinFree = () => { if (!vin.held) return; vinSay('free'); const t = vin.freeT = {}; setTimeout(() => { if (vin.held && vin.freeT === t) vinLand(); }, 700); };   // no answer: it was let go before the record had it
function vinLand() { if (!vin.held) return; vin.held = false; vin.freeT = null; vinShow({ rate: 0, done: true }); if (vin.drain) vinMixSay(); vinStill(); setTimeout(vinBlur, 60); setTimeout(nowPlaying, 300); }
// the lyrics: out of focus and still while the record is turned, until the sound of the new place is there. Then they find their line again (also of another song)
const vinBlur = () => { const b = !!(vin.run && (vin.held || vin.going)); if (b === !!vin.blur) return; vin.blur = b; if (!b) lyNote(Date.now()); push(); send('turning', b); };
const vinStill = () => { if (vin.held || vin.going || vin.was || !vin.went) return; vin.went = false; spApi('PUT', '/me/player/pause', true).then(() => { vinSay('pause'); setTimeout(nowPlaying, 400); }, () => {}); };   // it was paused before you turned it
const vinOff = () => { vin.job = (vin.job || 0) + 1; vin.going = false; vin.goN = null; vin.joined?.(); setTimeout(vinBlur, 0); };   // something else was asked for meanwhile
const vinSettle = async (uri, was) => { for (let i = 0; i < 9; i++) { await new Promise(z => setTimeout(z, 120)); const n = await nowPlaying(); if (n && n.uri !== uri || n && was > 4000 && n.pos < 3000) return n; } return null; };   // or it went to the start of the same song (it was at `was`)
// one song on or back in Spotify. Back can first go to the start of the same song
async function vinStep(way) { const u = lastNp?.uri; for (let i = 0; i < (way < 0 ? 2 : 1); i++) { const was = i ? 0 : lastNp?.pos + (lastNp?.playing ? Date.now() - lastNp.at : 0); if (!(await spApi('POST', '/me/player/' + (way < 0 ? 'previous' : 'next')).catch(() => null))?.ok) return null; const n = await vinSettle(u, was); if (n && n.uri !== u) return n; } return null; }
async function vinSongTo(n, L = vin.nd.songs(vin.m0)) { for (let i = 0; i < 8; i++) { if (lastNp?.uri === n.uri) return true; const a = L.findIndex(s => s.uri === lastNp?.uri), b = L.findIndex(s => s.uri === n.uri); if (a < 0 || b < 0 || !await vinStep(b - a)) return false; } return false; }
async function vinGo(back) {
  if (vin.going || !vin.run || !vin.m0 || vin.mix) return; vin.going = vin.went = true; vinBlur(); const job = vin.job = (vin.job || 0) + 1, ok = () => job === vin.job && vin.run, m0 = vin.m0, halt = () => spApi('PUT', '/me/player/pause', true).catch(() => null); let done = false;
  vinSay('away'); vin.rest = true; try {
    if (vinAt().before > 0 && !m0.prev && !m0.none) {   // past the start: which song came before? Spotify knows
      const P = await vinSongTo(m0.n) && ok() ? await vinStep(-1) : null; if (!ok()) return; if (P) m0.prev = P; else m0.none = true; vinSpan(); }
    const E = vin.nd.end; if (vinAt().after > 0 && !E.next && !E.last) {   // past the end: the same with the next one
      const N = await vinSongTo(E.n) && ok() ? await vinStep(1) : null; if (!ok()) return; if (N) E.next = N; else E.last = true; vinSpan(); }
    await halt(); const quiet = new Promise(z => setTimeout(z, 300)); if (!ok()) return;   // its fade-out, so the next sound is the right one
    let x = vin.nd.r, p = vinAt(x), n = p.n, pos, order; const end = vin.nd.w, home = x > Math.max(0, m0.from) + .3 && x < end - 1, e = home && vin.nd.at(end);
    if (home) { n = e.n; pos = Math.max(0, e.pos - 1500); }   // you turned back into the stored music: Spotify goes on where that ends
    if (lastNp?.uri !== n.uri) { if (!await vinSongTo(n) || !ok()) return; await halt(); await new Promise(z => setTimeout(z, 300)); if (!ok()) return; }
    if (home) order = 'join ' + ((e.pos - pos) / 1000).toFixed(3); else {
      const y = vinAt(vin.nd.r); if (y.n.uri === n.uri) { p = y; x = vin.nd.r; }   // it turned on meanwhile. Backwards: from 4 s earlier, so the needle meets the sound on its way
      pos = Math.max(0, Math.min(n.dur - 1000, p.pos + (back && vin.held ? -4000 : vin.held ? Math.max(0, Math.min(1.9, vin.nd.v)) * 400 : 0))); order = `fresh ${(x + (pos - p.raw) / 1000).toFixed(3)} ${back && vin.held ? 1 : 0}`; vin.goN = { n, pos }; }
    const heard = new Promise(z => { vin.joined = () => { vin.joined = null; done = true; z(); }; setTimeout(z, 4000); }); vinSay(order);
    if (!(await spApi('PUT', '/me/player/seek?position_ms=' + Math.round(pos)).catch(() => null))?.ok) return; await quiet; if (!ok()) return;
    if ((await spApi('PUT', '/me/player/play', true).catch(() => null))?.ok) await heard;
  } finally { if (job === vin.job) { vin.going = false; vin.goN = vin.joined = null; vin.landT = Date.now(); vin.rest = false; if (!done) { vin.nd?.cut(); vinSay('lost'); spApi('PUT', '/me/player/play', true).catch(() => {}); } vinSay('rest off'); vinStill(); vinBlur(); setTimeout(nowPlaying, 1600); } }
}
// the needle can be in another song than the bar is for (it was dragged over its end): how much further that one is, in seconds
const vinFar = n => { const p = vinAt(); if (p.n.uri === n.uri) return 0; const L = vin.nd.songs(vin.m0), a = L.findIndex(s => s.uri === p.n.uri), b = L.findIndex(s => s.uri === n.uri); return a < 0 || b < 0 ? 0 : b > a ? L.slice(a, b).reduce((t, s) => t + s.dur, 0) / 1000 : -L.slice(b, a).reduce((t, s) => t + s.dur, 0) / 1000; };
// the bar: 'show' = the mouse is over it, 0 to 1 = held there, null = let go. Without the record Spotify is simply sent there
function vinBar(k) {
  if (k === 'show') { const h = npHeard(); if (h?.dur && !vin.held) vinTell({ at: h.pos, dur: h.dur, uri: h.uri, rate: h.playing ? h.real : 0, idle: true }); return; }
  if (k === null) { if (vin.held) vinFree(); else if (vin.barK != null && lastNp) spCall({ m: 'PUT', p: '/me/player/seek?position_ms=' + Math.round(vin.barK * lastNp.dur) }).then(() => setTimeout(nowPlaying, 400), () => {}); vin.barK = null; return; }
  if (!(k >= 0 && k <= 1)) return; if (!vin.run) { vin.barK = k; return; } if (!vin.held && !vinGrab()) return; vinSay('hand 0'); vinSay('aim ' + (vin.nd.r + (k * vin.hm.n.dur - vinAt().raw) / 1000 + vinFar(vin.hm.n)).toFixed(3));
}
const vinSkip = (how = 'skip') => { if (how === 'lift' && Date.now() - vin.song < 1000) return; vin.skip = Date.now(); vin.prev = null; vinOff(); clearTimeout(vin.turn); if (how === 'lift') vinRate(1); if (vin.rest) setTimeout(() => spCall({ m: 'PUT', p: '/me/player/play' }).catch(() => {}), 700); if (vin.rest) { vin.rest = false; vinSay('rest off'); } if (vin.run) { vin.lag = .6; vinSay(how); } };
// The wallpaper hears of a new song at once (Windows tells it). Asked for just now, or long before the last one was due to end (somebody picked it in Spotify): the record goes straight to it. Not when a Mix may be playing: that changes songs early by itself
function vinSong(title) {
  const now = Date.now(), n = lastNp; if (n?.title.slice(0, 90) === title || vin.going || now - (vin.landT || 0) < 2500) return; vin.song = now; const early = n?.playing && now < n.at + n.dur - n.pos - 13e3 && !vinMixOn() && (!PL.test(n.ctx) || mixKnown.has(n.ctx)); if (now - vin.skip < 4000 || early) vinSkip();
  const was = n?.uri; (async () => { for (const ms of [250, 500, 900, 1500]) { await new Promise(z => setTimeout(z, ms)); const s = await nowPlaying(); if (s && s.uri !== was) return; } })();   // Spotify's servers can still name the old song for a moment
}
// what the Spotify panel shows is what you hear: the record is vin.lag behind, so for that long after a change it is still the song before
const vinHeard = () => { const n = lastNp, x = vin.run && n?.local ? vin.nd?.now(Date.now(), vin.held || vin.going || !(n.playing || vin.rest) ? 0 : vinSlip() ? 1 : vinReal()) : null; return x == null ? null : (vin.held || vin.going) && vin.m0 ? vinAt(x) : vin.nd.at(x); };   // the song and place under the needle
function npHeard() {
  const n = lastNp, on = n?.playing || vin.rest; if (!n) return n; const own = { ...n, rate: vin.run ? vin.rate : 1, vol: vin.vol ?? n.vol, real: vinSlip() ? 1 : vinReal(), spun: vin.run ? vin.mix ? 'mix' : 'on' : 'off', mixed: vinMixOn() };
  const h = vinHeard(); if (!h) return own;
  if (h.n.uri === n.uri) return { ...own, playing: !!on, pos: h.pos }; clearTimeout(vin.turn); if (on && !vin.held && !vin.going) vin.turn = setTimeout(() => { vinRate(1); nowPlaying(); }, (h.n.dur - h.pos) / own.real); return { ...own, ...h.n, vol: own.vol, playing: !!on, pos: h.pos };
}
// A playlist with Spotify's Mix on blends its songs itself: then Spotify is heard directly, and the record only while it is held. Whether Mix is on only shows on the playlist's page, so that is looked up
// (unseen, and only while the Spotify app is out of sight) when a playlist starts and every 10 minutes at most; what was last seen is kept in st.mixOn. Not seen yet = off
const mixKnown = new Set(), mixAt = new Map(), vinMixOn = () => !!(lastNp?.ctx ? st.mixOn?.[lastNp.ctx] : lastNp ? false : vin.mix), vinMixed = () => vin.rate === 1 && !vin.touch && !st.stage.on && vinMixOn();   // with another BPM, or once you have turned it, the record plays the song, until the next one
const mixNote = (uri, on) => { mixKnown.add(uri); if (!!st.mixOn?.[uri] !== on) { st.mixOn = { ...st.mixOn }; if (on) st.mixOn[uri] = 1; else delete st.mixOn[uri]; save(); } mixAt.set(uri, Date.now()); vinMix(); };
function vinMixSay() {
  vin.drain = false; const m = vinMixed(); if (!vin.run || m === vin.mix || vin.mixing) return; if (m && (vin.held || vin.going)) { vin.drain = true; return; } if (!m) { vin.mix = false; return vinSay('mix off'); }
  const left = 1500 - (Date.now() - vin.rateAt); if (left > 0) { clearTimeout(vin.mixT); vin.mixT = setTimeout(vinMixSay, left + 20); return; }   // still turning the dial through the song's own BPM
  if (vin.rest || vin.lag > 1.5) { vin.drain = true; return; }   // the record has the same Mix on it, a few seconds later. Pausing Spotify to catch up would be heard, so it waits for the next skip
  if (vin.lag > .25) { vin.drain = true; return vinSay('close'); }
  vin.mixing = true; (async () => { try {   // back to Spotify itself, as loud as it was
    await vinVolBack();
    vinWake(); vin.mix = true; vinSay('mix on'); vin.lag = 0; setTimeout(nowPlaying, 400); } finally { vin.mixing = false; } })();
}
function vinMix() {
  if (!vin.run) return; vinMixSay();
  const u = lastNp?.playing && lastNp.ctx; if (!PL.test(u) || Date.now() - (mixAt.get(u) || 0) < 6e5) return; mixAt.set(u, Date.now());
  (async () => { const n = await spApi('GET', `/playlists/${u.split(':')[2]}?fields=name`).then(r => r.ok ? r.json() : null).catch(() => null) || await spOembed(u).catch(() => null);
    if (!await mixState({ uri: u, name: n?.name }).catch(() => null)) mixAt.set(u, Date.now() - 3e5); })();   // couldn't look: again in 5 minutes
}
if (fs.existsSync(path.join(os.tmpdir(), 'neon-vinyl.txt'))) vinExe().then(exe => exe && !stgPipe() && execFile(exe, ['restore'], { windowsHide: true }, () => {}));   // the PC went down while Spotify was turned low
async function startFader() {
  const exe = await built('spfade'); if (!exe) return null;
  const f = spawn(exe, [], { windowsHide: true, stdio: ['pipe', 'ignore', 'ignore'] }); f.on('error', () => {}); f.stdin.on('error', () => {}); return f;
}
// Anything that needs the Spotify app itself runs in here: tools/spghost.exe keeps its window invisible and off the taskbar, starts it first if it's closed
// (it then stays in the tray), and puts it back as it was. One job at a time. No helper = no job: it must never pop up instead.
// idle = only if the app is running and out of sight: a look nobody asked for never starts it or takes it away while you're in it
// Starts Spotify minimised. Not through a spotify: link: that makes its window come forward. detached: it outlives the companion
const spWake = () => { const p = spawn(path.join(process.env.LOCALAPPDATA, 'Microsoft', 'WindowsApps', 'Spotify.exe'), ['--minimized'], { windowsHide: true, detached: true, stdio: 'ignore' }); p.on('error', () => shell.openExternal('spotify:').catch(() => {})); p.unref(); };
let ghostRun = Promise.resolve();
const ghosted = (job, idle) => { let woke, tail; const r = ghostRun.then(async () => {
  const exe = await built('spghost'); if (!exe) return 'closed';
  const g = spawn(exe, idle ? ['Spotify', 'idle'] : [], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }), gone = new Promise(z => { g.on('exit', z); g.on('error', z); }); g.stdin.on('error', () => {});
  try {
    const up = await new Promise(z => { const t = setTimeout(z, 60e3); gone.then(() => { clearTimeout(t); z(); }); g.stdout.on('data', d => { if (/closed/.test(d) && !idle) { woke = true; spWake(); } if (/ready/.test(d)) { clearTimeout(t); z(true); } }); });
    return up ? await job() : 'closed';
  } finally {
    const end = async () => { if (woke) await new Promise(z => setTimeout(z, 4000)); g.stdin.end(); await gone; };   // a starting app can show its window again a moment later: stay on guard, but don't keep the answer waiting
    if (woke) tail = end(); else await end();
  }
}); ghostRun = r.catch(() => {}).then(() => tail); return r; };
const uiaRefs = ['UIAutomationClient', 'UIAutomationTypes', 'WindowsBase'].map(n => '-r:' + path.join(process.env.WINDIR || 'C:\\Windows', 'Microsoft.NET', 'Framework64', 'v4.0.30319', 'WPF', n + '.dll'));
// Spotify's equalizer: tools/speq.exe (built once, like spfade) moves the sliders in the app's settings. Not in game mode over a full-screen game: even an invisible window on top can cost it frames
const setEq = async g => g !== null && !(Array.isArray(g) && g.length === 6 && g.every(Number.isFinite)) ? 'stuck' : gameMode() && busy.full ? 'game' : ghosted(async () => {
  const exe = await built('speq', uiaRefs); if (!exe) return 'none';
  return new Promise(res => execFile(exe, g ? g.map(v => v.toFixed(1)) : ['off'], { windowsHide: true, timeout: 40e3 }, (e, o = '') => res(o.trim() || 'stuck')));
}).catch(() => 'stuck');
// what's set in Spotify now, from its settings file: each gain is a fraction of 2^31 across -12..+12 dB
function eqNow() {
  try { const dir = path.join(process.env.LOCALAPPDATA, 'Packages', 'SpotifyAB.SpotifyMusic_zpdnekdrzrea0', 'LocalState', 'Spotify', 'Users'), f = fs.readdirSync(dir).map(u => path.join(dir, u, 'prefs')).filter(p => fs.existsSync(p)).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0], t = fs.readFileSync(f, 'utf8');
    const g = ['low_shelf', 'low_peak', 'low_mid_peak', 'high_mid_peak', 'high_peak', 'high_shelf'].map(k => { const m = t.match(new RegExp(`^audio\\.equalizer\\.${k}_gain_v2=(\\d+)`, 'm')); return m ? Math.round((m[1] / 2 ** 31 * 24 - 12) * 10) / 10 : NaN; });
    return g.every(Number.isFinite) ? { on: /^audio\.equalizer_v2=true/m.test(t), g } : null; } catch { return null; }
}
// Spotify's real Mix lives on the playlist and is played by the Spotify app; tools/spmix.ps1 presses its switch there
function realMix({ uri, on } = {}) {
  if (!/^spotify:playlist:\w{22}$/.test(uri)) return 'none';
  return ghosted(() => new Promise(res => execFile('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'tools', 'spmix.ps1')], { windowsHide: true, timeout: 40e3, env: { ...process.env, SPMIX_URI: uri, SPMIX_ON: on ? '1' : '0' } },
    (e, o = '') => res(o.trim().split(/\s+/).pop() || 'stuck')))).catch(() => 'stuck');
}
// The rest of Mix, through tools/sptrans.exe (its first lines say what goes in and out)
const spMixTool = (args, idle) => ghosted(async () => { const exe = await built('sptrans', uiaRefs); return exe ? new Promise(res => execFile(exe, args, { windowsHide: true, timeout: 45e3, encoding: 'utf8' }, (e, o = '') => res(o.trim() || 'stuck'))) : 'stuck'; }, idle);
const PL = /^spotify:playlist:\w{22}$/, spLines = o => o.split('\n').map(l => l.split('\t'));
async function mixState({ uri, name } = {}) {    // is it on, and which transition follows each song: { on, rows: [[song, style]] } | { none } | null = couldn't look now
  if (!PL.test(uri) || !name || gameMode() || busy.full) return null; const o = await spMixTool([uri, String(name)], true); if (o === 'none') { mixNote(uri, false); return { none: true }; } if (/^(on|off)\b/.test(o)) mixNote(uri, o.startsWith('on'));
  return /^(on|off)\b/.test(o) ? { on: o.startsWith('on'), rows: spLines(o).slice(1) } : null;
}
async function mixEdit({ uri, a, b, set, menus } = {}) {   // one transition's settings, after changing one if set = [setting, choice]: { at, now, choices }, or a word that says what went wrong
  if (!PL.test(uri) || !a || !b) return 'none'; if (gameMode() && busy.full) return 'game';
  const o = await spMixTool([uri, String(a), String(b), ...(set ? ['set', String(set[0]), String(set[1])] : menus ? ['menus'] : [])]); if (!o.startsWith('at\t')) return o;
  const r = { at: null, now: {}, choices: {} }; for (const [k, v, ...all] of spLines(o)) if (k === 'at') r.at = v ? +v : null; else { r.now[k] = v; if (all.length) r.choices[k] = all; } return r;
}
const spTempo = async uris => {                 // Spotify's own tempo and key, through its command-line tool: { uri: { bpm, key } }, key as on the Camelot wheel. null = the app isn't open
  if (!Array.isArray(uris)) return null; const S = require('./sp-social'), out = {};
  for (const e of await spLook(uris.filter(u => /^spotify:track:\w{22}$/.test(u)), 'bpm,camelot_key')) { const bpm = Math.round(S.val(e, 'bpm')), key = S.val(e, 'camelot_key'); if (bpm > 0 && /^\d+[AB]$/.test(key)) out[e.uri] = { bpm, key }; } return out; };
// Queue moves the Web API doesn't have, through the command-line tool that comes with the Spotify app (needs the app open on this PC)
const spCli = (...a) => new Promise((ok, no) => execFile(path.join(process.env.LOCALAPPDATA, 'Microsoft', 'WindowsApps', 'spotify_cli.exe'), a, { windowsHide: true, timeout: 30e3, maxBuffer: 1 << 23 }, (e, o) => e ? no(e) : ok(o)));
// Followers + what friends are playing (id = you), or one person's profile (one = true): tools/spsocial.exe reads the app's own pages, unseen. { error } if it can't
const spSocial = async ({ id, one, artist } = {}) => {
  if (!/^[\w.%~!*'()@+-]{1,128}$/.test(id)) return { error: 'none' }; if (gameMode() && busy.full) return { error: 'game' }; if (artist && !JSON.parse(await spCli('status', '--format', 'json')).running) return { error: 'closed' };   // looking at an artist never starts the app
  const S = require('./sp-social'), who = `spotify:${artist ? 'artist' : 'user'}:${id}`, page = one || artist ? who : who + ':followers';
  const make = async got => { if (artist) { const p = S.artist(got[page], id); S.fill(p, got, page); await S.pictures([...p.secs.flatMap(s => s.items), ...(p.pick ? [p.pick] : [])], spCli); return p; }
    const p = S.fill(S.profile(got[page]), got, page), songs = p.secs.find(s => s.songs); await Promise.all([S.pictures(p.secs.filter(s => !s.songs).flatMap(s => s.items), spCli), songs && spLook(songs.items.map(x => x.uri), 'duration').then(l => { songs.items = l.map(S.webTrack); })]); return p; };
  let said = '', done = false; const first = d => { if (said === null) return; said += d; const i = said.indexOf('\n#more\n'); if (i < 0) return; const got = S.split(said.slice(0, i)); said = null;   // the page itself is read: show it while its full lists follow
    if (got[page]?.length) make(got).then(p => done || send('sp-part', { id, p })).catch(() => {}); };
  const out = await ghosted(async () => { const exe = await built('spsocial', uiaRefs); return exe ? new Promise(res => execFile(exe, one || artist ? [page] : [page, 'activity'], { windowsHide: true, timeout: 60e3, maxBuffer: 1 << 23 }, (e, o) => res(o || '')).stdout.on('data', first)) : ''; });
  if (/^closed/.test(out)) return { error: 'closed' };
  const got = S.split(out); if (!got[page]?.length) return { error: 'none' };
  if (one || artist) { const p = await make(got); done = true; return p; }
  const r = { followers: S.people(got[page]), activity: S.activity(got.activity) }; await S.pictures([...r.followers, ...r.activity], spCli); return r;
};
// an artist's page in about a second: numbers, biography, releases and most played songs, all from the app's command-line tool. The Web API rations these by the day (2026-12-29)
const spLook = async (uris, f) => { const l = [...new Set(uris)], at = []; for (let i = 0; i < l.length; i += 50) at.push(l.slice(i, i + 50)); return (await Promise.all(at.map(async p => JSON.parse(await spCli('lookup', ...p, '--fields', f, '--format', 'json')).entities || []))).flat(); };
const spClean = name => String(name).replace(/"/g, '').replace(/^-+/, '');
const spBy = async (uris, f, id) => (await spLook(uris.filter(Boolean), f)).filter(e => e.contributors?.some(c => c.uri === 'spotify:artist:' + id));   // same-named artists are dropped by id
// all of an artist's songs there are to find: one search per release (names = the releases already known), and the releases those songs turn up on
const spSongs = async ({ id, name, names } = {}) => { if (!/^\w{22}$/.test(id) || !String(name || '').trim() || !Array.isArray(names)) return null;
  const S = require('./sp-social'), q = spClean(name), ask = [q, `artist:"${q}"`, ...[...new Set(names.map(spClean))].slice(0, 100).map(n => `artist:"${q}" album:"${n}"`)], uris = []; let i = 0, bad = 0;   // shortcut: the first 100 releases; more would take over 15 s
  await Promise.all([...Array(5)].map(async () => { while (i < ask.length) try { uris.push(...(JSON.parse(await spCli('search', ask[i++], '--type', 'track', '--limit', '100', '--format', 'json')).tracks || []).map(t => t.uri)); } catch { bad++; } }));
  if (bad === ask.length) return null; const tr = await spBy(uris, 'total_plays,duration', id), al = await spBy(tr.map(t => t.parent?.uri), 'release_date', id).catch(() => []);
  return { tracks: S.allSongs(tr.map(S.webTrack)), albums: al.map(S.webAlbum) }; };
const spArtist = async ({ id, name } = {}) => { if (!/^\w{22}$/.test(id) || !String(name || '').trim()) return null;
  const S = require('./sp-social'), me = 'spotify:artist:' + id, q = spClean(name);
  const find = async (type, n, f) => {   // each way of asking finds releases the other misses
    const got = await Promise.allSettled([q, `artist:"${q}"`].map(async s => JSON.parse(await spCli('search', s, '--type', type, '--limit', String(n), '--format', 'json'))[type + 's'] || []));
    if (got.every(g => g.status === 'rejected')) throw got[0].reason;
    return spBy(got.flatMap(g => g.value || []).map(x => x.uri), f, id); };
  const [a, al, tr] = (await Promise.allSettled([spLook([me], 'monthly_listeners,followers,is_verified,genres'), find('album', 100, 'release_date'), find('track', 100, 'total_plays,duration')])).map(x => x.value), e = a?.[0];
  const has = new Set(al?.map(x => x.uri)), more = await spBy((tr || []).map(t => t.parent?.uri).filter(u => !has.has(u)), 'release_date', id).catch(() => []);   // releases only their songs led to
  return { albums: [...(al || []), ...more].map(S.webAlbum), tracks: S.popular(tr?.map(S.webTrack) || []), facts: e ? { name: e.name, art: (e.image_url || '').replace('ab6761610000f178', 'ab6761610000e5eb'), bio: e.description || '', listeners: +S.val(e, 'monthly_listeners') || 0, followers: +S.val(e, 'followers') || 0, verified: S.val(e, 'is_verified') === 'true', genres: S.val(e, 'genres') || '' } : null }; };
// the songs of a playlist the Web API keeps shut (daylist, Daily Mix...): the app's own command-line tool lists them, in its own words in case the Web API won't describe them either
const spList = async uri => /^spotify:playlist:\w{22}$/.test(uri) ? (JSON.parse(await spCli('playlist', 'get', uri, '--limit', '500', '--format', 'json')).tracks || []).map(t => t.uri).filter(u => /^spotify:track:\w{22}$/.test(u)) : null;
// the daylist's name of the moment ("90s r&b slow jams tuesday late night"): the Web API and the public embed can say just "daylist"; the app's own tool knows. Shaped like a Web API playlist
const spDay = async () => { const uri = 'spotify:playlist:' + DAYLIST, [p, l] = await Promise.all([spCli('playlist', 'get', uri, '--limit', '1', '--format', 'json').then(JSON.parse), spLook([uri], 'duration').catch(() => [])]), art = l[0]?.image_url;
  return p.name ? { name: p.name, description: p.description, uri, id: DAYLIST, images: art ? [{ url: art }] : [], owner: { id: 'spotify', display_name: 'Spotify' } } : null; };
// what Spotify says about anything: description, release date, copyright, saves, plays, tempo, key...
const spInfo = async uris => Object.fromEntries((await spLook((Array.isArray(uris) ? uris : []).filter(u => /^spotify:(track|album|artist|playlist):\w{22}$/.test(u)), 'release_date,copyright,followers,total_plays,bpm,key,mode,camelot_key,monthly_listeners,duration,content_ratings')).filter(e => e.type)
  .map(e => [e.uri, { name: e.name, about: e.description || '', track: e.uri.startsWith('spotify:track:') ? require('./sp-social').webTrack(e) : null, ...Object.fromEntries((e.metadata || []).map(m => [m.field, m.value])) }]));
// how often YOU played each song of "Your All-Time Top Songs": only the app's own page says, read there out of sight. Never starts the app
const spHeard = async uri => { if (!/^spotify:playlist:37i9dQ\w{16}$/.test(uri) || gameMode() && busy.full || !JSON.parse(await spCli('status', '--format', 'json')).running) return null;
  const list = spCli('playlist', 'get', uri, '--limit', '500', '--format', 'json').then(o => JSON.parse(o).tracks || []).catch(() => []), out = await ghosted(async () => { const exe = await built('spsocial', uiaRefs); return exe ? new Promise(res => execFile(exe, [uri], { windowsHide: true, timeout: 60e3 }, (e, o) => res(o || ''))) : ''; });
  const n = require('./sp-social').heard(String(out), await list); return Object.keys(n).length ? n : null; };
const spTracks = async uris => (await spLook((Array.isArray(uris) ? uris : []).filter(u => /^spotify:track:\w{22}$/.test(u)), 'duration,total_plays,content_ratings')).map(require('./sp-social').webTrack);
async function spQueue({ op, uri, i, to, at } = {}) {   // move: from i to `to`, where the song `at` is now
  if (op === 'list') { const j = JSON.parse(await spCli('queue', 'list', '--format', 'json')); return { now: j.currently_playing?.uri, list: (j.next_tracks || []).filter(t => /^spotify:(track|episode):/.test(t.uri)).map(t => ({ uri: t.uri, name: t.name, by: t.artist, queued: t.provider === 'queue' })) }; }
  if (!/^spotify:(track|episode):\w{22}$/.test(uri)) return false;
  if (op === 'add') { await spCli('queue', 'add', uri); return true; }
  const next = async () => JSON.parse(await spCli('queue', 'list', '--format', 'json')).next_tracks || [];
  if (op === 'next') { await spCli('queue', 'add', uri); const at = (await next()).findLastIndex(t => t.uri === uri && t.provider === 'queue'); if (at < 0) return false; if (at > 0) await spCli('queue', 'move', String(at), '0'); return true; }
  if (op === 'drop') { const l = await next(), at = l[i]?.uri === uri ? i : l.findIndex(t => t.uri === uri); if (at < 0) return false; await spCli('queue', 'remove', String(at)); return true; }
  if (op === 'move') {   // the songs decide, not the numbers: the queue may have stepped on since you let go
    const l = await next(), find = (u, k) => l[k]?.uri === u ? k : l.findIndex(t => t.uri === u), a = find(uri, i), b = find(at, to); if (a < 0 || b < 0) return false; if (a === b) return true;
    await spCli('queue', 'move', String(a), String(b));
    for (const ms of [0, 400]) { await new Promise(r => setTimeout(r, ms)); if ((await next())[b]?.uri === uri) return true; } return false;
  }
  return false;
}
// What the Web API can't do for a playlist: private (it answers 200 and leaves it public, seen 2026-12-28), a cover without re-linking, and folders
const PL_URI = /^spotify:playlist:\w{22}$/, FOLDER = /^spotify:user:[^\s:]+:folder:[0-9a-f]+$/;
async function spPlaylist({ uri, pub, cover } = {}) {
  if (!PL_URI.test(uri)) return false; const a = ['playlist', 'update', uri]; let f = null;
  if (typeof pub === 'boolean') a.push(pub ? '--public' : '--private');
  if (cover) { f = path.join(app.getPath('temp'), `neon-cover-${Date.now()}.jpg`); fs.writeFileSync(f, Buffer.from(cover, 'base64')); a.push('--image-file', f); }
  try { if (a.length > 3) await spCli(...a); return true; } finally { if (f) fs.unlink(f, () => {}); }
}
async function spFolder({ op, uri, to, name } = {}) {
  if (op === 'list') return JSON.parse(await spCli('folder', 'list', '--format', 'json')).items || [];
  if (op === 'create' && String(name || '').trim()) return FOLDER_ID((await spCli('folder', 'create', String(name).trim().replace(/^-+/, ''))));
  if (op === 'move' && PL_URI.test(uri) && (to === 'root' || FOLDER.test(to))) { await spCli('folder', 'move', uri, '--to', to); return true; }
  return false;
}
const FOLDER_ID = o => /spotify:user:[^\s:]+:folder:[0-9a-f]+/.exec(o)?.[0] || false;
// Sleep timer: after some minutes the music fades out and pauses; 'song' = pause at the end of the song that's on
let nap = null;
function spSleep(a) {
  clearTimeout(nap?.t); nap = null; const min = +a, song = a === 'song'; if (!song && !(min > 0 && min <= 720)) { send('sp-nap', null); return; }
  const n = nap = { t: 0 }; send('sp-nap', { song, at: song ? 0 : Date.now() + min * 6e4 });
  if (!song) { n.t = setTimeout(() => napNow(true), min * 6e4); return; }
  const look = async () => { const s = await nowPlaying(); if (nap !== n) return; const left = s?.playing ? s.dur - s.pos : 15e3;
    n.t = left > 6000 ? setTimeout(look, Math.min(left - 4000, 10e3)) : setTimeout(() => napNow(false), Math.max(0, left - 600)); };
  look();
}
async function napNow(slow) {
  nap = null; send('sp-nap', null); const wait = ms => new Promise(z => setTimeout(z, ms));
  const f = slow && (await nowPlaying())?.local ? await startFader().catch(() => null) : null; if (f) { f.stdin.write('0 8000\n'); await wait(8000); }
  await spApi('PUT', '/me/player/pause').catch(() => {}); setTimeout(() => { f?.stdin.end(); nowPlaying(); }, 1000);   // closing its stdin puts the volume back
}
// sp.js -> Web API (api.spotify.com/v1 paths only). Play with no active device: wake the Spotify app and hand playback to it
// Spotify counts some requests by the day (artists' album lists: refused for 18 h on 2026-12-29). Once refused for long, that kind of request isn't sent again until its time is up
const spShut = new Map(), spKind = (m, p) => m + p.split('?')[0].replace(/\/[A-Za-z0-9]{22}(?=\/|$)/g, '/*');
async function spCall({ m = 'GET', p, body } = {}) {
  if (!/^\/[\w\/?=&%.,:+'()!*~-]*$/.test(String(p))) return { status: 400 };   // what encodeURIComponent leaves as-is (Don't, (Remix), !)
  const kind = spKind(m, p), shut = spShut.get(kind); if (shut > Date.now()) return { status: 429, until: shut };
  if (p === '/me/player/pause' && vinHalt()) return { status: 204 }; const loud = m === 'PUT' && /^\/me\/player\/volume\?volume_percent=(\d{1,3})$/.exec(p); if (loud && vinVol(Math.min(100, +loud[1]))) return { status: 204 };
  if (m !== 'GET') vinFirst(p, body);
  const go = async q => { const r = await fetch('https://api.spotify.com/v1' + q, { method: m, headers: { Authorization: 'Bearer ' + await spToken(), 'Content-Type': 'application/json' }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(20e3) });
    const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {}
    if (r.ok && (/^\/me\/player\/(next|previous|seek)/.test(q) || body && q.startsWith('/me/player/play'))) vinSkip(/seek/.test(q) ? 'skip' : 'lift');
    const wait = r.status === 429 ? +r.headers.get('retry-after') || 0 : 0; if (wait > 60) spShut.set(kind, Date.now() + wait * 1000); return { status: r.status, json: j, ...(wait && { until: Date.now() + wait * 1000 }) }; };
  let r = await go(p); if (p === '/me/player/pause' && !(r.status < 300) && lastNp?.playing) vinSay('play');
  if (r.status === 404 && m === 'PUT' && p.startsWith('/me/player/play')) {
    const find = async () => { const d = await spApi('GET', '/me/player/devices').then(x => x.json()).catch(() => null); return d?.devices?.find(v => v.type === 'Computer') || d?.devices?.[0]; };
    const dev = await find() || await ghosted(async () => { let v; for (let i = 0; i < 8 && !(v = await find()); i++) { await new Promise(z => setTimeout(z, 1500)); } return v; }).then(v => v?.id && v);
    if (dev) r = await go(p + (p.includes('?') ? '&' : '?') + 'device_id=' + dev.id);
  }
  // songs handed over one by one always start at 0:00, whatever position was asked for (seen 2026-12-29; a playlist by name does start there): seek, and look whether it took
  if (m === 'PUT' && p.startsWith('/me/player/play') && r.status < 300 && body?.uris && body.position_ms > 0) for (const ms of [250, 500, 700]) {
    await new Promise(z => setTimeout(z, ms)); const s = await nowPlaying(); if (!s || !body.uris.includes(s.uri)) continue;
    if (s.pos > body.position_ms - 3000) break; await spApi('PUT', '/me/player/seek?position_ms=' + Math.round(body.position_ms)).catch(() => {}); }
  if (m === 'GET' && p.startsWith('/albums?ids')) r.json?.albums?.forEach(x => { delete x?.tracks; });
  if (m === 'GET' && p.startsWith('/me/albums')) r.json?.items?.forEach(x => delete x.album?.tracks);   // ~1 MB a page the panel never reads
  if (m !== 'GET') setTimeout(nowPlaying, 500);
  return r;
}
// command words (any provider/model, no AI): SKIP NEXT BACK PREV REPLAY PAUSE PLAY RESUME, PLAY/QUEUE <song>, VOL <0-100>.
// Success also sends 'npfx' so the page flashes the matching strip button / shows the queued song flying into the strip
// A song name goes through Spotify's own search (closest match = its top result), then the real API call
// ---- . system commands: straight answers from this PC, no AI (the model used to run these same one-liners)
// ---- focus mode (.focus, the header's mode drop-down, tray): tools/focusmode.cs turns on Do Not Disturb, and closes the apps on the block list (focus.js). st.focus = { until: ms, or 0 = until switched off; was: Do Not Disturb before }; kept, so a restart picks it up again
let focusProc = null, focusT = null, focusSaid = 0, focusN = 0, chatOpen = false;
const focusSay = (cp, n) => { const t = st.style === 'cyberpunk' && !st.noAvatar ? cp : n; if (st.app) send('note', '🌙 ' + t); else { win.showInactive(); send('cameo', t); } };
const focusLeft = () => { const m = Math.ceil((st.focus.until - Date.now()) / 6e4); return st.focus.until ? `${m} minute${m === 1 ? '' : 's'} left` : 'until you turn it off'; };
// the apps on this PC, for the block list (tools/focus-apps.ps1, ~4 s): the last list is kept, a fresh one is read each time the list is opened. st.focusApps = { app id: on }, only what you changed; st.focusGames = false: games allowed
const FOCUS = require('./focus.js'), FAPPS = path.join(app.getPath('userData'), 'focus-apps.json'); let fapps = null, fscan = null;
const focusApps = () => { if (!fapps) try { fapps = JSON.parse(fs.readFileSync(FAPPS, 'utf8')); } catch { fapps = []; } return fapps; };
const focusScan = () => fscan ||= new Promise(r => execFile('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'tools', 'focus-apps.ps1')], { windowsHide: true, timeout: 60e3, maxBuffer: 1 << 23 }, (e, o) => {
  try { const l = JSON.parse(String(o).replace(/^\ufeff/, '')).filter(a => a && a.id && a.name && a.dir); if (l.length) { fapps = l; fs.writeFile(FAPPS, JSON.stringify(l), () => {}); focusRules(); } } catch {} fscan = null; r(); }));
const focusView = () => ({ games: st.focusGames !== false, apps: FOCUS.view(focusApps(), st.focusApps, st.focusGames !== false) });
const focusRules = () => focusProc?.stdin.write(FOCUS.wire(FOCUS.rules(focusApps(), st.focusApps, st.focusGames !== false)));
async function focusPick(a) {                    // the block list: {} = as it is, { scan } = look again, { id, on } one app, { games } all games at once
  if (a?.scan) await focusScan();
  if (typeof a?.games === 'boolean') { st.focusGames = a.games; for (const x of focusApps()) if (FOCUS.isGame(x)) delete st.focusApps?.[x.id]; }
  else if (typeof a?.on === 'boolean' && focusApps().some(x => x.id === a.id)) st.focusApps = { ...st.focusApps, [a.id]: a.on };
  else return focusView();
  save(); focusRules(); return focusView();
}
// the vignette (tools/screen.cs): everything behind the chat goes dark while you're in it, and the edges of the screen stay dark over every other app the rest of the time. One switch (st.vignette): focus mode turns it on, and puts it back as it was (st.focus.vig) when it ends.
let dimOn = false, rimOn = false;
function focusDim() { if (!win || win.isDestroyed()) return; const on = !!st.vignette && win.isVisible() && !win.isMinimized() && (st.app ? win.isFocused() : chatOpen), rim = !!st.vignette && !on;
  if (rim) scrSay(`rim ${win.getNativeWindowHandle().readBigUInt64LE(0)}`); else if (rimOn && scr) scrSay('unrim'); rimOn = rim;
  if (on) scrSay(`dim ${win.getNativeWindowHandle().readBigUInt64LE(0)} ${+!st.app}`); else if (dimOn && scr) scrSay('undim'); dimOn = on; }
async function focusRun() {
  const exe = await built('focusmode'); if (!exe || !st.focus || focusProc) return !!focusProc;
  const p = focusProc = spawn(exe, st.focus.was ? [st.focus.was] : [], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }); p.stdin.on('error', () => {}); p.on('error', () => {});
  focusRules(); if (!focusApps().length) focusScan();
  let buf = ''; p.stdout.on('data', d => { buf += d; const l = buf.split('\n'); buf = l.pop();   // switching on says nothing: "open" and "shut" stay quiet, only an app you try to open is answered
    for (const x of l) { const [, k, v] = /^(\w+) ?(.*)$/.exec(x) || []; if (k === 'was' && st.focus && !st.focus.was) { st.focus.was = v; save(); }
      if (k === 'blocked' || k === 'stuck') { if (k === 'blocked') focusN++; if (Date.now() - focusSaid > 8000) { focusSaid = Date.now(); k === 'stuck' ? focusSay(`Couldn't kill ${v}.`, `Windows wouldn't let me close ${v}.`) : focusSay(`Not now, samurai. ${v} can wait.`, `Focus mode is on, so I closed ${v}.`); } } } });
  p.on('exit', () => { if (focusProc === p) focusProc = null; if (st.focus && !quitting && !focusProc) setTimeout(focusRun, 5000); });
  clearTimeout(focusT); if (st.focus.until) focusT = setTimeout(() => focusSet(null, true), Math.max(0, st.focus.until - Date.now()));
  return true;
}
// the header's mode drop-down: one at a time
async function setMode(m) {
  if (m === 'focus') return focusSet(0); if (st.focus) await focusSet(null);
  if (m === 'game' && st.app) { st.game = 'on'; setApp(false, true); return true; }   // it lives in the small chat: setApp switches it on once that's back
  if (m === 'game' || gameMode()) { st.game = m === 'game' ? 'on' : 'off'; save(); gameCheck(); } return true;
}
// ---- the screen (tools/screen.cs): the monitor's own brightness, Night Shift's tint, the vignette. The helper stays while one of them is in use, else a minute, so a slider is answered at once
const NIGHT = require('./night.js'); st.night = NIGHT.clean(st.night, st.night);
let scr = null, scrGo = null, scrT = null, brightNow, brightAsk = [], warmNow = 0, warmTry = null, warmT = null;   // brightNow: undefined = not read yet, null = this screen can't be controlled
const scrKeep = () => warmNow > 0 || !!st.focus || !!st.vignette;
const scrOn = () => scr ? Promise.resolve(scr) : scrGo ||= (async () => {
  const exe = await built('screen'); if (!exe || quitting) return null; const p = scr = spawn(exe, [], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }); let buf = '';
  const gone = () => { if (scr !== p) return; scr = null; dimOn = rimOn = false; warmNow = 0; brightAsk.splice(0).forEach(r => r(null)); if (!quitting) setTimeout(() => { nightTick(1500); focusDim(); }, 3000); };
  p.stdin.on('error', () => {}); p.on('error', gone); p.on('exit', gone);
  p.stdout.on('data', d => { buf += d; const l = buf.split('\n'); buf = l.pop(); for (const x of l) { const g = /^b (\d+|none)/.exec(x); if (g) { brightNow = g[1] === 'none' ? null : +g[1]; brightAsk.splice(0).forEach(r => r(brightNow)); } } });
  return p; })().finally(() => { scrGo = null; });
async function scrSay(l) { const p = await scrOn(); p?.stdin.write(l + '\n'); clearTimeout(scrT); scrT = setTimeout(() => { if (scr && !scrKeep()) { const q = scr; scr = null; q.stdin.end(); } }, 6e4); return !!p; }
const brightWait = l => new Promise(r => { const t = setTimeout(() => r(brightNow ?? null), 8000); brightAsk.push(v => { clearTimeout(t); r(v); }); scrSay(l).then(ok => ok || r(null)); });
const bright = () => brightWait('b?');
const brightSet = (v, wait) => { v = Math.max(5, Math.min(100, Math.round(v))); if (wait) return brightWait('b ' + v); scrSay('b ' + v); return v; };   // never under 5%, so the screen can't go black
// Night Shift and the bedtime reminder: st.night = { tint, remind, from, to (minutes since midnight), warm 5-100, said = the last night he reminded you }
function nightTick(ms = 8000) {
  const d = new Date(), n = st.night, w = warmTry ?? (NIGHT.lit(n, d) ? n.warm : 0); if (w !== warmNow) { warmNow = w; scrSay(`warm ${w} ${ms}`); }
  const night = n.remind && NIGHT.due(n, d); if (night) { n.said = night; save(); bedtime(); }
}
function bedtime() {                             // he comes up over whatever is open, says it to a lullaby and goes to bed
  const c = NIGHT.clock(st.night.from), t = st.style === 'cyberpunk' && !st.noAvatar ? `${c}. Jack out, samurai. Time to sleep.` : `${c}. It's time to sleep.`;
  if (!st.app) win.showInactive(); else if (!win.isFocused() && Notification.isSupported()) new Notification({ title: 'Bedtime', body: t, silent: true }).show();   // the big window may be behind something
  send('bedtime', t);
}
const nightView = () => { const d = new Date(), o = st.night.now; return { on: NIGHT.lit(st.night, d), until: o && o.until > d ? o.until : 0 }; };   // for the MODE menu's switch
function nightSet(a) {                           // { now: true } = on right away, whatever the times; { tint, remind, from, to, warm }; { try: 70 } = show this warmth while its slider moves
  if (Number.isInteger(a?.try)) { warmTry = Math.max(5, Math.min(100, a.try)); clearTimeout(warmT); warmT = setTimeout(() => { warmTry = null; nightTick(600); }, 1500); nightTick(0); return st.night; }
  if (a?.show) { bedtime(); return st.night; }
  const was = st.night; st.night = NIGHT.clean(a, was); if (typeof a?.now === 'boolean') st.night.now = NIGHT.flip(st.night, new Date(), a.now); else if (st.night.from !== was.from || st.night.to !== was.to || st.night.tint !== was.tint) st.night.now = null; if (st.night.from !== was.from || st.night.remind && !was.remind) st.night.said = NIGHT.due(st.night, new Date()) || st.night.said;   // moving bedtime to right now isn't a reminder
  save(); send('settings', st); if (warmTry == null) nightTick(600); return nightView();
}
const vigBack = () => { if (st.focus && 'vig' in st.focus) st.vignette = st.focus.vig; st.focus = null; };
async function focusSet(min, over) {              // minutes, 0 = until switched off, null = off
  clearTimeout(focusT); if (min === null) { const p = focusProc; focusProc = null; vigBack(); save(); send('settings', st); focusDim();
    if (p) await new Promise(r => { p.on('exit', r); setTimeout(r, 3000); p.stdin.end(); });   // Do Not Disturb is back before anything can switch it on again
    if (over) focusSay('Time. Go breathe, choom.', 'Focus time is over. Take a break.'); return true; }
  if (st.game === 'on') { st.game = 'off'; gameCheck(); }   // one mode at a time
  const vig = st.focus ? st.focus.vig : !!st.vignette; if (!st.focus) { focusN = 0; st.vignette = true; } st.focus = { was: st.focus?.was, vig, until: min ? Date.now() + min * 6e4 : 0 }; save(); send('settings', st);
  if (focusProc) { if (min) focusT = setTimeout(() => focusSet(null, true), min * 6e4); return true; }
  if (await focusRun()) { focusDim(); return true; } vigBack(); save(); send('settings', st); focusDim(); return false;
}
const SYS_CMDS = ['FOCUS', 'BRIGHT', 'BRIGHTNESS', 'GAME', 'DISK', 'RAM', 'CPU', 'BATTERY', 'IP', 'UPTIME', 'LOCK', 'OPEN'];
const psOut = cmd => new Promise(r => execFile('powershell', ['-NoProfile', '-Command', cmd], { windowsHide: true, timeout: 15e3 }, (e, o) => r(String(o || '').trim())));
async function sysCmd({ c, arg }) {
  const L = (cp, n) => st.style === 'cyberpunk' ? cp : n, gb = b => (b / 2 ** 30).toFixed(1) + ' GB';
  try {
    if (c === 'DISK') { const s = await fs.promises.statfs('C:\\'); const t = `C: ${gb(s.bavail * s.bsize)} free of ${gb(s.blocks * s.bsize)}`; return '💾 ' + L(t + (s.bavail / s.blocks > .2 ? '. Plenty of room for loot.' : '. Getting tight, choom.'), t + '.'); }
    if (c === 'GAME') { if (st.app) return '🎮 Game mode is off in the big window. Dock the chat first.'; let a = arg.toLowerCase(); if (a === 'toggle') a = gameMode() ? 'off' : 'on';   // the 🎮 button
      if (['on', 'off', 'auto'].includes(a)) { if (a === 'on' && st.focus) await focusSet(null); st.game = a; save(); gameCheck(); }
      return `🎮 Game mode ${gameMode() ? 'ON' : 'off'} (${st.game === 'auto' ? 'auto: full-screen app ' + (busy.full ? 'yes' : 'no') : 'stays ' + (st.game || 'off')}). .game on / off / auto`; }
    if (c === 'FOCUS') { const a = arg.toLowerCase(), m = parseInt(a, 10);
      if (a === 'off') { const n = focusN, on = st.focus; await focusSet(null); return on ? `🎯 Focus mode off.${n ? ` Games closed: ${n}.` : ''}` : '🎯 Focus mode is already off.'; }
      if (a && a !== 'on' && !(m >= 1 && m <= 720)) return '🎯 Try .focus, .focus 50 (minutes, up to 720) or .focus off';
      if ((a || !st.focus) && !await focusSet(m || 0)) return '🎯 Focus mode couldn\'t start.';
      return '🎯 ' + L(`Focus mode on: ${focusLeft()}. Notifications muted, distractions locked.`, `Focus mode is on: ${focusLeft()}. Notifications are muted and the apps on your list are blocked. .focus off ends it.`); }
    if (c === 'BRIGHT' || c === 'BRIGHTNESS') { const n = parseInt(arg, 10); if (arg && !(n >= 0 && n <= 100)) return '🔆 Try .bright 40 (5 to 100)';
      const r = arg ? await brightSet(n, true) : await bright(); return '🔆 ' + (r == null ? 'This screen doesn\'t let Windows change its brightness.' : `Brightness ${r}%.`); }
    if (c === 'RAM') { const t = `RAM: ${gb(os.freemem())} free of ${gb(os.totalmem())}`; return '🧠 ' + t + '.'; }
    if (c === 'CPU') { const p = await psOut('(Get-CimInstance Win32_Processor | Measure-Object LoadPercentage -Average).Average'); return `⚙ CPU at ${p || '?'}% · ${os.cpus()[0]?.model.trim()}`; }
    if (c === 'BATTERY') { const b = await psOut('$b = Get-CimInstance Win32_Battery | Select-Object -First 1; if ($b) { "$($b.EstimatedChargeRemaining)|$($b.BatteryStatus)" }');
      if (!b) return L('No battery. This rig runs on the wall, choom.', 'No battery found (desktop PC).'); const [n, s] = b.split('|'); return `🔋 ${n}%${s === '2' ? ' · plugged in' : ''}`; }
    if (c === 'IP') { const ips = Object.entries(os.networkInterfaces()).flatMap(([n, a]) => a.filter(x => x.family === 'IPv4' && !x.internal).map(x => n + ': ' + x.address)); return '🌐 ' + (ips.join(' · ') || 'no network'); }
    if (c === 'UPTIME') { const m = Math.round(os.uptime() / 60); return `⏱ Up ${Math.floor(m / 1440) ? Math.floor(m / 1440) + 'd ' : ''}${Math.floor(m / 60) % 24}h ${m % 60}m`; }
    if (c === 'LOCK') { execFile('rundll32.exe', ['user32.dll,LockWorkStation']); return '🔒 ' + L('Locking the deck.', 'Locked.'); }
    if (c === 'OPEN') {
      if (!arg) return L('Open what, choom? Try .open notepad', 'Open what? Try .open notepad or .open spotify');
      if (/^https?:\/\//i.test(arg)) { shell.openExternal(arg); return '↗ ' + arg; }
      const q = arg.replace(/['‘’‚‛]/g, "''");   // the user's own words, quoted for PowerShell (it treats curly quotes as quotes too)
      const hit = await psOut(`$a = Get-StartApps | Where-Object Name -like '*${q}*' | Select-Object -First 1; if ($a) { Start-Process ("shell:AppsFolder\\" + $a.AppID); $a.Name } else { try { Start-Process '${q}' -ErrorAction Stop; '${q}' } catch { } }`);
      return hit ? '↗ ' + L('Booting ' + hit + '.', 'Opening ' + hit + '.') : L(`Can't find "${arg}" on this rig.`, `Couldn't find an app called "${arg}".`);
    }
  } catch (e) { return 'Error: ' + e.message; }
}
async function musicCmd({ c, arg }) {
  const L = (cp, n) => st.style === 'cyberpunk' ? cp : n;
  const why = r => r.status === 404 ? L('No Spotify runnin\'. Boot the app, choom.', 'Spotify isn\'t open on any device.')
    : r.status === 401 || r.status === 403 ? L('Spotify bounced the login.', 'Spotify refused the login (needs re-linking).')
    : r.status === 429 ? L('Spotify says chill a sec.', 'Spotify is rate-limiting, try again in a moment.') : 'Spotify error ' + (r.status || r.error);
  let fx = null;   // set by each command; sent only if Spotify accepted it
  const say = (r, cp, n) => r.status < 300 ? (fx && send('npfx', fx), L(cp, n)) : why(r);
  const card = t => ({ title: t.name, artist: (t.artists || []).map(a => a.name).join(', '), art: (t.album?.images || []).slice(-2)[0]?.url || '' });
  const find = async q => (await spCall({ p: '/search?type=track&limit=1&q=' + encodeURIComponent(q.replace(/\s+by\s+/i, ' ')) })).json?.tracks?.items?.[0];   // "song by artist" searches better as "song artist"
  const label = t => t.name + ' · ' + (t.artists || []).map(a => a.name).join(', ');
  try {
    if (c === 'SKIP' || c === 'NEXT') return fx = { a: 'next' }, say(await spCall({ m: 'POST', p: '/me/player/next' }), '⏭ Skipped.', '⏭ Skipped.');
    if (c === 'BACK' || c === 'PREV') return fx = { a: 'prev' }, say(await spCall({ m: 'POST', p: '/me/player/previous' }), '⏮ Rewound the deck.', '⏮ Previous track.');
    if (c === 'REPLAY') return fx = { a: 'prev' }, say(await spCall({ m: 'PUT', p: '/me/player/seek?position_ms=0' }), '↺ Runnin\' it back.', '↺ Replaying from the start.');
    if (c === 'PAUSE') return fx = { a: 'toggle' }, say(await spCall({ m: 'PUT', p: '/me/player/pause' }), '⏸ Paused.', '⏸ Paused.');
    if (c === 'VOL' || c === 'VOLUME') { const v = Math.max(0, Math.min(100, Math.round(+arg)));
      if (!arg || isNaN(v)) return L('VOL needs a number, like VOL 40.', 'Usage: VOL 0-100');
      return say(await spCall({ m: 'PUT', p: '/me/player/volume?volume_percent=' + v }), '🔊 Volume ' + v + '.', '🔊 Volume ' + v + '%.'); }
    if ((c === 'PLAY' || c === 'RESUME') && !arg) return fx = { a: 'toggle' }, say(await spCall({ m: 'PUT', p: '/me/player/play' }), '▶ Playin\'.', '▶ Playing.');
    if (c === 'PLAY' || c === 'QUEUE') {
      if (!arg) return L('QUEUE what? Try QUEUE "song name".', 'Usage: QUEUE "song name"');
      const t = await find(arg); fx = { a: c === 'PLAY' ? 'toggle' : 'queue', t: card(t || {}) }; if (!t) return L('Couldn\'t find "' + arg + '" on Spotify.', 'No Spotify match for "' + arg + '".');
      return c === 'PLAY' ? say(await spCall({ m: 'PUT', p: '/me/player/play', body: { uris: [t.uri] } }), '▶ ' + label(t), '▶ Playing ' + label(t))
        : say(await spCall({ m: 'POST', p: '/me/player/queue?uri=' + encodeURIComponent(t.uri) }), '＋ Queued ' + label(t), '＋ Queued: ' + label(t));
    }
  } catch (e) { return why({ status: 0, error: e.message }); }
  return '';
}
// Smart Shuffle: only the Spotify app can switch it on, so its own button is pressed, unseen. Switching off is the Web API's plain shuffle-off
async function spSmart() {
  if (gameMode() && busy.full) return { status: 0, text: 'Not over a full-screen game' };
  if (!JSON.parse(await spCli('status', '--format', 'json')).running) return { status: 0, text: 'Smart Shuffle needs the Spotify app open on this PC' };
  const o = await ghosted(async () => { const exe = await built('spsocial', uiaRefs); return exe ? new Promise(r => execFile(exe, ['smart-shuffle'], { windowsHide: true, timeout: 30e3 }, (e, o) => r(String(o || '').trim()))) : ''; });
  setTimeout(nowPlaying, 400); setTimeout(nowPlaying, 1500); return o === 'on' ? { status: 204 } : { status: 0, text: 'Spotify has no Smart Shuffle for this one' };
}
async function spControl(a) {
  if (a === 'smart') return spSmart().catch(() => ({ status: 0, text: 'Couldn\'t switch Smart Shuffle on' }));
  const ep = { prev: ['POST', '/me/player/previous'], next: ['POST', '/me/player/next'], play: ['PUT', '/me/player/play'], pause: ['PUT', '/me/player/pause'],
    shuffle: ['PUT', '/me/player/shuffle?state=' + !lastNp?.shuffle], ...Object.fromEntries(['off', 'context', 'track'].map(m => ['repeat-' + m, ['PUT', '/me/player/repeat?state=' + m]])) }[a];
  if (!ep) return;
  if (a === 'next' && vinBefore()) { const to = vinAfter(); if (to.uri !== lastNp.uri) { vinSay('lift'); await vinSongTo(to, vin.nd.songs(vin.nd.start(vin.nd.r))); } const r = await spApi('PUT', '/me/player/seek?position_ms=0').then(r => r.status, () => 0); if (r && r < 300) vinSkip(); setTimeout(nowPlaying, 400); return { status: r }; }   // Spotify is in the next song already: hear it from the start
  if (a === 'play') return spCall({ m: 'PUT', p: '/me/player/play' }).catch(() => ({ status: 0 }));   // no device -> spCall starts the Spotify app (unseen) and resumes there
  if (a !== 'pause' || !vin.rest) vinFirst(ep[1]);
  const status = await spApi(...ep).then(r => r.status, () => 0); if (a === 'pause' && !(status && status < 300)) vinSay('play'); if (status < 300 && status && (a === 'next' || a === 'prev')) vinSkip('lift');
  setTimeout(nowPlaying, 400);
  if (a === 'shuffle') setTimeout(nowPlaying, 1500);   // Spotify reports a shuffle flip late (0.4 s still shows the old state); the panel's queue refresh keys off this
  return { status };
}

// 5-hour usage window, as Claude Code reports it with every reply (rate_limit_event) -> gauge at the top of the bubble
const readUsage = ev => { const W = ev.type === 'rate_limit_event' && ev.rate_limit_info?.unifiedWindows, h = W?.five_hour, d = W?.seven_day;
  return h && typeof h.utilization === 'number' ? { u: h.utilization, reset: h.resetsAt, wu: d?.utilization, wreset: d?.resetsAt, at: Date.now() } : null; };   // 5-hour + weekly
function usage(ev) {
  const g = readUsage(ev);
  if (g) { st.usage = g; save(); send('settings', st); }   // no prewarm: the gauge isn't a setting change
}
// ---- quips for the wallpaper: written by the small local model (localWrite)
const nowText = () => { const d = new Date();
  return d.toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) +
    (d.getDay() % 6 === 0 ? ' (weekend)' : ' (weekday)'); };
const styleHint = () => st.style === 'cyberpunk' ? "Talk like a laconic Night City merc from Cyberpunk 2077: clipped sentences, dropped g's, at most one slang word per line, used correctly (choom = friend, rarely, preem = great, nova = cool, delta = leave, flatline = die/crash, eddies = money, gig = job, jack in = connect, chrome = hardware, gonk = idiot)." : 'Plain casual English, no slang.';
function recentContext() {                                  // your last chats with him + the newest lines of Claude's memory index
  const out = [];
  try {
    const f = path.join(os.homedir(), '.claude', 'projects', os.homedir().replace(/[:\\/]/g, '-'), st.session + '.jsonl');
    const asks = fs.readFileSync(f, 'utf8').split('\n').map(l => { try { return JSON.parse(l); } catch { return null; } })
      .filter(e => e && e.type === 'user' && typeof e.message?.content === 'string').map(e => e.message.content.slice(0, 140));
    if (asks.length) out.push('Recent things the user asked the companion:\n- ' + asks.slice(-10).join('\n- '));
  } catch {}
  try {
    const mem = fs.readFileSync(path.join(os.homedir(), '.claude', 'projects', os.homedir().replace(/[:\\/]/g, '-'), 'memory', 'MEMORY.md'), 'utf8')
      .split('\n').filter(l => l.startsWith('- [')).slice(-14).map(l => l.replace(/\]\([^)]*\)/, ']'));
    if (mem.length) out.push('Projects the user has worked on with Claude recently:\n' + mem.join('\n'));
  } catch {}
  return out.join('\n\n');
}
let quipPool = [], introLines = null, chillTips = [];
async function refreshQuips() {
  if (st.noAvatar) return;
  const txt = await write(`Write 10 short lines (max 55 characters each) that xxtremegoku, a small cyberpunk pixel-art companion living on the user's desktop wallpaper might say out of the blue.
Right now it is ${nowText()}. Be accurate about the time of day and whether it's the weekend.
Keep it easy-going: only about half the lines should be jokes, the rest plain friendly remarks. When funny, be dry and understated, never corny (no puns, no forced enthusiasm, no 'beep boop'). Lean on the user's interests: music production (FL Studio, 808s, mixing, sidechain), Bleach (bankai, Aizen, Kenpachi, Urahara), Devil May Cry (Dante, Vergil, style ranks, 'jackpot') and Cyberpunk / Night City. Mix: 3 funny lines that fit this time and day; 2 gentle, indirect, playful mentions of something you worked on together recently (never pushy, never a command); 5 jokes or fun remarks. Never describe your own features or abilities.
Lowercase, casual, no emojis, no hashtags, no quotation marks around lines. ${styleHint()}

${recentContext()}

Output ONLY a JSON array of 10 strings.`);
  if (!txt) return;   // no model loaded right now: keep the lines he has
  try {
    const lines = JSON.parse(txt.slice(txt.indexOf('['), txt.lastIndexOf(']') + 1)).filter(l => typeof l === 'string' && l.length <= 70);
    if (lines.length) { quipPool = lines; push({ quips: lines }); console.log('[quips]', lines.length, 'fresh lines'); }
  } catch { console.log('[quips] could not parse:', txt.slice(0, 200)); }
}
// ---- song comments: lines matched to the artist / genre (music-lines.json), genres from the user's Liked Songs (music-genres.json)
const MUSIC = JSON.parse(fs.readFileSync(path.join(__dirname, 'music-lines.json'), 'utf8'));
const GENRE_FILE = path.join(__dirname, 'music-genres.json');
let GENRES = {}; try { GENRES = JSON.parse(fs.readFileSync(GENRE_FILE, 'utf8')); } catch {}
const pickOne = a => a[Math.random() * a.length | 0];
async function classify(artist) {                         // a new artist: the local model sorts it into a genre once, saved for next time
  const keys = Object.keys(MUSIC.genre);
  const g = (await write(`Which ONE of these genre keys fits the music artist "${artist}"? Keys: ${keys.join(', ')}. Answer with the key only.`)).trim().toLowerCase();
  if (keys.includes(g)) { GENRES[artist] = g; fs.writeFile(GENRE_FILE, JSON.stringify(GENRES), () => {}); }
}
let lastSong = 0;
async function songQuip(s) {                               // at most one comment every 2 min, on ~65% of song changes
  if (st.noAvatar || !s.title || Date.now() - lastSong < 120e3 || Math.random() < .35) return;
  lastSong = Date.now();
  const artist = String(s.artist || '').split(/,|&| feat\.?| x /i)[0].trim(), g = GENRES[artist];
  if (artist && !g) classify(artist);
  let line;
  if (Math.random() < .15) {                               // now and then a fresh one from the local model, so it never gets stale
    line = (await write(`One short, dry, slightly funny line, never corny (max 55 characters) xxtremegoku, a cyberpunk pixel-art desktop companion, says about the song that just started: "${s.title}"${artist ? ' by ' + artist : ''}${g ? ' (genre: ' + g + ')' : ''}.
Mention something specific and true about the song or artist only if you are sure; otherwise keep it vague. Lowercase, no emojis, no quotation marks. ${styleHint()} Output only the line.`)).split('\n')[0].replace(/^["']|["']$/g, '');
  } else {
    const own = MUSIC.artists[artist];
    line = pickOne(own && Math.random() < .55 ? own : MUSIC.genre[g] || MUSIC.generic);
  }
  const title = s.title.length > 24 ? s.title.slice(0, 23) + '…' : s.title;
  line = line && line.replace(/\{artist\}/g, artist.toLowerCase()).replace(/\{title\}/g, title.toLowerCase()).replace(/([!?.…])\./g, '$1');
  if (line && line.length <= 70) push({ quip: line });
}

// Whisper's server starts when you start talking and stops 1 min after the last recording. Resolves true once it answers
// VOICE = false: push-to-talk is off (user, 2026-12-24). true brings it back (+ the Right Alt tip in index.html and the line in persona.md)
const VOICE = false;
let voiceReady = null, voiceT = 0;
function startVoice() {
  clearTimeout(voiceT); voiceT = setTimeout(stopVoice, 60e3);
  return voiceReady ||= new Promise(res => {
    const p = voiceProc = spawn(path.join(__dirname, 'voice', '.venv', 'Scripts', 'python.exe'), [path.join(__dirname, 'voice', 'server.py')], { windowsHide: true });
    const gone = why => { console.log('[voice]', why); if (voiceProc === p) { voiceProc = null; voiceReady = null; } res(false); };
    p.stdout.on('data', d => /ready/.test(d) && res(true));
    p.stderr.on('data', d => console.log('[voice]', String(d).trim()));
    p.on('error', e => gone(e.message)); p.on('close', c => gone('exited ' + c));   // missing venv: no crash dialog
  });
}
function stopVoice() { const p = voiceProc; voiceProc = null; voiceReady = null; if (p) execFile('taskkill', ['/pid', String(p.pid), '/T', '/F'], { windowsHide: true }, () => {}); }
// ---- helpers for the terminal-style chat box (cli.js): / menu, @ files, ! shell, pasted images, rewind ----
const HOME = os.homedir();
async function walk(root, maxDepth, keep, skip, cap = 30000) {   // -> paths under root (forward slashes), breadth-first
  const out = [], q = [[root, 0]];
  while (q.length && out.length < cap) {
    const [d, n] = q.shift(); let ents; try { ents = await fs.promises.readdir(d, { withFileTypes: true }); } catch { continue; }
    for (const e of ents) { const p = path.join(d, e.name);
      if (e.isDirectory()) { if (n < maxDepth && !skip(e.name)) q.push([p, n + 1]); } else if (keep(e.name, p)) out.push(p.replace(/\\/g, '/')); }
  }
  return out;
}
const SKIP = n => n.startsWith('.') || /^(node_modules|AppData|__pycache__|venv|site-packages|dist|build|out|cache|Cache|Program Files.*)$/.test(n);
let skillCache = null, fileCache = null;
async function listSkills() {                              // the user's skills + custom commands (plugins' too), for the / menu
  if (skillCache) return skillCache;
  const C = path.join(HOME, '.claude'), out = [];
  const fm = f => { try { const t = fs.readFileSync(f, 'utf8').slice(0, 2000); const g = k => (t.match(new RegExp('^' + k + ':\\s*(.+)$', 'm')) || [])[1]?.replace(/^["']|["']$/g, '') || '';
    let desc = g('description'); if (/^[>|][-+]?$/.test(desc)) desc = ((t.split(/^description:.*$/m)[1] || '').replace(/^\r?\n/, '').match(/^((?:[ \t]+\S.*\n?)+)/) || ['', ''])[1].replace(/\s+/g, ' ').trim();   // YAML > / | block
    return { name: g('name'), desc }; } catch { return {}; } };
  for (const f of await walk(path.join(C, 'skills'), 2, n => n === 'SKILL.md', () => false)) { const m = fm(f); out.push({ name: m.name || path.basename(path.dirname(f)), desc: m.desc }); }
  for (const f of await walk(path.join(C, 'commands'), 3, n => n.endsWith('.md'), () => false)) out.push({ name: path.basename(f, '.md'), desc: fm(f).desc });
  let inst = {}, on = {};                                  // installed + enabled plugins only (not the whole marketplace catalogue)
  try { const j = JSON.parse(fs.readFileSync(path.join(C, 'plugins', 'installed_plugins.json'), 'utf8')); inst = j.plugins || j; } catch {}
  try { on = JSON.parse(fs.readFileSync(path.join(C, 'settings.json'), 'utf8')).enabledPlugins || {}; } catch {}
  for (const [key, v] of Object.entries(inst)) {
    if (on[key] === false) continue; const plug = key.split('@')[0], dir = [].concat(v)[0]?.installPath; if (!dir) continue;
    for (const f of await walk(path.join(dir, 'skills'), 2, n => n === 'SKILL.md', () => false)) { const m = fm(f); out.push({ name: plug + ':' + (m.name || path.basename(path.dirname(f))), desc: m.desc }); }
    for (const f of await walk(path.join(dir, 'commands'), 2, n => n.endsWith('.md'), () => false)) out.push({ name: plug + ':' + path.basename(f, '.md'), desc: fm(f).desc });
  }
  const seen = new Set(); skillCache = out.filter(s => s.name && !seen.has(s.name) && seen.add(s.name)).map(s => ({ ...s, desc: s.desc.slice(0, 90) }));
  setTimeout(() => skillCache = null, 5 * 60e3); return skillCache;
}
async function listFiles() {                               // home folder, 4 levels, no dot/vendor folders: the @ picker filters this
  if (!fileCache) { fileCache = walk(HOME, 4, () => true, SKIP).then(a => a.map(p => p.slice(HOME.length + 1))); setTimeout(() => fileCache = null, 2 * 60e3); }
  return fileCache;
}
const health = require('./health')({ built, shell, send: (c, d) => pcWin && !pcWin.isDestroyed() ? pcWin.webContents.send(c, d) : send(c, d) });
ipcMain.handle('call', async (e, name, a) => {
  if (name === 'health') return pcWin && e.sender !== pcWin.webContents && /^(start|stop|rate)$/.test(a?.op) ? '' : health.call(a);   // while it has a window, only that one runs it
  if (name === 'pc-win') return pcAct(a);
  if (name === 'spmini') return miniAct(a);
  if (name === 'vis') return visSet(a);
  if (name === 'stage') return stgSet(a);
  if (name === 'spin') return vinHand(a);
  if (name === 'bar') return vinBar(a);
  if (name === 'vin-rate') return vinRate(a);
  if (name === 'vis-art') return (Date.now() - npAsk < 4000 ? Promise.resolve(lastNp) : nowPlaying()).then(n => vinHeard()?.n.big || n?.big || null, () => null);   // the playing cover, for the scenes made around it
  if (name === 'vis-menu') { visMenu = a === true; push(); return; }
  if (name === 'vis-close') { const w = [fullWin, holoWin].find(w => w && !w.isDestroyed() && w.webContents === e.sender); w?.destroy(); return true; }
  if (name === 'holo-off') return holoSet(false, true);
  if (name === 'paste-back') return pasteBack(a);
  if (name === 'pick-files') return (await dialog.showOpenDialog(win, { properties: ['openFile', 'multiSelections'] })).filePaths;
  if (name === 'voice') return startVoice();
  if (name === 'skills') return listSkills();
  if (name === 'cmd') return (SYS_CMDS.includes(a?.c) ? sysCmd : musicCmd)(a || {});
  if (name === 'sp') return spCall(a).catch(e => ({ status: 0, error: String(e.message) }));
  if (name === 'sp-recents') return spRecents();
  if (name === 'sp-stamp') return stamp(String(a));
  if (name === 'sp-link') return spLink();
  if (name === 'sp-mixes') return spMixes();
  if (name === 'sp-watch') return a === 'get' ? spWatch().get() : a === 'seen' ? spWatch().markSeen() : spWatch().check(a === 'now');
  if (name === 'sp-oembed') return spOembed(String(a)).catch(() => null);
  if (name === 'sp-mix-real') return realMix(a).then(r => { if (r === 'on' || r === 'off') mixNote(a.uri, r === 'on'); return r; });
  if (name === 'sp-mix-state') return mixState(a).catch(() => null);
  if (name === 'sp-mix-edit') return mixEdit(a).catch(() => 'stuck');
  if (name === 'sp-tempo') return spTempo(a).catch(() => null);
  if (name === 'sp-social') return spSocial(a).catch(() => ({ error: 'none' }));
  if (name === 'sp-artist') return spArtist(a).catch(() => null);
  if (name === 'sp-songs') return spSongs(a).catch(() => null);
  if (name === 'sp-tracks') return spTracks(a).catch(() => []);
  if (name === 'sp-info') return spInfo(a).catch(() => ({}));
  if (name === 'sp-heard') return spHeard(String(a)).catch(() => null);
  if (name === 'sp-lyrics') { const n = npHeard(); return n ? require('./lyrics').find(n).then(lines => ({ uri: n.uri, lines }), () => null) : null; }
  if (name === 'sp-day') return spDay().catch(() => null);
  if (name === 'sp-list') return spList(String(a)).catch(() => null);
  if (name === 'sp-queue') return spQueue(a).catch(() => false);
  if (name === 'art') return viewArt(String(a || ''));
  if (name === 'art-warm') { artWarm(); return true; }
  if (name === 'art-back') { artBack(); return true; }
  if (name === 'art-close') { const here = artWin?.isFocused(); artWin?.close(); if (here) { win.focus(); win.webContents.focus(); } return true; }   // closed by switching app: the keyboard stays there
  if (name === 'np-act') return spControl(a);
  if (name === 'mode') return setMode(a);
  if (name === 'focus-apps') return focusPick(a);
  if (name === 'night') return nightSet(a);
  if (name === 'vignette') { st.vignette = !!a; save(); send('settings', st); focusDim(); return st.vignette; }
  if (name === 'clear-at') return typeof a === 'number' && Number.isFinite(a) ? clearAt(a) : null;
  if (name === 'bright') return typeof a === 'number' ? brightSet(a) : bright();
  if (name === 'sp-eq') return setEq(a);
  if (name === 'sp-eq-now') return eqNow();
  if (name === 'sp-sleep') return spSleep(a);
  if (name === 'sp-pl') return spPlaylist(a).catch(() => false);
  if (name === 'sp-folder') return spFolder(a).catch(() => false);
  if (name === 'files') return listFiles();
  if (name === 'bash') return new Promise(res => execFile('powershell', ['-NoProfile', '-Command', String(a)], { cwd: HOME, windowsHide: true, timeout: 120e3, maxBuffer: 1 << 23 },
    (err, out = '', er = '') => res({ out: String(out + er).trim().slice(-20000), code: err ? err.code ?? 1 : 0 })));   // ! bash mode (the user's own command, like the terminal)
  if (name === 'image') { const f = path.join(app.getPath('temp'), `neon-paste-${Date.now()}.png`);   // pasted/dropped image -> file he can Read
    fs.writeFileSync(f, Buffer.from(String(a).split(',')[1] || '', 'base64')); return f; }
  if (name === 'suggest') {                                // autocomplete: guess the user's next message from the last exchange (any provider)
    const fun = Math.random() < .12;                        // now and then a playful one is welcome (user, 2026-12-13)
    const earlier = (Array.isArray(a.earlier) ? a.earlier : []).map(m => '- ' + String(m).slice(0, 200)).join('\n');
    const out = await localWrite(`You write the grey autocomplete text in an AI assistant's chat box: a guess at the user's next message. Most of the time the right answer is NONE.
Suggest something ONLY when this chat is a workflow with a predictable next step: build -> test -> fix -> commit, render -> review -> re-render, draft -> shorten -> send, a fix -> run it, a plan with steps left -> the next step, a choice the assistant just offered -> accepting it.
For normal conversation, questions, banter, advice or a finished one-off answer, reply NONE. No generic follow-ups ("tell me more", "thanks", "explain that").
Judge only this chat; earlier chats had other purposes.
${earlier ? `The user's earlier messages in this chat (oldest first):\n${earlier}\n` : ''}Their last message: "${String(a.q || '').slice(0, 800)}"
The assistant's reply: "${String(a.a || '').slice(0, 1500)}"
Reply with ONLY that message as the user would type it (under 12 words, no quotes, no explanation), or NONE.`).catch(() => '');
    const clean = o => { const g = String(o || '').trim().split('\n')[0].replace(/^["'>\-\s]+|["'\s]+$/g, '').trim(); return /^none\b/i.test(g) || g.length < 3 || g.length > 120 ? '' : g; };
    const g = clean(out); if (g || !fun) return g;
    // separate ask: one prompt doing both confused the small local model (it dropped the workflow steps)
    return clean(await localWrite(`A user is chatting with their AI assistant. Their last message: "${String(a.q || '').slice(0, 400)}"
The reply: "${String(a.a || '').slice(0, 600)}"
Write one short, playful message the user might send next: a fun twist on this exact topic, never random. Under 10 words. Reply with ONLY the message.`).catch(() => ''));
  }
  if (name === 'usage' && st.usage?.at && Date.now() - st.usage.at < 5 * 60e3) return st.usage;   // every reply refreshes it: a fresh reading needs no ping
  if (name === 'usage') return new Promise(res => {      // the 5H button: one tiny Haiku turn; its reply carries the current 5-hour + weekly usage
    const p = spawn('claude', ['-p', '--model', 'haiku', '--no-session-persistence', '--tools', '', '--system-prompt', 'Reply with ok.', '--strict-mcp-config', '--mcp-config', '{"mcpServers":{}}',
      '--output-format', 'stream-json', '--verbose', '--max-turns', '1'], { cwd: os.tmpdir(), windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] });   // stderr unread would block it
    let buf = '', got = null;
    p.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i); buf = buf.slice(i + 1);
      try { const g = readUsage(JSON.parse(l)); if (g) { got = g; st.usage = g; save(); } } catch {} } });
    p.on('close', () => res(got)); p.on('error', () => res(null));
    setTimeout(() => { try { p.kill(); } catch {} }, 60e3);
    p.stdin.end('Reply with just: ok');
  });
  if (name === 'open') { if (/^(https?:\/\/|spotify:[\w:.%-]*$)/.test(a)) { if (a.startsWith('spotify:')) await ghostRun; shell.openExternal(a); } return true; }   // a link in a reply: the user's browser
  if (name === 'fork') { forks.set(a.tab, a.at && a.sid ? { sid: a.sid, at: a.at } : null); return true; }
});
let quitting = false;
app.on('will-quit', () => { quitting = true; vinWake(); if (vin.vol !== null) spawn(path.join(process.env.LOCALAPPDATA, 'Microsoft', 'WindowsApps', 'spotify_cli.exe'), ['volume', String(vin.vol)], { detached: true, windowsHide: true, stdio: 'ignore' }).on('error', () => {}).unref(); vin.run?.stdin.end(); globalShortcut.unregisterAll(); cancel(); hook?.kill(); health.stop(); focusProc?.stdin.end(); scr?.stdin.end(); coolBack();
  stopWarm();
  // sync: on Restart the new copy must find port 8765 free
  for (const p of [voiceProc, ollamaProc]) if (p) try { require('child_process').execFileSync('taskkill', ['/pid', String(p.pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' }); } catch {} });
