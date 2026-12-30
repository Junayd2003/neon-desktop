// Puts the visualisers into one plain script (../vis.js): Wallpaper Engine opens the page from disk, where modules don't load.
// MilkDrop presets carry their maths as text; it becomes real functions here, so no page needs to allow eval
import { build } from 'esbuild'; import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const need = createRequire(import.meta.url), here = import.meta.dirname, bench = process.argv[2] === 'bench' && JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const { PICKS } = bench || await import('./list.js'), all = {};
for (const f of ['', 'Extra', 'Extra2', 'MD1']) { const m = need(`butterchurn-presets/lib/butterchurnPresets${f}.min.js`); Object.assign(all, (m.default || m).getPresets()); }
const fn = s => `function(a){${s || ''}\nreturn a;}`, val = JSON.stringify;
const part = (o, point) => o.baseVals.enabled === 0 || !o.baseVals.enabled ? `{baseVals:${val({ ...o.baseVals, enabled: 0 })}}` : `{baseVals:${val(o.baseVals)},init_eqs:${fn(o.init_eqs_str)},frame_eqs:${fn(o.frame_eqs_str)}${point ? `,point_eqs:${o.point_eqs_str ? fn(o.point_eqs_str) : "''"}` : ''}}`;
const preset = n => { const p = all[n]; if (!p) throw Error('no preset called ' + n); return `{baseVals:${val(p.baseVals)},init_eqs:${fn(p.init_eqs_str)},frame_eqs:${fn(p.frame_eqs_str)},pixel_eqs:${p.pixel_eqs_str ? fn(p.pixel_eqs_str) : "''"},shapes:[${p.shapes.map(s => part(s))}],waves:[${p.waves.map(s => part(s, true))}],warp:${val(p.warp)},comp:${val(p.comp)}}`; };
const picks = { name: 'picks', setup(b) {
  b.onResolve({ filter: /^neon:picks$/ }, () => ({ path: 'picks', namespace: 'neon' }));
  if (bench) b.onLoad({ filter: /[\\/]list\.js$/ }, () => ({ contents: `export const LIST=${val(bench.LIST)},HOLOS=[],CALM={}`, loader: 'js' }));
  b.onLoad({ filter: /.*/, namespace: 'neon' }, () => ({ loader: 'js', contents: `export const MILK={${Object.entries(PICKS.milk).map(([k, n]) => val(k) + ':' + preset(n))}};` })); } };
const out = bench ? process.argv[4] : path.join(here, '..', 'vis.js');
await build({ entryPoints: [path.join(here, 'index.js')], bundle: true, minify: true, format: 'iife', globalName: 'NeonVis', target: 'chrome100', outfile: out, plugins: [picks], legalComments: 'none', charset: 'utf8',
  banner: { js: '// Built by wallpaper/vis-src (npm run build): edit there, not here. three.js, Butterchurn + presets, Sidereal: MIT, see wallpaper/vis-src/CREDITS.md' } });
console.log(out, Math.round(fs.statSync(out).size / 1024) + ' KB');
