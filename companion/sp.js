// Spotify panel for the big window (♫), laid out like the Spotify desktop app: Your Library (left), main view (middle),
// Queue (right), player bar (bottom). Our own UI over the Web API (main.js spCall); audio plays in the Spotify app via Connect.
// Uses index.html globals: cc, np, npAt, CP.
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
  };
  const el = document.createElement('div'); el.id = 'spp';
  el.innerHTML = `
    <aside class="splib"><div class="splibh" title="Your Library">${I.lib}<b>Your Library</b></div><div class="spliblist"></div></aside><div class="sprz" data-rz="l" title="drag to resize · double-click to reset"></div>
    <section class="spmain">
      <div class="spbar1"><a class="spnav" data-nav="back" title="Go back">‹</a><a class="sphomeb" data-nav="home" title="Home">${I.home}</a>
        <label class="spsearch">${I.find}<input class="spq" placeholder="What do you want to play?" spellcheck="false"></label></div>
      <div class="spview"></div><div class="spmsg"></div>
    </section><div class="sprz" data-rz="q" title="drag to resize · double-click to reset"></div>
    <aside class="spqueue"><div class="spqh">Queue</div><div class="spqlist"></div></aside>
    <footer class="spplayer">
      <div class="spnow"><img class="spart" alt=""><div><b></b><span></span></div><a class="sppl npadd" title="Add to playlist">${I.plus}</a></div>
      <div class="spctr"><div class="spctl"><a data-c="shuffle" class="spsh" title="Shuffle">${I.shuf}</a><a data-c="prev" title="Previous">${I.prev}</a>
        <a data-c="toggle" class="sppp" title="Play">${I.play}</a><a data-c="next" title="Next">${I.next}</a><a data-c="repeat" class="sprep" title="Enable repeat">${I.rep}</a><a data-c="app" title="Open in the Spotify app">${I.out}</a></div>
        <div class="spprog"><span class="t0">0:00</span><div class="spseek"><i></i><input type="range" class="npseek" step="any" value="0" aria-label="Song position"></div><span class="t1">0:00</span></div></div>
      <div class="spvol"><a class="spqbtn" title="Queue">${I.queue}</a><a class="spdev" title="Connect to a device">${I.dev}</a>${I.vol}<input type="range" min="0" max="100" value="50" title="Volume"></div>
    </footer>`;
  document.getElementById('bubble').appendChild(el);
  const $ = s => el.querySelector(s), view = $('.spview'), msg = $('.spmsg'), libList = $('.spliblist'), qList = $('.spqlist'), q = $('.spq');
  const L = (cp, n) => CP() ? cp : n;   // every line in two versions (style rule)
  const api = (m, p, body) => cc.call('sp', { m, p, body });
  let msgT = 0; const say = t => { msg.textContent = t || ''; msg.classList.toggle('on', !!t); clearTimeout(msgT); if (t && t !== '…') msgT = setTimeout(() => say(''), 3500); };
  const why = r => r.status === 404 ? L('No Spotify running. Open the app, choom.', 'Spotify isn\'t open on any device. Open the app and try again.')
    : r.status === 401 || r.status === 403 ? L('Spotify bounced the login. Re-link it.', 'Spotify refused the login. It needs re-linking.')
    : r.status === 429 ? L('Spotify says chill. Try in a sec.', 'Spotify is rate-limiting. Try again in a moment.') : 'Spotify error ' + r.status;
  const fmt = ms => { const s = Math.max(0, Math.round((ms || 0) / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // ---- items: { kind: track | artist | album | playlist | liked, name, sub, art, uri, id, dur, album }
  const art = (imgs, big) => (big ? imgs?.[1]?.url || imgs?.[0]?.url : imgs?.at(-1)?.url || imgs?.[0]?.url) || '';   // Spotify lists images largest first
  const who = x => (x.artists || []).map(a => a.name).join(', ');
  const TYPE = { album: 'Album', single: 'Single', compilation: 'Compilation' };
  const track = (t, cover) => t && t.uri?.startsWith('spotify:track') && { kind: 'track', name: t.name, sub: who(t), art: cover || art(t.album?.images), uri: t.uri, dur: t.duration_ms, album: t.album?.name || '', albumId: t.album?.id, artistId: t.artists?.[0]?.id, artistName: t.artists?.[0]?.name };
  const artistIt = a => a && { kind: 'artist', name: a.name, sub: 'Artist', art: art(a.images, 1), uri: a.uri, id: a.id };
  const albumIt = a => a && { kind: 'album', name: a.name, sub: [(a.release_date || '').slice(0, 4), TYPE[a.album_type] || 'Album'].filter(Boolean).join(' • '), art: art(a.images, 1), uri: a.uri, id: a.id, by: who(a), type: a.album_type };
  const plIt = p => p && { kind: 'playlist', name: p.name, sub: 'Playlist • ' + (p.owner?.display_name || ''), art: art(p.images, 1), uri: p.uri, id: p.id, own: p.owner?.id, collab: p.collaborative };
  const LIKED = { kind: 'liked', name: 'Liked Songs', sub: 'Playlist', uri: '' };

  // ---- drawing. Every clickable thing has data-i into `rows`; a track's `sec` is its list (for "play from here")
  let rows = [];
  const reg = (it, sec) => { it.sec = sec; return rows.push(it) - 1; };
  const cover = (it, cls = '') => it.kind === 'liked' ? `<span class="splikedart ${cls}">${I.heart}</span>` : `<img class="${cls}" alt="" ${it.art ? `src="${esc(it.art)}"` : 'style="visibility:hidden"'}>`;
  const card = (it, sec) => `<div class="spcard${it.kind === 'artist' ? ' round' : ''}" data-i="${reg(it, sec)}">${cover(it)}<a class="spfab" data-play="1" title="Play">${I.play}</a><b>${esc(it.name)}</b><span>${esc(it.sub)}</span></div>`;
  const trackRow = (it, n, sec, opt) => `<div class="sptr${np?.uri === it.uri ? ' now' : ''}" data-i="${reg(it, sec)}" data-uri="${esc(it.uri)}"><span class="spn">${n}</span>
      <span class="sptt">${opt.art !== false ? cover(it) : ''}<span><b>${esc(it.name)}</b><i>${esc(it.sub)}</i></span></span>${opt.album ? `<span class="spal">${esc(it.album)}</span>` : ''}
      <a class="sppl" title="Add to playlist">${I.plus}</a><span class="spdur">${fmt(it.dur)}</span><a class="spmore" title="More options for ${esc(it.name)}">${I.more}</a></div>`;
  const tracks = (items, sec, opt = {}) => `<div class="sptracks${opt.album ? ' wide' : ''}">${opt.head ? `<div class="sptrh"><span class="spn">#</span><span>Title</span>${opt.album ? '<span class="spal">Album</span>' : ''}<span></span><span class="spdur">⏱</span><span></span></div>` : ''}${items.filter(Boolean).map((it, i) => trackRow(it, i + 1, sec, opt)).join('')}</div>`;
  const section = (title, body) => body ? `<div class="spsec"><h2>${esc(title)}</h2>${body}</div>` : '';
  const grid = (items, sec, oneRow) => items.length ? `<div class="spgrid${oneRow ? ' onerow' : ''}">${items.map(it => card(it, sec)).join('')}</div>` : '';
  const banner = (b, page) => `<div class="spbanner${b.round ? ' round' : ''}">${cover(b)}<div><span>${esc(b.label)}</span><h1>${esc(b.name)}</h1><i>${esc(b.info || '')}</i></div></div>
    ${page ? `<div class="spacts"><a class="spbig" data-act="play" title="Play">${I.play}</a><a class="spsh" data-act="shuffle" title="Shuffle">${I.shuf}</a>${page.uri ? `<a data-act="app" title="Open in the Spotify app">${I.out}</a>` : ''}<label class="spfind" title="Search in here">${I.find}<input placeholder="Search in ${esc((b.label || '').toLowerCase())}" spellcheck="false"></label></div>` : ''}`;
  function paint(html, tint) {                 // tint: cover colour washing down from the top, like Spotify's page headers
    view.innerHTML = html; view.scrollTop = 0; markShuffle();
    view.style.setProperty('--tint', tint || 'rgba(83, 83, 83, .55)');
  }
  function tintOf(url) {                        // average colour of a cover (CORS-enabled Spotify CDN), for the header wash
    return new Promise(res => { if (!url) return res(null); const im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 1, 1);
        const [r, g, b] = x.getImageData(0, 0, 1, 1).data; res(`rgba(${r}, ${g}, ${b}, .75)`); } catch { res(null); } };
      im.onerror = () => res(null); im.src = url; });
  }

  // ---- navigation: a stack of views; ‹ goes back
  let cur = null, hist = [];
  const go = (v, push = true) => { if (push && cur) hist.push(cur); cur = v; el.dataset.depth = hist.length; markLib(); return show(v); };
  $('.spbar1').addEventListener('click', e => { const n = e.target.closest('[data-nav]')?.dataset.nav;
    if (n === 'back' && hist.length) { cur = hist.pop(); el.dataset.depth = hist.length; markLib(); show(cur); }
    if (n === 'home') { q.value = ''; go({ type: 'home' }); } });
  async function show(v) {
    rows = []; say('');
    if (v.type === 'home') return homeView();
    if (v.type === 'search') return searchView(v);
    view.innerHTML = ''; say('…');
    const it = v.item, page = await ({ artist: artistPage, album: albumPage, playlist: playlistPage, liked: likedPage })[it.kind](it);
    if (cur !== v) return;                      // you went somewhere else meanwhile
    if (!page) return; say('');
    rows = []; paint(page.html(), await tintOf(page.tint));
  }

  // ---- Home: greeting + shortcut tiles (Liked Songs + your playlists), like Spotify's home grid
  let lib = [];
  function homeView() {
    const h = new Date().getHours(), hi = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    rows = []; const tiles = [LIKED, ...lib].slice(0, 8);
    paint(`<h1 class="sphi">${hi}</h1><div class="sptiles">${tiles.map(it => `<div class="sptile" data-i="${reg(it, 0)}">${cover(it)}<b>${esc(it.name)}</b><a class="spfab" data-play="1" title="Play">${I.play}</a></div>`).join('')}</div>
      ${section('Your playlists', grid(lib.slice(8), 1))}`);
  }

  // ---- pages
  async function pages(path, key, max) {        // follow Spotify's `next` links: every page up to max items
    let all = [], r, url = path;
    while (url && all.length < max) { r = await api('GET', url); if (r.status !== 200) break; const j = key ? r.json[key] : r.json;
      all.push(...j.items); url = j.next ? j.next.replace('https://api.spotify.com/v1', '') : null; }
    return { all, r };
  }
  async function playlistPage(p) {
    const { all, r } = await pages(`/playlists/${p.id}/items?limit=100`, null, 1000);   // every song, liked or not
    if (!all.length && r.status !== 200) { say(r.status === 403 ? L('Spotify keeps this list locked. Hit play or open it in the app.', 'Spotify only lets apps read some playlists. Use play or open it in the app.') : why(r)); return null; }
    const items = all.map(x => track(x.item || x.track)).filter(Boolean), total = items.reduce((s, t) => s + (t.dur || 0), 0);
    return { tint: p.art, html: () => banner({ ...p, label: 'Playlist', info: `${p.sub.replace('Playlist • ', '')} • ${items.length} songs, about ${Math.round(total / 60000)} min` }, p) + tracks(items, 0, { album: 1, head: 1 }) };
  }
  async function likedPage() {
    const { all, r } = await pages('/me/tracks?limit=50', null, 500);
    if (!all.length && r.status !== 200) { say(why(r)); return null; }
    const items = all.map(x => track(x.track)).filter(Boolean);
    return { html: () => banner({ ...LIKED, label: 'Playlist', info: items.length + ' songs' }, { uri: '' }) + tracks(items, 0, { album: 1, head: 1 }), tint: null, liked: 1 };
  }
  async function albumPage(a) {
    const r = await api('GET', '/albums/' + a.id);
    if (r.status !== 200) { say(why(r)); return null; }
    const j = r.json, c = art(j.images), items = (j.tracks?.items || []).map(t => track(t, c)).filter(Boolean).map(x => ({ ...x, albumId: a.id, album: j.name }));   // shortcut: first 50 songs; longer albums need /albums/{id}/tracks paging
    return { tint: c, html: () => banner({ kind: 'album', name: j.name, art: art(j.images, 1), label: TYPE[j.album_type] || 'Album', info: [who(j), (j.release_date || '').slice(0, 4), j.total_tracks + ' songs'].join(' • ') }, a) + tracks(items, 0, { art: false, head: 1 }) };
  }
  let disc = 'album';
  async function artistPage(a) {
    // Spotify no longer gives apps an artist's top tracks (403): Popular = a search for their songs, which Spotify ranks by popularity
    const [info, pop, { all }] = await Promise.all([api('GET', '/artists/' + a.id), api('GET', '/search?type=track&limit=10&q=' + encodeURIComponent('artist:"' + a.name + '"')),
      pages(`/artists/${a.id}/albums?include_groups=album,single&limit=10`, null, 60)]);   // 10 a page is Spotify's max here
    const popular = (pop.json?.tracks?.items || []).filter(t => t.artists?.some(x => x.id === a.id)).map(t => track(t)).filter(Boolean).slice(0, 5);
    const items = all.map(albumIt).filter(Boolean), pic = art(info.json?.images, 1) || a.art;
    return { tint: pic, html: () => banner({ kind: 'artist', name: a.name, art: pic, round: 1, label: 'Artist', info: '' }, a)
      + section('Popular', tracks(popular, 0, { album: 1 }))
      + `<div class="spsec"><h2>Discography</h2><div class="spchips" data-chips="disc"><a data-f="album" class="${disc === 'album' ? 'on' : ''}">Albums</a><a data-f="single" class="${disc === 'single' ? 'on' : ''}">Singles and EPs</a></div>`
      + grid(items.filter(x => (x.type === 'single') === (disc === 'single')), 1) + '</div>' };
  }

  // ---- search, like Spotify's: results as you type; All = top result + songs side by side, then artists / albums / playlists
  let qT = 0, qN = 0, ff = 'all';
  q.addEventListener('input', () => { clearTimeout(qT); if (q.value.trim().length >= 2) qT = setTimeout(search, 400); });
  q.addEventListener('keydown', e => {
    e.stopPropagation();                      // keep the chat's own keys (Esc, Enter, /, @) out of the search box
    if (e.key === 'Escape') return e.target.blur();
    if (e.key === 'Enter' && q.value.trim()) { clearTimeout(qT); search(); }
  });
  async function search() {
    const n = ++qN, text = q.value.trim(); say('…');
    const r = await api('GET', '/search?type=track,artist,album,playlist&limit=10&q=' + encodeURIComponent(text));   // 10 = Spotify's max per type
    if (n !== qN) return;                     // a newer search is on its way
    if (r.status !== 200) return say(why(r));
    const j = r.json, v = { type: 'search', q: text, tracks: (j.tracks?.items || []).map(x => track(x)).filter(Boolean), artists: (j.artists?.items || []).map(artistIt).filter(Boolean),
      albums: (j.albums?.items || []).map(albumIt).filter(Boolean).map(a => ({ ...a, sub: a.sub.split(' • ')[0] + ' • ' + a.by })), playlists: (j.playlists?.items || []).map(plIt).filter(Boolean) };
    say(''); cur?.type === 'search' ? (cur = v, show(v)) : go(v);   // typing on refines the same search page
  }
  function searchView(v) {
    rows = [];
    const chips = `<div class="spchips" data-chips="search">${[['all', 'All'], ['songs', 'Songs'], ['artists', 'Artists'], ['albums', 'Albums'], ['playlists', 'Playlists']].map(([k, l]) => `<a data-f="${k}" class="${ff === k ? 'on' : ''}">${l}</a>`).join('')}</div>`;
    if (ff === 'songs') return paint(chips + tracks(v.tracks, 0, { album: 1, head: 1 }));
    if (ff !== 'all') return paint(chips + grid(v[ff], 0));
    // top result: the artist when the search is (nearly) their name, else the best song, as Spotify does
    const ql = v.q.toLowerCase(), a0 = v.artists[0], top = a0 && (a0.name.toLowerCase() === ql || a0.name.toLowerCase().startsWith(ql)) ? a0 : v.tracks[0] || a0 || v.albums[0] || v.playlists[0];
    if (!top) return paint(chips + `<p class="spnone">No results found for “${esc(v.q)}”</p>`);
    const topHtml = `<div class="sptopres${top.kind === 'artist' ? ' round' : ''}" data-i="${reg({ ...top }, 9)}">${cover(top)}<h3>${esc(top.name)}</h3>
      <span>${top.kind === 'track' ? 'Song • <b>' + esc(top.sub) + '</b>' : esc(top.kind[0].toUpperCase() + top.kind.slice(1)) + (top.by ? ' • <b>' + esc(top.by) + '</b>' : '')}</span><a class="spfab" data-play="1" title="Play">${I.play}</a></div>`;
    paint(chips + `<div class="sptop2"><div><h2>Top result</h2>${topHtml}</div><div><h2>Songs</h2>${tracks(v.tracks.slice(0, 4), 1, {})}</div></div>`
      + section('Artists', grid(v.artists, 2, 1)) + section('Albums', grid(v.albums, 3, 1)) + section('Playlists', grid(v.playlists, 4, 1)));
  }

  // ---- clicks in the main view
  const play = async body => { const r = await api('PUT', '/me/player/play', body); say(r.status < 300 ? '' : why(r)); };
  const playItem = it => play(it.kind === 'track' ? { uris: [it.uri] } : it.kind === 'liked' ? { uris: (likedCache || []).slice(0, 50) } : { context_uri: it.uri });
  let likedCache = null;                        // liked song uris, for "play Liked Songs" (the API has no context for it)
  view.addEventListener('click', async e => {
    const chip = e.target.closest('[data-chips] [data-f]');
    if (chip) { const kind = chip.parentElement.dataset.chips;
      if (kind === 'search') { ff = chip.dataset.f; return searchView(cur); }
      disc = chip.dataset.f; return show(cur); }
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act) { const it = cur.item;
      if (act === 'shuffle') return cc.npAct('shuffle');
      if (act === 'app') return cc.call('open', it.uri);
      if (it.kind === 'liked') return play({ uris: rows.filter(x => x.kind === 'track').map(x => x.uri).slice(0, 50) });
      return play({ context_uri: it.uri }); }
    const more = e.target.closest('.spmore'); if (more) { const n = more.closest('[data-i]'); if (n) ctxMenu(rows[+n.dataset.i], more); return; }
    const pl = e.target.closest('.sppl'); if (pl) { const n = pl.closest('[data-i]'), it = n ? rows[+n.dataset.i] : np && { uri: np.uri, name: np.title }; if (it?.uri) plMenu(it, pl); return; }
    const node = e.target.closest('[data-i]'); if (!node) return;
    const i = +node.dataset.i, it = rows[i]; if (!it) return;
    if (e.target.closest('.spadd')) {
      const r = await api('POST', '/me/player/queue?uri=' + encodeURIComponent(it.uri));
      if (r.status < 300) queueSoon(400);
      return say(r.status < 300 ? L('Queued. ' + it.name, 'Added to queue: ' + it.name) : why(r));
    }
    if (e.target.closest('[data-play]')) return playItem(it);
    if (it.kind !== 'track') return go({ type: 'page', item: it });
    // a song: inside an album / playlist, play on from it in that list; elsewhere it and the songs after it in its list
    const ctx = cur?.type === 'page' && ['album', 'playlist'].includes(cur.item.kind) && it.sec === 0 ? cur.item.uri : null;
    play(ctx ? { context_uri: ctx, offset: { uri: it.uri } } : { uris: rows.slice(i).filter(x => x.sec === it.sec && x.kind === 'track').map(x => x.uri).slice(0, 50) });
  });

  // ---- add a song to one of your playlists: a small searchable list by the button (only ones you own or can edit)
  let meId = null; const pop = document.createElement('div'); pop.className = 'sppop'; el.append(pop);
  let popT = 0; const showPop = () => { clearTimeout(popT); pop.classList.remove('out'); pop.style.display = 'block'; };
  pop.hide = () => { if (pop.style.display !== 'block' || pop.classList.contains('out')) return; pop.classList.add('out'); popT = setTimeout(() => { pop.style.display = 'none'; pop.classList.remove('out'); }, 160); };
  async function plMenu(it, btn) {
    meId ||= (await api('GET', '/me')).json?.id;
    const mine = lib.filter(p => p.own === meId || p.collab);
    const b = btn.getBoundingClientRect ? btn.getBoundingClientRect() : btn, r = el.getBoundingClientRect();
    pop.innerHTML = `<div class="sppoph">Add "${esc(it.name)}" to</div><input placeholder="Find a playlist" spellcheck="false"><div class="sppopl">` +
      (mine.length ? mine.map(p => `<div data-pl="${esc(p.id)}">${cover(p)}<span>${esc(p.name)}</span></div>`).join('') : '<i>No playlists of yours yet.</i>') + '</div>';
    showPop();
    pop.style.left = Math.max(8, Math.min(r.width - pop.offsetWidth - 8, b.right - r.left - pop.offsetWidth)) + 'px';
    pop.style.top = (b.bottom - r.top + pop.offsetHeight + 8 < r.height ? b.bottom - r.top + 4 : Math.max(8, b.top - r.top - pop.offsetHeight - 4)) + 'px';
    const f = pop.querySelector('input'); f.focus();
    f.oninput = () => pop.querySelectorAll('[data-pl]').forEach(d => d.style.display = d.textContent.toLowerCase().includes(f.value.toLowerCase()) ? '' : 'none');
    f.onkeydown = e => { if (e.key === 'Escape') pop.hide(); if (e.key === 'Enter') [...pop.querySelectorAll('[data-pl]')].find(d => d.style.display !== 'none')?.click(); };
    pop.onclick = async e => { const d = e.target.closest('[data-pl]'); if (!d) return; pop.hide();
      const p = mine.find(x => x.id === d.dataset.pl), body = { uris: [it.uri] };
      let res = await api('POST', `/playlists/${p.id}/items`, body); if (res.status === 404) res = await api('POST', `/playlists/${p.id}/tracks`, body);
      say(res.status < 300 ? L(`Filed ${it.name} under ${p.name}.`, `Added to ${p.name}: ${it.name}`) : why(res));
      if (res.status < 300 && cur?.type === 'page' && cur.item.id === p.id) show(cur);   // looking at that playlist: show the new song
    };
  }
  document.addEventListener('mousedown', e => { if (pop.style.display === 'block' && !pop.contains(e.target) && !e.target.closest('.sppl, .spmore, .spdev')) pop.hide(); }, true);
  // a small list by the anchor (a button, or the mouse point): rows = [label, fn]
  function popList(head, list, at) {
    const b = at.getBoundingClientRect ? at.getBoundingClientRect() : at, r = el.getBoundingClientRect();
    pop.innerHTML = (head ? `<div class="sppoph">${esc(head)}</div>` : '') + '<div class="sppopl spcm">' + list.map(([l], i) => `<div data-k="${i}">${l}</div>`).join('') + '</div>';
    showPop();
    pop.style.left = Math.max(8, Math.min(r.width - pop.offsetWidth - 8, b.right - r.left - pop.offsetWidth)) + 'px';
    pop.style.top = (b.bottom - r.top + pop.offsetHeight + 8 < r.height ? b.bottom - r.top + 4 : Math.max(8, b.top - r.top - pop.offsetHeight - 4)) + 'px';
    pop.onclick = e => { const d = e.target.closest('[data-k]'); if (!d) return; pop.hide(); list[+d.dataset.k][1](); };
  }
  // ⋯ / right-click on a song: what Spotify's menu offers that the Web API allows
  function ctxMenu(it, at) {
    if (!it || it.kind !== 'track') return;
    const anchor = at.getBoundingClientRect ? at.getBoundingClientRect() : at;
    popList(it.name, [
      ['Add to queue', async () => { const r = await api('POST', '/me/player/queue?uri=' + encodeURIComponent(it.uri)); if (r.status < 300) queueSoon(400); say(r.status < 300 ? L('Queued. ' + it.name, 'Added to queue: ' + it.name) : why(r)); }],
      ['Add to playlist ›', () => plMenu(it, anchor)],
      ...(it.artistId ? [['Go to artist', () => go({ type: 'page', item: { kind: 'artist', id: it.artistId, name: it.artistName, uri: 'spotify:artist:' + it.artistId } })]] : []),
      ...(it.albumId ? [['Go to album', () => go({ type: 'page', item: { kind: 'album', id: it.albumId, name: it.album, uri: 'spotify:album:' + it.albumId } })]] : []),
      ['Copy song link', () => { navigator.clipboard.writeText('https://open.spotify.com/track/' + it.uri.split(':')[2]); say(L('Link copied.', 'Song link copied.')); }],
      ['Open in Spotify', () => cc.call('open', it.uri)],
    ], at);
  }
  view.addEventListener('contextmenu', e => { const n = e.target.closest('.sptr[data-i]'); if (!n) return; e.preventDefault(); ctxMenu(rows[+n.dataset.i], { left: e.clientX, right: e.clientX + 1, top: e.clientY, bottom: e.clientY }); });
  // search in this playlist / album: filters the rows you can see
  view.addEventListener('input', e => { if (!e.target.closest('.spfind')) return; const f = e.target.value.toLowerCase();
    view.querySelectorAll('.sptr').forEach(r => r.style.display = !f || r.textContent.toLowerCase().includes(f) ? '' : 'none'); });

  // ---- Your Library (left)
  async function loadLib() {
    const { all } = await pages('/me/playlists?limit=50', null, 300);
    lib = all.map(plIt).filter(Boolean); drawLib(); if (cur?.type === 'home') homeView();
  }
  function drawLib() {
    libList.innerHTML = [LIKED, ...lib].map((it, i) => `<div class="splibrow" data-l="${i}">${cover(it)}<span class="spltx"><b>${esc(it.name)}</b><i>${esc(it.sub)}</i></span></div>`).join('');
    markLib();
  }
  const markLib = () => libList.querySelectorAll('.splibrow').forEach((r, i) => { const it = i ? lib[i - 1] : LIKED;
    r.classList.toggle('on', cur?.type === 'page' && (cur.item.kind === 'liked' ? i === 0 : cur.item.uri === it.uri)); });
  libList.addEventListener('click', e => { const r = e.target.closest('[data-l]'); if (!r) return; const i = +r.dataset.l; go({ type: 'page', item: i ? lib[i - 1] : LIKED }); });

  // ---- Queue (right): follows Spotify. It reshuffles ~1 s after shuffle flips (measured 0.95-1.1 s), so look again at +1.2 s and +3 s
  async function loadQueue() {
    const r = await api('GET', '/me/player/queue'); if (r.status !== 200) return;
    const now = track(r.json.currently_playing), next = (r.json.queue || []).map(x => track(x)).filter(Boolean);
    const row = it => `<div class="spqrow${it === now ? ' now' : ''}">${cover(it)}<span><b>${esc(it.name)}</b><i>${esc(it.sub)}</i></span></div>`;
    const keep = qList.scrollTop;
    qList.innerHTML = (now ? `<h3>Now playing</h3>${row(now)}` : '') + (next.length ? `<h3>Next up</h3>${next.map(row).join('')}` : '<p class="spnone">Nothing queued.</p>');
    qList.scrollTop = keep;
  }
  let queueT = [];
  const queueSoon = (...ms) => { queueT.forEach(clearTimeout); if (open()) queueT = (ms.length ? ms : [1200, 3000]).map(t => setTimeout(loadQueue, t)); };

  // ---- player bar (bottom)
  const open = () => document.body.classList.contains('sp');
  $('.spctl').addEventListener('click', e => { const c = e.target.closest('[data-c]')?.dataset.c; if (!c) return;
    if (c === 'app') return cc.call('open', 'spotify:');
    if (c === 'repeat') { const nx = { off: 'context', context: 'track', track: 'off' }[np?.repeat || 'off'];
      return api('PUT', '/me/player/repeat?state=' + nx).then(r => { if (r.status < 300) { if (np) np.repeat = nx; markRepeat(); } else say(why(r)); }); }
    cc.npAct(c === 'toggle' ? (np && np.playing ? 'pause' : 'play') : c); });
  $('.npadd').addEventListener('click', e => np?.uri && plMenu({ uri: np.uri, name: np.title }, e.currentTarget));   // the song playing now
  seekBar($('.npseek'), r => say(why(r || {})));   // shared with the strip (index.html)
  const vol = $('.spvol input'); let volT = 0, volAt = 0;
  vol.addEventListener('input', () => { volAt = Date.now(); clearTimeout(volT); volT = setTimeout(() => api('PUT', '/me/player/volume?volume_percent=' + vol.value), 150); });
  const markRepeat = () => { const b = $('.sprep'), s = np?.repeat || 'off'; b.classList.toggle('on', s !== 'off'); b.classList.toggle('one', s === 'track');
    b.title = s === 'off' ? 'Enable repeat' : s === 'context' ? 'Enable repeat one' : 'Disable repeat'; };
  $('.spdev').addEventListener('click', async e => { const btn = e.currentTarget, r = await api('GET', '/me/player/devices'); if (r.status !== 200) return say(why(r));
    const ds = r.json.devices || []; if (!ds.length) return say(L('No decks online. Open Spotify somewhere.', 'No devices found. Open Spotify on a device.'));
    popList('Connect to a device', ds.map(d => [(d.is_active ? '▶ ' : '') + esc(d.name) + ` <i>${esc(d.type)}</i>`, async () => {
      const t = await api('PUT', '/me/player', { device_ids: [d.id], play: !!np?.playing }); say(t.status < 300 ? L('Moved to ' + d.name + '.', 'Playing on ' + d.name + '.') : why(t)); }]), btn); });
  $('.spqbtn').addEventListener('click', () => cols.q ? setCols({ q: 0 }) : setCols({ q: cols.lastQ || 300 }));
  // ---- resizable panels, like Spotify: drag the gaps; library narrower than ~150 px folds to covers, queue under ~120 px closes
  const cols = JSON.parse(localStorage.spcols || 'null') || {};
  function setCols(c) { Object.assign(cols, c); if (cols.q) cols.lastQ = cols.q;
    el.style.setProperty('--lw', cols.l ? cols.l + 'px' : ''); el.style.setProperty('--qw', cols.q === 0 ? '0px' : cols.q ? cols.q + 'px' : '');
    el.classList.toggle('libmini', cols.l === 72); el.classList.toggle('noq', cols.q === 0); $('.spqbtn').classList.toggle('on', cols.q !== 0);
    localStorage.spcols = JSON.stringify(cols); }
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
  const markShuffle = () => el.querySelectorAll('.spsh').forEach(b => b.classList.toggle('on', !!np?.shuffle));
  let npKey = '';
  cc.on('np', d => {
    const k = d ? d.title + '|' + d.artist + '|' + d.shuffle : ''; if (npKey && k !== npKey) queueSoon(); npKey = k;   // shuffle flipped or the song moved on
    $('.spnow b').textContent = d ? d.title : L('Nothing on the deck.', 'Nothing playing.');
    $('.spnow span').textContent = d ? d.artist : '';
    const a = $('.spart'); a.style.visibility = d && d.art ? '' : 'hidden'; if (d && d.art && a.src !== d.art) a.src = d.art;
    const pp = $('.sppp'); pp.innerHTML = d && d.playing ? I.pause : I.play; pp.title = d && d.playing ? 'Pause' : 'Play';
    $('.t1').textContent = fmt(d?.dur);
    if (d && typeof d.vol === 'number' && Date.now() - volAt > 3000) vol.value = d.vol;   // not while you're dragging it
    markShuffle(); markRepeat();
    view.querySelectorAll('.sptr').forEach(r => r.classList.toggle('now', !!d && r.dataset.uri === d.uri));   // the playing song shows green
  });
  const spTick = () => { if (!open() || !np) return;
    const pct = npPct(performance.now()); $('.spseek i').style.width = pct.toFixed(2) + '%'; $('.t0').textContent = fmt(pct / 100 * np.dur);
    if (npHold == null) $('.npseek').value = pct; };
  setInterval(spTick, 500); $('.npseek').addEventListener('input', spTick);   // the time follows the drag
  cc.on('spview', on => {
    if (!on) { if (!open()) return; el.classList.add('spout'); setTimeout(() => { el.classList.remove('spout'); document.body.classList.remove('sp'); }, 160); return chatIn(); }   // glitches out, the chat glitches back
    el.classList.remove('spout'); document.body.classList.add('sp');
    cc.np(); loadQueue(); loadLib();
    if (!cur) go({ type: 'home' }, false);
    if (!likedCache) api('GET', '/me/tracks?limit=50').then(r => { if (r.status === 200) likedCache = r.json.items.map(x => x.track?.uri).filter(Boolean); });
  });
})();
