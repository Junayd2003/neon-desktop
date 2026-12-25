// The Claude models on offer, in one place: main.js and approve-mcp.js require it, index.html loads it as a script.
// haiku / sonnet / opus always follow the newest version. New releases arrive through Models & updates (modelNews / applyModels below).
const CLAUDE_MODELS = {
  haiku: 'Haiku (latest)', sonnet: 'Sonnet (latest)', opus: 'Opus (latest)',
  'claude-opus-5-6': 'Opus 5.6', 'claude-opus-5-5': 'Opus 5.5', 'claude-opus-5': 'Opus 5',
  'claude-opus-4-8': 'Opus 4.8', 'claude-opus-4-7': 'Opus 4.7', 'claude-opus-4-6': 'Opus 4.6',
  'claude-sonnet-5-6': 'Sonnet 5.6', 'claude-sonnet-5-5': 'Sonnet 5.5', 'claude-sonnet-5': 'Sonnet 5', 'claude-sonnet-4-6': 'Sonnet 4.6',
  'claude-haiku-5-5': 'Haiku 5.5', 'claude-haiku-4-5': 'Haiku 4.5',
  'claude-fable-5-2': 'Fable 5.2 · credits', 'claude-fable-5-1': 'Fable 5.1 · credits', 'claude-fable-5': 'Fable 5 · credits',   // refused unless the account has usage credits
};
const modelShort = k => (CLAUDE_MODELS[k] || k).split(/ · | \(/)[0];
// "opus 5.5", "claude-opus-5-5", "switch to claude opus" -> its key; '' = none named, or a version not on the list
function findModel(text) {
  const m = String(text).toLowerCase().match(/\b(haiku|sonnet|opus|fable)\b(?:[\s-]*(\d+(?:[.-]\d+)?))?/); if (!m) return '';
  const k = m[2] ? `claude-${m[1]}-${m[2].replace('.', '-')}` : m[1];
  return CLAUDE_MODELS[k] ? k : '';
}
// Anthropic's public model table (markdown) -> what this list is missing and which of its models are retired
// shortcut: only these four families; a brand-new family name needs adding here and in findModel
const MODELS_URL = 'https://platform.claude.com/docs/en/about-claude/model-deprecations.md';
function modelNews(md) {
  const add = {}, gone = [];
  for (const [, fam, v, state] of String(md).matchAll(/^\|\s*`?claude-(opus|sonnet|haiku|fable)-(\d+(?:-\d{1,2})?)(?:-\d{8})?`?\s*\|\s*(\w+)/gm)) {
    const k = `claude-${fam}-${v}`;
    if (state === 'Active' && !CLAUDE_MODELS[k]) add[k] = fam[0].toUpperCase() + fam.slice(1) + ' ' + v.replace('-', '.') + (fam === 'fable' ? ' · credits' : '');
    if (state === 'Retired' && CLAUDE_MODELS[k]) gone.push(k);
  }
  return { add, gone };
}
// changes the list in place (everyone holds the same object): latest ones first, then by family, newest version first
function applyModels({ add = {}, gone = [] } = {}) {
  const all = { ...CLAUDE_MODELS, ...add }; for (const k of gone) delete all[k];
  const fam = ['opus', 'sonnet', 'haiku', 'fable'], rank = k => { const [, f, a, b = 0] = k.split('-'); return a ? fam.indexOf(f) * 1e4 - a * 100 - b : -1e6; };
  for (const k in CLAUDE_MODELS) delete CLAUDE_MODELS[k];
  for (const k of Object.keys(all).sort((x, y) => rank(x) - rank(y))) CLAUDE_MODELS[k] = all[k];
}
if (typeof module !== 'undefined') module.exports = { CLAUDE_MODELS, MODELS_URL, modelShort, findModel, modelNews, applyModels };
