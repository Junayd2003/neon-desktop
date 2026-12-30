// Focus mode's rules: which programs get closed. tools/focusmode.cs carries them out; main.js runs it. One rule = { name, dir, exe, how }: a program whose path contains `dir` (and is called `exe`, when given).
// how: 'allow' = never touched; 'block' = closed, also when it's open already (asked first, so unsaved work gets its question); 'game' = closed as it starts, left alone if it was open already (closing could lose progress)
const ALLOW = [['Wallpaper Engine', '\\wallpaper_engine\\'], ['Lossless Scaling', '\\lossless scaling\\'], ['Steamworks', '\\steamworks shared\\'], ['Roblox Studio', '\\roblox\\', 'robloxstudiobeta']];
const GAMES = ['\\steamapps\\common\\', '\\riot games\\', '\\rockstar games\\', '\\ubisoft game launcher\\', '\\gog galaxy\\', '\\epic games\\launcher\\', '\\xboxgames\\', ':\\games\\', ':\\emulation\\', '\\tekken6-native-online\\', '\\ea games\\', "\\tom clancy's "];
const LAUNCHERS = ['steam', 'epicgameslauncher', 'eadesktop', 'battle.net', 'minecraftlauncher', 'minecraft', 'robloxplayerbeta', 'robloxplayerlauncher', 'robloxplayerinstaller'];
const ON = [/^discord$/i];                      // blocked unless you switch them off
const has = (a, r) => (a.dir + (a.exe ? a.exe + '.exe' : '')).toLowerCase().includes(r);
const isAllowed = a => ALLOW.some(([, d, e]) => has(a, d) && (!e || (a.run || a.exe || '').toLowerCase() === e));
const isGame = a => !isAllowed(a) && (GAMES.some(d => has(a, d)) || LAUNCHERS.includes((a.run || a.exe || '').toLowerCase()) || /^xbox$|minecraft/i.test(a.name));
// apps: the list from tools/focus-apps.ps1; set: { [app id]: true | false }, only what you changed; games: the switch for all of them
const wanted = (a, set, games) => set[a.id] ?? (isGame(a) ? games : ON.some(r => r.test(a.name)));
function rules(apps, set = {}, games = true) {
  const o = [], add = (how, name, dir, exe = '') => o.push({ how, name, dir: dir.toLowerCase(), exe: exe.toLowerCase() });
  for (const a of apps) if (a.id in set) add(!set[a.id] ? 'allow' : isGame(a) ? 'game' : 'block', a.name, a.dir, a.exe);   // your own choices come first
  if (!apps.some(a => /^discord$/i.test(a.name))) add('block', 'Discord', '\\appdata\\local\\discord\\');                      // also before the list has been read
  for (const a of apps) if (!(a.id in set) && ON.some(r => r.test(a.name))) add('block', a.name, a.dir, a.exe);
  for (const [n, d, e] of ALLOW) add('allow', n, d, e);
  if (games) { for (const a of apps) if (!(a.id in set) && isGame(a)) add('game', a.name, a.dir, a.exe); for (const e of LAUNCHERS) add('game', e, '\\', e); for (const d of GAMES) add('game', '', d); }
  return o;
}
// what the app list looks like in the drop-down
const view = (apps, set = {}, games = true) => apps.map(a => ({ id: a.id, name: a.name, game: isGame(a), on: !!wanted(a, set, games) })).sort((a, b) => a.name.localeCompare(b.name));
const wire = list => ['rules', ...list.map(r => [r.how, r.name, r.dir, r.exe].map(s => String(s).replace(/[\t\r\n]/g, ' ')).join('\t')), 'go'].join('\n') + '\n';
module.exports = { rules, view, wire, isGame };
