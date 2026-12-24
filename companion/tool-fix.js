// Tool-call repair proxy for non-Claude models running behind Claude Code (Ollama now; any Anthropic-compatible API works).
// Small models send near-miss tool calls: "actions" for "action", JSON inside a string, "ADD" for "add", made-up tool names.
// Claude Code hands MCP inputs to the server unchecked, the server fails with a useless error and the model loops.
// This sits between Claude Code and the model and checks every call against that tool's own schema (sent in the same request):
//  - responses: each tool_use gets its name and arguments repaired before Claude Code sees it
//  - requests: a failed tool result whose call still breaks the schema gets the exact expected arguments appended
// Works for every tool (built-in or any MCP server) because it only reads the schemas, never knows a tool by name.
const http = require('http');

const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const stem = s => norm(s).replace(/(es|s)$/, '');
function lev(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[b.length];
}
const types = s => !s ? [] : Array.isArray(s.type) ? s.type : s.type ? [s.type] : s.enum ? [typeof s.enum[0]] : [];

function fixName(name, tools) {
  if (!tools.length || tools.some(t => t.name === name)) return name;
  const n = norm(name), seg = x => norm(String(x).split('__').pop()), server = x => String(x).split('__')[1];
  const exact = tools.find(t => norm(t.name) === n); if (exact) return exact.name;
  // same MCP server, tool name contains what it asked for ("mcp__spotify__search" -> "mcp__spotify__SpotifySearch")
  const near = tools.filter(t => (!server(name) || server(t.name) === server(name)) && (seg(t.name).includes(seg(name)) || seg(name).includes(seg(t.name))));
  if (near.length === 1) return near[0].name;
  const best = tools.map(t => [t.name, lev(norm(t.name), n)]).sort((a, b) => a[1] - b[1])[0];
  return best[1] <= 3 ? best[0] : name;
}

function fixValue(v, s) {
  const ty = types(s); if (!s) return v;
  if (typeof v === 'string' && !ty.includes('string') && (ty.includes('object') || ty.includes('array'))) try { v = JSON.parse(v); } catch {}
  if (typeof v === 'string' && s.enum && !s.enum.includes(v)) { const m = s.enum.find(e => norm(e) === norm(v)); if (m !== undefined) v = m; }
  if (typeof v === 'string' && !ty.includes('string') && (ty.includes('number') || ty.includes('integer')) && v.trim() && !isNaN(+v)) v = +v;
  if (typeof v === 'string' && !ty.includes('string') && ty.includes('boolean') && /^(true|false)$/i.test(v)) v = /^t/i.test(v);
  if (typeof v === 'number' && ty.includes('string') && !ty.includes('number') && !ty.includes('integer')) v = String(v);
  if (Array.isArray(v) && v.length === 1 && !ty.includes('array') && ty.length) v = fixValue(v[0], s);
  else if (!Array.isArray(v) && v != null && ty.includes('array') && !ty.includes(typeof v)) v = [v];
  if (Array.isArray(v) && s.items) v = v.map(x => fixValue(x, s.items));
  if (v && typeof v === 'object' && !Array.isArray(v) && s.properties) v = fixObj(v, s);
  return v;
}
function fixObj(o, s) {
  if (typeof o === 'string') try { o = JSON.parse(o); } catch { return o; }
  if (!o || typeof o !== 'object' || Array.isArray(o)) return o;
  const props = s?.properties || {}, keys = Object.keys(props), out = {};
  if (!keys.length) return o;
  for (const [k, v] of Object.entries(o)) {
    let key = k in props ? k : keys.find(p => norm(p) === norm(k)) || keys.find(p => stem(p) === stem(k)) || keys.find(p => !(p in o) && lev(norm(p), norm(k)) <= 2);
    if (!key || key in out) key = k;
    out[key] = fixValue(v, props[key]);
  }
  return out;
}

function problems(o, s) {                          // top-level check: enough to tell the model what it got wrong
  const props = s?.properties || {}, out = [];
  if (!o || typeof o !== 'object') return ['arguments must be a JSON object'];
  for (const r of s?.required || []) if (!(r in o)) out.push(`missing required "${r}"`);
  if (Object.keys(props).length) for (const k of Object.keys(o)) if (!(k in props)) out.push(`unknown argument "${k}"`);
  for (const [k, v] of Object.entries(o)) { const p = props[k]; if (!p) continue;
    if (p.enum && !p.enum.includes(v)) out.push(`"${k}" must be one of ${p.enum.map(e => JSON.stringify(e)).join(', ')}`);
    const ty = types(p), t = Array.isArray(v) ? 'array' : v === null ? 'null' : Number.isInteger(v) ? 'integer' : typeof v;
    if (ty.length && !ty.includes(t) && !(t === 'integer' && ty.includes('number'))) out.push(`"${k}" must be ${ty.join(' or ')}, got ${t}`); }
  return out;
}
function hint(tool) {
  const s = tool.input_schema || {}, req = s.required || [];
  const args = Object.entries(s.properties || {}).map(([k, p]) => `  ${k}${req.includes(k) ? ' (required)' : ''}: ${p.enum ? p.enum.map(e => JSON.stringify(e)).join(' | ') : types(p).join(' | ') || 'any'}${p.description ? ' - ' + String(p.description).replace(/\s+/g, ' ').slice(0, 90) : ''}`);
  return `${tool.name} arguments:\n${args.join('\n') || '  (none)'}`;
}

// request side: append the schema to failed results of calls that still break it (every message, so the prompt prefix stays stable)
function annotate(body) {
  const tools = body.tools || [], msgs = body.messages || [];
  for (let i = 1; i < msgs.length; i++) {
    const m = msgs[i], prev = msgs[i - 1]; if (m.role !== 'user' || !Array.isArray(m.content) || !Array.isArray(prev?.content)) continue;
    for (const r of m.content) {
      if (r.type !== 'tool_result') continue;
      const call = prev.content.find(c => c.type === 'tool_use' && c.id === r.tool_use_id), tool = call && tools.find(t => t.name === call.name);
      const text = typeof r.content === 'string' ? r.content : (r.content || []).map(c => c.text || '').join(' ');
      if (call && !tool && tools.length) {   // made-up tool: the model tends to report the job as done anyway
        const note = `\n\n[tool-fix] Nothing was done: there is no tool named "${call.name}". Your tools are: ${tools.map(t => t.name).join(', ')}. Shell commands go in PowerShell {"command": "..."}.`;
        if (typeof r.content === 'string' || r.content == null) r.content = (r.content || '') + note; else r.content.push({ type: 'text', text: note });
        continue;
      }
      if (!tool || !(r.is_error || /error|unknown|invalid|missing|required|not found|unexpected|no such/i.test(text))) continue;
      const bad = problems(call.input, tool.input_schema); if (!bad.length) continue;
      const note = `\n\n[tool-fix] Your call to ${tool.name} did not match its schema: ${bad.join('; ')}.\n${hint(tool)}\nCall it again with exactly these argument names and types.`;
      if (typeof r.content === 'string' || r.content == null) r.content = (r.content || '') + note; else r.content.push({ type: 'text', text: note });
    }
  }
  return body;
}
// request side, for a small model's sake (measured on qwen3.5:9b, 2026-12-13):
//  - long tool descriptions are cut at a paragraph break (PowerShell's alone is 9k chars; fewer tokens = faster, less to misread)
//  - JSON tool results are re-printed with real characters: from "鈴木 弘" the model guessed the artist wrong
//  - a failed call that exactly repeats an earlier failed call gets told to stop looping
const DESC_MAX = 1200;
const cut = d => { if (typeof d !== 'string' || d.length <= DESC_MAX) return d; const i = d.lastIndexOf('\n\n', DESC_MAX); return d.slice(0, i > 200 ? i : DESC_MAX).trim(); };
const unescapeJson = t => { const s = t.trim(); if (!/^[[{]/.test(s) || !/\\u[0-9a-f]{4}/i.test(s)) return t; try { return JSON.stringify(JSON.parse(s), null, 1); } catch { return t; } };
function slim(body) {
  for (const t of body.tools || []) t.description = cut(t.description);
  const seen = new Set(), msgs = body.messages || [];
  for (let i = 1; i < msgs.length; i++) {
    const m = msgs[i], prev = msgs[i - 1]; if (m.role !== 'user' || !Array.isArray(m.content)) continue;
    for (const r of m.content) {
      if (r.type !== 'tool_result') continue;
      if (typeof r.content === 'string') r.content = unescapeJson(r.content);
      else if (Array.isArray(r.content)) for (const c of r.content) if (c.type === 'text') c.text = unescapeJson(c.text);
      const call = Array.isArray(prev?.content) && prev.content.find(c => c.type === 'tool_use' && c.id === r.tool_use_id); if (!call || !r.is_error) continue;
      const sig = call.name + JSON.stringify(call.input);
      if (seen.has(sig)) { const note = `\n\n[tool-fix] This exact call already failed earlier. Do not repeat it: change the arguments, use another tool, or answer with what you have.`;
        if (typeof r.content === 'string' || r.content == null) r.content = (r.content || '') + note; else r.content.push({ type: 'text', text: note }); }
      seen.add(sig);
    }
  }
  return body;
}
// a shell command sent as the tool name ("Start-Process" {"command": "notepad.exe"}): run it in the shell tool instead
function asShell(block, tools) {
  const sh = tools.find(t => /^(PowerShell|Bash)$/.test(t.name) && t.input_schema?.properties?.command);
  if (!sh || tools.some(t => t.name === block.name) || !/^[A-Za-z]+-[A-Za-z]+$/.test(block.name)) return false;
  const args = block.input && typeof block.input === 'object' ? Object.values(block.input).map(v => typeof v === 'string' ? (/\s/.test(v) ? `'${v.replace(/'/g, "''")}'` : v) : JSON.stringify(v)) : [String(block.input || '')];
  Object.assign(block, { name: sh.name, input: { command: [block.name, ...args].join(' ').trim() } });
  return true;
}
function repair(block, tools) {                   // one tool_use block, in place
  block.name = fixName(block.name, tools);
  if (asShell(block, tools)) return block;
  const tool = tools.find(t => t.name === block.name);
  if (tool) block.input = fixObj(block.input, tool.input_schema);
  else if (typeof block.input === 'string') try { block.input = JSON.parse(block.input); } catch {}
  return block;
}

// a reply that is ONLY a tool call written as text never runs (and never shows as a tool line). Seen on qwen3.5:9b:
// the whole answer was a bare PowerShell command. Turned into a real tool_use: a <tool_call>/JSON call naming a real tool,
// or a short read-only PowerShell command (Get-/Select-/Measure-... only: a command the user asked to SEE is never run if it changes anything)
const LOOKS_CODE = /^\s*(```|<tool_call>|\{\s*"name"|[A-Z][a-z]+-[A-Z]|\$|\(\s*[A-Z$])/;
const SAFE_VERBS = /^(Get|Select|Measure|Test|Where|Sort|Format|Group|Resolve|Find|ConvertTo|ConvertFrom|Join|Split|Compare)$/;
function textCall(text, tools) {
  let t = String(text).trim().replace(/^```[a-z]*[ \t]*\n?/i, '').replace(/\n?```$/, '').trim();
  const tc = t.match(/^<tool_call>\s*([\s\S]*?)\s*(<\/tool_call>)?$/); if (tc) t = tc[1];
  if (/^\{/.test(t)) try { const j = JSON.parse(t), name = fixName(j.name, tools), tool = tools.find(x => x.name === name);
    if (tool) return { name, input: fixObj(j.arguments ?? j.input ?? j.parameters ?? {}, tool.input_schema) }; } catch {}
  const sh = tools.find(x => x.name === 'PowerShell' && x.input_schema?.properties?.command);
  const verbs = [...t.matchAll(/(?:^|[\s|;(])([A-Z][a-z]+)-[A-Z][A-Za-z]+/g)].map(m => m[1]);
  if (sh && LOOKS_CODE.test(t) && t.length < 600 && t.split('\n').length <= 3 && verbs.length && verbs.every(v => SAFE_VERBS.test(v)) && !/>|\b(rm|del|kill|iex)\b/i.test(t) && !/[.!?]\s+[A-Z][a-z]/.test(t))
    return { name: sh.name, input: { command: t } };
  return null;
}
const newId = i => 'toolu_fix' + Date.now().toString(36) + i;

// response side, streamed: hold each tool_use block until it's complete, repair it, then send it on in one piece.
// Text blocks pass straight through, unless they start like code: those are held to the end and may become a tool call.
function sseFixer(tools, write) {
  let buf = '', converted = false; const held = {}, text = {};
  const emit = (ev, d) => write(`event: ${ev}\ndata: ${JSON.stringify(d)}\n\n`);
  const flush = (i, h) => { delete text[i]; emit('content_block_start', h.d); if (h.text) emit('content_block_delta', { type: 'content_block_delta', index: +i, delta: { type: 'text_delta', text: h.text } }); };
  return chunk => {
    buf += chunk; let i;
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const raw = buf.slice(0, i + 2); buf = buf.slice(i + 2);
      const line = raw.split('\n').find(l => l.startsWith('data:')); let d = null;
      try { d = line && JSON.parse(line.slice(5)); } catch {}
      if (d?.type === 'content_block_start' && d.content_block?.type === 'text') { text[d.index] = { d, text: d.content_block.text || '' }; continue; }
      if (d?.type === 'content_block_delta' && text[d.index] && d.delta?.type === 'text_delta') {
        const h = text[d.index]; h.text += d.delta.text || '';
        if (h.text.trim().length >= 12 && !LOOKS_CODE.test(h.text)) flush(d.index, h);   // ordinary prose: stream it from here on
        continue;
      }
      if (d?.type === 'content_block_stop' && text[d.index]) {
        const h = text[d.index], call = !converted && textCall(h.text, tools);
        if (!call) { flush(d.index, h); write(raw); continue; }
        delete text[d.index]; converted = true;
        emit('content_block_start', { type: 'content_block_start', index: d.index, content_block: { type: 'tool_use', id: newId(d.index), name: call.name, input: {} } });
        emit('content_block_delta', { type: 'content_block_delta', index: d.index, delta: { type: 'input_json_delta', partial_json: JSON.stringify(call.input) } });
        write(raw); continue;
      }
      if (d?.type === 'message_delta' && converted && d.delta?.stop_reason === 'end_turn') { emit('message_delta', { ...d, delta: { ...d.delta, stop_reason: 'tool_use' } }); continue; }
      if (d?.type === 'content_block_start' && d.content_block?.type === 'tool_use') { held[d.index] = { d, json: '' }; continue; }
      if (d?.type === 'content_block_delta' && held[d.index] && d.delta?.type === 'input_json_delta') { held[d.index].json += d.delta.partial_json || ''; continue; }
      if (d?.type === 'content_block_stop' && held[d.index]) {
        const h = held[d.index]; delete held[d.index]; const b = { ...h.d.content_block };
        let input = b.input && Object.keys(b.input).length ? b.input : {};
        if (h.json) try { input = JSON.parse(h.json); } catch { input = h.json; }
        repair(Object.assign(b, { input }), tools);
        emit('content_block_start', { ...h.d, content_block: { ...b, input: {} } });
        emit('content_block_delta', { type: 'content_block_delta', index: d.index, delta: { type: 'input_json_delta', partial_json: typeof b.input === 'string' ? b.input : JSON.stringify(b.input) } });
        write(raw); continue;
      }
      write(raw);
    }
  };
}

function start(upstream, ready) {   // ready: awaited before each request (starts the model server if it's off)
  const up = new URL(upstream), proxy = { url: null };
  const srv = http.createServer((req, res) => {
    const chunks = []; req.on('data', c => chunks.push(c)); req.on('end', async () => {
      if (ready) await ready().catch(() => {});
      let body = Buffer.concat(chunks), tools = null;
      if (req.method === 'POST' && /\/v1\/messages(\?|$)/.test(req.url)) try { const j = JSON.parse(body); tools = j.tools || []; body = Buffer.from(JSON.stringify(annotate(slim(j)))); } catch {}
      const headers = { ...req.headers, host: up.host, 'content-length': body.length }; delete headers['accept-encoding'];
      const out = http.request({ hostname: up.hostname, port: up.port, path: req.url, method: req.method, headers }, r => {
        if (!tools || !tools.length) { res.writeHead(r.statusCode, r.headers); return r.pipe(res); }
        const h = { ...r.headers }; delete h['content-length'];
        res.writeHead(r.statusCode, h); r.setEncoding('utf8');
        if (/event-stream/.test(r.headers['content-type'] || '')) { const f = sseFixer(tools, s => res.write(s)); r.on('data', f); r.on('end', () => res.end()); return; }
        let all = ''; r.on('data', c => all += c); r.on('end', () => {
          try { const j = JSON.parse(all), c = j.content || []; for (const b of c) if (b.type === 'tool_use') repair(b, tools);
            const t = !c.some(b => b.type === 'tool_use') && c.findIndex(b => b.type === 'text' && textCall(b.text, tools));
            if (t >= 0 && t !== false) { const call = textCall(c[t].text, tools); c[t] = { type: 'tool_use', id: newId(t), ...call }; if (j.stop_reason === 'end_turn') j.stop_reason = 'tool_use'; }
            all = JSON.stringify(j); } catch {}
          res.end(all);
        });
      });
      out.on('error', e => { if (!res.headersSent) res.writeHead(502); res.end(String(e.message)); });
      out.end(body);
    });
  });
  srv.listen(0, '127.0.0.1', () => { proxy.url = `http://127.0.0.1:${srv.address().port}`; });
  srv.on('error', () => {});
  return proxy;
}

module.exports = { start, fixName, fixObj, problems, annotate, slim, repair, textCall, sseFixer };
