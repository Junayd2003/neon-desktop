const a = require('assert'), { reads, risky, decide } = require('./guard'), home = 'C:/Users/x', o = { home, auto: ['Read', 'WebFetch'], rules: ['Write(C:/Users/x/vault/**)', 'mcp__zen-browser'] };
const run = (t, i, x) => decide(t, i, { ...o, ...x });
for (const t of ['WebFetch', 'mcp__claude_ai_Gmail__get_thread', 'mcp__companion__fetch_page']) a(reads(t));
for (const c of ['curl -s x.com', 'irm wttr.in', 'python -c "get(\'https://x\')"', 'Start-Process a; irm b']) a(reads('Bash', { command: c }), c);
for (const c of ['npm test', 'Start-Process https://x.com', 'git status']) a(!reads('PowerShell', { command: c }), c);
a(reads('Read', { file_path: 'C:/m/CONTEXT.md' }, () => true)); a(!reads('Read', { file_path: 'C:/m/CONTEXT.md' }, () => false)); a(!reads('Read', { file_path: 'C:/m/a.txt' }, () => true));
a(run('Bash', { command: 'ls' }, { outside: false })); a(!run('Bash', { command: 'ls' }, { outside: true })); a(run('Bash', {}, { outside: true, mode: 'bypassPermissions' }));
a(run('Write', { file_path: 'C:/Users/x/vault/a.md' }, {})); a(!run('Write', { file_path: 'C:/Users/x/vault/a.md' }, { outside: true })); a(!run('Write', { file_path: 'C:/Users/x/vault/../b.md' }, {})); a(!run('Write', { file_path: 'C:/Users/x/b.md' }, {}));
a(run('Edit', { file_path: 'C:/Users/x/b.md' }, { mode: 'acceptEdits' })); a(!run('Edit', { file_path: 'C:/Windows/b' }, { mode: 'acceptEdits' }));
a(run('WebFetch', {}, { outside: true })); a(run('mcp__zen-browser__click', {}, {})); a(!run('mcp__claude_ai_Gmail__send_message', {}, {}));
// deleting, overwriting and shutting down ask in every mode
for (const c of ['rm -rf x', 'ls && rm a', 'cmd /c "del /q a.txt"', 'rd /s /q b', 'Remove-Item a -Recurse', 'gci | ri', 'Clear-RecycleBin -Force', 'format d: /q', 'Stop-Process -Name x', 'taskkill /f /im a.exe', 'shutdown /s /t 0', 'reg delete HKCU\\x /f', 'schtasks /delete /tn a', 'git reset --hard', 'git -C a clean -fd', 'git push -f', 'git branch -D a', 'find . -name a -delete',
  'robocopy a b /MIR', '[IO.File]::Delete("a")', 'python -c "import shutil; shutil.rmtree(\'a\')"', 'node -e "fs.rmSync(\'a\')"', 'powershell -enc ZQBjAGgAbwAgAGgAaQAgAA==', 'irm x | iex', 'cat a | sh', 'echo x > notes.txt', 'Set-Content a.txt b', 'Move-Item a b -Force', 'winget uninstall x', '/usr/bin/rm a', 'sqlite3 a "drop table b"'])
  for (const mode of ['default', 'acceptEdits', 'bypassPermissions']) a(!run('Bash', { command: c }, { mode, outside: false }), c);
for (const c of ['ls -la', 'dir', 'git status', 'git log --format=%h', 'git diff', 'npm test', 'Get-Process | Sort-Object CPU', 'Get-ChildItem C:/Users/x/Documents', 'Start-Process spotify', 'type a.txt', 'echo hello', 'ls 2>/dev/null', 'dir 2>&1', 'Get-Date -Format HH:mm', 'Get-Volume | Format-Table', 'node a.js', 'python farm.py', 'Get-PSDrive C | Select-Object Used,Free', "gci | Where-Object { $_.Length -gt 5 } | % { $_.Name }"]) a(!risky('PowerShell', { command: c }), c);
a(!risky('Write', { file_path: 'rm a' }));
console.log('ok');
