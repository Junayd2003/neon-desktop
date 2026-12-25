// The Claude models on offer, in one place: main.js and approve-mcp.js require it, index.html loads it as a script.
// Checked against Claude Code on 2026-12-25; new release = add a line. haiku / sonnet / opus always follow the newest version.
const CLAUDE_MODELS = {
  haiku: 'Haiku · latest', sonnet: 'Sonnet · latest', opus: 'Opus · latest',
  'claude-opus-5-6': 'Opus 5.6', 'claude-opus-5-5': 'Opus 5.5', 'claude-opus-5': 'Opus 5',
  'claude-opus-4-8': 'Opus 4.8', 'claude-opus-4-7': 'Opus 4.7', 'claude-opus-4-6': 'Opus 4.6',
  'claude-sonnet-5-6': 'Sonnet 5.6', 'claude-sonnet-5-5': 'Sonnet 5.5', 'claude-sonnet-5': 'Sonnet 5', 'claude-sonnet-4-6': 'Sonnet 4.6',
  'claude-haiku-5-5': 'Haiku 5.5', 'claude-haiku-4-5': 'Haiku 4.5',
  'claude-fable-5-2': 'Fable 5.2 · credits', 'claude-fable-5-1': 'Fable 5.1 · credits', 'claude-fable-5': 'Fable 5 · credits',   // refused unless the account has usage credits
};
const modelShort = k => (CLAUDE_MODELS[k] || k).split(' · ')[0];
// "opus 5.5", "claude-opus-5-5", "switch to claude opus" -> its key; '' = none named, or a version not on the list
function findModel(text) {
  const m = String(text).toLowerCase().match(/\b(haiku|sonnet|opus|fable)\b(?:[\s-]*(\d+(?:[.-]\d+)?))?/); if (!m) return '';
  const k = m[2] ? `claude-${m[1]}-${m[2].replace('.', '-')}` : m[1];
  return CLAUDE_MODELS[k] ? k : '';
}
if (typeof module !== 'undefined') module.exports = { CLAUDE_MODELS, modelShort, findModel };
