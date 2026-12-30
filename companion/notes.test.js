const a = require('assert'), fs = require('fs'), path = require('path'), os = require('os'), t = fs.mkdtempSync(path.join(os.tmpdir(), 'notes-'));
(async () => { try {
  fs.mkdirSync(path.join(t, '00 - Inbox')); const f = path.join(t, '00 - Inbox', 'Quick notes.md'); fs.writeFileSync(f, 'mine, no newline'); const add = require('./notes')({ vaults: () => [path.join(t, 'gone'), t] });
  a.strictEqual((await add({ text: 'cosets partition G' })).ok, 'Quick notes.md'); a(/^mine, no newline\n- \d{4}-\d\d-\d\d \d\d:\d\d cosets partition G\n$/.test(fs.readFileSync(f, 'utf8'))); a((await add({ text: ' ' })).err); a((await require('./notes')({ vaults: () => [] })({ text: 'x' })).err); console.log('ok');
} finally { fs.rmSync(t, { recursive: true, force: true }); } })().catch(e => { console.log(e); process.exit(1); });
