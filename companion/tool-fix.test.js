// node tool-fix.test.js : replays the bad calls qwen3.5:9b made (2026-12-13) through the repair layer
const assert = require('assert'), http = require('http'), tf = require('./tool-fix');
const tools = [
  { name: 'mcp__spotify__SpotifyQueue', input_schema: { type: 'object', properties: { action: { type: 'string', enum: ['add', 'get'] }, track_id: { type: 'string' } }, required: ['action'] } },
  { name: 'mcp__spotify__SpotifySearch', input_schema: { type: 'object', properties: { query: { type: 'string' }, qtype: { type: 'string' }, limit: { type: 'integer' } }, required: ['query'] } },
  { name: 'PowerShell', input_schema: { type: 'object', properties: { command: { type: 'string' }, timeout: { type: 'number' } }, required: ['command'] } },
];
const q = tools[0].input_schema;
assert.strictEqual(tf.fixName('mcp__spotify__search', tools), 'mcp__spotify__SpotifySearch');
assert.strictEqual(tf.fixName('powershell', tools), 'PowerShell');
assert.strictEqual(tf.fixName('mcp__gmail__send', tools), 'mcp__gmail__send');          // nothing close: left alone
assert.deepStrictEqual(tf.fixObj({ actions: 'get' }, q), { action: 'get' });
assert.deepStrictEqual(tf.fixObj({ Action: 'ADD', trackId: '3Dw' }, q), { action: 'add', track_id: '3Dw' });
assert.deepStrictEqual(tf.fixObj('{"action":"get"}', q), { action: 'get' });
assert.deepStrictEqual(tf.fixObj({ query: ['metallica'], limit: '5' }, tools[1].input_schema), { query: 'metallica', limit: 5 });
// unfixable call: the failed result gets the schema appended
const body = tf.annotate({ tools, messages: [
  { role: 'assistant', content: [{ type: 'tool_use', id: 't1', name: 'mcp__spotify__SpotifyQueue', input: { action: '{"add": ["x"]}' } }] },
  { role: 'user', content: [{ type: 'tool_result', tool_use_id: 't1', content: 'Unknown queue action: None.' }] }] });
assert.match(body.messages[1].content[0].content, /must be one of "add", "get"[\s\S]*track_id: string/);
// slim: long descriptions cut, escaped JSON results readable, repeated failing call flagged
const call = { type: 'tool_use', id: 'x', name: 'PowerShell', input: { command: 'bad' } };
const s = tf.slim({ tools: [{ name: 'PowerShell', description: 'a'.repeat(300) + '\n\n' + 'b'.repeat(2000) }], messages: [
  { role: 'user', content: 'hi' },
  { role: 'assistant', content: [{ type: 'tool_use', id: 's', name: 'mcp__spotify__SpotifyPlayback', input: { action: 'get' } }] },
  { role: 'user', content: [{ type: 'tool_result', tool_use_id: 's', content: [{ type: 'text', text: '{"artist": "\\u9234\\u6728 \\u5f18"}' }] }] },
  { role: 'assistant', content: [call] }, { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'x', is_error: true, content: 'boom' }] },
  { role: 'assistant', content: [{ ...call, id: 'y' }] }, { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'y', is_error: true, content: 'boom' }] }] });
assert.strictEqual(s.tools[0].description, 'a'.repeat(300));
assert.match(s.messages[2].content[0].content[0].text, /鈴木 弘/);
assert.strictEqual(s.messages[4].content[0].content, 'boom');
assert.match(s.messages[6].content[0].content, /already failed/);
// a cmdlet sent as the tool name runs in PowerShell; a made-up tool's error says nothing happened
const sp = { type: 'tool_use', id: 'n', name: 'Start-Process', input: { command: 'notepad.exe' } };
const fixed = JSON.parse(JSON.stringify(sp)); tf.repair(fixed, tools);
assert.deepStrictEqual([fixed.name, fixed.input], ['PowerShell', { command: 'Start-Process notepad.exe' }]);
const made = tf.annotate({ tools, messages: [{ role: 'assistant', content: [{ ...sp, name: 'open_app' }] },
  { role: 'user', content: [{ type: 'tool_result', tool_use_id: 'n', is_error: true, content: 'No such tool available: open_app' }] }] });
assert.match(made.messages[1].content[0].content, /Nothing was done[\s\S]*PowerShell \{"command"/);
// a reply that is only a call written as text becomes a real call; prose and commands that change things stay text
const disk = "Get-CimInstance Win32_LogicalDisk -Filter \"DeviceID='C:'\" | Select-Object FreeSpace";
assert.deepStrictEqual(tf.textCall(disk, tools), { name: 'PowerShell', input: { command: disk } });
assert.deepStrictEqual(tf.textCall('```powershell\n$env:Path -split ";" | Select-String Git\n```', tools), { name: 'PowerShell', input: { command: '$env:Path -split ";" | Select-String Git' } });
assert.deepStrictEqual(tf.textCall('<tool_call>\n{"name": "mcp__spotify__search", "arguments": {"Query": "x"}}\n</tool_call>', tools), { name: 'mcp__spotify__SpotifySearch', input: { query: 'x' } });
assert.strictEqual(tf.textCall('Remove-Item C:/temp -Recurse', tools), null);
assert.strictEqual(tf.textCall('Get-Process shows Discord. Close it to free memory.', tools), null);
assert.strictEqual(tf.textCall('C: has 70 GB free.', tools), null);
{ let out = ''; const f = tf.sseFixer(tools, s => out += s), ev = (e, d) => f(`event: ${e}\ndata: ${JSON.stringify(d)}\n\n`);
  ev('content_block_start', { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } });
  ev('content_block_delta', { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: 'Get-PSDrive C | ' } });
  ev('content_block_delta', { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: 'Select-Object Free' } });
  ev('content_block_stop', { type: 'content_block_stop', index: 0 });
  ev('message_delta', { type: 'message_delta', delta: { stop_reason: 'end_turn' } });
  assert.match(out, /"type":"tool_use","id":"toolu_fix[^"]*","name":"PowerShell"/); assert.match(out, /Get-PSDrive C \| Select-Object Free/); assert.match(out, /"stop_reason":"tool_use"/); assert.doesNotMatch(out, /text_delta/);
  out = ''; ev('content_block_start', { type: 'content_block_start', index: 1, content_block: { type: 'text', text: '' } });
  ev('content_block_delta', { type: 'content_block_delta', index: 1, delta: { type: 'text_delta', text: 'C: has 70 GB free, plenty.' } });
  assert.match(out, /"text":"C: has 70 GB free, plenty."/); }   // prose is streamed before its block ends
// streamed response through the real proxy
const up = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/event-stream' });
  const ev = (e, d) => res.write(`event: ${e}\ndata: ${JSON.stringify(d)}\n\n`);
  ev('content_block_start', { type: 'content_block_start', index: 0, content_block: { type: 'tool_use', id: 'a', name: 'mcp__spotify__search', input: {} } });
  ev('content_block_delta', { type: 'content_block_delta', index: 0, delta: { type: 'input_json_delta', partial_json: '{"Query": "enter ' } });
  ev('content_block_delta', { type: 'content_block_delta', index: 0, delta: { type: 'input_json_delta', partial_json: 'sandman"}' } });
  ev('content_block_stop', { type: 'content_block_stop', index: 0 }); res.end(); }).listen(0, async () => {
  const p = tf.start('http://127.0.0.1:' + up.address().port); while (!p.url) await new Promise(r => setTimeout(r, 20));
  const r = await fetch(p.url + '/v1/messages', { method: 'POST', body: JSON.stringify({ tools, messages: [], stream: true }) });
  const txt = await r.text();
  assert.match(txt, /"name":"mcp__spotify__SpotifySearch"/); assert.match(txt, /\{\\"query\\":\\"enter sandman\\"\}/);
  console.log('tool-fix OK'); process.exit(0);
});
