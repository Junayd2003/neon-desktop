// node models.test.js
const assert = require('assert'), { CLAUDE_MODELS, modelShort, findModel, modelNews, applyModels } = require('./models');
for (const [q, k] of [['opus', 'opus'], ['Opus 5.5', 'claude-opus-5-5'], ['switch to claude sonnet 5.6 please', 'claude-sonnet-5-6'], ['opus 5', 'claude-opus-5'],
  ['claude-haiku-4-5', 'claude-haiku-4-5'], ['opus 9', ''], ['opus 5.55', ''], ['fable', ''], ['claude', '']]) assert.strictEqual(findModel(q), k, q);
for (const k in CLAUDE_MODELS) assert.strictEqual(findModel(k), k);
assert.strictEqual(modelShort('opus'), 'Opus'); assert.strictEqual(modelShort('claude-fable-5-2'), 'Fable 5.2');
const md = '| claude-opus-5-7 | Active | N/A |\n| claude-opus-5-6 | Active | N/A |\n| claude-mythos-5-2 | Active | N/A |\n| claude-haiku-4-5-20251001 | Retired | x |\n| claude-opus-4-5-20251101 | Deprecated | x |\n| claude-opus-4-20250514 | Retired | x |';
const n = modelNews(md); assert.deepStrictEqual(n, { add: { 'claude-opus-5-7': 'Opus 5.7' }, gone: ['claude-haiku-4-5'] });
assert.deepStrictEqual(modelNews('<html>down</html>'), { add: {}, gone: [] });   // page moved or broken: nothing changes
applyModels(n); applyModels(n); assert.deepStrictEqual(Object.keys(CLAUDE_MODELS).slice(0, 5), ['haiku', 'sonnet', 'opus', 'claude-opus-5-7', 'claude-opus-5-6']);
assert(!CLAUDE_MODELS['claude-haiku-4-5']); assert.strictEqual(findModel('opus 5.7'), 'claude-opus-5-7'); assert.deepStrictEqual(modelNews(md), { add: {}, gone: [] });
console.log('ok');
