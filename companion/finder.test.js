const a = require('assert'), fs = require('fs'), path = require('path'), os = require('os'), make = require('./finder'), { score } = make;
a(score('FL Studio 2026', ['fl']) > score('Netflix', ['fl'])); a(!score('Word', ['fl'])); a(score('Discord', ['discord']) > score('Discord Canary', ['discord'])); a(score('Lecture 7 cosets.pdf', ['coset', 'lec']) > 0);
const t = fs.mkdtempSync(path.join(os.tmpdir(), 'find-')), put = (f, s = 'x') => { const p = path.join(t, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); return p; };
put('menu/FL Studio.lnk'); put('menu/Uninstall FL Studio.lnk'); put('menu/Discord.lnk'); put('vault/Algebra/Cosets.md', '# Cosets\nLagrange says the order divides.'); put('vault/.obsidian/x.md'); put('docs/fl notes.pdf'); put('docs/run fl.bat');
const walk = async (r, d, keep, skip) => { const o = []; const go = (p, n) => { for (const e of fs.readdirSync(p, { withFileTypes: true })) { const q = path.join(p, e.name); if (e.isDirectory()) { if (n < d && !skip(e.name)) go(q, n + 1); } else if (keep(e.name)) o.push(q.replace(/\\/g, '/')); } }; go(r, 0); return o; };
const did = []; let off = false;
const f = make({ walk, listFiles: async () => ['docs/fl notes.pdf', 'docs/run fl.bat', 'vault/Algebra/Cosets.md'], storeApps: async () => [{ n: 'FL Store Thing', id: 'X!Y' }], open: async p => (did.push(['open', path.basename(p)]), ''), show: p => did.push(['show', path.basename(p)]), url: async u => did.push(['url', u]), blocked: n => off && n === 'Discord', home: t, menus: [path.join(t, 'menu')], vaults: () => [path.join(t, 'vault')] });
(async () => {
  try {
    const find = async q => (await f.search(q)).l; a.deepStrictEqual(await find(' '), []); await new Promise(r => setTimeout(r, 50)); a.strictEqual((await f.search('fl')).more, false); let l = await find('fl'); a.strictEqual(l[0].n, 'FL Studio'); a(!l.some(x => /Uninstall/.test(x.n))); a(l.some(x => x.n === 'FL Store Thing')); a(l.some(x => x.k === 'file' && x.n === 'fl notes.pdf')); a(!('x' in l[0]));
    a.strictEqual(await f.open(l[0].id), ''); a.deepStrictEqual(did.pop(), ['open', 'FL Studio.lnk']); await f.open(l.find(x => /bat/.test(x.n)).id); a.deepStrictEqual(did.pop(), ['show', 'run fl.bat']); await f.open(l.find(x => /Store/.test(x.n)).id); a.strictEqual(did.pop()[1], 'shell:AppsFolder\\X!Y');
    l = await find('lagrange'); a.strictEqual(l.length, 1); a(/Lagrange says/.test(l[0].s)); await f.open(l[0].id); a(/^obsidian:\/\/open\?path=.*Cosets\.md$/.test(did.pop()[1])); a.strictEqual((await find('cosets')).length, 1);
    off = true; l = await find('disc'); a(l[0].off); a(/blocked/.test(await f.open(l[0].id))); a.strictEqual(did.length, 0); a(await f.open('fC:/Windows/x')); console.log('ok');
  } finally { fs.rmSync(t, { recursive: true, force: true }); }
})().catch(e => { console.log(e); process.exit(1); });
