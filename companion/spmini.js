// The small Spotify that pops out of the Spotify logo in the chat (right-click it). Main part: the playlist, album or queue you're listening to. Left: your playlists. Top: search. The magnifier beside a list's name finds songs in it; right-click a song = queue it.
// Its own window (main.js miniAct). It shares the big panel's saved library (sp.js, localStorage), so your playlists are there at once.
// shortcut: no queue editing, sorting or custom orders here; the big panel has them
(() => {
  const $ = s => document.querySelector(s), main = $('#main'), rail = $('#rail'), q = $('#q'), CP = new URLSearchParams(location.search).get('style') === 'cyberpunk', L = (cp, n) => CP ? cp : n;
  const svg = (d, v = 24) => `<svg viewBox="0 0 ${v} ${v}"><path d="${d}" fill="currentColor"/></svg>`;
  const I = { play: svg('M7 4.5v15l13-7.5z'), pause: svg('M6 4.5h4v15H6zM14 4.5h4v15h-4z'), prev: svg('M3 2h1.6v12H3zM14 2.3v11.4L5.6 8z', 16), next: svg('M11.4 2H13v12h-1.6zM2 2.3v11.4L10.4 8z', 16),
    now: svg('M4 10h3v10H4zM10.5 4h3v16h-3zM17 8h3v12h-3z'), list: svg('M3 5h18v2.2H3zM3 11h18v2.2H3zM3 17h18v2.2H3z'), heart: svg('M12 20.5s-8-5-8-11a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8c0 6-8 11-8 11z'), find: svg('M10 3a7 7 0 1 0 4.2 12.6l5.1 5.1 1.4-1.4-5.1-5.1A7 7 0 0 0 10 3zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z'), note: svg('M9 4v11.2A3.2 3.2 0 1 0 11 18V8h7V4z') };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';'), store = (k, d) => { try { return JSON.parse(localStorage[k]) ?? d; } catch { return d; } };
  const api = (m, p, body) => cc.call('sp', { m, p, body }).then(r => r || { status: 0 }, () => ({ status: 0 })), ok = r => r.status >= 200 && r.status < 300;
  let msgT = 0; const say = (t, good) => { $('#msg').textContent = t || ''; $('#msg').classList.toggle('good', !!good); clearTimeout(msgT); if (t) msgT = setTimeout(say, 4000); };
  const why = r => r.text || (r.status === 404 ? L('No Spotify running, choom.', 'Spotify isn\'t open on any device.') : r.status === 401 || r.status === 403 ? L('Spotify bounced that one.', 'Spotify refused that.')
    : r.status === 429 ? L('Spotify says chill. Try in a sec.', 'Spotify is rate-limiting. Try again in a moment.') : !r.status ? L('No line to Spotify.', 'Couldn\'t reach Spotify.') : 'Spotify error ' + r.status);

  // items: { kind, name, sub, art, uri, id }
  const pic = a => (a?.at(-1) || a?.[0])?.url || '', who = x => (x.artists || []).map(a => a.name).join(', ');
  const track = (t, art) => t?.uri && t.name && { kind: 'track', name: t.name, sub: who(t) || t.show?.name || '', art: art || pic((t.album || t).images), big: (t.album || t).images?.[0]?.url, uri: t.uri, dur: t.duration_ms };
  const listIt = kind => x => x?.uri && { kind, name: x.name, sub: kind === 'playlist' ? x.owner?.display_name || '' : kind === 'album' ? who(x) : 'Artist', art: pic(x.images), uri: x.uri, id: x.id };
  const LIKED = { kind: 'liked', name: 'Liked Songs', sub: 'Playlist', uri: 'liked' };
  const cover = it => it.kind === 'liked' ? `<span class="c liked">${I.heart}</span>` : it.art ? `<img class="c${it.kind === 'artist' ? ' round' : ''}" src="${esc(it.art)}" alt="" loading="lazy" decoding="async">` : `<span class="c">${I.note}</span>`;
  let lists = store('spLib', []).filter(x => x.kind === 'playlist'), np = null, npAt = 0, cur = null, hist = [], shown = [], n = 0;   // n: the newest page asked for; older answers are dropped
  const row = it => `<button class="r" data-i="${shown.push(it) - 1}" data-u="${esc(it.uri)}" title="${esc(it.name + (it.sub ? ' · ' + it.sub : ''))}">${cover(it)}<span class="t"><b>${esc(it.name)}</b><i>${esc(it.sub)}</i></span></button>`;
  const ctx = () => np?.ctx || '', playing = u => !!np?.playing && ctx() === u;
  const LABEL = { playlist: 'PLAYLIST', liked: 'PLAYLIST', album: 'ALBUM', artist: 'ARTIST', show: 'PODCAST', queue: 'UP NEXT' };
  const plain = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), hits = (l, f) => { const w = plain(f).split(/\s+/).filter(Boolean); return w.length ? l.filter(x => w.every(y => plain(x.name + ' ' + x.sub).includes(y))) : l; };
  const head = (it, now, f) => `<div id="hd">${cover(it)}${f != null ? `<input id="f" type="search" placeholder="Find in ${esc(it.name)}" aria-label="Find in ${esc(it.name)}" value="${esc(f)}" spellcheck="false">` : ''}<div class="t"${f != null ? ' hidden' : ''}><small>${now ? 'PLAYING FROM ' : ''}${now && it.kind === 'queue' ? 'QUEUE' : LABEL[it.kind]}</small><b title="${esc(it.name)}">${esc(it.name)}</b><i>${esc(it.sub)}</i></div><button id="find" class="${f != null ? 'on' : ''}" title="Find a song in here" aria-label="Find a song in here" aria-expanded="${f != null}">${I.find}</button>${it.kind === 'queue' ? '' : '<button class="go" id="go"></button>'}</div>`;

  // ---- loading
  async function paged(path, per, conv, more) {   // every page, drawn as it comes in; 1000 songs at most, like the big panel
    let all = [];
    for (let at = 0; at < 1000; at += per) { const r = await api('GET', `${path}?limit=${per}&offset=${at}`); if (!ok(r)) return at ? all : { fail: r };
      all = [...all, ...(r.json?.items || []).map(conv).filter(Boolean)]; if (!r.json?.next || more(all) === false) break; }
    return all;
  }
  const cli = async uris => (await cc.call('sp-tracks', uris).catch(() => null) || []).map(t => track(t)).filter(Boolean);
  async function songs(it, more) {              // the songs of a list, or { fail }
    if (it.kind === 'liked') return paged('/me/tracks', 50, y => track(y.track), more);
    if (it.kind === 'album') { const r = await api('GET', '/albums/' + it.id); if (!ok(r)) return { fail: r }; const c = pic(r.json.images); Object.assign(it, { name: r.json.name, sub: who(r.json), art: c });
      return r.json.total_tracks > 50 ? paged(`/albums/${it.id}/tracks`, 50, t => track(t, c), more) : (r.json.tracks?.items || []).map(t => track(t, c)).filter(Boolean); }
    if (it.kind === 'artist') { const x = await cc.call('sp-artist', { id: it.id, name: it.name }).catch(() => null); return x ? [...(x.tracks || []).slice(0, 10).map(t => track(t)), ...(x.albums || []).map(listIt('album'))].filter(Boolean) : { fail: { status: 0 } }; }
    if (it.kind === 'show') return paged(`/shows/${it.id}/episodes`, 50, e => track({ ...e, show: it }), more);
    const l = await paged(`/playlists/${it.id}/items`, 100, y => track(y.item || y.track), more); if (!l.fail || ![403, 404].includes(l.fail.status)) return l;
    const u = await cc.call('sp-list', it.uri).catch(() => null), t = u?.length ? await cli(u) : []; return t.length ? t : { fail: { status: 403, text: L('Spotify keeps this tracklist locked. Hit play instead.', 'Spotify doesn\'t show this playlist\'s songs to other apps. Press play instead.') } };   // daylist, mixes
  }
  async function queue() {                       // what comes next when the song has no list behind it
    const c = np?.local === false ? null : await cc.call('sp-queue', { op: 'list' }).catch(() => null);
    if (c?.now) { const by = new Map((await cli([c.now, ...c.list.map(x => x.uri)])).map(t => [t.uri, t])); return [by.get(c.now), ...c.list.map(x => by.get(x.uri) || { kind: 'track', name: x.name, sub: x.by || '', uri: x.uri })].filter(Boolean); }
    const r = await api('GET', '/me/player/queue'); return ok(r) ? [r.json.currently_playing, ...(r.json.queue || [])].map(t => track(t)).filter(Boolean) : { fail: r };
  }
  const known = new Map();
  async function named(u) {                      // the list behind a uri, with its name and cover
    if (u === 'liked') return { ...LIKED }; const have = known.get(u) || lists.find(x => x.uri === u) || store('spLib', []).find(x => x.uri === u) || store('spMeta', {})[u]; if (have) return { ...have };
    const [, kind, id] = u.split(':'), r = await api('GET', `/${kind}s/${id}`), o = ok(r) ? null : await cc.call('sp-oembed', u).catch(() => null);   // Daily Mix and the like: closed to apps, but named publicly
    const it = ok(r) ? kind === 'show' ? { kind, name: r.json.name, sub: r.json.publisher || '', art: pic(r.json.images), uri: u, id } : listIt(kind)(r.json) : { kind, name: o?.name || LABEL[kind][0] + LABEL[kind].slice(1).toLowerCase(), sub: '', art: o?.art || '', uri: u, id };
    if (ok(r) || o) known.set(u, it); return { ...it };
  }

  // ---- pages: { type: now | list | lists | search }
  const wait = `<p class="no">${L('Jacking in…', 'Loading…')}</p>`, put = html => { shown = []; main.innerHTML = html(); mark(); };
  async function show(v, back) {
    if (!back && cur && !(cur.type === v.type && v.type !== 'list')) hist.push(cur); if (v.type === 'now') hist = [];
    cur = v; const me = ++n; $('#back').hidden = !hist.length; if (v.type !== 'search') q.value = ''; else if (back) q.value = v.q; main.scrollTop = 0; drawRail();
    if (v.type === 'lists') return put(() => '<h3>YOUR PLAYLISTS</h3>' + [LIKED, ...lists].map(row).join(''));
    if (v.type === 'search') return search(v, me);
    const now = v.type === 'now', u = ctx();
    if (now && !np) return put(() => `<p class="no">${L('Nothing on the wire. Pick a playlist, or search.', 'Nothing is playing. Pick a playlist, or search.')}</p>` + [LIKED, ...lists].map(row).join(''));
    put(() => wait); const it = !now ? v.item : u ? await named(u) : { kind: 'queue', name: 'Queue', sub: np.artist, art: np.art, uri: '' }; if (me !== n) return;
    let found = false; const draw = (l, last) => { if (me !== n) return false; v.item = it; v.songs = l; const y = main.scrollTop;
      v.paint = () => { const at = v.f != null && document.activeElement?.id === 'f' && [$('#f').selectionStart, $('#f').selectionEnd], r = l.fail ? [] : hits(l, v.f);
        put(() => head(it, now, v.f) + (l.fail ? `<p class="no">${esc(why(l.fail))}</p>` : r.length ? r.map(row).join('') : `<p class="no">${!last ? 'Loading…' : v.f && l.length ? `Nothing in here for “${esc(v.f)}”` : 'No songs here.'}</p>`)); if (at) { $('#f').focus(); $('#f').setSelectionRange(...at); } };   // more songs came in while you type: the cursor stays
      v.paint(); main.scrollTop = y; if (!found && y < 2 && !v.f) found = reveal(); };
    draw(await (it.kind === 'queue' ? queue() : songs(it, draw)), true);
  }
  function reveal() { const r = np && main.querySelector(`.r[data-u="${CSS.escape(np.uri)}"]`); if (!r) return false; main.scrollTop = r.offsetTop - main.offsetTop - main.clientHeight / 2; return true; }   // open at the song that's on
  async function search(v, me) {
    if (!v.found) { put(() => wait); const r = await api('GET', '/search?type=track,artist,album,playlist&limit=10&q=' + encodeURIComponent(v.q)); if (me !== n) return; if (!ok(r)) return put(() => `<p class="no">${esc(why(r))}</p>`);
      const g = (k, f) => (r.json[k]?.items || []).map(x => f(x)).filter(Boolean); v.found = [['SONGS', g('tracks', x => track(x))], ['ARTISTS', g('artists', listIt('artist')).slice(0, 4)], ['ALBUMS', g('albums', listIt('album')).slice(0, 6)], ['PLAYLISTS', g('playlists', listIt('playlist')).slice(0, 6)]]; }
    put(() => v.found.filter(x => x[1].length).map(([t, l]) => `<h3>${t}</h3>` + l.map(row).join('')).join('') || `<p class="no">No results for “${esc(v.q)}”</p>`);
  }
  function mark() {                              // the song that's on, and every play button
    main.querySelectorAll('.r').forEach(r => r.classList.toggle('on', !!np && (r.dataset.u === np.uri || r.dataset.u === ctx())));
    rail.querySelectorAll('[data-l]').forEach(b => b.classList.toggle('play', playing(b.dataset.l)));
    const g = $('#go'), on = g && playing(cur?.item?.uri); if (g) { g.innerHTML = on ? I.pause : I.play; g.title = on ? 'Pause' : 'Play'; g.setAttribute('aria-label', g.title); }
  }
  function drawRail() { const at = rail.scrollTop, b = (a, on, t, body) => `<button ${a} class="${on ? 'on' : ''}" title="${esc(t)}" aria-label="${esc(t)}">${body}</button>`;
    rail.innerHTML = b('data-go="now"', cur?.type === 'now', 'What\'s playing', I.now) + b('data-go="lists"', cur?.type === 'lists', 'All your playlists', I.list) + [LIKED, ...lists].map(x => b(`data-l="${esc(x.uri)}"`, cur?.type === 'list' && cur.item.uri === x.uri, x.name, cover(x))).join(''); rail.scrollTop = at; mark(); }

  // ---- playing
  let myId = null;
  async function play(body) { const r = await api('PUT', '/me/player/play', body); cc.np(); if (!ok(r)) say(why(r)); return r; }
  async function playList(it, t) {               // a list, from song t or its start
    if (store('spReal', {})[it.uri]) await api('PUT', '/me/player/shuffle?state=false');   // Spotify's Mix needs the playlist's own order
    if (it.kind === 'liked') myId ||= (await api('GET', '/me')).json?.id;
    const from = it.kind === 'liked' ? `spotify:user:${myId}:collection` : it.uri, l = (cur?.item?.uri === it.uri && Array.isArray(cur.songs) ? cur.songs : []).filter(x => x.kind === 'track'), at = Math.max(0, l.findIndex(x => x.uri === t?.uri)), u = l.slice(at, at + 50).map(x => x.uri);
    const r = await api('PUT', '/me/player/play', { context_uri: from, ...(t && it.kind !== 'artist' && { offset: { uri: t.uri } }) });
    if ([400, 403].includes(r.status) && u.length) return play({ uris: u });   // a daylist or mix Spotify won't start by name: its songs are handed over instead
    cc.np(); if (ok(r)) cc.call('sp-stamp', it.uri); else say(why(r));
  }
  function pick(it) {
    if (it.kind !== 'track') return show({ type: 'list', item: { ...it } }); if (np?.uri === it.uri) return np.playing || act('play');
    if (np) { np = { ...np, uri: it.uri }; mark(); }   // shown at once; Spotify's answer corrects it
    const on = cur.item, l = cur.songs; if (cur.type === 'search' || !on) return play({ uris: [it.uri] });
    if (on.kind === 'queue' || on.kind === 'artist') { const s = l.filter(x => x.kind === 'track'); return play({ uris: s.slice(s.indexOf(it)).slice(0, 50).map(x => x.uri) }); }
    playList(on, it);
  }
  const act = a => { if (np && (a === 'play' || a === 'pause')) { np.pos = ms(); npAt = performance.now(); np.playing = a === 'play'; drawNp(); mark(); } return cc.call('np-act', a).catch(() => null).then(r => { if (!r || !ok(r)) { say(why(r || { status: 0 })); cc.np(); } }); };
  const ms = () => np ? Math.min(np.dur || 0, np.pos + (np.playing ? (performance.now() - npAt) * (np.real ?? 1) : 0)) : 0;
  function drawNp() { $('#nt').textContent = np?.title || 'Nothing playing'; $('#na').textContent = np?.artist || ''; const h = cover({ art: np?.art }); if ($('#nc')._h !== h) $('#nc').innerHTML = $('#nc')._h = h; $('#pp').innerHTML = np?.playing ? I.pause : I.play; $('#pp').title = np?.playing ? 'Pause' : 'Play'; $('#pp').setAttribute('aria-label', $('#pp').title); }
  cc.on('np', d => { const was = np; np = d; npAt = performance.now(); drawNp(); mark();
    if (!cur || cur.type === 'now' && (!was !== !d || (was?.ctx || '') !== (d?.ctx || '') || d && !d.ctx && was?.uri !== d.uri && !cur.songs?.some?.(x => x.uri === d.uri))) show({ type: 'now' }, true); });   // another list: the main part follows what you listen to
  setInterval(() => { $('#pg').style.width = np?.dur ? ms() / np.dur * 100 + '%' : 0; }, 500);

  // ---- hands
  function find(on) { if (!cur?.paint) return; cur.f = on ? '' : null; cur.paint(); main.scrollTop = 0; if (on) $('#f').focus(); else reveal(); }   // the magnifier
  main.addEventListener('input', e => { if (e.target.id !== 'f') return; cur.f = e.target.value; cur.paint(); main.scrollTop = 0; });
  async function queueUp(it) { const r = await api('POST', '/me/player/queue?uri=' + encodeURIComponent(it.uri)); if (!ok(r)) return say(why(r)); say(L('Queued. ', 'Added to queue: ') + it.name, true); const v = cur; if (v?.item?.kind === 'queue') setTimeout(() => { if (cur === v) show(v, true); }, 500); }
  main.addEventListener('contextmenu', e => { const it = shown[+e.target.closest('.r')?.dataset.i]; if (!it) return; e.preventDefault(); if (it.kind === 'track') queueUp(it); });
  rail.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.go) return show({ type: b.dataset.go }); const u = b.dataset.l; show({ type: 'list', item: { ...(u === 'liked' ? LIKED : lists.find(x => x.uri === u)) } }); });
  main.addEventListener('click', e => { if (e.target.closest('#find')) return find(cur.f == null); if (e.target.closest('#go')) { const it = cur.item; return playing(it.uri) ? act('pause') : ctx() === it.uri ? act('play') : playList(it); } const r = e.target.closest('.r'); if (r) pick(shown[+r.dataset.i]); });
  $('#bar').addEventListener('click', e => { const a = e.target.closest('[data-np]')?.dataset.np; if (a) act(a === 'toggle' ? np?.playing ? 'pause' : 'play' : a); });
  $('#back').addEventListener('click', () => hist.length && show(hist.pop(), true));
  let qT = 0; const ask = () => { clearTimeout(qT); const t = q.value.trim(); if (t.length < 2 || cur?.type === 'search' && cur.q === t) return; if (cur?.type === 'search') { cur.q = t; cur.found = null; search(cur, ++n); } else { show({ type: 'search', q: t }); } };
  q.addEventListener('input', () => { clearTimeout(qT); if (!q.value.trim() && cur?.type === 'search') return show(hist.pop() || { type: 'now' }, true); qT = setTimeout(ask, 300); });
  q.addEventListener('keydown', e => { if (e.key === 'Enter') ask(); });
  const shut = () => cc.call('spmini', { op: 'close' });
  addEventListener('keydown', e => { if (e.ctrlKey && e.key === 'f' && cur?.paint) { e.preventDefault(); return cur.f == null ? find(true) : $('#f').focus(); } if (e.key !== 'Escape') return; e.preventDefault(); if (e.target.id === 'f') find(false); else shut(); });   // Esc in the find box only closes that
  let liveT = 0; for (const k of ['mousemove', 'keydown', 'wheel']) addEventListener(k, () => { const t = Date.now(); if (t - liveT > 2000) { liveT = t; cc.call('spmini', { op: 'live' }); } }, { passive: true });   // the chat doesn't time out while you're in here
  cc.on('mini-at', ({ side, x, y }) => { const m = $('#m'), t = $('#tail').style, w = m.clientWidth, h = m.clientHeight, px = Math.max(12, Math.min(w - 12, x - 7)), py = Math.max(12, Math.min(h - 12, y - 7));   // 7: the frame's own inset and border
    m.style.setProperty('--ox', x - 6 + 'px'); m.style.setProperty('--oy', y - 6 + 'px'); [t.left, t.top, t.rotate] = side === 'up' ? [px + 'px', h + 'px', ''] : side === 'right' ? ['0px', py + 'px', '90deg'] : [w + 'px', py + 'px', '-90deg']; document.body.classList.add('in'); });
  cc.on('mini-out', () => document.body.classList.add('out'));
  $('#top').insertAdjacentHTML('beforeend', EXIT('id="x"')); $('#x').addEventListener('click', shut);
  for (const b of document.querySelectorAll('#bar [data-np]')) b.innerHTML = I[b.dataset.np] || I.play;
  drawNp(); drawRail(); main.innerHTML = wait; cc.np();
  paged('/me/playlists', 50, listIt('playlist'), () => {}).then(l => { if (l.fail) return lists.length || say(why(l.fail)); lists = l; drawRail(); if (cur?.type === 'lists' || cur?.type === 'now' && !np) show(cur, true); });
})();
