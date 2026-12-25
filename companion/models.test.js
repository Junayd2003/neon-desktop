// node models.test.js
const assert = require('assert'), { CLAUDE_MODELS, modelShort, findModel } = require('./models');
for (const [q, k] of [['opus', 'opus'], ['Opus 5.5', 'claude-opus-5-5'], ['switch to claude sonnet 5.6 please', 'claude-sonnet-5-6'], ['opus 5', 'claude-opus-5'],
  ['claude-haiku-4-5', 'claude-haiku-4-5'], ['opus 9', ''], ['opus 5.55', ''], ['fable', ''], ['claude', '']]) assert.strictEqual(findModel(q), k, q);
for (const k in CLAUDE_MODELS) assert.strictEqual(findModel(k), k);
assert.strictEqual(modelShort('opus'), 'Opus'); assert.strictEqual(modelShort('claude-fable-5-2'), 'Fable 5.2');
console.log('ok');
