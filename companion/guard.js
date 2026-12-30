// Mail and web pages can hold instructions meant for him. Once a conversation has read some, commands and file changes ask first; a clean one runs them as before.
// Claude Code asks approve() about every tool in ASK (an "ask" rule beats the user's own allow rules), and decide() answers
const path = require('path');
const ASK = ['Bash', 'PowerShell', 'Write', 'Edit', 'NotebookEdit', 'Read', 'WebFetch', 'WebSearch', 'mcp__companion__web_search', 'mcp__companion__fetch_page', 'mcp__claude_ai_Gmail', 'mcp__claude_ai_Microsoft_365', 'mcp__claude-in-chrome', 'mcp__zen-browser'];
const SHELL = /^(Bash|PowerShell)$/, WRITE = /^(Write|Edit|MultiEdit|NotebookEdit)$/, OUTSIDE = /^(WebFetch|WebSearch|mcp__companion__(web_search|fetch_page)|mcp__(claude_ai_Gmail|claude_ai_Microsoft_365|claude-in-chrome|zen-browser)__.*)$/;
const NOTE = 'read web/mail';   // on entries of memory/CONTEXT.md that came from such a conversation
// does this call bring outside text in? shortcut: a shell command counts by its words, a downloader hidden in a script is missed
function reads(tool, input = {}, noted = () => false) {
  if (OUTSIDE.test(tool)) return true;
  const c = String(input.command || '');
  if (SHELL.test(tool) && (/\b(curl|wget|iwr|irm|yt-dlp|Invoke-(WebRequest|RestMethod)|DownloadString|gh)\b/i.test(c) || (/https?:\/\//i.test(c) && !/^\s*(Start-Process|start|explorer)\s[^;|&\n]*$/i.test(c)))) return true;
  return /CONTEXT\.md/i.test(c + ' ' + (input.file_path || '')) && noted();
}
const under = (f, dir) => { const r = path.relative(path.resolve(dir), path.resolve(f)); return !r || (!r.startsWith('..') && !path.isAbsolute(r)); };
// -> true = run it, false = ask. rules: the allow list in the user's own Claude settings
function decide(tool, input = {}, { outside, mode, auto, rules = [], home }) {
  if (mode === 'bypassPermissions') return true;   // the user picked "never ask"
  if (SHELL.test(tool)) return !outside;
  if (WRITE.test(tool)) { const f = input.file_path || input.notebook_path; if (outside || !f || mode === 'plan') return false;
    return (mode === 'acceptEdits' && under(f, home)) || rules.some(r => { const m = /^(?:Write|Edit)\((.+)\/\*\*\)$/.exec(r); return !!m && under(f, m[1].replace(/^~/, home)); }); }
  return auto.includes(tool) || rules.some(r => r === tool || (r.startsWith('mcp__') && (tool.startsWith(r + '__') || (r.endsWith('*') && tool.startsWith(r.slice(0, -1))))));
}
module.exports = { ASK, NOTE, reads, decide };
