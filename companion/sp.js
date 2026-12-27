// Spotify panel for the big window (♫), laid out like the Spotify desktop app: Your Library (left), main view (middle),
// Queue (right), player bar (bottom). Our own UI over the Web API (main.js spCall); audio plays in the Spotify app via Connect.
// Uses index.html globals: cc, CP, and the shared now-playing state (np, npSubs, npGuess, npDo, npNext); mix.js for Mix.
(() => {
  const I = {   // icons
    shuf: '<svg viewBox="0 0 16 16"><path d="M1 4.5h2.6l5.8 7h2.8M1 11.5h2.6l1.9-2.3M10.5 4.5h2.7M11.4 2.6l1.9 1.9-1.9 1.9M11.4 9.6l1.9 1.9-1.9 1.9M7.6 6.8l1.8-2.3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M6 4.5h4v15H6zM14 4.5h4v15h-4z" fill="currentColor"/></svg>',
    prev: '<svg viewBox="0 0 16 16"><path d="M3 2h1.6v12H3zM14 2.3v11.4L5.6 8z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 16 16"><path d="M11.4 2H13v12h-1.6zM2 2.3v11.4L10.4 8z" fill="currentColor"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M12 3 2.5 11h2.7v9.5h5.3v-6h3v6h5.3V11h2.7z" fill="currentColor"/></svg>',
    find: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    lib: '<svg viewBox="0 0 24 24"><path d="M4 3v18M9 3v18M14 3.5l6.5 17" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>',
    vol: '<svg viewBox="0 0 16 16"><path d="M2 6h3l4-3.2v10.4L5 10H2z" fill="currentColor"/><path d="M11 5.2a4 4 0 0 1 0 5.6M12.8 3.4a6.5 6.5 0 0 1 0 9.2" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-8-5-8-11a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8c0 6-8 11-8 11z" fill="#fff"/></svg>',
    plus: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 4.9v6.2M4.9 8h6.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    more: '<svg viewBox="0 0 16 16"><circle cx="3" cy="8" r="1.5" fill="currentColor"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/><circle cx="13" cy="8" r="1.5" fill="currentColor"/></svg>',
    rep: '<svg viewBox="0 0 16 16"><path d="M3 7V5.5A1.5 1.5 0 0 1 4.5 4h8.5M11 2l2 2-2 2M13 9v1.5a1.5 1.5 0 0 1-1.5 1.5H3M5 14l-2-2 2-2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    dev: '<svg viewBox="0 0 16 16"><rect x="1.5" y="2.5" width="8" height="11" rx="1.3" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="5.5" cy="9.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M12 4.5v7M14.5 3.5v9" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    queue: '<svg viewBox="0 0 16 16"><path d="M2 3h12M2 7h12M2 11h6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M11 10v5l3.5-2.5z" fill="currentColor"/></svg>',
    out: '<svg viewBox="0 0 16 16"><path d="M9 2h5v5M14 2 7.5 8.5M12 9.5V14H2V4h4.5" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.2" fill="currentColor"/><path d="m4.8 8.3 2.2 2.2 4.3-4.6" fill="none" stroke="#061029" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    mute: '<svg viewBox="0 0 16 16"><path d="M2 6h3l4-3.2v10.4L5 10H2z" fill="currentColor"/><path d="m11.2 6 3.6 4m0-4-3.6 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    mix: '<svg viewBox="0 0 16 16"><path d="M1 11.5c4 0 5-7 9-7M6.5 4.5c4 0 4.500 7 8.500 7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    sort: '<svg viewBox="0 0 16 16"><path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 16 16"><path d="M9.6 1.6 14.400 6.400l-2 .6-2.400 2.400-.4 3.100-2.700-2.700L3 13.700l-.7-.7 3.900-3.900L3.500 6.400l3.100-.4L9 3.600z" fill="currentColor"/></svg>',
  };
  const el = document.createElement('div'); el.id = 'spp';
  el.innerHTML = `
    <aside class="splib"><div class="splibh" title="Your Library">${I.lib}<b>Your Library</b></div>
      <div class="splibc"></div><div class="splibs"><label title="Search in Your Library">${I.find}<input placeholder="Search" spellcheck="false" aria-label="Search in Your Library"></label><a class="spsort" title="Sort by"></a></div>
      <div class="spliblist"></div></aside><div class="sprz" data-rz="l" title="drag to resize · double-click to reset"></div>
    <section class="spmain">
      <div class="spbar1"><a class="spnav" data-nav="back" title="Go back">‹</a><a class="spnav" data-nav="fwd" title="Go forward">›</a><a class="sphomeb" data-nav="home" title="Home">${I.home}</a>
        <label class="spsearch">${I.find}<input class="spq" placeholder="What do you want to play?" spellcheck="false"></label>
        <div class="spstick"><a class="spfab" data-act="play" title="Play">${I.play}</a><b></b></div></div>
      <div class="spview"></div><div class="spmsg" role="status"></div>
    </section><div class="sprz" data-rz="q" title="drag to resize · double-click to reset"></div>
    <aside class="spqueue"><div class="spqh">Queue</div><div class="spqscroll"><div class="spbignow"><img alt=""><b></b><span></span></div><div class="spqlist"></div></div></aside>
    <footer class="spplayer">
      <div class="spnow"><img class="spart" alt=""><div><b data-to="album"></b><span data-to="artist"></span></div><a class="splove" title="Save to Liked Songs">${I.plus}</a><a class="npadd" title="Add to playlist">${I.lib}</a></div>
      <div class="spctr"><div class="spctl"><a data-c="shuffle" class="spsh" title="Shuffle">${I.shuf}</a><a data-c="prev" title="Previous">${I.prev}</a>
        <a data-c="toggle" class="sppp" title="Play">${I.play}</a><a data-c="next" title="Next">${I.next}</a><a data-c="repeat" class="sprep" title="Enable repeat">${I.rep}</a><a data-c="app" title="Open in the Spotify app">${I.out}</a></div>
        <div class="spprog"><span class="t0">0:00</span><div class="spseek"><i></i><input type="range" class="npseek" step="any" value="0" aria-label="Song position"></div><span class="t1">0:00</span></div></div>
      <div class="spvol"><span class="spmixon" title="Mix transitions are running">${I.mix}Mix</span><a class="spqbtn" title="Queue">${I.queue}</a><a class="spdev" title="Connect to a device">${I.dev}</a><a class="spmute" title="Mute">${I.vol}</a><input type="range" min="0" max="100" value="50" title="Volume" aria-label="Volume"></div>
    </footer>`;
  document.getElementById('bubble').appendChild(el);
  const $ = s => el.querySelector(s), view = $('.spview'), msg = $('.spmsg'), libList = $('.spliblist'), qList = $('.spqlist'), q = $('.spq');
  const L = (cp, n) => CP() ? cp : n;   // every line in two versions (style rule)
  const api = (m, p, body) => cc.call('sp', { m, p, body }).then(r => r || { status: 0 }, () => ({ status: 0 }));
  let msgT = 0; const say = t => { msg.textContent = t || ''; msg.classList.toggle('on', !!t); clearTimeout(msgT); if (t) msgT = setTimeout(() => say(''), 3500); };
  const why = r => r.status === 404 ? L('No Spotify running. Open the app, choom.', 'Spotify isn\'t open on any device. Open the app and try again.')
    : r.status === 401 || r.status === 403 ? L('Spotify bounced the login. Re-link it.', 'Spotify refused that. The login may need re-linking (Home has the button).')
    : r.status === 429 ? L('Spotify says chill. Try in a sec.', 'Spotify is rate-limiting. Try again in a moment.') : !r.status ? L('No line to Spotify.', 'Couldn\'t reach Spotify. Check the connection.') : 'Spotify error ' + r.status;
  const fmt = ms => { const s = Math.max(0, Math.floor((ms || 0) / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const store = (k, d) => { try { return JSON.parse(localStorage[k]) ?? d; } catch { return d; } }, keep = (k, v) => { try { localStorage[k] = JSON.stringify(v); } catch {} };
  const open = () => document.body.classList.contains('sp'), still = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.3, 0, 0, 1)';     // Spotify's own curve: quick start, long soft landing

  // ---- items: { kind: track | artist | album | playlist | liked, name, sub, art, uri, id, dur, album }
  const art = (imgs, big) => (big ? imgs?.[1]?.url || imgs?.[0]?.url : imgs?.at(-1)?.url || imgs?.[0]?.url) || '';   // Spotify lists images largest first
  const who = x => (x.artists || []).map(a => a.name).join(', ');
  const typeOf = a => a.album_type === 'single' ? (a.total_tracks >= 4 ? 'EP' : 'Single') : a.album_type === 'compilation' ? 'Compilation' : 'Album';   // the API files EPs under single; Spotify shows 4+ songs as an EP
  const track = (t, cover) => t && t.uri?.startsWith('spotify:track') && { kind: 'track', name: t.name, sub: who(t), art: cover || art(t.album?.images), big: art(t.album?.images, 1) || cover, uri: t.uri, dur: t.duration_ms, album: t.album?.name || '', albumId: t.album?.id, artistId: t.artists?.[0]?.id, artistName: t.artists?.[0]?.name, isrc: t.external_ids?.isrc };
  const artistIt = a => a && { kind: 'artist', name: a.name, sub: 'Artist', art: art(a.images, 1), uri: a.uri, id: a.id };
  const albumIt = a => a && { kind: 'album', name: a.name, sub: [(a.release_date || '').slice(0, 4), typeOf(a)].filter(Boolean).join(' • '), art: art(a.images, 1), uri: a.uri, id: a.id, by: who(a), type: typeOf(a) };
  const byLine = a => a && { ...a, sub: a.type + ' • ' + a.by };                                       // in the library and home: who it's by, not the year
  const plIt = p => p && { kind: 'playlist', name: p.name, sub: 'Playlist • ' + (p.owner?.display_name || ''), art: art(p.images, 1), uri: p.uri, id: p.id, by: p.owner?.display_name, own: p.owner?.id, collab: p.collaborative };
  const LIKED = { kind: 'liked', name: 'Liked Songs', sub: 'Playlist', uri: '' };
  const keyOf = it => it.kind === 'liked' ? 'liked' : it.uri;

  // ---- drawing. Every clickable thing has data-i into `rows`; a track's `sec` is its list (for "play from here")
  let rows = [];
  const reg = (it, sec) => { it.sec = sec; return rows.push(it) - 1; };
  const loaded = new Set();                     // covers already fetched: drawn at once; new ones fade in when they arrive
  el.addEventListener('load', e => { if (e.target.tagName === 'IMG') { loaded.add(e.target.src); e.target.classList.add('ld'); } }, true);
  const pic = (url, cls = '') => `<img class="${cls}${loaded.has(url) ? ' ld' : ''}" alt="" decoding="async" loading="lazy" ${url ? `src="${esc(url)}"` : ''}>`;
  const cover = (it, cls = '') => it.kind === 'liked' ? `<span class="splikedart ${cls}">${I.heart}</span>` : pic(it.art, cls);
  const card = (it, sec) => `<div class="spcard${it.kind === 'artist' ? ' round' : ''}" data-i="${reg(it, sec)}" data-k="${esc(keyOf(it))}">${cover(it)}<a class="spfab" data-play="1" title="Play">${I.play}</a><b>${esc(it.name)}</b><span>${esc(it.sub)}</span></div>`;
  const trackRow = (it, n, sec, opt) => `<div class="sptr" data-i="${reg(it, sec)}" data-uri="${esc(it.uri)}"><span class="spn"><em>${n}</em><a data-tog="1" title="Play">${I.play}</a></span>
      <span class="sptt">${opt.art !== false ? cover(it) : ''}<span><b>${esc(it.name)}</b><i>${esc(it.sub)}</i></span></span>${opt.album ? `<span class="spal"${it.albumId ? ' data-alb="1"' : ''}>${esc(it.album)}</span>` : ''}${opt.mix ? mixCells(it) : ''}
      <a class="sppl" title="Add to playlist">${I.plus}</a><span class="spdur">${fmt(it.dur)}</span><a class="spmore" title="More options for ${esc(it.name)}">${I.more}</a>${opt.mix ? mixChip(it.uri, opt.next?.[n - 1]) : ''}</div>`;
  const tracks = (items, sec, opt = {}) => `<div class="sptracks${opt.mix ? ' mix' : opt.album ? ' wide' : ''}" data-sec="${sec}">${opt.head ? `<div class="sptrh"><span class="spn">#</span><span>Title</span>${opt.mix ? '<span class="spkey">Key</span><span class="spbpm">BPM</span>' : opt.album ? '<span class="spal">Album</span>' : ''}<span></span><span class="spdur">⏱</span><span></span></div>` : ''}${items.map((it, i) => trackRow(it, i + 1, sec, opt)).join('')}</div>`;
  const section = (title, body) => body ? `<div class="spsec"><h2>${esc(title)}</h2>${body}</div>` : '';
  const grid = (items, sec) => items.length ? `<div class="spgrid">${items.map(it => card(it, sec)).join('')}</div>` : '';
  const shelf = (title, items, sec) => items.length ? `<div class="spsec spshelf"><h2>${esc(title)}</h2><span class="sparr"><a data-arr="-1" title="Back">‹</a><a data-arr="1" title="More">›</a></span><div class="spcar">${items.map(it => card(it, sec)).join('')}</div></div>` : '';
  const banner = (b, it) => `<div class="spbanner${b.round ? ' round' : ''}">${cover(b)}<div><span>${esc(b.label)}</span><h1>${esc(b.name)}</h1><i>${esc(b.info || '')}</i></div></div>
    <div class="spacts"><a class="spbig" data-act="play" title="Play">${I.play}</a><a class="spsh" data-act="shuffle" title="Shuffle">${I.shuf}</a>${['playlist', 'liked'].includes(it.kind) ? `<a class="spmixb${mixes[keyOf(it)]?.on ? ' on' : ''}" data-act="mix" title="Tempo, key and transitions for this playlist">${I.mix}Mix</a>` : ''}${it.uri ? `<a data-act="app" title="Open in the Spotify app">${I.out}</a>` : ''}<label class="spfind" title="Search in here">${I.find}<input placeholder="Search in ${esc((b.label || '').toLowerCase())}" spellcheck="false"></label></div>`;
  // a new page rises in; redrawing the page you're on (keepPos) doesn't move or blink
  function paint(html, tint, keepPos) {
    const top = keepPos ? view.scrollTop : 0; view.innerHTML = `<div class="sppage${keepPos ? '' : ' in'}">${html}</div>`; view.scrollTop = top; setTint(tint); markNow(); onScroll();
  }
  const setTint = t => $('.spmain').style.setProperty('--tint', t || 'rgba(0, 110, 160, .55)');
  const tints = new Map();
  function tintOf(url) {                        // average colour of a cover (CORS-enabled Spotify CDN), kept dark enough for white text, for the header wash
    if (!url) return Promise.resolve(null); if (tints.has(url)) return tints.get(url);
    const p = new Promise(res => { const im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 1, 1);
        const [r, g, b] = x.getImageData(0, 0, 1, 1).data; const k = Math.min(.8, 95 / (.3 * r + .6 * g + .1 * b + 1)); res(`rgba(${r * k | 0}, ${g * k | 0}, ${b * k | 0}, .85)`); } catch { res(null); } };
      im.onerror = () => { tints.delete(url); res(null); }; im.src = url; });
    tints.set(url, p); return p;
  }
  // redraw a list; rows that were there already glide to their new place, new ones fade in
  function glide(box, html, sel) {
    if (box._html === html) return; box._html = html;
    const pos = () => { const seen = {}, m = new Map(); box.querySelectorAll(sel).forEach(n => { const k = n.dataset.k + '#' + (seen[n.dataset.k] = (seen[n.dataset.k] || 0) + 1); m.set(k, [n, n.getBoundingClientRect().top]); }); return m; };
    const old = open() && !still.matches ? pos() : new Map(), h = box.getBoundingClientRect(); box.innerHTML = html; if (!old.size) return;
    for (const [k, [n, top]] of pos()) { if (top > h.bottom || top < h.top - 80) continue; const was = old.get(k);
      if (!was) n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
      else if (Math.abs(was[1] - top) > 1) n.animate([{ transform: `translateY(${Math.max(-h.height, Math.min(h.height, was[1] - top))}px)` }, { transform: 'none' }], { duration: 380, easing: EASE }); }
  }
  function swapImg(im, url) {                   // the new cover is fetched first, then fades over: never an empty square
    if (im._url === url) return; im._url = url; if (!url) { im.removeAttribute('src'); im.classList.remove('ld'); return; }
    const p = new Image(); p.onload = () => { if (im._url !== url) return; loaded.add(url); im.src = url; im.classList.add('ld'); if (!still.matches) im.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' }); }; p.src = url;
  }

  // ---- navigation: a stack of views; ‹ › go back and forward, each view keeps its scroll position
  let cur = null, hist = [], fwd = [];
  const depth = () => { el.dataset.depth = hist.length; $('[data-nav=back]').classList.toggle('off', !hist.length); $('[data-nav=fwd]').classList.toggle('off', !fwd.length); };
  const leave = () => { if (cur) cur.top = view.scrollTop; };
  const go = v => { leave(); if (cur) hist.push(cur); fwd = []; cur = v; depth(); markLib(); return show(v); };
  const step = (from, to) => { if (!from.length) return; leave(); to.push(cur); cur = from.pop(); depth(); markLib(); show(cur); };
  $('.spbar1').addEventListener('click', e => { const n = e.target.closest('[data-nav]')?.dataset.nav;
    if (n === 'back') step(hist, fwd); if (n === 'fwd') step(fwd, hist);
    if (n === 'home') { q.value = ''; if (cur?.type === 'home') return view.scrollTo({ top: 0, behavior: 'smooth' }); go({ type: 'home' }); }
    if (e.target.closest('[data-act=play]')) playPage(); });
  el.addEventListener('mouseup', e => { if (e.button === 3) step(hist, fwd); if (e.button === 4) step(fwd, hist); });   // the mouse's side buttons
  let scT = 0; const onScroll = () => { scT = 0; const y = view.scrollTop, page = cur?.type === 'page'; $('.spbar1').style.setProperty('--sc', Math.min(1, y / (page ? 200 : 60)).toFixed(3)); el.classList.toggle('stuck', page && y > 230); };
  view.addEventListener('scroll', () => { scT ||= requestAnimationFrame(onScroll); }, { passive: true });

  // ---- pages: what's been opened stays in memory, so it shows at once next time and is checked against Spotify behind the scenes
  const cache = new Map(), loading = new Map();
  function load(it, part) {                     // one request per page however many ask (hover, then click); part = first songs of a long list
    const k = keyOf(it), was = loading.get(k); if (was) { if (part) { was.parts.push(part); if (was.last) part(was.last); } return was.p; }
    const job = { parts: part ? [part] : [], last: null }; loading.set(k, job);
    job.p = PAGES[it.kind](it, x => { job.last = x; job.parts.forEach(f => f(x)); }).catch(() => ({ fail: why({ status: 0 }) })).then(p => {
      loading.delete(k); if (!p.fail && p.done) { p.t = Date.now(); cache.delete(k); cache.set(k, p); if (cache.size > 40) cache.delete(cache.keys().next().value); } return p; });
    return job.p;
  }
  let warmT = 0;                                // resting on a cover fetches its page, so the click finds it ready
  el.addEventListener('mouseover', e => { clearTimeout(warmT); const n = e.target.closest('[data-i], [data-l]'); if (!n) return;
    const it = n.dataset.l ? libShown[+n.dataset.l] : rows[+n.dataset.i]; if (!it || it.kind === 'track') return;
    warmT = setTimeout(() => { if (!cache.has(keyOf(it)) && loading.size < 2) load(it); }, 140); });
  const sig = p => (p.items || []).map(t => t.uri).join() + (p.albums?.length || 0) + p.b.info;
  async function show(v) {
    say(''); pop.hide();
    if (v.type === 'home') { homeView(); view.scrollTop = v.top || 0; return; }
    if (v.type === 'search') { searchView(v); view.scrollTop = v.top || 0; return; }
    const it = v.item, k = keyOf(it), c = cache.get(k); v.page = null;
    if (c) { draw(v, c); view.scrollTop = v.top || 0; if (Date.now() - c.t < 30e3) return; }
    else { rows = []; const wait = '<div class="sptr spsk"><span></span><span class="sptt"><u></u><span><s></s><s></s></span></span></div>'.repeat(9);
      paint(banner({ ...it, round: it.kind === 'artist', label: { album: it.type || 'Album', artist: 'Artist' }[it.kind] || 'Playlist', info: '' }, it) + `<div class="sptracks">${wait}</div>`, null); tintOf(it.art).then(t => cur === v && setTint(t)); }
    const p = await load(it, x => { if (cur === v && !c) draw(v, x); });
    if (cur !== v) return;                      // you went somewhere else meanwhile
    if (p.fail) { if (!v.page) { view.querySelector('.sptracks').innerHTML = `<p class="spnone">${esc(p.fail)}</p>`; } return; }
    if (!v.page || sig(v.page) !== sig(p)) draw(v, p); else v.page = p;
    if (!p.done) say(L('Some tracks got lost on the wire.', 'Some songs didn\'t load. Open the playlist again to retry.'));
  }
  function draw(v, p) {
    const again = !!v.page || !!view.querySelector('.spsk'), was = v.page, k = keyOf(v.item); v.page = p; tintOf(p.b.art).then(t => cur === v && setTint(t));
    const box = view.querySelector('.sptracks[data-sec="0"]');
    if (was && box && !mixes[k]?.on && !p.albums && was.items.every((t, i) => p.items[i]?.uri === t.uri) && was.items.length < p.items.length) {   // the rest of a long list: added below, nothing redrawn
      box.insertAdjacentHTML('beforeend', p.items.slice(was.items.length).map((t, i) => trackRow(t, was.items.length + i + 1, 0, p.opt)).join(''));
      view.querySelector('.spbanner i').textContent = p.b.info; markNow(); return refilter(); }
    const f = view.querySelector('.spfind input')?.value || ''; rows = [];
    const html = banner(p.b, v.item) + (p.albums ? artistBody(p) : mixes[k]?.on ? mixBody(k, p) : p.items.length ? tracks(p.items, 0, p.opt) : `<p class="spnone">${L('Empty shard.', 'No songs here yet.')}</p>`);
    paint(html, null, again); tintOf(p.b.art).then(t => cur === v && setTint(t));
    if (f) { view.querySelector('.spfind input').value = f; refilter(); }
    if (mixes[k]?.on) readMix(v);
  }

  async function pages(path, key, max) {        // follow Spotify's `next` links: every page up to max items
    let all = [], r, url = path;
    while (url && all.length < max) { r = await api('GET', url); if (r.status !== 200) break; const j = key ? r.json[key] : r.json;
      all.push(...j.items); url = j.next ? j.next.replace('https://api.spotify.com/v1', '') : null; }
    return { all, r };
  }
  const mins = items => { const m = Math.round(items.reduce((s, t) => s + (t.dur || 0), 0) / 60000); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' hr ' + m % 60 + ' min'; };
  async function longList(path, per, max, conv, mk, part) {   // first page straight away, the others three at a time
    const r = await api('GET', `${path}?limit=${per}`); if (r.status !== 200) return { fail: r };
    const got = [r.json.items], total = Math.min(r.json.total, max), at = []; for (let o = per; o < total; o += per) at.push(o);
    let ok = true, n = 0; const now = done => mk(got.flat().map(conv).filter(Boolean), r.json.total, done);
    if (at.length) part(now(false));
    await Promise.all([0, 1, 2].map(async () => { while (n < at.length) { const i = n++, x = await api('GET', `${path}?limit=${per}&offset=${at[i]}`); if (x.status === 200) got[i + 1] = x.json.items; else ok = false; } }));
    return now(ok);
  }
  const PAGES = {
    async playlist(p, part) {
      const x = await longList(`/playlists/${p.id}/items`, 100, 1000, y => track(y.item || y.track), (items, total, done) => ({ items, done, opt: { album: 1, head: 1 },   // every song, liked or not
        b: { ...p, label: 'Playlist', info: `${(p.sub || '').replace('Playlist • ', '')} • ${total} songs, ${done ? mins(items) : '…'}` } }), part);
      return x.fail ? { fail: x.fail.status === 403 || x.fail.status === 404 ? L('Spotify keeps this list locked. Hit play or open it in the app.', 'Spotify only lets apps read some playlists. Use play, or open it in the app.') : why(x.fail) } : x;
    },
    async liked(_, part) {
      const x = await longList('/me/tracks', 50, 500, y => track(y.track), (items, total, done) => ({ items, done, opt: { album: 1, head: 1 }, b: { ...LIKED, label: 'Playlist', info: total + ' songs' } }), part);
      return x.fail ? { fail: why(x.fail) } : x;
    },
    async album(a) {
      const r = await api('GET', '/albums/' + a.id); if (r.status !== 200) return { fail: why(r) };
      const j = r.json, c = art(j.images), items = (j.tracks?.items || []).map(t => track(t, c)).filter(Boolean).map(x => ({ ...x, big: art(j.images, 1), albumId: a.id, album: j.name }));   // shortcut: first 50 songs; longer albums need /albums/{id}/tracks paging
      return { items, done: true, opt: { art: false, head: 1 }, b: { kind: 'album', name: j.name, art: art(j.images, 1), label: typeOf(j), info: [who(j), (j.release_date || '').slice(0, 4), j.total_tracks + (j.total_tracks === 1 ? ' song' : ' songs'), mins(items)].join(' • ') } };
    },
    async artist(a) {
      // Spotify no longer gives apps an artist's top tracks (403): Popular = a search for their songs, which Spotify ranks by popularity
      const [info, pop, { all, r }] = await Promise.all([api('GET', '/artists/' + a.id), api('GET', '/search?type=track&limit=10&q=' + encodeURIComponent('artist:"' + a.name + '"')),
        pages(`/artists/${a.id}/albums?include_groups=album,single&limit=10`, null, 60)]);   // 10 a page is Spotify's max here
      if (info.status !== 200 && r.status !== 200) return { fail: why(info) };
      const items = (pop.json?.tracks?.items || []).filter(t => t.artists?.some(x => x.id === a.id)).map(t => track(t)).filter(Boolean).slice(0, 5);
      return { items, done: true, albums: all.map(albumIt).filter(Boolean), b: { kind: 'artist', name: a.name, art: art(info.json?.images, 1) || a.art, round: 1, label: 'Artist', info: '' } };
    },
  };
  let disc = 'album';
  const artistBody = p => section('Popular', p.items.length ? tracks(p.items, 0, { album: 1 }) : '')
    + `<div class="spsec"><h2>Discography</h2><div class="spchips" data-chips="disc"><a data-f="album" class="${disc === 'album' ? 'on' : ''}">Albums</a><a data-f="single" class="${disc === 'single' ? 'on' : ''}">Singles and EPs</a></div>`
    + grid(p.albums.filter(x => ['Single', 'EP'].includes(x.type) === (disc === 'single')), 1) + '</div>';

  // ---- Home: the last things you played as tiles, then as shelves
  let homeKey = '';
  function homeView(keepPos) {
    const h = new Date().getHours(), hi = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const last = played(28), tiles = [...last, ...[LIKED, ...lib].filter(x => !last.some(y => keyOf(y) === keyOf(x)))].slice(0, 8), more = last.slice(8);
    const key = [hi, linked, ...tiles.map(keyOf), '|', ...more.map(keyOf), '|', ...lib.map(x => x.uri + x.name)].join(); if (keepPos && key === homeKey) return; homeKey = key;
    rows = []; const saved = lib.filter(x => x.kind === 'album').sort((a, b) => b.added - a.added).slice(0, 20).map(x => ({ ...x }));
    paint(`<h1 class="sphi">${hi}</h1><div class="sptiles">${tiles.map(it => { it = { ...it }; return `<div class="sptile" data-i="${reg(it, 0)}" data-k="${esc(keyOf(it))}">${cover(it)}<b>${esc(it.name)}</b><a class="spfab" data-play="1" title="Play">${I.play}</a></div>`; }).join('')}</div>
      ${linked ? '' : `<div class="splinkit"><span><b>Show everything you've played, on every device</b><i>One click on Spotify's own page. It also lets you save songs and see the artists you follow.</i></span><a data-act="link">Link play history</a></div>`}
      ${shelf('Recently played', more.map(x => ({ ...x })), 1)}${shelf('Albums and EPs you saved', saved, 2)}${section('Your playlists', grid(lib.filter(x => x.kind === 'playlist').map(x => ({ ...x })), 3))}`, null, keepPos);
  }
  view.addEventListener('mouseover', e => { if (cur?.type !== 'home') return; const t = e.target.closest('.sptile'); if (!t) return; const it = rows[+t.dataset.i];   // the wash behind Home takes the colour of the tile you're on
    if (it) tintOf(it.art).then(c => cur?.type === 'home' && t.matches(':hover') && setTint(c)); });

  // ---- search, like Spotify's: results as you type; All = top result + songs side by side, then artists / albums / playlists
  let qT = 0, qN = 0, ff = 'all';
  q.addEventListener('input', () => { clearTimeout(qT); if (q.value.trim().length >= 2) qT = setTimeout(search, 250); });
  q.addEventListener('keydown', e => {
    e.stopPropagation();                      // keep the chat's own keys (Esc, Enter, /, @) out of the search box
    if (e.key === 'Escape') return e.target.blur();
    if (e.key === 'Enter' && q.value.trim()) { clearTimeout(qT); search(); }
  });
  async function search() {
    const n = ++qN, text = q.value.trim(); if (cur?.type === 'search' && cur.q === text) return; $('.spsearch').classList.add('busy');
    const r = await api('GET', '/search?type=track,artist,album,playlist&limit=10&q=' + encodeURIComponent(text));   // 10 = Spotify's max per type
    if (n !== qN) return;                     // a newer search is on its way
    $('.spsearch').classList.remove('busy'); if (r.status !== 200) return say(why(r));
    const j = r.json, v = { type: 'search', q: text, tracks: (j.tracks?.items || []).map(x => track(x)).filter(Boolean), artists: (j.artists?.items || []).map(artistIt).filter(Boolean),
      albums: (j.albums?.items || []).map(albumIt).filter(Boolean).map(a => ({ ...a, sub: a.sub.split(' • ')[0] + ' • ' + a.by })), playlists: (j.playlists?.items || []).map(plIt).filter(Boolean) };
    if (cur?.type === 'search') { cur = v; searchView(v, true); view.scrollTop = 0; } else go(v);   // typing on refines the same search page
  }
  function searchView(v, keepPos) {
    rows = [];
    const chips = `<div class="spchips" data-chips="search">${[['all', 'All'], ['songs', 'Songs'], ['artists', 'Artists'], ['albums', 'Albums'], ['playlists', 'Playlists']].map(([k, l]) => `<a data-f="${k}" class="${ff === k ? 'on' : ''}">${l}</a>`).join('')}</div>`;
    if (ff === 'songs') return paint(chips + tracks(v.tracks, 0, { album: 1, head: 1 }), null, keepPos);
    if (ff !== 'all') return paint(chips + grid(v[ff], 0), null, keepPos);
    // top result: the artist when the search is (nearly) their name, else the best song, as Spotify does
    const ql = v.q.toLowerCase(), a0 = v.artists[0], top = a0 && (a0.name.toLowerCase() === ql || a0.name.toLowerCase().startsWith(ql)) ? a0 : v.tracks[0] || a0 || v.albums[0] || v.playlists[0];
    if (!top) return paint(chips + `<p class="spnone">No results found for “${esc(v.q)}”</p>`, null, keepPos);
    const topHtml = `<div class="sptopres${top.kind === 'artist' ? ' round' : ''}" data-i="${reg({ ...top }, 9)}">${cover({ ...top, art: top.big || top.art })}<h3>${esc(top.name)}</h3>
      <span>${top.kind === 'track' ? 'Song • <b>' + esc(top.sub) + '</b>' : esc(top.kind[0].toUpperCase() + top.kind.slice(1)) + (top.by ? ' • <b>' + esc(top.by) + '</b>' : '')}</span><a class="spfab" data-play="1" title="Play">${I.play}</a></div>`;
    paint(chips + `<div class="sptop2"><div><h2>Top result</h2>${topHtml}</div><div><h2>Songs</h2>${tracks(v.tracks.slice(0, 4), 1, {})}</div></div>`
      + shelf('Artists', v.artists, 2) + shelf('Albums', v.albums, 3) + shelf('Playlists', v.playlists, 4), null, keepPos);
  }

  // ---- playing. The panel shows the result at once (npGuess, index.html) and Spotify's answer corrects it if need be
  let from = null;                              // what we started that Spotify has no name for (a mix, a run of songs): { key, uris }
  const playingFrom = k => !!np && (np.ctx ? np.ctx === k : from?.key === k && from.uris.has(np.uri));
  const guess = (t, ctx) => t && npGuess({ title: t.name, artist: t.sub, art: t.art, big: t.big || t.art, uri: t.uri, dur: t.dur, pos: 0, playing: true, ctx, album: t.album, albumId: t.albumId, artistId: t.artistId, artistName: t.artistName });
  const heard = k => { if (!k) return; rec[k] = Date.now(); cc.call('sp-stamp', k); drawLib(); };
  async function play(body, k, first) {
    guess(first, body.context_uri && !/:collection$/.test(body.context_uri) ? body.context_uri : body.context_uri ? 'liked' : null);
    const r = await api('PUT', '/me/player/play', body), ok = r.status >= 200 && r.status < 300;
    if (ok) { heard(k); queueSoon(700, 2000); } else { npWant = null; cc.np(); } return { ...r, ok };
  }
  async function playList(it, t) {              // a playlist / album / artist / Liked Songs, from song t (or its start)
    const k = keyOf(it), c = cache.get(k), first = t || (!np?.shuffle && it.kind !== 'artist' ? c?.items[0] : null); let r;
    if (mixes[k]?.on) return playMixFrom(it, t);
    from = null;
    if (it.kind === 'liked') { meId ||= (await api('GET', '/me')).json?.id;
      if (meId) r = await play({ context_uri: `spotify:user:${meId}:collection`, ...(t && { offset: { uri: t.uri } }) }, k, first);
      if (!r?.ok && r?.status !== 404) { const p = c || await load(it), i = Math.max(0, p.items?.findIndex(x => x.uri === t?.uri) ?? 0), u = (p.items || []).slice(i, i + 50).map(x => x.uri); if (u.length) { from = { key: k, uris: new Set(u) }; r = await play({ uris: u }, k, first); } } }
    else r = await play({ context_uri: it.uri, ...(t && { offset: { uri: t.uri } }) }, k, first);
    if (r && !r.ok) say(why(r));
  }
  const playRun = async (list, it) => { from = null; const r = await play({ uris: list.slice(0, 50).map(x => x.uri) }, null, it); if (!r.ok) say(why(r)); };   // songs with no list of their own (search, Popular)
  const live = k => playingFrom(k) && (!mixes[k]?.on || mixing?.key === k);   // Mix switched on while the plain playlist plays: its button still offers to start the mix
  const playItem = it => { const k = keyOf(it); return it.kind === 'track' ? playRun([it], it) : live(k) ? npDo(np.playing ? 'pause' : 'play') : playingFrom(k) ? playMixFrom(it, { uri: np.uri }, Math.round(npPct(performance.now()) / 100 * np.dur)) : playList(it); };
  const playPage = () => cur?.type === 'page' && playItem(cur.item);

  // ---- clicks in the main view
  view.addEventListener('click', async e => {
    const arr = e.target.closest('[data-arr]'); if (arr) { const c = arr.closest('.spshelf').querySelector('.spcar'); return c.scrollBy({ left: arr.dataset.arr * c.clientWidth * .85, behavior: still.matches ? 'auto' : 'smooth' }); }
    const chip = e.target.closest('[data-chips] [data-f]');
    if (chip) { const kind = chip.parentElement.dataset.chips;
      if (kind === 'search') { ff = chip.dataset.f; return searchView(cur, true); }
      disc = chip.dataset.f; return draw(cur, cur.page); }
    const mx = e.target.closest('[data-mx]'); if (mx) return mixAct(mx);
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'link') return link();
    if (act) { const it = cur.item;
      if (act === 'shuffle') return npDo('shuffle');
      if (act === 'app') return cc.call('open', it.uri);
      if (act === 'mix') return toggleMix(cur);
      return playPage(); }
    const node = e.target.closest('[data-i]'), it = node && rows[+node.dataset.i]; if (!it) return;
    const more = e.target.closest('.spmore'); if (more) return ctxMenu(it, more);
    const pl = e.target.closest('.sppl'); if (pl) return plMenu(it, pl);
    if (e.target.closest('[data-play]')) return playItem(it);
    if (it.kind !== 'track') return go({ type: 'page', item: it });
    if (e.target.closest('[data-alb]')) return go({ type: 'page', item: { kind: 'album', id: it.albumId, name: it.album, art: it.big, uri: 'spotify:album:' + it.albumId } });
    if (e.target.closest('[data-tog]') && np?.uri === it.uri) return npDo(np.playing ? 'pause' : 'play');
    // a song: inside an album / playlist, play on from it in that list; elsewhere it and the songs after it in its list
    if (cur?.type === 'page' && it.sec === 0 && cur.item.kind !== 'artist') return playList(cur.item, it);
    playRun(rows.slice(+node.dataset.i).filter(x => x.sec === it.sec && x.kind === 'track'), it);
  });

  // ---- Mix: tempo and key of each song, a transition for each gap, Smart Reorder (mix.js). Kept per playlist on this PC; the playlist itself isn't changed
  const mixes = store('spMix', {}), tempo = store('spTempo', {});   // tempo: uri -> { bpm, key }, or 0 when there's no reading to be had
  let mixing = null;                            // the mix playing now: { key, uris }
  const MAXMIX = 100;                           // shortcut: a mix covers the first 100 songs; more would need topping up the play request
  const mixOf = k => mixes[k] ||= { on: false, order: [], tr: {}, all: 'auto' };
  function mixList(k, items) {                  // your saved order, then songs added since; each song once
    const by = new Map(items.map(t => [t.uri, t])), m = mixOf(k), out = m.order.filter(u => by.has(u)); const has = new Set(out); for (const u of by.keys()) if (!has.has(u)) out.push(u);
    return out.slice(0, MAXMIX).map(u => by.get(u));
  }
  const picked = (m, a, b) => m.tr[a + '>' + b] || m.all, real = (m, a, b) => { const t = picked(m, a, b); return t === 'auto' ? MIX.autoPick(tempo[a], tempo[b]) : t; };
  const trMap = (m, uris) => Object.fromEntries(uris.slice(0, -1).map((u, i) => [u, real(m, u, uris[i + 1])]));
  const mixCells = it => { const t = tempo[it.uri]; return `<span class="spkey">${t ? `<u style="--h:${(parseInt(t.key) * 30 + 150) % 360}">${t.key}</u>` : t === 0 ? '–' : '·'}</span><span class="spbpm">${t ? t.bpm : t === 0 ? '–' : '·'}</span>`; };
  const chipText = (a, b) => { const m = mixOf(keyOf(cur.item)); return I.mix + (picked(m, a, b) === 'auto' ? 'Auto • ' : '') + MIX.TRANS[real(m, a, b)].name; };
  const mixChip = (a, b) => b ? `<a class="sptx" data-mx="gap" data-a="${esc(a)}" data-b="${esc(b)}" title="Transition into the next song">${chipText(a, b)}</a>` : '';
  function mixBody(k, p) {
    const list = mixList(k, p.items), m = mixOf(k);
    return `<div class="spmixbar"><a data-mx="order">Smart Reorder</a><a data-mx="all">Transitions: ${m.all === 'auto' ? 'Auto' : MIX.TRANS[m.all].name}</a>${m.order.length ? '<a data-mx="reset">Playlist order</a>' : ''}<span class="spmixst"></span></div>
      ${tracks(list, 0, { mix: 1, head: 1, next: list.slice(1).map(t => t.uri) })}${p.items.length > MAXMIX ? `<p class="spnone">A mix covers the first ${MAXMIX} songs.</p>` : ''}`;
  }
  const mixSave = k => { keep('spMix', mixes); if (mixing?.key === k) cc.call('mix-set', trMap(mixOf(k), mixing.uris)); };   // edits reach the mix that's playing
  function toggleMix(v) { const k = keyOf(v.item), m = mixOf(k); m.on = !m.on; mixSave(k); if (v.page) draw(v, v.page); if (!m.on && mixing?.key === k) cc.call('mix-set', {}); }
  function mixAct(b) {
    const v = cur, k = keyOf(v.item), m = mixOf(k), a = b.dataset.mx, opts = own => [['auto', 'Auto', 'Picked from tempo and key'], ...Object.entries(MIX.TRANS).map(([id, t]) => [id, t.name, t.about])].map(([id, name, about]) => [`<span>${name === own ? '<b>' + name + '</b>' : name}<i>${about}</i></span>`, id]);
    const nameOf = id => id === 'auto' ? 'Auto' : MIX.TRANS[id].name;
    if (a === 'reset') { m.order = []; mixSave(k); return draw(v, v.page); }
    if (a === 'order') { const l = mixList(k, v.page.items), left = l.filter(t => tempo[t.uri] === undefined).length; if (left) { v.orderAfter = true; return say(`Reading ${left} more songs, then it reorders.`); } return reorder(v); }
    if (a === 'all') return popList('Every transition', opts(nameOf(m.all)).map(([l, id]) => [l, () => { m.all = id; m.tr = {}; mixSave(k); draw(v, v.page); }]), b, 'spwide');
    if (a === 'gap') { const g = b.dataset.a + '>' + b.dataset.b; popList('Transition', opts(nameOf(picked(m, b.dataset.a, b.dataset.b))).map(([l, id]) => [l, () => { m.tr[g] = id; mixSave(k); b.innerHTML = chipText(b.dataset.a, b.dataset.b); }]), b, 'spwide'); }
  }
  function reorder(v) { const k = keyOf(v.item), m = mixOf(k), l = mixList(k, v.page.items).map(t => t.uri), box = view.querySelector('.sptracks'), old = new Map([...box.querySelectorAll('.sptr')].map(n => [n.dataset.uri, n.getBoundingClientRect().top]));
    m.order = MIX.smartOrder(l, tempo); mixSave(k); draw(v, v.page); say(L('Resequenced. Smooth as chrome.', 'Reordered by tempo and key. Your playlist in Spotify stays as it was.'));
    if (!still.matches) view.querySelectorAll('.sptr').forEach(n => { const t = n.getBoundingClientRect().top, d = old.get(n.dataset.uri) - t; if (d && t < innerHeight) n.animate([{ transform: `translateY(${Math.max(-600, Math.min(600, d))}px)` }, { transform: 'none' }], { duration: 480, easing: EASE }); }); }
  async function reading(isrc) {                // the clip is decoded off the main thread, the maths runs in small slices (mix.js)
    if (!isrc) return 0; let c = await cc.call('mix-clip', isrc); if (c === 'retry') { await new Promise(r => setTimeout(r, 3000)); c = await cc.call('mix-clip', isrc); if (c === 'retry') return undefined; }
    if (!c) return 0;
    try { const b = await new OfflineAudioContext(1, 1, MIX.MIX_RATE).decodeAudioData(c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength)), x = b.getChannelData(0).slice(); if (b.numberOfChannels > 1) { const y = b.getChannelData(1); for (let i = 0; i < x.length; i++) x[i] = (x[i] + y[i]) / 2; }
      return await MIX.analyse(x) || 0; } catch { return 0; }
  }
  let reads = 0;
  async function readMix(v) {
    const k = keyOf(v.item), me = ++reads, todo = mixList(k, v.page.items).filter(t => tempo[t.uri] === undefined), all = todo.length; let n = 0, i = 0;
    const alive = () => me === reads && cur === v && mixes[k].on && open(), st = () => { const s = view.querySelector('.spmixst'); if (s) s.textContent = n < all ? `Reading tempo and key ${n} / ${all}` : ''; };
    st(); await Promise.all([0, 1, 2].map(async () => { while (i < todo.length && alive()) { const t = todo[i++], r = await reading(t.isrc); n++; if (r !== undefined) tempo[t.uri] = r; if (!alive()) break; st();
      const row = view.querySelector(`.sptr[data-uri="${t.uri}"]`); if (row) { row.querySelectorAll('.spkey, .spbpm').forEach(x => x.remove()); row.querySelector('.sppl').insertAdjacentHTML('beforebegin', mixCells(t));
        for (const c of [row.querySelector('.sptx'), row.previousElementSibling?.querySelector('.sptx')]) if (c) c.innerHTML = chipText(c.dataset.a, c.dataset.b); } } }));
    if (all) { keep('spTempo', tempo); mixSave(k); }
    if (alive() && v.orderAfter) { v.orderAfter = false; reorder(v); }
  }
  async function playMixFrom(it, t, pos = 0) {    // pos: carry on inside the song that's already playing
    const k = keyOf(it), p = cache.get(k) || await load(it); if (p.fail) return say(p.fail);
    const list = mixList(k, p.items), i = Math.max(0, list.findIndex(x => x.uri === t?.uri)), uris = list.slice(i).map(x => x.uri); if (!uris.length) return;
    from = { key: k, uris: new Set(uris) }; mixing = { key: k, uris }; if (!pos) guess(list[i], null); if (np) np.shuffle = false;
    const r = await cc.call('mix-play', { uris, pos, tr: trMap(mixOf(k), uris) }) || { status: 0 };
    if (!(r.status >= 200 && r.status < 300)) { mixing = null; npWant = null; cc.np(); return say(why(r)); }
    mixing = { key: k, uris }; heard(k); queueSoon(700, 2000); if (r.nofade) say('The volume helper didn\'t start, so this plays without transitions.');
  }
  cc.on('sp-mix', on => { el.classList.toggle('mixon', on); if (!on) mixing = null; });

  // ---- pop-up lists. A small one by the button, or by the mouse point
  let meId = null; const pop = document.createElement('div'); pop.className = 'sppop'; el.append(pop);
  let popT = 0;
  const showPop = at => { const b = at.getBoundingClientRect ? at.getBoundingClientRect() : at, r = el.getBoundingClientRect(); clearTimeout(popT); pop.classList.remove('out'); pop.style.display = 'block';
    pop.style.left = Math.max(8, Math.min(r.width - pop.offsetWidth - 8, b.right - r.left - pop.offsetWidth)) + 'px';
    const below = b.bottom - r.top + pop.offsetHeight + 8 < r.height; pop.style.transformOrigin = below ? 'top right' : 'bottom right';
    pop.style.top = (below ? b.bottom - r.top + 4 : Math.max(8, b.top - r.top - pop.offsetHeight - 4)) + 'px'; };
  pop.hide = () => { if (pop.style.display !== 'block' || pop.classList.contains('out')) return; pop.classList.add('out'); popT = setTimeout(() => { pop.style.display = 'none'; pop.classList.remove('out'); }, 120); };
  async function plMenu(it, btn) {              // add a song to one of your playlists (only ones you own or can edit)
    const at = btn.getBoundingClientRect ? btn.getBoundingClientRect() : btn; meId ||= (await api('GET', '/me')).json?.id;
    const mine = lib.filter(p => p.kind === 'playlist' && (p.own === meId || p.collab)); pop.className = 'sppop';
    pop.innerHTML = `<div class="sppoph">Add "${esc(it.name)}" to</div><input placeholder="Find a playlist" spellcheck="false"><div class="sppopl">` +
      (mine.length ? mine.map(p => `<div data-pl="${esc(p.id)}">${cover(p)}<span>${esc(p.name)}</span></div>`).join('') : '<i>No playlists of yours yet.</i>') + '</div>';
    showPop(at);
    const f = pop.querySelector('input'); f.focus();
    f.oninput = () => pop.querySelectorAll('[data-pl]').forEach(d => d.style.display = d.textContent.toLowerCase().includes(f.value.toLowerCase()) ? '' : 'none');
    f.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') pop.hide(); if (e.key === 'Enter') [...pop.querySelectorAll('[data-pl]')].find(d => d.style.display !== 'none')?.click(); };
    pop.onclick = async e => { const d = e.target.closest('[data-pl]'); if (!d) return; pop.hide();
      const p = mine.find(x => x.id === d.dataset.pl), body = { uris: [it.uri] };
      let res = await api('POST', `/playlists/${p.id}/items`, body); if (res.status === 404) res = await api('POST', `/playlists/${p.id}/tracks`, body);
      const ok = res.status >= 200 && res.status < 300; say(ok ? L(`Filed ${it.name} under ${p.name}.`, `Added to ${p.name}: ${it.name}`) : why(res));
      if (ok) { const c = cache.get(p.uri); if (c) c.t = 0; if (cur?.type === 'page' && cur.item.id === p.id) { cur.top = view.scrollTop; show(cur); } }   // looking at that playlist: show the new song
    };
  }
  document.addEventListener('mousedown', e => { if (pop.style.display === 'block' && !pop.contains(e.target)) pop.hide(); }, true);
  function popList(head, list, at, cls = '') {  // list = [html label, fn]
    const b = at.getBoundingClientRect ? at.getBoundingClientRect() : at; pop.className = 'sppop ' + cls;
    pop.innerHTML = (head ? `<div class="sppoph">${esc(head)}</div>` : '') + '<div class="sppopl spcm">' + list.map(([l], i) => `<div data-k="${i}">${l}</div>`).join('') + '</div>'; showPop(b);
    pop.onclick = e => { const d = e.target.closest('[data-k]'); if (!d) return; pop.hide(); list[+d.dataset.k][1](); };
  }
  async function queueUp(it) { const r = await api('POST', '/me/player/queue?uri=' + encodeURIComponent(it.uri)), ok = r.status >= 200 && r.status < 300; if (ok) queueSoon(400); say(ok ? L('Queued. ' + it.name, 'Added to queue: ' + it.name) : why(r)); }
  // ⋯ / right-click on a song: what Spotify's menu offers that the Web API allows
  function ctxMenu(it, at) {
    if (!it || it.kind !== 'track') return;
    const anchor = at.getBoundingClientRect ? at.getBoundingClientRect() : at;
    popList(it.name, [
      ['Add to queue', () => queueUp(it)],
      ['Add to playlist ›', () => plMenu(it, anchor)],
      ['Save to Liked Songs', () => setLove(it.uri, true)],
      ...(it.artistId ? [['Go to artist', () => goArtist(it)]] : []),
      ...(it.albumId ? [['Go to album', () => go({ type: 'page', item: { kind: 'album', id: it.albumId, name: it.album, art: it.big, uri: 'spotify:album:' + it.albumId } })]] : []),
      ['Copy song link', () => { navigator.clipboard.writeText('https://open.spotify.com/track/' + it.uri.split(':')[2]); say(L('Link copied.', 'Song link copied.')); }],
      ['Open in Spotify', () => cc.call('open', it.uri)],
    ], anchor);
  }
  const goArtist = it => go({ type: 'page', item: { kind: 'artist', id: it.artistId, name: it.artistName, uri: 'spotify:artist:' + it.artistId } });
  view.addEventListener('contextmenu', e => { const n = e.target.closest('.sptr[data-i]'); if (!n) return; e.preventDefault(); ctxMenu(rows[+n.dataset.i], { left: e.clientX, right: e.clientX + 1, top: e.clientY, bottom: e.clientY }); });
  // search in this playlist / album: filters the rows you can see
  const refilter = () => { const f = (view.querySelector('.spfind input')?.value || '').toLowerCase(); view.querySelectorAll('.sptr').forEach(r => r.style.display = !f || r.textContent.toLowerCase().includes(f) ? '' : 'none'); };
  view.addEventListener('input', e => e.target.closest('.spfind') && refilter());
  el.addEventListener('keydown', e => { if (e.target.matches('.spfind input, .splibs input')) { e.stopPropagation(); if (e.key === 'Escape') e.target.blur(); } });

  // ---- Your Library (left): playlists, albums, singles / EPs and artists in one list, the last played first
  let lib = store('spLib', []), rec = store('spRec', {}), linked = true, libShown = [], libF = '', libQ = '', libS = store('spSort', 'recents'), libT = 0;
  const meta = store('spMeta', {});             // names and covers of things you played but haven't saved
  const SORTS = { recents: 'Recents', added: 'Recently added', name: 'Alphabetical', by: 'Creator' };
  const KINDS = [['playlist', 'Playlists'], ['album', 'Albums'], ['single', 'Singles & EPs'], ['artist', 'Artists']];
  const lastAt = it => Math.max(rec[keyOf(it)] || 0, it.added || 0);   // like Spotify's Recents: played or saved, whichever is later
  const cmp = { recents: (a, b) => lastAt(b) - lastAt(a), added: (a, b) => (b.added || 0) - (a.added || 0), name: (a, b) => a.name.localeCompare(b.name), by: (a, b) => (a.by || a.name).localeCompare(b.by || b.name) };
  const played = n => { const by = new Map([['liked', LIKED], ...Object.entries(meta), ...lib.map(x => [x.uri, x])]); return Object.entries(rec).sort((a, b) => b[1] - a[1]).map(([k]) => by.get(k)).filter(Boolean).slice(0, n); };
  async function loadLib(force) {
    const rcP = cc.call('sp-recents').catch(() => null); if (!force && Date.now() - libT < 120e3) { await gotRecents(await rcP); return refresh(); }
    libT = Date.now(); rcP.then(gotRecents).then(refresh);
    const [p, a] = await Promise.all([pages('/me/playlists?limit=50', null, 300), pages('/me/albums?limit=50', null, 500)]), rc = await rcP;
    const f = rc?.linked ? await pages('/me/following?type=artist&limit=50', 'artists', 200) : { all: [], r: { status: 200 } };
    const part = (x, kind, conv) => x.r.status === 200 ? x.all.map(conv).filter(Boolean) : lib.filter(y => y.kind === kind);   // a part that didn't load keeps what was there
    lib = [...part(p, 'playlist', plIt), ...part(a, 'album', x => x.album && { ...byLine(albumIt(x.album)), added: Date.parse(x.added_at) || 0 }), ...part(f, 'artist', artistIt)];
    if ([p, a, f].some(x => x.r.status !== 200)) libT = 0; keep('spLib', lib); refresh();
  }
  async function gotRecents(rc) { if (!rc) return; linked = rc.linked; for (const [k, t] of Object.entries(rc.at || {})) if (!(rec[k] >= t)) rec[k] = t; keep('spRec', rec); await learn(); }
  async function learn() {                      // names for played things that aren't in the library
    const has = new Set(['liked', ...lib.map(x => x.uri), ...Object.keys(meta)]), miss = Object.entries(rec).sort((a, b) => b[1] - a[1]).slice(0, 28).map(x => x[0]).filter(k => !has.has(k)), idOf = u => u.split(':')[2];
    const al = miss.filter(u => u.startsWith('spotify:album:')).slice(0, 20); if (!miss.length) return;
    if (al.length) for (const x of (await api('GET', '/albums?ids=' + al.map(idOf).join(','))).json?.albums || []) if (x) meta[x.uri] = byLine(albumIt(x));
    for (const u of miss.filter(u => !meta[u] && /^spotify:(playlist|artist|album):/.test(u))) { const kind = u.split(':')[1], r = kind === 'album' ? {} : await api('GET', `/${kind}s/${idOf(u)}` + (kind === 'playlist' ? '?fields=name,uri,id,images,owner(id,display_name)' : ''));
      if (r.status === 200 && r.json?.name) meta[u] = kind === 'playlist' ? plIt(r.json) : artistIt(r.json);
      else { const o = await cc.call('sp-oembed', u); if (o) meta[u] = { kind, name: o.name, art: o.art, uri: u, id: idOf(u), sub: kind[0].toUpperCase() + kind.slice(1) }; } }   // Daily Mix and the like: closed to apps, but named publicly
    keep('spMeta', meta);
  }
  const refresh = () => { drawLib(); if (cur?.type === 'home') homeView(true); };
  function drawLib() {
    const inKind = x => !libF || (libF === 'single' ? ['Single', 'EP'].includes(x.type) : libF === 'album' ? x.kind === 'album' && !['Single', 'EP'].includes(x.type) : x.kind === libF);
    libShown = [...(!libF || libF === 'playlist' ? [LIKED] : []), ...lib.filter(inKind).sort(cmp[libS] || cmp.recents)].filter(x => !libQ || (x.name + ' ' + (x.by || '')).toLowerCase().includes(libQ));
    glide(libList, libShown.map((it, i) => `<div class="splibrow${it.kind === 'artist' ? ' round' : ''}" data-l="${i}" data-k="${esc(keyOf(it))}" title="${esc(it.name)}"><span class="spcov">${cover(it, 'ck')}<a data-play="1" title="Play">${I.play}</a></span><span class="spltx"><b>${esc(it.name)}</b><i>${it.kind === 'liked' ? I.pin : ''}${esc(it.sub)}</i></span></div>`).join('') || '<p class="spnone">Nothing here matches.</p>', '.splibrow');
    markLib(); markNow();
  }
  const drawChips = () => { $('.splibc').innerHTML = (libF ? '<a data-f="" title="Clear filter">✕</a>' : '') + KINDS.filter(([k]) => (!libF || k === libF) && (k !== 'artist' || lib.some(x => x.kind === 'artist'))).map(([k, l]) => `<a data-f="${k}" class="${k === libF ? 'on' : ''}">${l}</a>`).join(''); $('.spsort').innerHTML = esc(SORTS[libS] || 'Recents') + I.sort; };
  $('.splibc').addEventListener('click', e => { const f = e.target.closest('[data-f]'); if (!f) return; libF = f.dataset.f === libF ? '' : f.dataset.f; drawChips(); libList.scrollTop = 0; drawLib(); });
  $('.splibs input').addEventListener('input', e => { libQ = e.target.value.trim().toLowerCase(); drawLib(); });
  $('.spsort').addEventListener('click', e => popList('Sort by', Object.entries(SORTS).map(([k, l]) => [`<span>${l}</span>${k === libS ? '<i>✓</i>' : ''}`, () => { libS = k; keep('spSort', k); drawChips(); drawLib(); }]), e.currentTarget));
  const markLib = () => libList.querySelectorAll('.splibrow').forEach(r => r.classList.toggle('on', cur?.type === 'page' && keyOf(cur.item) === r.dataset.k));
  libList.addEventListener('click', e => { const r = e.target.closest('[data-l]'), it = r && libShown[+r.dataset.l]; if (!it) return; if (e.target.closest('[data-play]')) return playItem(it);
    if (cur?.type === 'page' && keyOf(cur.item) === keyOf(it)) return view.scrollTo({ top: 0, behavior: 'smooth' }); go({ type: 'page', item: it }); });
  async function link() { const r = await cc.call('sp-link'); say(r?.ok ? L('Consent page is up in your browser.', 'Spotify\'s page is open in your browser. Press Agree there.') : r?.error || 'Couldn\'t open Spotify\'s page.'); }
  cc.on('sp-linked', ok => { say(ok ? L('Linked. Full history online.', 'Linked. Your play history is in.') : 'Spotify wasn\'t linked. Nothing changed.'); if (ok) { loveKnown.clear(); loadLib(true); } });

  // ---- Queue (right): follows Spotify. It reshuffles ~1 s after shuffle flips (measured 0.95-1.1 s), so look again at +1.2 s and +3 s
  let qNext = [];
  npNext = () => qNext[0] && { title: qNext[0].name, artist: qNext[0].sub, art: qNext[0].art, big: qNext[0].big, uri: qNext[0].uri, dur: qNext[0].dur, album: qNext[0].album, albumId: qNext[0].albumId, artistId: qNext[0].artistId, artistName: qNext[0].artistName };
  const drawQueue = () => glide(qList, qNext.length ? `<h3>Next up</h3>${qNext.map((it, i) => `<div class="spqrow" data-q="${i}" data-k="${esc(it.uri)}">${cover(it)}<span><b>${esc(it.name)}</b><i>${esc(it.sub)}</i></span></div>`).join('')}` : '<p class="spnone">Nothing queued.</p>', '.spqrow');
  async function loadQueue() {
    const r = await api('GET', '/me/player/queue'); if (r.status !== 200 || (npWant && r.json.currently_playing?.uri !== np?.uri)) return;   // an answer from before your click
    qNext = (r.json.queue || []).map(x => track(x)).filter(Boolean); drawQueue();
  }
  let queueT = [];
  const queueSoon = (...ms) => { queueT.forEach(clearTimeout); if (open()) queueT = (ms.length ? ms : [1200, 3000]).map(t => setTimeout(loadQueue, t)); };
  qList.addEventListener('click', async e => { const n = e.target.closest('[data-q]'), i = n && +n.dataset.q, it = qNext[i]; if (!it) return;   // jump to it, keeping the list it belongs to
    if (mixing?.uris.includes(it.uri)) { const m = [...lib, LIKED, ...Object.values(meta)].find(x => keyOf(x) === mixing.key); if (m) return playMixFrom(m, it); }
    const rest = qNext.slice(i), ctx = np?.ctx; qNext = rest.slice(1); drawQueue();
    if (/^spotify:(album|playlist):/.test(ctx || '')) { const r = await play({ context_uri: ctx, offset: { uri: it.uri } }, ctx, it); if (r.ok) return; }   // not in that list (you queued it by hand): play the queue from it
    playRun(rest, it); });

  // ---- player bar (bottom)
  $('.spctl').addEventListener('click', e => { const c = e.target.closest('[data-c]')?.dataset.c; if (!c) return;
    if (c === 'app') return cc.call('open', 'spotify:');
    if (c === 'repeat') { const nx = { off: 'context', context: 'track', track: 'off' }[np?.repeat || 'off']; npGuess({ repeat: nx });
      return api('PUT', '/me/player/repeat?state=' + nx).then(r => { if (!(r.status >= 200 && r.status < 300)) { npWant = null; cc.np(); say(why(r)); } }); }
    npDo(c === 'toggle' ? (np && np.playing ? 'pause' : 'play') : c); });
  $('.npadd').addEventListener('click', e => np?.uri && plMenu({ uri: np.uri, name: np.title }, e.currentTarget));   // the song playing now
  $('.spnow').addEventListener('click', e => { const to = e.target.closest('[data-to]')?.dataset.to || (e.target.closest('.spart') && 'album'); if (!to || !np) return;
    if (to === 'artist' && np.artistId) goArtist(np); if (to === 'album' && np.albumId) go({ type: 'page', item: { kind: 'album', id: np.albumId, name: np.album, art: np.big, uri: 'spotify:album:' + np.albumId } }); });
  const loveKnown = new Map(); let loveAsk = '';
  const drawLove = () => { const on = !!loveKnown.get(np?.uri), b = $('.splove'); if (b._on === on) return; if (b._on !== undefined && on && !still.matches) b.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.25)' }, { transform: 'none' }], { duration: 320, easing: 'ease-out' });
    b._on = on; b.innerHTML = on ? I.check : I.plus; b.classList.toggle('on', on); b.title = on ? 'Remove from Liked Songs' : 'Save to Liked Songs'; };
  async function askLove() { const u = np?.uri; drawLove(); if (!u || loveKnown.has(u) || loveAsk === u || !open()) return; loveAsk = u;
    const r = await api('GET', '/me/library/contains?uris=' + encodeURIComponent(u)); if (r.status === 200) loveKnown.set(u, !!r.json?.[0]); loveAsk = ''; drawLove(); }
  async function setLove(uri, on) { const was = loveKnown.get(uri); loveKnown.set(uri, on); drawLove(); const r = await api(on ? 'PUT' : 'DELETE', '/me/library?uris=' + encodeURIComponent(uri)), ok = r.status >= 200 && r.status < 300;
    if (ok) { const c = cache.get('liked'); if (c) c.t = 0; } else { loveKnown.set(uri, was); drawLove(); }
    say(ok ? (on ? 'Added to Liked Songs.' : 'Removed from Liked Songs.') : r.status === 403 && !linked ? 'Saving songs needs one more permission: use the Link button on Home.' : why(r)); }
  $('.splove').addEventListener('click', () => np?.uri && setLove(np.uri, !loveKnown.get(np.uri)));
  seekBar($('.npseek'), r => say(why(r || {})));   // shared with the strip (index.html)
  const vol = $('.spvol input'); let volT = 0, volAt = 0, volWas = 50;
  const volDraw = () => { vol.style.setProperty('--v', vol.value + '%'); const b = $('.spmute'), m = +vol.value === 0; if (b._m !== m) { b._m = m; b.innerHTML = m ? I.mute : I.vol; b.title = m ? 'Unmute' : 'Mute'; } };
  const setVol = v => { vol.value = v; volAt = Date.now(); volDraw(); clearTimeout(volT); volT = setTimeout(() => api('PUT', '/me/player/volume?volume_percent=' + Math.round(vol.value)), 150); };
  vol.addEventListener('input', () => setVol(vol.value)); volDraw();
  $('.spmute').addEventListener('click', () => { if (+vol.value) { volWas = vol.value; setVol(0); } else setVol(volWas); });
  $('.spvol').addEventListener('wheel', e => { e.preventDefault(); setVol(+vol.value - Math.sign(e.deltaY) * 5); }, { passive: false });
  $('.spdev').addEventListener('click', async e => { const btn = e.currentTarget, r = await api('GET', '/me/player/devices'); if (r.status !== 200) return say(why(r));
    const ds = r.json.devices || []; if (!ds.length) return say(L('No decks online. Open Spotify somewhere.', 'No devices found. Open Spotify on a device.'));
    popList('Connect to a device', ds.map(d => [(d.is_active ? '▶ ' : '') + esc(d.name) + ` <i>${esc(d.type)}</i>`, async () => {
      const t = await api('PUT', '/me/player', { device_ids: [d.id], play: !!np?.playing }); say(t.status >= 200 && t.status < 300 ? L('Moved to ' + d.name + '.', 'Playing on ' + d.name + '.') : why(t)); }]), btn); });
  $('.spqbtn').addEventListener('click', () => cols.q === 0 ? setCols({ q: cols.lastQ || 300 }) : setCols({ q: 0 }));
  // ---- resizable panels, like Spotify: drag the gaps; library narrower than ~150 px folds to covers, queue under ~120 px closes
  const cols = store('spcols', {});
  function setCols(c) { Object.assign(cols, c); if (cols.q) cols.lastQ = cols.q;
    el.style.setProperty('--lw', cols.l ? cols.l + 'px' : ''); el.style.setProperty('--qw', cols.q === 0 ? '0px' : cols.q ? cols.q + 'px' : '');
    el.classList.toggle('libmini', cols.l === 72); el.classList.toggle('noq', cols.q === 0); $('.spqbtn').classList.toggle('on', cols.q !== 0);
    keep('spcols', cols); }
  setCols({});
  el.querySelectorAll('.sprz').forEach(h => {
    h.addEventListener('dblclick', () => setCols(h.dataset.rz === 'l' ? { l: null } : { q: null }));
    h.addEventListener('mousedown', e => { e.preventDefault(); document.body.classList.add('sprsz');
      const mv = e => { const r = el.getBoundingClientRect(), max = r.width * .4;
        if (h.dataset.rz === 'l') { const w = e.clientX - r.left - 8; setCols({ l: w < 150 ? 72 : Math.round(Math.min(max, w)) }); }
        else { const w = r.right - 8 - e.clientX; setCols({ q: w < 120 ? 0 : Math.round(Math.min(max, w)) }); } };
      const up = () => { document.body.classList.remove('sprsz'); removeEventListener('mousemove', mv); removeEventListener('mouseup', up); };
      addEventListener('mousemove', mv); addEventListener('mouseup', up); });
  });

  // ---- everything that shows what's playing: rows, covers, play buttons, the shuffle and repeat marks
  function markNow() {
    el.classList.toggle('playing', !!np?.playing);
    el.querySelectorAll('.spsh').forEach(b => b.classList.toggle('on', !!np?.shuffle));
    view.querySelectorAll('.sptr.now').forEach(r => { if (r.dataset.uri !== np?.uri) { r.classList.remove('now'); r.querySelector('.speq')?.remove(); } });
    if (np) view.querySelectorAll(`.sptr[data-uri="${CSS.escape(np.uri)}"]`).forEach(r => { if (!r.classList.contains('now')) { r.classList.add('now'); r.firstElementChild.insertAdjacentHTML('beforeend', '<u class="speq"><s></s><s></s><s></s><s></s></u>'); } });
    const face = (b, on) => { if (!b || b._on === on) return; b._on = on; b.innerHTML = on ? I.pause : I.play; b.title = on ? 'Pause' : 'Play'; };
    view.querySelectorAll('.sptr [data-tog]').forEach(b => { const on = !!np?.playing && b.closest('.sptr').dataset.uri === np.uri; if (on || b._on) face(b, on); });
    el.querySelectorAll('[data-k]:is(.spcard, .sptile, .splibrow)').forEach(n => { const on = playingFrom(n.dataset.k); n.classList.toggle('now', on); if (on || n._now) face(n.querySelector('[data-play]'), on && live(n.dataset.k) && np.playing); n._now = on; });
    const pg = cur?.type === 'page' && live(keyOf(cur.item)) && np.playing; face(view.querySelector('.spbig'), pg); face($('.spstick .spfab'), pg); $('.spstick b').textContent = cur?.type === 'page' ? cur.item.name : '';
    face($('.sppp'), !!np?.playing);
    const b = $('.sprep'), s = np?.repeat || 'off'; b.classList.toggle('on', s !== 'off'); b.classList.toggle('one', s === 'track'); b.title = s === 'off' ? 'Enable repeat' : s === 'context' ? 'Enable repeat one' : 'Disable repeat';
  }
  let npKey = '', nowKey = '', endT = 0;
  const text = (n, t) => { if (n.textContent === t) return; n.textContent = t; if (!still.matches && open()) n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 }); };
  npSubs.push(d => {
    const k = d ? d.uri + '|' + d.shuffle : '', moved = npKey && k !== npKey; if (moved) queueSoon(); npKey = k;   // shuffle flipped or the song moved on
    if (moved && d && qNext[0]?.uri === d.uri) { qNext.shift(); drawQueue(); }                                    // the queue steps up at once, Spotify's own list follows
    const title = d ? d.title : L('Nothing on the deck.', 'Nothing playing.'), by = d ? d.artist : '';
    text($('.spnow b'), title); text($('.spnow span'), by); text($('.spbignow b'), title); text($('.spbignow span'), by);
    swapImg($('.spart'), d?.art || ''); if (open()) swapImg($('.spbignow img'), d?.big || d?.art || '');
    $('.t1').textContent = fmt(d?.dur);
    if (d && typeof d.vol === 'number' && Date.now() - volAt > 3000 && +vol.value !== d.vol) { vol.value = d.vol; volDraw(); }   // not while you're dragging it
    if (d?.playing && d.ctx && (d.ctx !== nowKey || !rec[d.ctx])) { rec[d.ctx] = Date.now(); learn().then(refresh); } nowKey = d?.playing ? d.ctx : nowKey;   // what you just put on goes to the top of Recents
    clearTimeout(endT); if (d?.playing && open()) endT = setTimeout(() => cc.np(), Math.max(300, d.dur - d.pos + 350));   // look the moment the song should have changed
    markNow(); askLove(); spTick();
  });
  let pctWas = 0;
  const spTick = () => { if (!open() || !np) return;
    const pct = npPct(performance.now()), bar = $('.spseek i'); bar.classList.toggle('jump', npHold != null || !np.playing || Math.abs(pct - pctWas) > 1.5); pctWas = pct;   // glides between ticks, jumps when you seek
    bar.style.width = pct.toFixed(2) + '%'; $('.t0').textContent = fmt(pct / 100 * np.dur);
    if (npHold == null) $('.npseek').value = pct; };
  setInterval(spTick, 500); $('.npseek').addEventListener('input', spTick);   // the time follows the drag
  drawChips(); drawLib(); depth();
  cc.on('spview', on => {
    if (!on) { if (!open()) return; el.classList.add('spout'); setTimeout(() => { el.classList.remove('spout'); document.body.classList.remove('sp'); }, 160); return chatIn(); }   // fades out, the chat glitches back
    el.classList.remove('spout'); document.body.classList.add('sp');
    cc.np(); loadQueue(); if (np) swapImg($('.spbignow img'), np.big || np.art || ''); loadLib().then(drawChips);
    if (!cur) { cur = { type: 'home' }; homeView(); } else if (cur.type === 'home') homeView(true);
  });
})();
