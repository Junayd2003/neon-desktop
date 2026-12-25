// Tiny stdio MCP server for the companion. Two tools:
//  approve   = Claude Code's --permission-prompt-tool: asks the user in the companion's bubble (bridge on 127.0.0.1:8766)
//  set_model = switch his model when the user asks ("use opus"); applies from the next message
//  screenshot = capture the user's screen (overlay hidden) and return it as an image
const http = require('http');
const out = m => process.stdout.write(JSON.stringify(m) + '\n');
const reply = (id, result) => out({ jsonrpc: '2.0', id, result });

function post(path, a) {
  return new Promise(res => {
    const req = http.request({ host: '127.0.0.1', port: +process.env.COMPANION_PORT || 8766, path, method: 'POST' }, r => {
      let b = ''; r.on('data', d => b += d).on('end', () => res(b));
    });
    req.on('error', () => res(''));                // companion gone: '' = deny, never allow silently
    req.end(JSON.stringify(a));
  });
}
const { CLAUDE_MODELS, applyModels } = require('./models'); try { applyModels(JSON.parse(process.env.COMPANION_MODELS || '{}')); } catch {}   // + the ones learned since (main.js)
const MODELS = Object.keys(CLAUDE_MODELS);
// web_search: only for local models (COMPANION_WEB=1), which can't use Claude's server-side WebSearch. Bing's HTML page, no key.
// shortcut: scrapes Bing's result markup (DuckDuckGo answers bots with a 202 wall); if Bing changes it, results come back empty
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36', 'Accept-Language': 'en-GB,en;q=0.9' };
const unhtml = s => s.replace(/<[^>]+>/g, ' ').replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;|&ensp;/g, ' ').replace(/\s+/g, ' ').trim();
const realUrl = u => { u = u.replace(/&amp;/g, '&'); const m = u.match(/[?&]u=a1([^&]+)/);   // Bing's click-tracking link -> the real address
  try { return m ? Buffer.from(m[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString() : u; } catch { return u; } };
async function webSearch(q) {
  const h = await (await fetch('https://www.bing.com/search?q=' + encodeURIComponent(q) + '&setlang=en-GB', { headers: UA, signal: AbortSignal.timeout(15000) })).text();
  const out = [];
  for (const blk of h.split('<li class="b_algo"').slice(1)) {
    const a = blk.match(/<h2[^>]*>\s*<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/); if (!a) continue;
    const p = blk.match(/<p[^>]*>([\s\S]*?)<\/p>/) || blk.match(/class="b_caption"[^>]*>([\s\S]*?)<\/div>/);
    out.push(`${out.length + 1}. ${unhtml(a[2])}\n   ${realUrl(a[1])}\n   ${p ? unhtml(p[1]).slice(0, 260) : ''}`);
    if (out.length >= 6) break;
  }
  return out.length ? out.join('\n') + '\n\nUse mcp__companion__fetch_page on a result URL to read it.' : 'No results.';
}
// fetch_page: local models' page reader. WebFetch needs a second model pass over the page (slow on a 9B) and Claude Code's
// domain check refuses sites like bbc.com when it can't reach Anthropic; this returns the page's own text, trimmed.
async function fetchPage(url) {
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  const r = await fetch(url, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(15000) });
  const t = await r.text();
  if (!r.ok) return { text: `HTTP ${r.status} from ${url}. Try another result.`, err: true };
  const title = (t.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1];
  const body = /<html|<body|<div/i.test(t) ? unhtml(t.replace(/<(script|style|noscript|svg|nav|footer|header)\b[\s\S]*?<\/\1>/gi, ' ')) : t;
  return { text: (title ? unhtml(title) + '\n' : '') + url + '\n\n' + body.slice(0, 4000) + (body.length > 4000 ? '\n[...cut]' : '') };
}

require('readline').createInterface({ input: process.stdin }).on('line', line => {
  let m; try { m = JSON.parse(line); } catch { return; }
  if (m.method === 'initialize') return reply(m.id, { protocolVersion: m.params.protocolVersion,
    capabilities: { tools: {} }, serverInfo: { name: 'companion', version: '1.0.0' } });
  if (m.method === 'tools/list') return reply(m.id, { tools: [{ name: 'approve', description: 'Ask the user to approve a tool call',
    inputSchema: { type: 'object', properties: { tool_name: { type: 'string' }, input: { type: 'object' }, tool_use_id: { type: 'string' } },
      required: ['tool_name', 'input'] } },
    { name: 'set_model', description: 'Switch the companion to another Claude model when the user asks (e.g. "use opus", "go back to haiku", "use sonnet 5.5"). Plain haiku/sonnet/opus = the newest version; use a full id only when the user names a version. Takes effect from the next message.',
      inputSchema: { type: 'object', properties: { model: { type: 'string', enum: MODELS } }, required: ['model'] } },
    { name: 'screenshot', description: "Take a screenshot of the user's screen (your own bubble is hidden for it) and see it. Use for \"what's on my screen\" and similar questions.",
      inputSchema: { type: 'object', properties: {} } },
    ...(process.env.COMPANION_WEB ? [{ name: 'web_search', description: 'Search the web (Bing). Returns the top results: title, URL, snippet. Then use WebFetch on a URL to read the page. Use for news, weather, prices, facts you are unsure of, anything current.',
      inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } },
      { name: 'fetch_page', description: 'Read a web page: returns its title and visible text (first 4000 characters). Use on a URL from web_search.',
        inputSchema: { type: 'object', properties: { url: { type: 'string' } }, required: ['url'] } }] : [])].filter(t => !(process.env.COMPANION_WEB && t.name === 'set_model')) });   // local: set_model only knows Claude models
  if (m.method === 'tools/call' && m.params.name === 'screenshot') {
    return post('/screenshot', {}).then(b64 => reply(m.id, b64
      ? { content: [{ type: 'image', data: b64, mimeType: 'image/jpeg' }] }
      : { content: [{ type: 'text', text: 'Could not capture the screen.' }], isError: true }));
  }
  if (m.method === 'tools/call' && m.params.name === 'web_search') {
    return webSearch(String((m.params.arguments || {}).query || '')).then(t => reply(m.id, { content: [{ type: 'text', text: t }] }),
      e => reply(m.id, { content: [{ type: 'text', text: 'Search failed: ' + e.message }], isError: true }));
  }
  if (m.method === 'tools/call' && m.params.name === 'fetch_page') {
    return fetchPage(String((m.params.arguments || {}).url || '')).then(r => reply(m.id, { content: [{ type: 'text', text: r.text }], ...(r.err ? { isError: true } : {}) }),
      e => reply(m.id, { content: [{ type: 'text', text: 'Fetch failed: ' + e.message }], isError: true }));
  }
  if (m.method === 'tools/call' && m.params.name === 'set_model') {
    const model = (m.params.arguments || {}).model;
    if (!MODELS.includes(model)) return reply(m.id, { content: [{ type: 'text', text: 'Unknown model; use one of ' + MODELS.join(', ') }], isError: true });
    return post('/model', { model, tab: process.env.COMPANION_TAB }).then(b => reply(m.id, { content: [{ type: 'text', text: b === 'ok'
      ? `Switched to ${model}. It takes effect from the user's next message.` : 'Could not reach the companion.' }] }));
  }
  if (m.method === 'tools/call') {
    const a = m.params.arguments || {};
    // COMPANION_TAB (set by the companion when it starts claude): which chat tab is asking
    return post('/approve', { ...a, tab: process.env.COMPANION_TAB }).then(b => b === 'allow').then(ok => reply(m.id, { content: [{ type: 'text', text: JSON.stringify(ok
      ? { behavior: 'allow', updatedInput: a.input } : { behavior: 'deny', message: 'The user denied this in the companion bubble.' }) }] }));
  }
  if (m.id !== undefined) reply(m.id, {});          // ping etc.; notifications (no id) need no answer
});
