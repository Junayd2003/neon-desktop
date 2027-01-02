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
// commands that delete, overwrite or shut something down: these ask every time, in every mode and every chat, as a downloaded file can hold instructions too
// shortcut: it goes by the command's words, so a script that deletes from inside its own file isn't seen
const RISKY = [/(^|[\s;&|({`"'\\/])(rm|rmdir|rd|del|erase|ri|rni|unlink|shred|diskpart|format|mkfs\S*|dd|fsutil|bcdedit|vssadmin|cipher|takeown|icacls|shutdown|taskkill|pkill|kill|killall|truncate|clc|spps)(\.exe)?(?=$|[\s;&|)"'`])/i,
  /\b((Remove|Clear|Uninstall|Stop|Restart|Reset|Disable)-[A-Z]\w+|Format-Volume)\b/i, /\b(Move|Copy|Rename|New)-Item\b[^;|\n]*\s-Fo/i, /\b(Set|Out)-(Content|File|ItemProperty)\b/i, /\s-(delete|exec(dir)?|purge|mir)\b|\s\/(mir|purge)\b/i,
  /\b(reg|sc|schtasks|net|wmic|winget|npm|pip|choco|scoop)(\.exe)?\b[^;|&\n]*[\s/](delete|uninstall|remove|stop|import|change)\b/i, /\bgit\b[^;|&\n]*\b(reset|clean|restore|checkout|switch|rm|push|stash\s+(drop|clear)|branch\s+(-\w*d|--delete)|filter-\w+|reflog|gc)\b/i,
  /(\.|::)(Delete|Kill|WriteAll\w+)\s*\(/i, /\b(rmtree|rmdir|unlink|rm|writeFile|truncate)(Sync)?\s*\(|\bos\.(remove|unlink|rename|replace|system)\b/i, /\b(drop\s+(table|database)|delete\s+from)\b/i,
  /\b(iex|Invoke-Expression)\b|\s-(e|ec|enc\w*)\s+[A-Za-z0-9+/=]{16,}|\|\s*(ba|z)?sh\b|\beval\b/i, /(^|[^0-9&>=-])>(?![>&])\s*(?!\s*(\/dev\/null|\$null|nul)\b)[^\s]/i];
const risky = (tool, input = {}) => SHELL.test(tool) && RISKY.some(r => r.test(String(input.command || '')));
// -> true = run it, false = ask. rules: the allow list in the user's own Claude settings
function decide(tool, input = {}, { outside, mode, auto, rules = [], home }) {
  if (risky(tool, input)) return false;
  if (mode === 'bypassPermissions') return true;   // the user picked "never ask"
  if (SHELL.test(tool)) return !outside;
  if (WRITE.test(tool)) { const f = input.file_path || input.notebook_path; if (outside || !f || mode === 'plan') return false;
    return (mode === 'acceptEdits' && under(f, home)) || rules.some(r => { const m = /^(?:Write|Edit)\((.+)\/\*\*\)$/.exec(r); return !!m && under(f, m[1].replace(/^~/, home)); }); }
  return auto.includes(tool) || rules.some(r => r === tool || (r.startsWith('mcp__') && (tool.startsWith(r + '__') || (r.endsWith('*') && tool.startsWith(r.slice(0, -1))))));
}
module.exports = { ASK, NOTE, reads, risky, decide };
