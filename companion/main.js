// Neon Companion: Claude Code with a GUI. The wallpaper character (Wallpaper Engine, walkman.js) is the body; this
// process runs Claude Code headless (`claude -p --output-format stream-json`) from the home folder, so every message
// gets the user's current skills, plugins, MCPs, settings and memory, and forwards its events to a small bubble overlay.
// Permissions work like the terminal: what settings allow just runs, anything else is asked in the bubble
// (approve-mcp.js is the --permission-prompt-tool). One conversation per tab via --resume; "stop" / Ctrl+Enter kill the running request.
const { app, BrowserWindow, ipcMain, globalShortcut, screen, Menu, Tray, nativeImage, desktopCapturer, dialog, safeStorage, session: ses } = require('electron');
if (!app.requestSingleInstanceLock()) app.exit(0);       // already running: a second copy would fight over the ports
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
const MODELS = { haiku: 'Haiku (fast)', sonnet: 'Sonnet', opus: 'Opus (deep thinking)' };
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

const OW = 440, OH = 560;                                  // overlay size: bubble + room for him below it
let win, tray = null, voiceProc = null, fgProc = null;
const runs = new Map();                                   // tab id -> its running request (a process, or { abort } for an API call)
const tabs = new Map(); let tabNow = 1;                   // conversations of the tabs not in front (the front one lives in st / hist)
const tabId = () => als.getStore() ?? tabNow;
// what each tab owns: its conversation AND its provider, model and talking style (st holds the front tab's)
const grabTab = () => ({ session: st.session, sessions: st.sessions, hist, model: st.model, style: st.style, provider: st.provider, pmodel: st.pmodel });
const loadTab = t => { ({ session: st.session, sessions: st.sessions, hist } = t); for (const k of ['model', 'style', 'provider', 'pmodel']) if (t[k]) st[k] = t[k]; };
const isLocal = () => st.provider === 'local';
// Claude and Local keep separate conversations (a local model's thinking blocks can't be resumed on Claude): Local's id lives in sessions.local
const sessOf = (t, local = isLocal()) => { const o = t === tabNow ? st : tabs.get(t); return local ? o?.sessions?.local : o?.session; };
let st = { session: null, speakAll: false, model: 'haiku', style: 'neutral', provider: 'claude', sessions: {}, pmodel: {} };
try { Object.assign(st, JSON.parse(fs.readFileSync(STATE, 'utf8'))); } catch {}
if (!['neutral', 'cyberpunk'].includes(st.style)) st.style = 'neutral';
st.sessions ||= {}; st.pmodel ||= {}; st.keys ||= {}; st.useCli ??= false;   // old saved styles (business, wild) were removed
const save = () => fs.writeFileSync(STATE, JSON.stringify(st));
const saveSession = (id, local = isLocal()) => {
  const t = tabId(), o = t === tabNow ? st : tabs.get(t); if (!o) return;
  if (local) (o.sessions ||= {}).local = id; else o.session = id;
  if (t === tabNow) save();
};
const send = (ch, data) => win && !win.isDestroyed() && win.webContents.send(ch, data, als.getStore());   // + the tab it belongs to

// ---- providers: Claude (Claude Code), ChatGPT (OpenAI Codex CLI), Gemini (Google Antigravity CLI), each on the user's own account
const PROVIDERS = { claude: 'Claude', chatgpt: 'ChatGPT', gemini: 'Gemini', local: 'Local' };
// ---- local models (Ollama, on this PC): his background writing + an offline chat option. VRAM is freed soon after use.
const OLLAMA = 'http://127.0.0.1:11434', OLLAMA_EXE = path.join(process.env.LOCALAPPDATA, 'Programs', 'Ollama', 'ollama.exe');
const LOCAL = { writer: 'qwen3.5:4b', chat: 'qwen3.5:9b', vision: 'gemma3:4b' };   // quips & song lines / local chat / screen glances
// 24k context (32k spilled 19% onto the CPU): Claude Code's instructions + tools alone are ~10k tokens (Ollama's default 4k cut the question off).
// Flash attention + 8-bit KV cache keep qwen3.5:9b + 32k fully on the 8 GB RTX 2060 Super.
const OLLAMA_ENV = { OLLAMA_CONTEXT_LENGTH: '24576', OLLAMA_FLASH_ATTENTION: '1', OLLAMA_KV_CACHE_TYPE: 'q8_0' };
const ollamaUp = () => fetch(OLLAMA + '/api/version').then(r => r.ok, () => false);
async function localWrite(prompt) {                       // background writing on the small local model; '' if Ollama isn't there
  try {
    // chatting on Local: write with the chat model already in VRAM (8 GB can't hold both; swapping costs ~40 s per load)
    const chat = st.provider === 'local', model = chat ? st.pmodel.local || LOCAL.chat : LOCAL.writer;
    const r = await fetch(OLLAMA + '/api/chat', { method: 'POST', body: JSON.stringify({ model, stream: false, think: false, keep_alive: chat ? '10m' : '30s',
      messages: [{ role: 'user', content: prompt }] }) });
    return r.ok ? ((await r.json()).message?.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim() : '';
  } catch { return ''; }
}
const write = async prompt => (await localWrite(prompt)) || haiku(prompt);   // local first, Haiku only as a fallback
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
  // ChatGPT / Gemini: an API key unless the advanced CLI option is on
  const api = p => ({ in: !!st.keys[p], who: st.keys[p] ? 'API key' : '', api: true });
  const [c, g, m, l] = await Promise.all(['claude', 'chatgpt', 'gemini'].map(p => p === 'claude' || st.useCli ? authStatus(p) : api(p)).concat(ollamaUp()));
  auth = { claude: c, chatgpt: g, gemini: m, local: { in: l, who: l ? 'on this PC' : 'Ollama not running', local: true } }; send('auth', auth); return auth;
}
// sign-in runs in its own small console window (some of these flows ask questions there); the menu updates once it's done
function login(p) {
  spawn('cmd', ['/c', 'start', `Sign in to ${PROVIDERS[p]}`, 'cmd', '/c', `${AUTH[p].login} & echo. & echo Done. This window closes in a few seconds. & timeout /t 6 >nul`],
    { windowsHide: false, detached: true }).unref();
  let n = 0; const t = setInterval(async () => { const a = await refreshAuth(); if (a[p]?.in || ++n > 90) clearInterval(t); }, 2000);
}
const logout = p => execFile(AUTH[p].logout[0], AUTH[p].logout[1], { windowsHide: true }, () => refreshAuth());
function setProvider(p) { if (!PROVIDERS[p]) return; setSetting('provider', p); refreshAuth(); }
const providerNote = () => 'Companion instructions (follow them for this whole conversation):\n' + PERSONA + '\n' + STYLES[st.style] +
  '\nIgnore any mention of mcp__companion__set_model: to change provider or model the user uses the menu or says "switch to ...".\n\nThe user says:\n';

function ask(prompt, retried) {
  if (runs.has(tabId())) return;
  // "switch to gemini / chatgpt / claude": handled here, so it works whichever provider is answering
  const sw = prompt.length < 80 && /\b(switch|change|use|go back|swap|move)\b/i.test(prompt) && prompt.match(/\b(claude|chat ?gpt|gpt|openai|codex|gemini|google|antigravity|local|offline|ollama|qwen)\b/i);
  if (sw) {
    const p = /claude/i.test(sw[1]) ? 'claude' : /gemini|google|antigravity/i.test(sw[1]) ? 'gemini' : /local|offline|ollama|qwen/i.test(sw[1]) ? 'local' : 'chatgpt';
    setProvider(p);
    send('text', `Switched to ${PROVIDERS[p]}.` + (auth[p] && !auth[p].in ? ' You need to sign in first: ☰ menu, Sign in.' : ''));
    return send('done', { code: 0, err: '' });
  }
  if (st.provider !== 'claude' && !isLocal() && !st.useCli) return askApi(prompt);   // Local runs Claude Code itself, on Ollama (see localArgs)
  if (st.provider === 'chatgpt') return askCodex(prompt);
  if (st.provider === 'gemini') return askAgy(prompt);
  const mcp = mcpFor(prompt);
  if (mcp.at(-1) === LIGHT && !warm?.turn && tabId() === tabNow) return askWarm(prompt);   // everyday turn: the warm process answers in ~1 s (unless another tab is using it)
  const sid = sessOf(tabNow), args = [...claudeArgs(mcp), ...(sid ? ['--resume', sid] : [])];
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
const LOCAL_TOOLS = 'PowerShell,Read,Glob,Grep,WebFetch,Agent,TodoWrite';
const localModel = () => st.pmodel.local || LOCAL.chat;
const localNote = () => `You are running on ${localModel()}, a small local model on the user's own PC (through Ollama), not on Claude's servers. Keep replies short.
RULE: never state anything about this PC, the screen, the music or the web (numbers, names, times, files, status) unless a tool you called in this turn returned it. If a tool is needed, CALL IT FIRST, then answer from its output; the style examples are tone only, never data.
Use your tools instead of guessing: PowerShell for anything on this PC (open apps/files/URLs with Start-Process, clipboard with Set-Clipboard/Get-Clipboard, processes, settings, volume, system info); mcp__companion__web_search to search the internet, then WebFetch to read a result; mcp__companion__screenshot to see the screen; the Spotify tools for music when you have them; Agent only for a long multi-step job.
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
const claudeEnv = tab => ({ ...process.env, COMPANION_TAB: String(tab), ...(isLocal() ? {
  ANTHROPIC_BASE_URL: OLLAMA, ANTHROPIC_AUTH_TOKEN: 'ollama', ANTHROPIC_API_KEY: '', COMPANION_WEB: '1',   // COMPANION_WEB: approve-mcp.js offers web_search
  ANTHROPIC_DEFAULT_HAIKU_MODEL: localModel(), ANTHROPIC_DEFAULT_SONNET_MODEL: localModel(), ANTHROPIC_DEFAULT_OPUS_MODEL: localModel(), CLAUDE_CODE_SUBAGENT_MODEL: localModel(),
} : {}) });
// instructions go in a file, never on the command line: Defender flags a claude.exe command line holding the clipboard /
// SendKeys / rundll32 one-liners as Trojan:Win32/ClickFix and kills it (2026-12-12)
const promptFile = (name, text) => { const f = path.join(app.getPath('userData'), name + '.txt'); fs.writeFileSync(f, text); return f; };
const localArgs = mcp => ['-p', '--output-format', 'stream-json', '--verbose', '--include-partial-messages', '--model', localModel(),
  '--system-prompt-file', promptFile(`prompt-local-${st.style}`, [PERSONA, STYLES[st.style], localNote()].join('\n')), '--settings', '{"disableAllHooks":true}', '--tools', LOCAL_TOOLS, '--disable-slash-commands',
  '--permission-mode', 'default', ...(mcp.includes('--strict-mcp-config') ? mcp : ['--strict-mcp-config', '--mcp-config', LIGHT]),   // never all MCPs on a 9B
  '--permission-prompt-tool', 'mcp__companion__approve', '--allowedTools', ...AUTO_ALLOW];
const claudeArgs = mcp => isLocal() ? localArgs(mcp) : ['-p', '--output-format', 'stream-json', '--verbose', '--include-partial-messages', '--model', st.model,
  '--append-system-prompt-file', promptFile(`prompt-${st.model}-${st.style}`, [PERSONA, STYLES[st.style], 'You are currently running on ' + MODELS[st.model] + '.'].join('\n')),
  '--permission-mode', 'default', ...mcp, '--permission-prompt-tool', 'mcp__companion__approve', '--allowedTools', ...AUTO_ALLOW];
function streamer() {                                       // stream-json events -> page: words as they arrive ('delta'), full blocks for voice ('said')
  let streamed = false; const local = isLocal();   // the provider this run started on, for where its session id goes
  return ev => {
    if (ev.type === 'stream_event' && !ev.parent_tool_use_id && ev.event?.type === 'content_block_delta' && ev.event.delta?.type === 'text_delta') { streamed = true; send('delta', ev.event.delta.text); }
    const sub = ev.parent_tool_use_id;                      // an agent's own steps: shown inside that agent's line, never as his answer
    if (ev.type === 'assistant') { for (const c of ev.message?.content || []) {
        if (c.type === 'tool_use') send('tool', { id: c.id, name: c.name, input: c.input, parent: sub });
        else if (c.type === 'thinking' && c.thinking?.trim()) send('think', { text: c.thinking, parent: sub });   // the ✻ thinking dropdown
        else if (c.type === 'text' && c.text.trim()) sub ? send('toolres', { id: sub, text: c.text, add: true }) : send(streamed ? 'said' : 'text', c.text);
      } if (!sub) streamed = false; }
    if (ev.type === 'user') for (const c of ev.message?.content || []) if (c.type === 'tool_result')   // a tool's output, for its dropdown
      send('toolres', { id: c.tool_use_id, err: !!c.is_error, text: typeof c.content === 'string' ? c.content : (c.content || []).map(x => x.type === 'text' ? x.text : '[' + x.type + ']').join('\n') });
    usage(ev);
    if (ev.type === 'result' && ev.session_id && !ev.is_error) saveSession(ev.session_id, local);   // only once it has been saved to disk
    if (ev.type === 'result') send('result', { error: ev.is_error ? (ev.result || ev.subtype) : null, denied: (ev.permission_denials || []).map(p => p.tool_name) });
  };
}

// ---- warm Claude: one process kept running with this model, style and conversation, fed messages over stdin (stream-json).
// Skips the ~5 s CLI start on every message. Rebuilt in the background whenever model/style/conversation changes.
let warm = null, warmIdle = null;
const warmKey = (t = tabNow) => [isLocal() ? 'local:' + localModel() : st.model, st.style, t, sessOf(t) || ''].join('|');
function stopWarm() { if (!warm) return; const p = warm.proc; warm = null; execFile('taskkill', ['/pid', String(p.pid), '/T', '/F'], { windowsHide: true }, () => {}); }
function startWarm() {
  stopWarm();
  const proc = spawn('claude', [...claudeArgs(['--strict-mcp-config', '--mcp-config', LIGHT]), '--input-format', 'stream-json',
    ...(sessOf(tabNow) ? ['--resume', sessOf(tabNow)] : [])], { cwd: os.homedir(), windowsHide: true, env: claudeEnv(tabNow) });
  const w = warm = { proc, tab: tabNow, key: warmKey(), turn: null, err: '' };   // warmed for the tab in front
  let buf = '', onEv = streamer();
  proc.stdout.on('data', d => als.run(w.tab, () => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) {
    const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!l || !w.turn) continue;
    let ev; try { ev = JSON.parse(l); } catch { continue; }
    onEv(ev);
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
  clearTimeout(warmIdle); warmIdle = setTimeout(stopWarm, 20 * 60e3);   // free the memory after 20 idle minutes
  warm.turn = { prompt, retried }; runs.set(warm.tab, warm.proc);   // so stopping (cancel) and the busy guard work as before
  warm.proc.stdin.write(JSON.stringify({ type: 'user', message: { role: 'user', content: prompt } }) + '\n');
}
let prewarmT = null;
function prewarm() {                                         // get the next everyday reply ready (Claude only)
  clearTimeout(prewarmT);
  prewarmT = setTimeout(() => { if ((st.provider === 'claude' || isLocal()) && !runs.has(tabNow) && !warm?.turn && (!warm || warm.key !== warmKey())) startWarm(); }, 400);
}

// ---- ChatGPT / Gemini by API key (default): plain chat over HTTPS, no installs. Gemini uses Google's OpenAI-compatible endpoint
const API = { chatgpt: 'https://api.openai.com/v1', gemini: 'https://generativelanguage.googleapis.com/v1beta/openai', local: OLLAMA + '/v1' };
const getKey = p => { if (p === 'local') return 'ollama'; try { return st.keys[p] && safeStorage.decryptString(Buffer.from(st.keys[p], 'base64')); } catch { return null; } };
let hist = {};                                        // this conversation, per provider (cleared by New conversation)
async function apiModels(p, key) {                    // -> { id: label } of chat models, newest first; null if the key is refused
  const r = await fetch(API[p] + '/models', { headers: { Authorization: 'Bearer ' + key } }).catch(() => null);
  if (!r || !r.ok) return null;
  const ids = ((await r.json()).data || []).sort((a, b) => (b.created || 0) - (a.created || 0)).map(m => m.id.replace(/^models\//, ''));
  const ok = p === 'chatgpt' ? ids.filter(i => /^(gpt|o\d)/.test(i) && !/audio|realtime|image|tts|transcribe|search|embed|instruct|\d{4}-\d\d-\d\d/.test(i))
    : ids.filter(i => /^gemini/.test(i) && !/tts|image|embed|live|audio|exp|\d{3}$/.test(i)).sort().reverse();
  return Object.fromEntries(ok.slice(0, 4).map(i => [i, i.replace(/^gemini-/, '')]));
}
async function loadApiModels() { for (const p of ['chatgpt', 'gemini']) { const k = getKey(p); const m = k && await apiModels(p, k); if (m && Object.keys(m).length) plist[p] = m; } }
async function setKey(p, key) {
  key = (key || '').trim();
  const m = key && await apiModels(p, key);
  if (!m) { send('text', `That ${PROVIDERS[p]} API key didn't work. Check it and try again.`); return send('done', { code: 0, err: '' }); }
  st.keys[p] = safeStorage.encryptString(key).toString('base64');   // encrypted with your Windows login (DPAPI)
  plist[p] = m; if (!m[st.pmodel[p]]) st.pmodel[p] = Object.keys(m)[0]; save(); send('settings', st); refreshAuth();
  send('text', `${PROVIDERS[p]} key saved. Using ${st.pmodel[p]}.`); send('done', { code: 0, err: '' });
}
async function askApi(prompt) {
  const p = st.provider, pm = st.pmodel, sty = st.style, key = getKey(p), tab = tabId(), h = hist, done = error => { runs.delete(tab); send('result', { error, denied: [] }); send('done', { code: 0, err: '' }); };
  if (!key) return done(`No ${PROVIDERS[p]} API key yet: ☰ menu, Add key.`);
  const ctrl = new AbortController(); runs.set(tab, { abort: () => ctrl.abort() });
  // screen questions: attach a fresh screenshot (or the one the user attached) so the model can see it
  let img = null; const shot = prompt.match(/screenshot of my screen at (.+?\.png)/);
  try { img = shot ? fs.readFileSync(shot[1]) : /\b(screen|see this|look at this|what am i looking at)\b/i.test(prompt) ? (await capture()).toJPEG(80) : null; } catch {}
  const user = img ? [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: `data:image/${shot ? 'png' : 'jpeg'};base64,` + img.toString('base64') } }] : prompt;
  const sys = PERSONA + '\n' + STYLES[sty] + `\nYou are running on ${PROVIDERS[p]} (${pm[p] || 'default model'}) through its API: you can talk and see screenshots, but you have no tools here (no shell, files, Spotify or email). If the user needs those, suggest switching to Claude.`;
  h[p] ||= [];
  if (p === 'local') {                                   // Ollama's own endpoint: thinking off (it can think for minutes), frees VRAM after 2 min
    try {
      const r = await fetch(OLLAMA + '/api/chat', { method: 'POST', signal: ctrl.signal, body: JSON.stringify({
        model: img ? LOCAL.vision : pm.local || LOCAL.chat, stream: false, think: img ? undefined : false, keep_alive: img ? '30s' : '10m',
        messages: [{ role: 'system', content: sys }, ...h[p], { role: 'user', content: prompt, ...(img ? { images: [img.toString('base64')] } : {}) }] }) });
      const j = await r.json().catch(() => ({}));
      const text = (j.message?.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
      if (!r.ok || !text) return done(j.error || (r.ok ? 'The local model gave no answer.' : 'Ollama error ' + r.status + ' (is it running?)'));
      h[p].push({ role: 'user', content: prompt }, { role: 'assistant', content: text });
      send('text', text); return done(null);
    } catch (e) { return done(e.name === 'AbortError' ? null : 'Ollama is not running. It starts with the companion; try again in a moment.'); }
  }
  try {
    const r = await fetch(API[p] + '/chat/completions', { method: 'POST', signal: ctrl.signal,
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: p === 'local' ? (img ? LOCAL.vision : pm.local || LOCAL.chat) : pm[p] || Object.keys(plist[p])[0], messages: [{ role: 'system', content: sys }, ...h[p], { role: 'user', content: user }] }) });
    const j = await r.json().catch(() => ({}));
    const text = j.choices?.[0]?.message?.content?.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
    if (!r.ok || !text) return done(j.error?.message || j[0]?.error?.message || `${PROVIDERS[p]} error ${r.status}`);
    h[p].push({ role: 'user', content: prompt }, { role: 'assistant', content: text });   // history keeps text only (images are big)
    send('text', text); done(null);
  } catch (e) { done(e.name === 'AbortError' ? null : String(e.message || e)); }
}

// ChatGPT via Codex: shell commands run in its workspace-write sandbox (home folder), nothing asks (codex exec can't prompt)
function askCodex(prompt) {
  const ss = st.sessions, sid = ss.chatgpt, m = st.pmodel.chatgpt;
  const args = [CODEX[1], 'exec', ...(sid ? ['resume', sid] : []), '--json', '--skip-git-repo-check', '--sandbox', 'workspace-write', ...(m ? ['-m', m] : []), '-'];
  runCli(CODEX[0], args, sid ? prompt : providerNote() + prompt, ev => {
    if (ev.type === 'thread.started' && ev.thread_id) { ss.chatgpt = ev.thread_id; save(); }
    const it = ev.item;
    if (ev.type === 'item.started' && it?.type === 'command_execution') send('tool', { name: 'Shell', input: { command: it.command } });
    if (ev.type === 'item.completed' && it?.type === 'agent_message' && it.text) send('text', it.text);
    if (ev.type === 'turn.failed' || ev.type === 'error') return { error: ev.error?.message || ev.message || 'Codex error' };
  });
}
// Gemini via Antigravity CLI: allows its terminal commands without prompting; everything else is refused (no prompts in print mode)
function askAgy(prompt) {
  const ss = st.sessions, sid = ss.gemini, m = st.pmodel.gemini;
  const args = ['-p', sid ? prompt : providerNote() + prompt, '--output-format', 'stream-json', '--settings', JSON.stringify({ permissions: { allow: ['command(*)'] } }),
    ...(sid ? ['--conversation', sid] : []), ...(m ? ['--model', m] : [])];
  runCli(AGY, args, null, ev => {
    const id = ev.conversation_id || ev.conversationId || ev.session_id;
    if (id && !ss.gemini) { ss.gemini = id; save(); }
    if (ev.type === 'assistant') for (const c of ev.message?.content || []) {
      if (c.type === 'tool_use') send('tool', { name: c.name, input: c.input });
      else if (c.type === 'text' && c.text.trim()) send('text', c.text);
    }
    if (ev.type === 'result' && ev.is_error) return { error: ev.result || ev.subtype || 'Gemini error' };
  });
}
// shared runner for the two non-Claude CLIs: JSON lines in, the same page events out as Claude Code's
function runCli(cmd, args, stdin, onEvent) {
  const tab = tabId(), child = spawn(cmd, args, { cwd: os.homedir(), windowsHide: true }); runs.set(tab, child);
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
function approve(a, res) {
  if (always.has(a.tool_name)) return res.end('allow');
  if (a.tool_name === 'mcp__spotify__SpotifyPlaylist' && ['get', 'get_tracks'].includes(a.input?.action)) return res.end('allow');   // reading playlists
  const id = nextId++; res.toolName = a.tool_name; res.tab = +a.tab || tabNow; pending.set(id, res);
  als.run(res.tab, () => send('approve', { id, tool: a.tool_name, input: a.input }));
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
let updating = false, updates = null;            // updates: null = not checked yet, [] = all up to date
// what has a newer version: Claude Code, Codex (if installed), Ollama, the local models (registry digest vs local)
// shortcut: Antigravity and the Spotify MCP have no version check, they only update along with the rest
async function checkUpdates() {
  const ver = o => (String(o || '').match(/\d+\.\d+\.\d+/) || [''])[0];
  const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
  const get = (u, headers) => fetch(u, { headers, signal: AbortSignal.timeout(15e3) }).then(r => r.ok ? r : null).catch(() => null);
  const json = async u => (await get(u))?.json().catch(() => null);
  const out = [];
  const cv = ver((await sh('claude', ['--version'], 30e3)).out), cl = (await json('https://registry.npmjs.org/@anthropic-ai/claude-code/latest'))?.version;
  if (cv && cl && newer(cl, cv)) out.push('Claude Code');
  let xv = ''; try { xv = JSON.parse(fs.readFileSync(path.join(process.env.APPDATA, 'npm', 'node_modules', '@openai', 'codex', 'package.json'), 'utf8')).version; } catch {}
  const xl = xv && (await json('https://registry.npmjs.org/@openai/codex/latest'))?.version;
  if (xv && xl && newer(xl, xv)) out.push('Codex CLI');
  if (fs.existsSync(OLLAMA_EXE)) {
    const ov = ver((await sh(OLLAMA_EXE, ['-v'], 30e3)).out), ol = ver((await json('https://api.github.com/repos/ollama/ollama/releases/latest'))?.tag_name);
    if (ov && ol && newer(ol, ov)) out.push('Ollama');
    const tags = (await json(OLLAMA + '/api/tags'))?.models || [];
    for (const m of [...new Set(Object.values(LOCAL))]) {
      const [n, t] = m.split(':'), have = tags.find(x => x.name === m)?.digest;
      const d = (await get(`https://registry.ollama.ai/v2/library/${n}/manifests/${t}`, { Accept: 'application/vnd.docker.distribution.manifest.v2+json' }))?.headers.get('ollama-content-digest');
      if (!have || (d && d !== have)) out.push('model ' + m);
    }
  }
  updates = out; console.log('[update] pending:', out.join(', ') || 'none');
  return out;
}
function sh(cmd, args, ms = 900e3) {
  return new Promise(res => execFile(cmd, args, { windowsHide: true, timeout: ms, maxBuffer: 1 << 24 }, (e, out = '', err = '') =>
    res({ ok: !e, out: String(out + err).trim() })));
}
async function updateAll() {
  if (updating) return; updating = true;
  win.show(); send('open');
  const step = t => send('text', t), ver = o => (o.match(/\d+\.\d+\.\d+/) || [''])[0];
  const steps = [
    ['Claude Code', 'claude', ['update']],
    ['Codex CLI', 'npm.cmd', ['i', '-g', '@openai/codex@latest']],
    ['Antigravity CLI', AGY, ['update']],
    ['Ollama', 'winget', ['upgrade', '--id', 'Ollama.Ollama', '-e', '--silent', '--accept-package-agreements', '--accept-source-agreements']],
    ...Object.values(LOCAL).filter((m, i, a) => a.indexOf(m) === i).map(m => [`local model ${m}`, OLLAMA_EXE, ['pull', m]]),
    ['Spotify MCP', path.join(process.env.APPDATA, 'Python', 'Python314', 'Scripts', 'uv.exe'), ['cache', 'clean', 'spotify-mcp']],
  ];
  const report = [];
  step('Updating everything. This can take a few minutes...');
  for (const [name, cmd, args] of steps) {
    const r = await sh(cmd, args).catch(e => ({ ok: false, out: String(e) }));
    const v = ver(r.out), line = `${r.ok ? '✓' : '✗'} ${name}${v ? ' ' + v : ''}${r.ok ? '' : ' (' + r.out.split('\n').pop().slice(0, 80) + ')'}`;
    report.push(line); console.log('[update]', line);
  }
  step(report.join('\n') + '\nDone. Restart me from the ☰ menu or tray (Quit, then open Neon Companion) to load any new versions.');
  send('done', { code: 0, err: '' }); updating = false; checkUpdates();
}

// Quit really stops him (tray icon, bubble, voice, wallpaper link) until he is started again, so say how to get him back
async function confirmQuit() {
  const { response } = await dialog.showMessageBox({
    type: 'warning', buttons: ['Quit', 'Cancel'], defaultId: 1, cancelId: 1, noLink: true, title: 'Neon Companion',
    message: 'Quit the companion?',
    detail: 'He will stop completely: no chat, no voice, and the wallpaper character goes back to only appearing with music.\n\n' +
      'To bring him back, open the Start menu and search for "Neon Companion", or restart your PC (he starts automatically when you sign in to Windows).',
  });
  if (response === 0) { cancel(); app.quit(); }
}

app.whenReady().then(() => {
  // small window that follows him around. NOT full screen: Wallpaper Engine treats a screen-sized topmost window as a
  // fullscreen app and pauses the wallpaper (playbackfullscreen = pause), which froze it.
  const b = screen.getPrimaryDisplay().bounds;
  win = new BrowserWindow({
    width: OW, height: OH, x: b.x + b.width - OW, y: b.y + b.height - OH,
    transparent: true, frame: false, resizable: false, skipTaskbar: true, hasShadow: false,
    alwaysOnTop: true, focusable: true, backgroundColor: '#00000000',
    webPreferences: { preload: path.join(__dirname, 'preload.js') },
  });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.setIgnoreMouseEvents(true, { forward: true });   // click-through except where the renderer says otherwise
  win.loadFile('index.html');
  win.webContents.on('console-message', (e, lvl, msg) => { const m = typeof e?.message === 'string' ? e.message : msg; if (/^\[(tab|page error)\]/.test(m || '')) fs.appendFile(path.join(app.getPath('userData'), 'page.log'), new Date().toISOString() + ' ' + m + '\n', () => {}); });   // diagnostics
  ses.defaultSession.setPermissionRequestHandler((_wc, perm, cb) => cb(perm === 'media'));   // microphone for push-to-talk
  startVoice(); startBridge(); watchForeground();
  ollamaUp().then(up => up || !fs.existsSync(OLLAMA_EXE) || spawn(OLLAMA_EXE, ['serve'], { windowsHide: true, stdio: 'ignore', env: { ...process.env, ...OLLAMA_ENV } }).unref());   // local models' server. NOT detached: a detached server has no console, so every llama-server it starts pops up a Terminal window and steals the keyboard
  refreshAuth().then(a => { if (st.useCli && a.gemini?.in) loadGeminiModels(); }); loadApiModels();
  setTimeout(prewarm, 3000);
  setTimeout(checkUpdates, 60e3); setInterval(checkUpdates, 6 * 3600e3);   // keeps the Update button honest
  setTimeout(refreshQuips, 20e3); setInterval(refreshQuips, 2 * 3600e3);   // fresh lines on boot, then every 2 h (time of day moves on)
  win.webContents.on('did-finish-load', () => { send('settings', st); if (st.app) setApp(true); });


  ipcMain.on('mouse', (_, over) => st.app || win.setIgnoreMouseEvents(!over, { forward: true }));
  ipcMain.on('app', (_, a) => a === 'min' ? win.minimize() : setApp(a === 'on', a === 'dock'));
  let quitting = false; app.on('before-quit', () => quitting = true);   // Quit from the tray still quits
  win.on('close', e => { if (st.app && !quitting) { e.preventDefault(); setApp(false); } });   // Alt+F4 / taskbar close: close the app window, not the companion
  ipcMain.on('resize', (_, on) => {                          // app mode's corner grip: the window follows the cursor
    clearInterval(dragT); dragT = null; if (!on || !st.app) return;
    const b0 = win.getBounds(), c0 = screen.getCursorScreenPoint();
    dragT = setInterval(() => { const c = screen.getCursorScreenPoint();
      win.setBounds({ x: b0.x, y: b0.y, width: Math.max(380, b0.width + c.x - c0.x), height: Math.max(480, b0.height + c.y - c0.y) }); },
      Math.max(4, Math.floor(1000 / (screen.getPrimaryDisplay().displayFrequency || 60))));
  });
  let boundsT = null;
  const keepBounds = () => { if (!st.app || win.isMinimized()) return; clearTimeout(boundsT); boundsT = setTimeout(() => { st.appBounds = win.getBounds(); save(); }, 400); };
  win.on('move', keepBounds); win.on('resize', keepBounds);
  ipcMain.on('ask', (_, p, tab) => als.run(tab ?? tabNow, () => {
    if (tab == null || tab === tabNow) return ask(p);
    const t = tabs.get(tab); if (!t) return;             // a message queued in a tab that isn't in front: ask with that tab's conversation
    const keep = grabTab(); loadTab(t);
    try { ask(p); } finally { Object.assign(t, grabTab()); loadTab(keep); }   // ask reads them synchronously
  }));
  ipcMain.on('cancel', (_, tab) => tab === 'all'   // the "stop" safeword: every tab's run and every pending permission prompt
    ? new Set([...runs.keys(), ...[...pending.values()].map(r => r.tab)]).forEach(t => cancel(t)) : cancel(tab ?? tabNow));
  ipcMain.on('approve-answer', (_, a) => answer(a.id, a.how));
  ipcMain.on('state', (_, s) => { comp = s; push(); });
  ipcMain.on('warm', () => {                                 // chat opened: have the model ready before you've finished typing
    prewarm();
    if (st.provider === 'local') fetch(OLLAMA + '/api/generate', { method: 'POST', body: JSON.stringify({ model: st.pmodel.local || LOCAL.chat, keep_alive: '10m' }) }).catch(() => {});
  });
  // the page has played his teleport-out at the dragged spot: forget it and let the wallpaper teleport him in at home
  ipcMain.on('unpin', () => { if (st.lock) return; pin = null; comp.copy = false; send('pin', pinInfo()); push({ teleport: 1 }); });
  // drag him while the chat is open (window follows the cursor, kept inside the work area); lock = stay there, on top, across restarts
  ipcMain.on('drag', (_, on) => {
    if (st.app) return;
    clearInterval(dragT); dragT = null;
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
  ipcMain.on('lock', () => {
    st.lock = !st.lock;
    if (st.lock && !pin && lastBox) pin = { pos: win.getPosition(), box: lastBox };
    st.pin = st.lock ? pin : null; save(); send('pin', pinInfo());
  });
  win.webContents.on('did-finish-load', () => { send('pin', pinInfo()); if (pin) send('wp-box', { box: pin.box }); });
  ipcMain.on('teleport', () => push({ teleport: 1 }));
  // right-click on him: the styled menu drawn in the overlay page (the tray keeps the native menu)
  ipcMain.on('menu', () => { win.focus(); send('menu', { models: MODELS, providers: PROVIDERS, plist: st.useCli ? { chatgpt: { '': 'Default' }, gemini: { '': 'Default' } } : plist, styles: Object.keys(STYLES), st, auth, updates }); refreshAuth(); });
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
  ipcMain.on('np', () => nowPlaying());
  ipcMain.on('np-act', (_, a) => spControl(a));
  ipcMain.on('menu-act', (_, a) => ({
    chat: () => { win.focus(); send('open'); }, look: lookAtScreen, provider: () => setProvider(a.v), login: () => login(st.provider), logout: () => logout(st.provider),
    addkey: () => setKey(st.provider, a.v), delkey: () => { delete st.keys[st.provider]; save(); refreshAuth(); },
    cli: () => { st.useCli = !st.useCli; save(); send('settings', st); refreshAuth(); },
    model: () => st.provider === 'claude' ? setSetting('model', a.v) : (st.pmodel[st.provider] = a.v, setSetting('pmodel', st.pmodel)), style: () => setSetting('style', a.v),
    update: updateAll,
    fresh: () => { cancel(); saveSession(null); st.sessions = {}; hist = {}; save(); prewarm(); },   // last tab closed: next open is a new chat
    reset: () => { cancel(); saveSession(null); st.sessions = {}; hist = {}; save(); win.show(); win.focus(); send('reset'); prewarm(); }, speak: () => setSetting('speakAll', !st.speakAll), quit: confirmQuit,
  })[a.act]?.());
  ipcMain.on('icon', (_, url) => {
    if (tray) return;
    tray = new Tray(nativeImage.createFromDataURL(url)); tray.setToolTip('xxtremegoku');
    tray.on('click', () => tray.popUpContextMenu(menu())); tray.on('right-click', () => tray.popUpContextMenu(menu()));
  });

  // Windows blocks focus stealing; a brief always-on-top re-raise + focus gets the keyboard to the input box
  const open = () => { if (win.isMinimized()) win.restore(); win.show(); win.focus(); win.webContents.focus(); send('open'); };
  const key = ['Control+Alt+Space', 'Control+Shift+Space', 'Alt+`', 'Control+Alt+Q'].find(k => globalShortcut.register(k, open));
  const shotKey = ['Control+Shift+Alt+S', 'Control+Alt+S', 'Control+Shift+X'].find(k => globalShortcut.register(k, lookAtScreen));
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
  win.setOpacity(0); await wait(60);                        // (belt and braces: nothing of the overlay in the picture)
  try { return (await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: size }))[0].thumbnail; }
  finally { win.setOpacity(1); send('show-fx'); }
}
// menu / hotkey: save it and attach it to the next question
async function lookAtScreen() {
  const file = path.join(os.tmpdir(), 'neon-companion-screen.png');
  fs.writeFileSync(file, (await capture()).toPNG());
  win.show(); win.focus(); win.webContents.focus(); send('shot', file);
}
// model lists for ChatGPT / Gemini ('' = that CLI's own default); Gemini's comes from `agy models` once signed in
const plist = { chatgpt: {}, gemini: {}, local: { [LOCAL.chat]: 'qwen 9b', [LOCAL.writer]: 'qwen 4b' } };
function loadGeminiModels() {
  execFile(AGY, ['models'], { windowsHide: true, timeout: 20000 }, (e, out = '') => {
    for (const m of out.match(/\b[a-z][\w.-]*gemini[\w.-]*|\bgemini-[\w.-]+/gi) || []) plist.gemini[m] = m.replace(/^gemini-/, '');
  });
}
const setSetting = (k, v) => { st[k] = v; if (tabId() !== tabNow) return; save(); send('settings', st); prewarm(); if (k === 'style') { push({ style: v }); refreshQuips(); } };
const menu = () => Menu.buildFromTemplate([
  { label: 'Chat', click: () => { win.focus(); send('open'); } },
  { label: 'Pop out / dock the chat', click: () => setApp(!st.app) },
  { label: 'Look at my screen', click: lookAtScreen },
  { type: 'separator' },
  { label: 'Model', submenu: Object.entries(MODELS).map(([k, label]) => ({ label, type: 'radio', checked: st.model === k, click: () => setSetting('model', k) })) },
  { label: 'Talking style', submenu: Object.keys(STYLES).map(k => ({ label: k[0].toUpperCase() + k.slice(1), type: 'radio', checked: st.style === k, click: () => setSetting('style', k) })) },
  { label: 'New conversation', click: () => { cancel(); saveSession(null); st.sessions = {}; hist = {}; save(); win.show(); win.focus(); send('reset'); } },
  { label: 'Speak all replies (not just voice ones)', type: 'checkbox', checked: st.speakAll,
    click: m => { st.speakAll = m.checked; save(); send('settings', st); } },
  { type: 'separator' },
  { label: 'Update', click: () => (updates && !updates.length ? (win.show(), send('open'), send('text', 'Everything is up to date.'), send('done', { code: 0, err: '' })) : updateAll()) },
  { label: 'Quit', click: confirmQuit },
]);

// ---- link to the wallpaper character (Wallpaper Engine page, ~/Tools/NeonWallpaper/walkman.js): SSE out, his box in ----
// put the window just above his feet, centred on him, and tell the page where he is inside it
// Only one wallpaper page drives this: Wallpaper Engine can run a second instance (e.g. its preview), which used to
// make the overlay jump between two characters. Take full-screen pages only, and stick with one until it goes quiet.
let wallId = null, wallSeen = 0, lastBox = null, dragT = null;
let pin = st.lock && st.pin && Array.isArray(st.pin.pos) ? st.pin : null;     // { pos: window [x, y], box: him inside the window }
const pinInfo = () => ({ pinned: !!pin, locked: !!st.lock });
// ---- app mode (☰ / the ⧉ button): the chat pops out as a normal desktop window (taskbar, not on top, takes the mouse)
// with him standing inside it; the wallpaper hides its own him meanwhile. ⧉ / ✕ docks it back to the bubble.
// shortcut: one window for both modes, so app mode is resized by our own grip (transparent windows can't use the frame's edges)
function setApp(on, reopen) {                             // reopen: dock back into the bubble with the chat open; else close it
  st.app = !!on; save(); clearInterval(dragT); dragT = null;
  if (on) {
    const wa = screen.getPrimaryDisplay().workArea, b = st.appBounds || { width: 520, height: 720, x: wa.x + Math.round((wa.width - 520) / 2), y: wa.y + Math.round((wa.height - 720) / 2) };
    win.setAlwaysOnTop(false); win.setSkipTaskbar(false); win.setIgnoreMouseEvents(false); win.setBounds(b); win.show(); win.focus();
    return send('app', true);
  }
  // closing: hidden while it turns back into the overlay, so nothing flashes; he goes home to the wallpaper (teleport in)
  win.hide(); if (pin && !st.lock) pin = null;
  win.setSkipTaskbar(true); win.setAlwaysOnTop(true, 'screen-saver'); win.setIgnoreMouseEvents(true, { forward: true });
  win.setBounds({ ...win.getBounds(), width: OW, height: OH }); if (pin) win.setPosition(...pin.pos);
  send('app', false); send('pin', pinInfo()); push({ teleport: 1 });
  setTimeout(() => {
    if (reopen) { win.show(); win.focus(); send('open'); } else win.showInactive();   // the overlay stays up (click-through) so clicks on him still work
    if (lastBox) send('wp-box', { box: pin ? pin.box : lastBox });
  }, 250);
}
function follow(d) {
  const b0 = screen.getPrimaryDisplay().bounds, now = Date.now();
  if (!(d.W >= b0.width * .9)) return;                    // a preview-sized page (allowing for display scaling quirks)
  if (!wallId || now - wallSeen > 5000) wallId = d.id;
  if (d.id !== wallId) return;
  wallSeen = now;
  if (st.app) return send('wp-pose', { pose: d.pose, flip: d.flip });   // app mode: the window is yours to move, he lives inside it
  if (pin) return send('wp-box', { box: pin.box, pose: d.pose, flip: d.flip });   // dragged / locked: stay put, keep his live pose
  if (!d.box) return send('wp-box', { box: null });
  const b = screen.getPrimaryDisplay().bounds, k = b.width / (d.W || b.width), bx = d.box.map(v => v * k);
  const x = Math.round(Math.max(b.x, Math.min(b.x + b.width - OW, b.x + (bx[0] + bx[2]) / 2 - OW / 2)));
  const y = Math.round(Math.max(b.y, Math.min(b.y + b.height - OH, b.y + bx[3] + 30 - OH)));   // 30 px under his feet so his shadow isn't clipped
  const [cx, cy] = win.getPosition();
  if (cx !== x || cy !== y) win.setPosition(x, y);
  lastBox = [bx[0] + b.x - x, bx[1] + b.y - y, bx[2] + b.x - x, bx[3] + b.y - y];
  send('wp-box', { box: lastBox, pose: d.pose, flip: d.flip });
}
const clients = new Set(); let comp = { mood: 'idle', mouth: false };
const push = extra => { const m = 'data: ' + JSON.stringify({ ...comp, ...extra }) + '\n\n'; for (const c of clients) c.write(m); };
function startBridge() {
  http.createServer((req, res) => {
    // Only this PC may talk to the bridge: browsers always send Origin, so web pages are refused.
    // Wallpaper Engine (a file:// page) gets the wallpaper endpoints; the tool endpoints are Node-only (no Origin).
    // Host check stops DNS rebinding. shortcut: a sandboxed iframe also sends Origin "null"; add a token if that matters.
    const o = req.headers.origin, local = /^(127\.0\.0\.1|localhost):8766$/.test(req.headers.host || '');
    const wall = o === undefined || o === 'null' || /^file:/.test(o), tool = o === undefined;
    if (!local || !wall || (!tool && !['/events', '/box', '/song', '/beat'].includes(req.url))) {
      console.log('[bridge] refused', req.method, req.url, o, req.headers.host); res.writeHead(403); return res.end();
    }
    if (o) res.setHeader('Access-Control-Allow-Origin', o);
    if (req.url === '/events') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
      clients.add(res); req.on('close', () => clients.delete(res));
      if (introLines) { introLines.forEach((l, i) => setTimeout(() => push({ quip: l }), 6500 + i * 5000)); introLines = null; }
      return push({ quips: quipPool, tips: chillTips, style: st.style });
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
    if (req.url === '/screenshot' && req.method === 'POST') {     // screenshot tool (approve-mcp.js): JPEG, max 1600 px wide
      req.resume();
      return capture().then(img => res.end((img.getSize().width > 1600 ? img.resize({ width: 1600 }) : img).toJPEG(80).toString('base64')))
        .catch(() => res.end(''));
    }
    if (req.url === '/beat' && req.method === 'POST') { req.resume(); res.end(); if (st.app) send('beat'); return; }   // music beat from the wallpaper   // music beat from the wallpaper
    if (req.url === '/box' && req.method === 'POST') {
      let body = ''; req.on('data', d => { if (body.length < 4096) body += d; });
      return req.on('end', () => { try { follow(JSON.parse(body)); } catch {} res.end(); });
    }
    res.writeHead(404); res.end();
  }).on('error', e => console.log('[bridge]', e.message)).listen(8766, '127.0.0.1');
  setInterval(push, 1000);                               // heartbeat: the wallpaper treats 4 s of silence as "companion gone"
}

// desktop in front? Only then are clicks on the wallpaper character caught (otherwise an app window covers him)
function watchForeground() {
  fgProc = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'fg.ps1')], { windowsHide: true });
  let buf = '';
  fgProc.stdout.on('data', d => {
    buf += d; const lines = buf.split(/\r?\n/); buf = lines.pop();
    for (const l of lines) {
      const [tag, pid, cls] = l.trim().split(' ');
      if (tag === 'KEY') { send('ptt', pid === '1'); continue; }   // push-to-talk: hold Right Alt (AltGr) anywhere
      if (!cls || +pid === process.pid || /^Shell_(Secondary)?TrayWnd$/.test(cls)) continue;   // our own window / taskbar: keep the mode
      const desk = /^(Progman|WorkerW)$/.test(cls);
      send('mode', desk ? 'desk' : 'app');
    }
  });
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
  fs.writeFileSync(SP_CACHE, JSON.stringify(t));
  return t.access_token;
}
const spApi = async (method, p) => fetch('https://api.spotify.com/v1' + p, { method, headers: { Authorization: 'Bearer ' + await spToken() } });
async function nowPlaying() {
  try {
    const r = await spApi('GET', '/me/player/currently-playing');
    const d = r.status === 200 ? await r.json() : null, it = d && d.item;
    send('np', it ? { title: it.name, artist: (it.artists || []).map(a => a.name).join(', '), art: it.album?.images?.at(-1)?.url,
      playing: d.is_playing, pos: d.progress_ms, dur: it.duration_ms } : null);
  } catch { send('np', null); }
}
async function spControl(a) {
  const ep = { prev: ['POST', '/me/player/previous'], next: ['POST', '/me/player/next'], play: ['PUT', '/me/player/play'], pause: ['PUT', '/me/player/pause'] }[a];
  if (!ep) return;
  try { await spApi(...ep); } catch {}
  setTimeout(nowPlaying, 400);
}

// 5-hour usage window, as Claude Code reports it with every reply (rate_limit_event) -> gauge at the top of the bubble
function usage(ev) {
  const w = ev.type === 'rate_limit_event' && ev.rate_limit_info?.unifiedWindows?.five_hour;
  if (w && typeof w.utilization === 'number') { st.usage = { u: w.utilization, reset: w.resetsAt }; save(); send('settings', st); }   // no prewarm: the gauge isn't a setting change
}
// ---- quips for the wallpaper, written by Haiku in a throwaway session (no tools, no MCPs, not saved, not in the chat) ----
function haiku(prompt) {
  return new Promise(res => {
    const p = spawn('claude', ['-p', '--model', 'haiku', '--no-session-persistence', '--tools', '', '--strict-mcp-config',
      '--mcp-config', '{"mcpServers":{}}', '--output-format', 'stream-json', '--verbose'], { cwd: os.tmpdir(), windowsHide: true });
    let out = ''; p.stdout.on('data', d => out += d); p.on('error', () => res(''));
    p.on('close', () => { let r = '';                     // stream-json so the usage gauge also updates from these calls
      for (const l of out.split('\n')) { try { const ev = JSON.parse(l); usage(ev); if (ev.type === 'result') r = ev.result || ''; } catch {} }
      res(r.trim()); });
    p.stdin.end(prompt);
  });
}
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
  const txt = await write(`Write 10 short lines (max 55 characters each) that xxtremegoku, a small cyberpunk pixel-art companion living on the user's desktop wallpaper might say out of the blue.
Right now it is ${nowText()}. Be accurate about the time of day and whether it's the weekend.
Keep it easy-going: only about half the lines should be jokes, the rest plain friendly remarks. When funny, be dry and understated, never corny (no puns, no forced enthusiasm, no 'beep boop'). Lean on the user's interests: music production (FL Studio, 808s, mixing, sidechain), Bleach (bankai, Aizen, Kenpachi, Urahara), Devil May Cry (Dante, Vergil, style ranks, 'jackpot') and Cyberpunk / Night City. Mix: 3 funny lines that fit this time and day; 2 gentle, indirect, playful mentions of something you worked on together recently (never pushy, never a command); 5 jokes or fun remarks. Never describe your own features or abilities.
Lowercase, casual, no emojis, no hashtags, no quotation marks around lines. ${styleHint()}

${recentContext()}

Output ONLY a JSON array of 10 strings.`);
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
async function classify(artist) {                         // a new artist: Haiku sorts it into a genre once, saved for next time
  const keys = Object.keys(MUSIC.genre);
  const g = (await write(`Which ONE of these genre keys fits the music artist "${artist}"? Keys: ${keys.join(', ')}. Answer with the key only.`)).trim().toLowerCase();
  if (keys.includes(g)) { GENRES[artist] = g; fs.writeFile(GENRE_FILE, JSON.stringify(GENRES), () => {}); }
}
let lastSong = 0;
async function songQuip(s) {                               // at most one comment every 2 min, on ~65% of song changes
  if (!s.title || Date.now() - lastSong < 120e3 || Math.random() < .35) return;
  lastSong = Date.now();
  const artist = (s.artist || '').split(/,|&| feat\.?| x /i)[0].trim(), g = GENRES[artist];
  if (artist && !g) classify(artist);
  let line;
  if (Math.random() < .15) {                               // now and then a fresh one from Haiku, so it never gets stale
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

function startVoice() {
  const py = path.join(__dirname, 'voice', '.venv', 'Scripts', 'python.exe');
  voiceProc = spawn(py, [path.join(__dirname, 'voice', 'server.py')], { windowsHide: true });
  voiceProc.stdout.on('data', d => /ready/.test(d) && send('voice-ready'));
  voiceProc.stderr.on('data', d => console.log('[voice]', String(d).trim()));
  voiceProc.on('close', c => { console.log('[voice] exited', c); voiceProc = null; });
}
app.on('will-quit', () => { globalShortcut.unregisterAll(); cancel();
  if (fgProc) fgProc.kill();
  if (voiceProc) execFile('taskkill', ['/pid', String(voiceProc.pid), '/T', '/F'], { windowsHide: true }, () => {}); });
