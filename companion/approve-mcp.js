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
const MODELS = ['haiku', 'sonnet', 'opus'];

require('readline').createInterface({ input: process.stdin }).on('line', line => {
  let m; try { m = JSON.parse(line); } catch { return; }
  if (m.method === 'initialize') return reply(m.id, { protocolVersion: m.params.protocolVersion,
    capabilities: { tools: {} }, serverInfo: { name: 'companion', version: '1.0.0' } });
  if (m.method === 'tools/list') return reply(m.id, { tools: [{ name: 'approve', description: 'Ask the user to approve a tool call',
    inputSchema: { type: 'object', properties: { tool_name: { type: 'string' }, input: { type: 'object' }, tool_use_id: { type: 'string' } },
      required: ['tool_name', 'input'] } },
    { name: 'set_model', description: 'Switch the companion to another Claude model when the user asks (e.g. "use opus", "go back to haiku"). Takes effect from the next message.',
      inputSchema: { type: 'object', properties: { model: { type: 'string', enum: MODELS } }, required: ['model'] } },
    { name: 'screenshot', description: "Take a screenshot of the user's screen (your own bubble is hidden for it) and see it. Use for \"what's on my screen\" and similar questions.",
      inputSchema: { type: 'object', properties: {} } }] });
  if (m.method === 'tools/call' && m.params.name === 'screenshot') {
    return post('/screenshot', {}).then(b64 => reply(m.id, b64
      ? { content: [{ type: 'image', data: b64, mimeType: 'image/jpeg' }] }
      : { content: [{ type: 'text', text: 'Could not capture the screen.' }], isError: true }));
  }
  if (m.method === 'tools/call' && m.params.name === 'set_model') {
    const model = (m.params.arguments || {}).model;
    if (!MODELS.includes(model)) return reply(m.id, { content: [{ type: 'text', text: 'Unknown model; use one of ' + MODELS.join(', ') }], isError: true });
    return post('/model', { model }).then(b => reply(m.id, { content: [{ type: 'text', text: b === 'ok'
      ? `Switched to ${model}. It takes effect from the user's next message.` : 'Could not reach the companion.' }] }));
  }
  if (m.method === 'tools/call') {
    const a = m.params.arguments || {};
    return post('/approve', a).then(b => b === 'allow').then(ok => reply(m.id, { content: [{ type: 'text', text: JSON.stringify(ok
      ? { behavior: 'allow', updatedInput: a.input } : { behavior: 'deny', message: 'The user denied this in the companion bubble.' }) }] }));
  }
  if (m.id !== undefined) reply(m.id, {});          // ping etc.; notifications (no id) need no answer
});
