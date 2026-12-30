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
    mix: '<svg viewBox="0 0 16 16"><path d="M4.5 1.500v6M4.5 13v1.500M11.500 1.500V3M11.500 8.500v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M2 8.500h5v3.500H2zM9 4h5v3.500H9z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/></svg>',
    sort: '<svg viewBox="0 0 16 16"><path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    left: '<svg viewBox="0 0 16 16"><path d="m9.75 3-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    right: '<svg viewBox="0 0 16 16"><path d="m6.25 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    eq: '<svg viewBox="0 0 16 16"><path d="M3 2v5M3 11v3M8 2v2M8 8v6M13 2v7M13 13v1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M1.2 9h3.6M6.200 6h3.600M11.200 11h3.600" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    moon: '<svg viewBox="0 0 16 16"><path d="M13.6 10A6 6 0 0 1 6 2.400a6 6 0 1 0 7.600 7.600z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></g></svg>',
    pin: '<svg viewBox="0 0 16 16"><path d="M9.6 1.6 14.400 6.400l-2 .6-2.400 2.400-.4 3.100-2.700-2.700L3 13.700l-.7-.7 3.900-3.900L3.500 6.400l3.100-.4L9 3.600z" fill="currentColor"/></svg>',
  };
  const el = document.createElement('div'); el.id = 'spp';
  el.innerHTML = `
    <aside class="splib"><div class="splibh" title="Your Library">${I.lib}<b>Your Library</b><a class="spnew" title="Create a playlist">${I.plus}</a></div>
      <div class="splibc"></div><div class="splibs"><label title="Search in Your Library">${I.find}<input placeholder="Search" spellcheck="false" aria-label="Search in Your Library"></label><a class="spsort" title="Sort by"></a></div>
      <div class="spliblist"></div></aside><div class="sprz" data-rz="l" title="drag to resize · double-click to reset"></div>
    <section class="spmain">
      <div class="spbar1"><a class="spnav" data-nav="back" title="Go back">${I.left}</a><a class="spnav" data-nav="fwd" title="Go forward">${I.right}</a><a class="sphomeb" data-nav="home" title="Home">${I.home}</a>
        <label class="spsearch">${I.find}<input class="spq" placeholder="What do you want to play?" spellcheck="false"></label>
        <div class="spstick"><a class="spfab" data-act="play" title="Play">${I.play}</a><b></b></div><a class="spme" title="Your profile, account and Spotify updates"><img alt=""><u></u></a></div>
      <div class="spview"></div><div class="spmsg" role="status"></div>
    </section><div class="sprz" data-rz="q" title="drag to resize · double-click to reset"></div>
    <aside class="spqueue"><div class="spqh"><a class="on" data-qt="q">Queue</a><a data-qt="r">Recently played</a></div><div class="spqscroll"><div class="spbignow"><img alt="Artwork of the song playing now" title="See the artwork" role="button" tabindex="0"><b></b><span></span></div><div class="spnfo"></div><div class="spqlist"></div><div class="sprlist"></div></div></aside>
    <footer class="spplayer">
      <div class="spnow"><img class="spart" alt=""><div><b data-to="album"></b><span data-to="artist"></span></div><a class="splove" title="Save to Liked Songs">${I.plus}</a><a class="npadd" title="Add to playlist">${I.lib}</a></div>
      <div class="spctr"><div class="spctl"><a data-c="shuffle" class="spsh" title="Shuffle">${I.shuf}</a><a data-c="prev" title="Previous">${I.prev}</a>
        <a data-c="toggle" class="sppp" title="Play">${I.play}</a><a data-c="next" title="Next">${I.next}</a><a data-c="repeat" class="sprep" title="Enable repeat">${I.rep}</a><a data-c="app" title="Open in the Spotify app">${I.out}</a></div>
        <div class="spprog"><span class="t0">0:00</span><div class="spseek"><i></i><input type="range" class="npseek" step="any" value="0" aria-label="Song position"></div><span class="t1">0:00</span></div></div>
      <div class="spvol"><span class="spmixon" title="Mix transitions are running">${I.mix}<span>Mix</span></span><a class="speqbtn" title="Equalizer">${I.eq}</a><a class="spnap" title="Sleep timer">${I.moon}</a><a class="splyb" title="Lyrics">${I.mic}</a><a class="spqbtn" title="Queue">${I.queue}</a><a class="spdev" title="Connect to a device">${I.dev}</a><a class="spmute" title="Mute">${I.vol}</a><input type="range" min="0" max="100" value="50" title="Volume" aria-label="Volume"></div>
    </footer>`;
  document.getElementById('bubble').appendChild(el);
  const $ = s => el.querySelector(s), view = $('.spview'), msg = $('.spmsg'), libList = $('.spliblist'), qList = $('.spqlist'), q = $('.spq');
  const L = (cp, n) => CP() ? cp : n;   // every line in two versions (style rule)
  const api = (m, p, body, el) => { const r = cc.call('sp', { m, p, body }).then(r => r || { status: 0 }, () => ({ status: 0 })); return m === 'GET' ? r : ack(r, el); };   // every change lights up the button behind it (index.html)
  let msgT = 0; const say = t => { msg.textContent = t || ''; msg.classList.toggle('on', !!t); clearTimeout(msgT); if (t) msgT = setTimeout(() => say(''), 3500); };
  const why = r => r.text ? r.text : r.status === 404 ? L('No Spotify running. Open the app, choom.', 'Spotify isn\'t open on any device. Open the app and try again.')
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
  const artsOf = x => (x.artists || []).filter(a => a.id).map(a => ({ id: a.id, name: a.name }));
  const names = it => it.arts?.length ? esc(it.sub).replace(esc(it.by || it.sub), () => it.arts.map(a => `<a data-artist="${esc(a.id)}">${esc(a.name)}</a>`).join(', ')) : esc(it.sub);   // each artist is a link to their page
  const typeOf = a => a.album_type === 'single' ? (a.total_tracks >= 4 ? 'EP' : 'Single') : a.album_type === 'compilation' ? 'Compilation' : 'Album';   // the API files EPs under single; Spotify shows 4+ songs as an EP
  const episode = (t, show) => ({ kind: 'track', ep: 1, name: t.name, sub: show || t.show?.name || 'Podcast', art: art(t.images), big: art(t.images, 1), uri: t.uri, dur: t.duration_ms, album: t.release_date || '', showId: t.show?.id });
  const track = (t, cover) => t?.uri?.startsWith('spotify:episode') ? episode(t) : t && t.uri?.startsWith('spotify:track') && { kind: 'track', name: t.name, sub: who(t), art: cover || art(t.album?.images), big: art(t.album?.images, 1) || cover, uri: t.uri, dur: t.duration_ms, album: t.album?.name || '', albumId: t.album?.id, arts: artsOf(t), artistId: t.artists?.[0]?.id, artistName: t.artists?.[0]?.name, isrc: t.external_ids?.isrc, ex: t.explicit };
  const artistIt = a => a && { kind: 'artist', name: a.name, sub: 'Artist', art: art(a.images, 1), uri: a.uri, id: a.id };
  const albumIt = a => a && { kind: 'album', name: a.name, sub: [(a.release_date || '').slice(0, 4), typeOf(a)].filter(Boolean).join(' • '), art: art(a.images, 1), full: a.images?.[0]?.url, uri: a.uri, id: a.id, by: who(a), arts: artsOf(a), type: typeOf(a), rel: a.release_date || '' };
  const byLine = a => a && { ...a, sub: a.type + ' • ' + a.by };                                       // in the library and home: who it's by, not the year
  const plIt = p => p && { kind: 'playlist', name: p.name, sub: 'Playlist • ' + (p.owner?.display_name || ''), art: art(p.images, 1), full: p.images?.[0]?.url, uri: p.uri, id: p.id, by: p.owner?.display_name, own: p.owner?.id, collab: p.collaborative };
  const showIt = s => s && { kind: 'show', name: s.name, sub: 'Podcast' + (s.publisher ? ' • ' + s.publisher : ''), art: art(s.images, 1), full: s.images?.[0]?.url, uri: s.uri, id: s.id, by: s.publisher };
  const LIKED = { kind: 'liked', name: 'Liked Songs', sub: 'Playlist', uri: '' };
  const keyOf = it => it.kind === 'liked' ? 'liked' : it.uri;

  // ---- drawing. Every clickable thing has data-i into `rows`; a track's `sec` is its list (for "play from here")
  let rows = [];
  const reg = (it, sec) => { it.sec = sec; return rows.push(it) - 1; };
  const loaded = new Set();                     // covers already fetched: drawn at once; new ones fade in when they arrive
  el.addEventListener('load', e => { if (e.target.tagName === 'IMG') { loaded.add(e.target.src); e.target.classList.add('ld'); } }, true);
  const pic = (url, cls = '') => `<img class="${cls}${loaded.has(url) ? ' ld' : ''}" alt="" decoding="async" loading="lazy" ${url ? `src="${esc(url)}"` : ''}>`;
  const cover = (it, cls = '') => it.kind === 'user' && !it.art ? `<span class="splikedart spnopic ${cls}">${esc((it.name || '?')[0].toUpperCase())}</span>` : it.kind === 'liked' ? `<span class="splikedart ${cls}">${I.heart}</span>` : pic(it.art, cls);
  const card = (it, sec) => `<div class="spcard${['artist', 'user'].includes(it.kind) ? ' round' : ''}" data-i="${reg(it, sec)}" data-k="${esc(keyOf(it))}">${cover(it)}${it.kind === 'user' ? '' : `<a class="spfab" data-play="1" title="Play">${I.play}</a>`}<b>${esc(it.name)}</b><span>${names(it)}</span></div>`;
  const num = n => n.toLocaleString('en-GB');
  const day = t => t ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  const trackRow = (it, n, sec, opt) => `<div class="sptr"${opt.mix || opt.drag ? ' draggable="true"' : ''} data-i="${reg(it, sec)}" data-uri="${esc(it.uri)}"><span class="spn"><em>${n}</em><a data-tog="1" title="Play">${I.play}</a></span>
      <span class="sptt">${opt.art !== false ? cover(it) : ''}<span><b>${esc(it.name)}</b><i>${it.ex ? '<u class="spe" title="Explicit">E</u>' : ''}${it.heard ? `<em class="sphe" title="How often you played it">${num(it.heard)} listen${it.heard === 1 ? '' : 's'}</em> • ` : ''}${names(it)}</i></span></span>${opt.when ? `<span class="spal">${day(it.added)}</span>` : it.plays && opt.plays ? `<span class="spal" title="Streams on Spotify, everyone together">${num(it.plays)}</span>` : opt.plays && opt.col ? '<span class="spal"></span>' : opt.album ? `<span class="spal"${it.albumId ? ' data-alb="1"' : ''}>${esc(it.album)}</span>` : ''}${opt.dated ? `<span class="spda">${day(it.added)}</span>` : ''}${opt.mix ? mixCells(it) : ''}
      <a class="sppl" title="Add to playlist">${I.plus}</a><span class="spdur">${fmt(it.dur)}</span><a class="spmore" title="More options for ${esc(it.name)}">${I.more}</a>${opt.mix ? mixChip(it.uri, opt.next?.[n - 1]) : ''}</div>`;
  const tracks = (items, sec, opt = {}) => `<div class="sptracks${opt.drag && !opt.mix ? ' drag' : ''}${opt.mix ? ' mix' : opt.album ? ' wide' + (opt.dated ? ' dated' : '') : ''}" data-sec="${sec}">${opt.head ? `<div class="sptrh"><span class="spn">#</span><span>Title</span>${opt.mix ? '<span class="spkey">Key</span><span class="spbpm">BPM</span>' : opt.album ? `<span class="spal">${opt.col || 'Album'}</span>` : ''}${opt.dated ? '<span class="spda">Date added</span>' : ''}<span></span><span class="spdur">⏱</span><span></span></div>` : ''}${items.map((it, i) => trackRow(it, i + 1, sec, opt)).join('')}</div>`;
  const section = (title, body) => body ? `<div class="spsec"><h2>${esc(title)}</h2>${body}</div>` : '';
  const grid = (items, sec) => items.length ? `<div class="spgrid">${items.map(it => card(it, sec)).join('')}</div>` : '';
  // a row that scrolls sideways; "Show all" lays the whole of it out as a grid, remembered per page (cur.wide) so a redraw keeps it. The key drops the count: "Followers (55)" may become 56
  const shelfKey = title => title.replace(/ \(\d+\)$/, '');
  const shelf = (title, items, sec) => items.length ? `<div class="spsec spshelf${cur?.wide?.has(shelfKey(title)) ? ' all' : ''}" data-shelf="${esc(shelfKey(title))}"><h2>${esc(title)}</h2><span class="sparr">${items.length > 5 ? `<a class="spall" data-all="1">${cur?.wide?.has(shelfKey(title)) ? 'Show less' : 'Show all'}</a>` : ''}<a data-arr="-1" title="Back">‹</a><a data-arr="1" title="More">›</a></span><div class="spcar">${items.map(it => card(it, sec)).join('')}</div></div>` : '';
  const zoom = (b, it) => { const u = !b.round && it.kind !== 'liked' && (b.full || it.full || b.art); return u ? `<a class="spzoom" data-zoom="${esc(u)}" title="See the artwork">${cover(b)}</a>` : cover(b); };   // an album's or playlist's own cover, on its page
  const banner = (b, it) => `<div class="spbanner${b.round ? ' round' : ''}">${zoom(b, it)}<div><span>${esc(b.label)}</span><h1>${esc(b.name)}</h1><i>${names({ ...b, sub: b.info || '' })}</i>${b.about ? `<p class="spabout" title="${esc(b.about)}">${esc(b.about)}</p>` : ''}</div></div>
    <div class="spacts"><a class="spbig" data-act="play" title="Play">${I.play}</a><a class="spsh" data-act="shuffle" title="Shuffle">${I.shuf}</a>${['playlist', 'liked'].includes(it.kind) ? `<a class="spmixb${mixes[keyOf(it)]?.on || inMix[keyOf(it)] ? ' on' : ''}" data-act="mix" title="${mine(it) ? (inMix[keyOf(it)] ? 'Turn off mixing' : 'Turn on mixing: Spotify blends the songs together') : 'Mix'}">${I.mix}Mix</a>${mine(it) ? '<a class="spmixm" data-act="mixmenu" title="Mix options">▾</a>' : ''}` : ''}${it.uri && !(it.own && it.own === meId) ? `<a class="spsave" data-act="save">${I.plus}</a>` : ''}${mine(it) ? `<a data-act="more" title="More options for ${esc(it.name)}">${I.more}</a>` : ''}${it.uri ? `<a data-act="app" title="Open in the Spotify app">${I.out}</a>` : ''}${['playlist', 'liked'].includes(it.kind) && !mixes[keyOf(it)]?.on ? `<a class="spord" data-act="sort" title="Sort by">${orderName(orders[keyOf(it)], it)}${I.sort}</a>${orders[keyOf(it)] === 'dupes' ? '' : `<a class="spord" data-act="flip" title="${orders[keyOf(it)]?.endsWith('-') ? 'Bottom to top. Click for top to bottom' : 'Top to bottom. Click for bottom to top'}">${orders[keyOf(it)]?.endsWith('-') ? '↑' : '↓'}</a>`}` : ''}${it.kind === 'song' ? '' : `<label class="spfind" title="Search in here">${I.find}<input placeholder="Search in ${esc((b.label || '').toLowerCase())}" spellcheck="false"></label>`}</div>`;
  // a new page rises in; redrawing the page you're on (keepPos) doesn't move or blink
  function paint(html, tint, keepPos) {
    const top = keepPos ? view.scrollTop : 0; view.innerHTML = `<div class="sppage${keepPos ? '' : ' in'}">${html}</div>`; view.scrollTop = top; setTint(tint); markNow(); onScroll(); askSaved();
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
  const go = v => { leave(); disc = 'album'; if (cur) hist.push(cur); fwd = []; cur = v; depth(); markLib(); return show(v); };
  const step = (from, to) => { if (!from.length) return; leave(); to.push(cur); cur = from.pop(); depth(); markLib(); show(cur); };
  $('.spbar1').addEventListener('click', e => { const n = e.target.closest('[data-nav]')?.dataset.nav;
    if (n === 'back') step(hist, fwd); if (n === 'fwd') step(fwd, hist);
    if (n === 'home') { q.value = ''; if (cur?.type === 'home') return view.scrollTo({ top: 0, behavior: 'smooth' }); go({ type: 'home' }); }
    if (e.target.closest('.spme') && cur?.type !== 'me') go({ type: 'me' });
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
    const it = n.dataset.l ? libShown[+n.dataset.l] : rows[+n.dataset.i]; if (!it || !PAGES[it.kind] || it.kind === 'artist') return;   // artists only on a click: their album lists are rationed
   
    warmT = setTimeout(() => { if (!cache.has(keyOf(it)) && loading.size < 2) load(it); }, 140); });
  const sig = p => (p.items || []).map(t => t.uri).join() + (p.albums?.length || 0) + p.b.info + (p.items || [])+ [p.b.about, p.foot, (p.items || []).some(t => t.plays), (p.items || []).some(t => t.heard)];
  async function show(v) {
    say(''); pop.hide();
    if (v.type === 'eq') { paint('<div class="speqp"></div>'); EQ.page(view.querySelector('.speqp')); view.scrollTop = v.top || 0; return; }
    if (v.type === 'lyrics') { lyView(); return; }
    if (v.type === 'home') { homeView(); view.scrollTop = v.top || 0; return; }
    if (v.type === 'search') { searchView(v); view.scrollTop = v.top || 0; return; }
    if (v.type === 'me') { meView(); view.scrollTop = v.top || 0; return; }
    if (v.type === 'user') { userView(v); view.scrollTop = v.top || 0; return; }
    const it = v.item, k = keyOf(it), c = cache.get(k); v.page = null; if (k === DAY) dayNow(60e3);
    if (c) { draw(v, c); view.scrollTop = v.top || 0; if (Date.now() - c.t < 30e3) return; }
    else { rows = []; const wait = '<div class="sptr spsk"><span></span><span class="sptt"><u></u><span><s></s><s></s></span></span></div>'.repeat(9);
      paint(banner({ ...it, round: it.kind === 'artist', label: { album: it.type || 'Album', artist: 'Artist', show: 'Podcast', song: 'Song' }[it.kind] || 'Playlist', info: '' }, it) + `<div class="sptracks">${wait}</div>`, null); tintOf(it.art).then(t => cur === v && setTint(t)); }
    const p = await load(it, x => { if (cur === v && !c) draw(v, x); });
    if (cur !== v) return;                      // you went somewhere else meanwhile
    if (p.fail) { if (!v.page) { view.querySelector('.sptracks').innerHTML = `<p class="spnone">${esc(p.fail)}</p>`; } return; }
    if (!v.page || sig(v.page) !== sig(p)) draw(v, p); else { if (v.page.items) p.items = v.page.items; v.page = p; }   // the rows on screen hold these very songs: moving one needs to find it in the page
    if (!p.done && !p.albums) say(L('Some tracks got lost on the wire.', 'Some songs didn\'t load. Open the playlist again to retry.'));
  }
  function draw(v, p) {
    const opt = { ...p.opt, drag: mine(v.item) && !orders[keyOf(v.item)], dated: ['playlist', 'liked'].includes(v.item.kind) && !orders[keyOf(v.item)]?.startsWith('added') && p.items?.some(t => t.added > 0) };
    const again = !!v.page || !!view.querySelector('.spsk'), was = v.page, k = keyOf(v.item); v.page = p; tintOf(p.b.art).then(t => cur === v && setTint(t));
    const box = view.querySelector('.sptracks[data-sec="0"]');
    if (was && box && !mixes[k]?.on && !orders[k] && !p.albums && was.items.every((t, i) => p.items[i]?.uri === t.uri) && was.items.length < p.items.length) {   // the rest of a long list: added below, nothing redrawn
      box.insertAdjacentHTML('beforeend', p.items.slice(was.items.length).map((t, i) => trackRow(t, was.items.length + i + 1, 0, opt)).join(''));
      view.querySelector('.spbanner i').textContent = p.b.info; markNow(); return refilter(); }
    const f = view.querySelector('.spfind input')?.value || ''; rows = [];
    const html = banner(p.b, v.item) + (p.albums ? artistBody(p) : mixes[k]?.on ? mixBody(k, p) : p.items.length ? tracks(MIX.arrange(p.items, orders[k]), 0, orders[k]?.startsWith('added') ? { ...opt, when: 1, col: 'Date added' } : opt) : `<p class="spnone">${L('Empty shard.', 'No songs here yet.')}</p>`) + (p.foot || '') + (p.more?.length ? shelf('More by ' + p.b.by, p.more.map(x => ({ ...x })), 70) : '');
    paint(html, null, again); tintOf(p.b.art).then(t => cur === v && setTint(t));
    if (f) { view.querySelector('.spfind input').value = f; refilter(); }
    if (mixes[k]?.on) readMix(v); if (p.albums) getExtras(v);
  }

  async function pages(path, key, max) {        // follow Spotify's `next` links: every page up to max items
    let all = [], r, url = path;
    while (url && all.length < max) { r = await api('GET', url); if (r.status !== 200) break; const j = key ? r.json[key] : r.json;
      all.push(...j.items); url = j.next ? j.next.replace('https://api.spotify.com/v1', '') : null; }
    return { all, r };
  }
  const dated = (t, at) => t && Object.assign(t, { added: Date.parse(at) || 0 });
  const mins = items => { const m = Math.round(items.reduce((s, t) => s + (t.dur || 0), 0) / 60000); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' hr ' + m % 60 + ' min'; };
  async function longList(path, per, max, conv, mk, part) {   // first page straight away, the others three at a time
    const r = await api('GET', `${path}?limit=${per}`); if (r.status !== 200) return { fail: r };
    const got = [r.json.items], total = Math.min(r.json.total, max), at = []; for (let o = per; o < total; o += per) at.push(o);
    let ok = true, n = 0; const now = done => mk(got.flat().map(conv).filter(Boolean), r.json.total, done);
    if (at.length) part(now(false));
    await Promise.all([0, 1, 2].map(async () => { while (n < at.length) { const i = n++, x = await api('GET', `${path}?limit=${per}&offset=${at[i]}`); if (x.status === 200) got[i + 1] = x.json.items; else ok = false; } }));
    return now(ok);
  }
  const byUri = async uris => { const out = []; for (let i = 0; i < (uris?.length || 0); i += 50) { const r = await api('GET', '/tracks?ids=' + uris.slice(i, i + 50).map(u => u.split(':')[2]).join()); out.push(...(r.json?.tracks || []).map(t => track(t)).filter(Boolean)); } return out; };
  // an artist's full list of releases from the Web API, kept 3 days: Spotify only allows so many of these a day. Refused = what's saved, with `until`
  const DISC = 3 * 864e5;
  async function albumsOf(a) {
    const was = store('spDisc', {})[a.id]; if (was && !was.part && Date.now() - was.t < DISC) return was;
    const { all, r } = await pages(`/artists/${a.id}/albums?include_groups=album,single,compilation&limit=10`, null, 80), list = all.map(albumIt).filter(Boolean);   // 10 a page is Spotify's max here
    if (r?.status !== 200) return { list: [...list, ...(was?.list || [])], until: r?.until, short: true };
    const now = { t: Date.now(), list }, keepers = Object.entries({ ...store('spDisc', {}), [a.id]: now }).sort((x, y) => y[1].t - x[1].t).slice(0, 60); keep('spDisc', Object.fromEntries(keepers)); return now;
  }
  const newest = l => { const seen = new Set(); return l.sort((x, y) => (y.rel || y.sub).localeCompare(x.rel || x.sub)).filter(x => { const k = (x.name + x.sub).toLowerCase(); return !seen.has(k) && seen.add(k); }); };   // clean and explicit editions come separately
  const dateOf = s => { const [y, m, d] = String(s || '').split('-').map(Number); return !y ? '' : !m ? String(y) : new Date(y, m - 1, d || 1).toLocaleDateString('en-GB', { day: d ? 'numeric' : undefined, month: 'long', year: 'numeric' }); };
  // your own listens on "Your All-Time Top Songs": the saved numbers show at once, and are read again from the Spotify app at most once a day
  let myPlays = store('spHeard', { t: 0, n: {} }), heardP = null; const withHeard = l => l.map(t => myPlays.n[t.uri] ? { ...t, heard: myPlays.n[t.uri] } : t);
  function readHeard(p) { if (heardP || Date.now() - myPlays.t < 24 * 36e5) return; if (!myPlays.t) say(L('Counting your plays…', 'Reading how often you played each song from the Spotify app…'));
    heardP = cc.call('sp-heard', p.uri).then(n => { if (!n) return myPlays.t || say('Couldn\'t read your listens. Open the Spotify app, then this playlist again.'); myPlays = { t: Date.now(), n }; keep('spHeard', myPlays); const c = cache.get(p.uri); if (c) c.items = withHeard(c.items);
      if (c && cur?.type === 'page' && cur.item.uri === p.uri) draw(cur, c); }).catch(() => {}).finally(() => { heardP = null; }); }
  async function playlistOf(p, part, own) {
      const mark = x => own && x.items ? { ...x, items: withHeard(x.items) } : x, x = await longList(`/playlists/${p.id}/items`, 100, 1000, y => dated(track(y.item || y.track), y.added_at), (items, total, done) => ({ items, done, opt: { album: 1, head: 1 },   // every song, liked or not
        b: { ...p, label: 'Playlist', info: `${(p.sub || '').replace('Playlist • ', '')} • ${total} songs, ${done ? mins(items) : '…'}` } }), y => part(mark(y)));
      if (x.fail && [403, 404].includes(x.fail.status)) { const uris = await cc.call('sp-list', p.uri) || []; let items = await byUri(uris); if (items.length < uris.length) { const by = new Map([...(await cc.call('sp-tracks', uris) || []).map(t => track(t)), ...items].map(t => [t.uri, t])); items = uris.map(u => by.get(u)).filter(Boolean); } if (items.length) return mark({ items, done: true, opt: { album: 1, head: 1 }, b: { ...p, label: 'Playlist', info: `${p.by || 'Spotify'} • ${items.length} songs, ${mins(items)}` } }); }   // the daylist and mixes
      return x.fail ? { fail: x.fail.status === 403 || x.fail.status === 404 ? L('Spotify keeps this tracklist locked. Hit play: the songs show in the queue.', 'Spotify doesn\'t show this playlist\'s songs to other apps. Press play and they appear in the queue.') : why(x.fail) } : mark(x);
  }
  const PAGES = {
    async playlist(p, part) {
      const own = /^Your All-Time Top Songs$/.test(p.name) && /^37i9dQ/.test(p.id), info = cc.call('sp-info', [p.uri]).catch(() => null), x = await playlistOf(p, part, own); if (x.fail) return x;
      const i = (await info)?.[p.uri], saves = +i?.followers || 0; if (own) readHeard(p);
      return { ...x, b: { ...x.b, about: i?.about || '', info: x.b.info + (saves ? ` • ${num(saves)} save${saves === 1 ? '' : 's'}` : '') } };
    },
    async song(a) {                             // a song's own page
      const i = (await cc.call('sp-info', [a.uri]).catch(() => null))?.[a.uri]; if (!i?.track) return { fail: L('Couldn\'t pull that off the wire.', 'Couldn\'t read that song. Is the Spotify app open?') };
      const t = { ...track(i.track), plays: i.track.plays }, fact = (k, v) => v ? `<div><b>${esc(v)}</b><i>${k}</i></div>` : '';
      return { items: [t], done: true, opt: { album: 1, head: 1 }, by: t, b: { ...a, art: t.big || t.art, full: '', label: 'Song', by: t.sub, arts: t.arts, info: [t.sub, t.album, fmt(t.dur)].filter(Boolean).join(' • ') },
        foot: `<div class="spfacts">${fact('Streams', t.plays && num(t.plays))}${fact('Released', dateOf(i.release_date))}${fact('Tempo', +i.bpm && Math.round(i.bpm) + ' BPM')}${fact('Key', i.key && [i.key, i.mode, i.camelot_key && `(${i.camelot_key})`].filter(Boolean).join(' '))}</div>` };
    },
    async liked(_, part) {
      const x = await longList('/me/tracks', 50, orders.liked ? 10000 : 500, y => dated(track(y.track), y.added_at), (items, total, done) => ({ items, done, opt: { album: 1, head: 1 }, b: { ...LIKED, label: 'Playlist', info: total + ' songs' } }), part);
      return x.fail ? { fail: why(x.fail) } : x;
    },
    async album(a, part) {
      const r = await api('GET', '/albums/' + a.id); if (r.status !== 200) return { fail: why(r) };
      const j = r.json, c = art(j.images), items = (j.tracks?.items || []).map(t => track(t, c)).filter(Boolean).map(x => ({ ...x, big: art(j.images, 1), albumId: a.id, album: j.name }));   // shortcut: first 50 songs; longer albums need /albums/{id}/tracks paging
      const page = { items, done: true, opt: { art: false, head: 1, album: 1, plays: 1, col: 'Plays' }, b: { kind: 'album', by: who(j), arts: artsOf(j), name: j.name, art: art(j.images, 1), full: j.images?.[0]?.url, label: typeOf(j), info: [who(j), (j.release_date || '').slice(0, 4), j.total_tracks + (j.total_tracks === 1 ? ' song' : ' songs'), mins(items)].join(' • ') } };
      part(page);   // the songs at once, everyone's play counts a second later
      const more = cc.call('sp-artist', { id: j.artists?.[0]?.id, name: j.artists?.[0]?.name }).catch(() => null), inf = (await cc.call('sp-info', [a.uri || j.uri]).catch(() => null))?.[a.uri || j.uri];
      const n = new Map((await cc.call('sp-tracks', items.map(t => t.uri)).catch(() => null) || []).map(t => [t.uri, t.plays])), total = [...n.values()].reduce((s, x) => s + x, 0); return { ...page, items: items.map(t => ({ ...t, plays: n.get(t.uri) || 0 })), b: { ...page.b, by: j.artists?.[0]?.name || page.b.by, info: page.b.info + (total && items.length === j.total_tracks ? ` • ${num(total)} streams` : '') },
        foot: `<p class="spsmall">${[dateOf(inf?.release_date || j.release_date), ...String(inf?.copyright || '').split('\n').map(c => c.replace(/\(P\)/gi, '℗').replace(/\(C\)/gi, '©'))].filter(Boolean).map(esc).join('<br>')}</p>`, more: newest(((await more)?.albums || []).map(albumIt)).filter(x => x.uri !== j.uri && x.name !== j.name).slice(0, 20) };
    },
    async show(a, part) {
      const [i, x] = await Promise.all([api('GET', '/shows/' + a.id), longList(`/shows/${a.id}/episodes`, 50, 200, e => e && episode(e, a.name), (items, total, done) => ({ items, done, opt: { album: 1, head: 1, col: 'Released' }, b: { ...a, label: 'Podcast', info: `${a.by || ''} • ${total} episodes` } }), () => {})]);
      return x.fail ? { fail: why(x.fail) } : { ...x, b: { ...x.b, art: art(i.json?.images, 1) || a.art } };
    },
    async artist(a, part) {
      // the app's command-line tool has everything at once; the Web API only fills in (its top tracks are closed, its album lists rationed)
      const x = await cc.call('sp-artist', { id: a.id, name: a.name }).catch(() => null), f = x?.facts;
      const [info, pop] = await Promise.all([f ? 0 : api('GET', '/artists/' + a.id), x?.tracks.length >= 10 ? 0 : api('GET', '/search?type=track&limit=10&q=' + encodeURIComponent('artist:"' + a.name + '"'))]), i = info?.json;
      const had = new Set((x?.tracks || []).map(t => t.name)), web = (pop?.json?.tracks?.items || []).filter(t => t.artists?.some(y => y.id === a.id) && !had.has(t.name)), items = [...(x?.tracks || []), ...web].slice(0, 10).map(t => ({ ...track(t), plays: t.plays }));
      const page = (more, rel) => { const albums = newest([...(x?.albums || []).map(albumIt), ...(more?.list || [])]); return { items, albums, done: !!albums.length || !!more && !more.short, fans: (rel?.json?.artists || []).map(artistIt), facts: f,
        shut: albums.length || !more?.short ? '' : more.until ? `Spotify has stopped sending album lists until ${new Date(more.until).toLocaleString('en-GB', { weekday: 'long', hour: '2-digit', minute: '2-digit' })}.` : 'Spotify didn\'t send the albums. Open the page again to retry.',
        b: { kind: 'artist', name: f?.name || i?.name || a.name, art: f?.art || i?.images?.[0]?.url || a.art, round: 1, label: 'Artist', info: f ? [f.verified && 'Verified', f.listeners && num(f.listeners) + ' monthly listeners', f.followers && num(f.followers) + ' followers'].filter(Boolean).join(' • ') : '' } }; };
      if (x?.albums.length) part?.(page());
      const [more, rel] = await Promise.all([albumsOf(a), caps.related === 'yes' ? api('GET', `/artists/${a.id}/related-artists`) : 0]);   // related: closed to apps today; sp-watch notices if it opens
      return info && info.status !== 200 && !more.list.length && !x?.albums.length ? { fail: why(info) } : page(more, rel);
    },
  };
  let disc = 'album';
  // the shelves only the app's own artist page has: read once per artist, if you stay on the page for a moment
  const extras = new Map(); let exT = 0;
  function getExtras(v, now) { const id = v.item.id; clearTimeout(exT); if (extras.has(id) && !(now && extras.get(id).err)) return;
    exT = setTimeout(async () => { if (cur !== v || !open()) return; extras.set(id, { busy: true }); if (now && v.page) draw(v, v.page); const r = await cc.call('sp-social', { id, artist: true }).catch(() => null);
      extras.set(id, r && !r.error ? r : { err: socWhy(r?.error) }); if (cur?.item?.id === id && cur.page) draw(cur, cur.page); }, now ? 0 : 1200); }
  const SEC = { user: 'Profile', artist: 'Artist', playlist: 'Playlist', album: 'Album', track: 'Song' }, subbed = l => l.map(x => ({ ...x, sub: SEC[x.kind] }));
  const about = f => f && (f.bio || f.genres) ? section('About', (f.genres ? `<p class="spsmall">${esc(f.genres)}</p>` : '') + (f.bio ? `<p class="spbio" data-act="bio" title="Show more or less">${esc(noTags(f.bio))}</p>` : '')) : '';
  const extraHtml = x => !x || x.busy ? `<p class="spsmall">${L('Pulling the rest off the wire…', 'Reading the rest from the Spotify app…')}</p>` : x.err ? `<p class="spsmall">${esc(x.err)} <a data-act="extras">Try again</a></p>` : x.secs.map((s, i) => shelf(s.title, subbed(s.items), 60 + i)).join('') + (x.part ? extraHtml() : '');
  // every song, on request: it takes a search per release, a few seconds
  const songsOf = new Map();
  async function allSongs(v) { const id = v.item.id, s = songsOf.get(id); if (s?.busy) return; if (s) { s.shown = !s.shown; return draw(v, v.page); } songsOf.set(id, { busy: true }); draw(v, v.page);
    const r = await cc.call('sp-songs', { id, name: v.page.b.name, names: v.page.albums.map(x => x.name) }).catch(() => null);
    if (r?.tracks.length) songsOf.set(id, { shown: true, items: r.tracks.map(t => ({ ...track(t), plays: t.plays })), albums: r.albums.map(albumIt) }); else { songsOf.delete(id); say(socWhy()); }
    if (cur?.item?.id === id && cur.page) draw(cur, cur.page); }
  const artistBody = (p, x = extras.get(cur.item.id), s = songsOf.get(cur.item.id)) => { if (s?.items) { const has = new Set(p.albums.map(y => y.uri)); p = { ...p, items: s.shown ? s.items : p.items, albums: newest([...p.albums, ...s.albums.filter(y => !has.has(y.uri))]) }; }
    return section(s?.shown ? `Songs (${s.items.length})` : 'Popular', p.items.length ? tracks(p.items, 0, { album: 1, plays: 1 }) + `<p class="spsmall">${s?.busy ? L('Pulling every track off the wire…', 'Finding every song…') : `<a data-act="songs">${s?.shown ? 'Show fewer' : 'Show all songs'}</a>`}</p>` : '') + (x?.pick ? section('Artist pick', grid(subbed([x.pick]), 59)) : '')
    + `<div class="spsec"><h2>Discography</h2><div class="spchips" data-chips="disc"><a data-f="album" class="${disc === 'album' ? 'on' : ''}">Albums</a><a data-f="single" class="${disc === 'single' ? 'on' : ''}">Singles and EPs</a><a data-f="compilation" class="${disc === 'compilation' ? 'on' : ''}">Compilations</a></div>`
    + (grid(p.albums.filter(x => (['Single', 'EP'].includes(x.type) ? 'single' : x.type === 'Compilation' ? 'compilation' : 'album') === disc), 1) || `<p class="spsmall">${esc(p.shut || 'None.')}</p>`) + '</div>' + about(p.facts) + (x?.secs?.some(s => s.title === 'Fans also like') ? '' : shelf('Fans also like', p.fans || [], 2)) + extraHtml(x); };

  // ---- Home: the last things you played as tiles, then as shelves
  let homeKey = '';
  function homeView(keepPos) {
    const h = new Date().getHours(), hi = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const last = played(28), tiles = [...last, ...[LIKED, ...lib].filter(x => !last.some(y => keyOf(y) === keyOf(x)))].slice(0, 8), more = last.slice(8);
    const F = forView(), key = [hi, linked, fy.t, fy.mt, F.day?.name, F.day?.about, F.day?.art, hide.length, ...tiles.map(keyOf), '|', ...more.map(keyOf), '|', ...lib.map(x => x.uri + x.name)].join(); if (keepPos && key === homeKey) return; homeKey = key;
    rows = []; const saved = lib.filter(x => x.kind === 'album').sort((a, b) => b.added - a.added).slice(0, 20).map(x => ({ ...x }));
    paint(`<h1 class="sphi">${hi}</h1><div class="sptiles">${tiles.map(it => { it = { ...it }; return `<div class="sptile" data-i="${reg(it, 0)}" data-k="${esc(keyOf(it))}">${cover(it)}<b>${esc(it.name)}</b><a class="spfab" data-play="1" title="Play">${I.play}</a></div>`; }).join('')}</div>
      ${linked ? '' : `<div class="splinkit"><span><b>Show everything you've played, on every device</b><i>One click on Spotify's own page. It also lets you save songs and see the artists you follow.</i></span><a data-act="link">Link play history</a></div>`}
      ${dayCard(F.day)}${shelf('Moods in your daylist', F.moods, 4)}${shelf('Recently played', more.map(x => ({ ...x })), 1)}
      ${shelf('Made for you', F.mixes, 5)}${shelf('Albums to try', F.albums, 6)}${shelf('Artists to try', F.artists, 7)}${shelf('New from artists you follow', F.fresh, 8)}${shelf('Albums and EPs you saved', saved, 2)}${section('Your playlists', grid(lib.filter(x => x.kind === 'playlist').map(x => ({ ...x })), 3))}`, null, keepPos);
  }
  view.addEventListener('mouseover', e => { if (cur?.type !== 'home') return; const t = e.target.closest('.sptile'); if (!t) return; const it = rows[+t.dataset.i];   // the wash behind Home takes the colour of the tile you're on
    if (it) tintOf(it.art).then(c => cur?.type === 'home' && t.matches(':hover') && setTint(c)); });

  // ---- For you. The daylist and mixes are Spotify's own; it stopped giving apps suggestions, so albums and artists to try are worked out here from what you play and follow
  let fy = { t: 0, mt: 0, mixes: [], moods: [], albums: [], artists: [], fresh: [], ...store('spFy', {}) }, fyP = null, caps = store('spCaps', {}); const hide = store('spHide', []);
  const forView = () => { const ok = x => !hide.includes(x.uri), mine = new Set([...lib.map(x => x.uri), ...Object.keys(rec)]), cp = (a, f = ok) => a.filter(f).map(x => ({ ...x })), fresh = x => ok(x) && !mine.has(x.uri);
    return { day: cp(fy.mixes).find(x => x.day), moods: cp(fy.moods), mixes: cp(fy.mixes).filter(x => !x.day), albums: cp(fy.albums, fresh), artists: cp(fy.artists, fresh), fresh: cp(fy.fresh) }; };
  const dayCard = d => d ? `<div class="spday" data-i="${reg(d, 9)}" data-k="${esc(d.uri)}">${cover(d)}<div><span>Your daylist</span><h2>${esc(d.name)}</h2><i>${esc(d.about)}</i></div><a class="spfab" data-play="1" title="Play">${I.play}</a></div>` : '';
  const each = async (list, n, f) => { const out = []; let i = 0; await Promise.all([...Array(n)].map(async () => { while (i < list.length) { const k = i++; out[k] = await f(list[k]); } })); return out.filter(Boolean); };
  const noTags = h => { const d = new DOMParser().parseFromString(h || '', 'text/html'); return d.body.textContent; };
  const mixInfo = async id => { const day = DAY.endsWith(id), own = day && await cc.call('sp-day').catch(() => null), r = own ? { status: 200, json: own } : await api('GET', `/playlists/${id}?fields=name,description,uri,id,images,owner(id,display_name)`); return r.status === 200 && r.json?.name && !(day && /^daylist$/i.test(r.json.name)) ? { ...plIt(r.json), line: plIt(r.json).sub, sub: noTags(r.json.description) || 'Made for you', about: noTags(r.json.description), raw: r.json.description || '' } : null; };
  // Spotify swaps the daylist several times a day and gives it a new name and cover at the same address. Whatever learns the new ones tells every place that shows it
  const DAY = 'spotify:playlist:37i9dQZF1EP6YuccBxUcC1'; let dayT = 0, dayP = null;
  function renew({ raw, line, ...x }) {
    const now = { name: x.name, art: x.art, full: x.full }, k = x.uri, old = meta[k] || fy.mixes.find(y => y.uri === k), moved = !!old && old.name !== x.name;
    meta[k] = { ...x, sub: line }; delete meta[k].day; keep('spMeta', meta);
    for (const y of lib) if (y.uri === k) Object.assign(y, now);
    if (moved) cache.delete(k);                 // another name = other songs
    for (const v of [cur, ...hist, ...fwd]) { if (v?.item?.uri === k) Object.assign(v.item, now); if (v?.type === 'search') for (const y of [...v.playlists, v.best]) if (y?.uri === k) Object.assign(y, now); }
    if (moved && cur?.type === 'page' && cur.item.uri === k) { cur.top = view.scrollTop; show(cur); }
  }
  const dayNow = (age = 5 * 60e3) => dayP ||= Date.now() - dayT < age ? null : (async () => {
    const d = await mixInfo(DAY.split(':')[2]); if (!d) return; dayT = Date.now(); renew(d); const { raw, line, ...x } = d; fy.mixes = [{ ...x, day: 1 }, ...fy.mixes.filter(y => !y.day)];
    const m = [...raw.matchAll(/spotify:playlist:(\w{22})/g)].map(y => y[1]); if (m.join() !== fy.dayIds) { const l = await each(m, 3, mixInfo); if (l.length || !m.length) { fy.moods = l.map(({ raw, line, ...y }) => y); fy.dayIds = m.join(); } }
    keep('spFy', fy); refresh();
  })().catch(() => {}).finally(() => { dayP = null; });
  setInterval(() => { if (open()) dayNow(); }, 60e3);   // so it also changes while the panel just stays open
  function forYou(force) { return fyP ||= forWork(force).catch(() => {}).finally(() => { fyP = null; keep('spFy', fy); refresh(); }); }
  async function forWork(force) {
    await dayNow(force ? 0 : 60e3);
    if (force || Date.now() - fy.mt > 15 * 60e3) {
      const got = await each((await cc.call('sp-mixes') || []).filter(id => !DAY.endsWith(id)), 3, mixInfo);
      if (got.length) { got.forEach(renew); fy.mixes = [...fy.mixes.filter(x => x.day), ...got.map(({ raw, line, ...x }) => x)]; fy.mt = Date.now(); refresh(); } }
    if (!force && Date.now() - fy.t < 24 * 36e5) return;   // once a day: this alone asks for 30 of the rationed album lists
    const [r, top] = await Promise.all([api('GET', '/me/player/recently-played?limit=50'), topOk ? api('GET', '/me/top/artists?time_range=short_term&limit=10') : {}]), n = new Map(), VA = '0LyfQWJT6nXafLPZqxe9Of';   // Various Artists
    const add = (a, w) => { if (!a?.id || a.id === VA) return; const x = n.get(a.id) || { a, w: 0 }; x.w += w; n.set(a.id, x); };
    for (const x of r.json?.items || []) (x.track?.artists || []).forEach((a, i) => add(a, i ? .5 : 1)); (top.json?.items || []).forEach((a, i) => add(a, 12 - i));
    if (!n.size) return;
    const rank = [...n.values()].sort((x, y) => y.w - x.w).map(x => x.a), follows = lib.filter(x => x.kind === 'artist'), known = new Set(follows.map(x => x.id)), near = new Map();
    const own = await each(rank.slice(0, 10), 3, async a => ({ a, l: (await api('GET', `/artists/${a.id}/albums?include_groups=album,single&limit=10`)).json?.items || [] }));
    if (!own.some(x => x.l.length)) return;   // refused: what's shown stays
    const seen = new Set(), pick = []; for (let round = 0; round < 3; round++) for (const { l } of own) { const x = l.filter(y => { const key = (y.artists[0]?.id + y.name).toLowerCase().replace(/\s*[([].*/, ''); return y.total_tracks > 3 && !seen.has(key) && !lib.some(z => z.uri === y.uri); })[0];   // an album or EP, one edition of each, artists taking turns
      if (x) { seen.add((x.artists[0]?.id + x.name).toLowerCase().replace(/\s*[([].*/, '')); pick.push(byLine(albumIt(x))); } }
    for (const { a, l } of own) for (const y of l) for (const b of y.artists || []) if (b.id !== a.id && b.id !== VA && !near.has(b.id)) near.set(b.id, 'Plays with ' + a.name);   // who the artists you play make records with
    if (caps.related === 'yes') for (const a of rank.slice(0, 4)) for (const b of (await api('GET', `/artists/${a.id}/related-artists`)).json?.artists || []) if (!near.has(b.id)) near.set(b.id, 'Fans of ' + a.name + ' like them');
    const want = [...rank.filter(a => !known.has(a.id)).map(a => [a.id, 'You\'ve been playing them']).slice(0, 10), ...[...near].filter(([id]) => !known.has(id) && !n.has(id))].slice(0, 20), inf = want.length ? (await api('GET', '/artists?ids=' + want.map(x => x[0]).join(','))).json?.artists || [] : [];
    const turn = Math.floor(Date.now() / (24 * 36e5)) * 20 % (follows.length || 1), some = [...follows, ...follows].slice(turn, turn + Math.min(20, follows.length)), since = new Date(Date.now() - 120 * 864e5).toISOString().slice(0, 10);   // shortcut: 20 followed artists each time, so everyone's new releases take a few days to come round
    const news = (await each(some, 3, async a => (await api('GET', `/artists/${a.id}/albums?include_groups=album,single&limit=5`)).json?.items || [])).flat().filter(x => x.release_date >= since).map(x => ({ ...byLine(albumIt(x)), rel: x.release_date }));
    fy.fresh = [...new Map([...news, ...fy.fresh.filter(x => x.rel >= since)].map(x => [x.uri, x])).values()].sort((a, b) => b.rel.localeCompare(a.rel)).slice(0, 30);
    fy.albums = pick.slice(0, 20); fy.artists = inf.filter(Boolean).map(a => ({ ...artistIt(a), sub: want.find(x => x[0] === a.id)?.[1] || 'Artist' })); fy.t = Date.now();
  }

  // ---- Profile: what Spotify tells apps about you, your account pages (they open in your browser), and what's new in Spotify
  const ACCOUNT = [['overview', 'Account overview'], ['profile', 'Edit profile'], ['manage-your-plan', 'Your plan'], ['security', 'Password and security'], ['privacy', 'Privacy'], ['notifications', 'Notifications'], ['apps', 'Apps with access'], ['content-settings', 'Content settings'], ['recover-playlists', 'Recover playlists'], ['order-history', 'Order history'], ['sign-out-everywhere', 'Sign out everywhere']];
  const RANGE = { short_term: 'Last 4 weeks', medium_term: 'Last 6 months', long_term: 'Last year' }, WAITS = { related: 'Fans also like' };
  let me = store('spMe', null), watch = null, topR = 'short_term'; const tops = {};
  const unread = () => watch?.news.filter(n => n.found > watch.seenAt).length || 0;
  const drawMe = () => { swapImg($('.spme img'), me?.art || ''); $('.spme').dataset.l = (me?.name || '?')[0].toUpperCase(); $('.spme').classList.toggle('new', !!unread()); };
  async function getMe() { const r = await api('GET', '/me'); if (r.status === 200 && r.json?.id) { meId = r.json.id; me = { name: r.json.display_name || r.json.id, art: [...(r.json.images || [])].sort((a, b) => (b.width || 0) - (a.width || 0))[0]?.url || '', id: r.json.id }; keep('spMe', me); } drawMe(); }
  async function getWatch(how) { const w = await cc.call('sp-watch', how).catch(() => null); if (!w?.news) return; watch = w; caps = w.caps; keep('spCaps', caps); drawMe(); if (cur?.type === 'me') meView(true); }
  async function getTop(k) { if (!topOk || tops[k]) return; const [a, t] = await Promise.all(['artists', 'tracks'].map(x => api('GET', `/me/top/${x}?time_range=${k}&limit=20`))); if (a.status === 403) topOk = false; else if (a.status !== 200) return say(why(a)); else tops[k] = { a: a.json.items.map(artistIt), t: (t.json?.items || []).map(x => track(x)).filter(Boolean) }; if (cur?.type === 'me') meView(true); }
  // Followers, their profiles and what friends are playing: only Spotify's own app shows these, so main.js reads them there out of sight (3-6 s). The last reading shows meanwhile
  let soc = store('spSoc', { t: 0, followers: [], activity: [] }), socP = null, socErr = ''; const users = new Map();
  const SOCERR = { closed: ['Spotify\'s asleep. Wake the app first.', 'Open the Spotify app first, then refresh.'], game: ['Not mid-game.', 'Not while a full-screen game is running.'] }, socWhy = e => L(...(SOCERR[e] || ['Couldn\'t pull that off the wire.', 'Couldn\'t read that from the Spotify app.']));
  const friend = x => ({ kind: 'user', id: x.id, uri: x.uri, name: x.name, art: x.art, sub: 'Profile' });
  const past = (w, t) => { const m = Math.round((Date.now() - t) / 6e4); return w === 'now' ? m < 3 ? 'Listening now' : `Listening ${m} min ago` : esc(w) + ' ago'; };
  const actRow = x => `<div class="spfr${x.when === 'now' ? ' on' : ''}" data-i="${reg({ ...x.track, art: x.track.art || '', sub: x.track.sub || x.artist?.name || '' }, 30)}" title="Play ${esc(x.track.name)}"><a data-friend="${esc(x.id)}" title="${esc(x.name)}'s profile">${cover(friend(x))}</a><span><b><a data-friend="${esc(x.id)}">${esc(x.name)}</a><em>${past(x.when, soc.t)}</em></b><i>${esc(x.track.name)} • ${x.artist ? `<a data-artist="${esc(x.artist.id)}">${esc(x.artist.name)}</a>` : ''}</i>${x.from ? `<i class="spfrom">${esc(x.from.name)}</i>` : ''}</span>${x.track.art ? pic(x.track.art, 'spfrc') : ''}</div>`;
  const reload = busy => `<p class="spsmall">${busy ? L('Reading the wire…', 'Reading from the Spotify app…') : esc(socErr) || 'Updated ' + ago(soc.t)}${busy ? '' : ' <a data-act="social">Refresh</a>'}</p>`;
  const socHtml = () => section('Listening activity', reload(!!socP) + (soc.activity.length ? `<div class="spfrs">${soc.activity.map(actRow).join('')}</div>` : soc.t ? '<p class="spsmall">None of your friends are sharing what they play right now.</p>' : ''))
    + (soc.followers.length ? shelf(`Followers (${soc.followers.length})`, soc.followers.map(friend), 31) : '');
  function getSoc(force) { if (socP || !me?.id || (!force && Date.now() - soc.t < 12e4)) return;
    socErr = ''; socP = cc.call('sp-social', { id: encodeURIComponent(me.id) }).then(async r => { if (!r || r.error) { socErr = socWhy(r?.error); return; }
      const full = new Map((await byUri([...new Set(r.activity.map(x => x.track.uri))])).map(t => [t.uri, t])); r.activity.forEach(x => { x.track = full.get(x.track.uri) || { ...x.track, kind: 'track' }; });
      soc = { t: Date.now(), ...r }; keep('spSoc', soc); }).catch(() => { socErr = socWhy(); }).finally(() => { socP = null; if (cur?.type === 'me') meView(true); });
    if (cur?.type === 'me') meView(true); }
  setInterval(() => { if (open() && cur?.type === 'me' && document.hasFocus() && !socErr) getSoc(); }, 15e3);   // live while you look at it: read again every 2 minutes
  function userView(v, keepPos) {
    rows = []; const u = v.item, p = users.get(u.id), a = soc.activity.find(x => x.id === u.id);
    paint(`<div class="spbanner round">${cover(u)}<div><span>${p?.follows ? 'Profile • Follows you' : 'Profile'}</span><h1>${esc(u.name)}</h1><i>${esc((p?.stats || []).join(' • '))}</i></div></div><p class="spsmall">${v.busy ? L('Reading the wire…', 'Reading from the Spotify app…') : esc(v.err || '')}${v.busy ? '' : ' <a data-act="social">Refresh</a>'} <a data-act="app">Open in Spotify</a></p>
      ${a ? section('Listening activity', `<div class="spfrs">${actRow(a)}</div>`) : ''}${(p?.secs || []).map((s, i) => s.songs ? section(s.title, tracks(s.items.map(t => track(t)).filter(Boolean), 40 + i, { album: 1 })) : s.title.startsWith('Public Playlist') ? section(`${s.title} (${s.items.length})`, grid(subbed(s.items), 40 + i)) : shelf(s.title, subbed(s.items), 40 + i)).join('')}`, null, keepPos);
    tintOf(u.art).then(t => cur === v && setTint(t)); if (!p && !v.busy && !v.err) getUser(v);
  }
  async function getUser(v, force) { if (v.busy || (!force && users.has(v.item.id))) return; v.busy = true; v.err = ''; userView(v, true);
    const r = await cc.call('sp-social', { id: v.item.id, one: true }).catch(() => null); v.busy = false; if (!r || r.error) v.err = socWhy(r?.error); else users.set(v.item.id, r); if (cur === v) userView(v, true); }
  cc.on('sp-part', ({ id, p }) => { if (extras.get(id)?.busy) { extras.set(id, { ...p, part: true }); if (cur?.item?.id === id && cur.page) draw(cur, cur.page); } else if (cur?.type === 'user' && cur.item.id === id && cur.busy) { users.set(id, p); userView(cur, true); } });   // the page as it stands, its full lists on the way
  function meView(keepPos) {
    rows = []; const n = k => lib.filter(x => x.kind === k).length, T = tops[topR], w = watch, was = w?.was ?? w?.seenAt, mine = Object.keys(WAITS).filter(k => w?.caps[k] === 'no').map(k => WAITS[k]);
    paint(`<div class="spbanner round">${pic(me?.art)}<div><span>Profile</span><h1>${esc(me?.name || 'You')}</h1><i>${n('playlist')} playlists • ${n('album')} saved albums • following ${n('artist')} artists${soc.followers.length ? ` • ${soc.followers.length} followers` : ''}</i></div></div>
      ${socHtml()}
      <div class="spsec"><h2>Your top artists and songs</h2>${topOk ? `<div class="spchips" data-chips="top">${Object.entries(RANGE).map(([k, l]) => `<a data-f="${k}" class="${k === topR ? 'on' : ''}">${l}</a>`).join('')}</div>` : '<div class="splinkit"><span><b>See who and what you play most</b><i>One click on Spotify\'s own page. Following artists from here needs it too.</i></span><a data-act="link">Link again</a></div>'}</div>
      ${T ? shelf('Artists', T.a.map(x => ({ ...x })), 1) + section('Songs', tracks(T.t.slice(0, 10), 0, { album: 1 })) : ''}
      <div class="spsec"><h2>Account and settings</h2><div class="spacc">${me ? `<a data-url="https://open.spotify.com/user/${esc(encodeURIComponent(me.id))}">Public profile</a>` : ''}${ACCOUNT.map(([p, l]) => `<a data-url="https://www.spotify.com/account/${p}/">${l}</a>`).join('')}<a data-act="link">Link Spotify again</a></div><p class="spsmall">These open in your browser. Spotify keeps the plan, email and password off limits to other apps.</p></div>
      <div class="spsec"><h2>What's new in Spotify</h2><p class="spsmall">${w ? `App version ${esc(w.version || 'unknown')} • checked ${w.checkedAt ? ago(w.checkedAt) : 'never'}` : 'Checking…'} <a data-act="watch">Check now</a></p>
        <div class="spnews">${(w?.news || []).slice(0, 12).map(x => `<a data-url="${esc(x.url)}" class="${x.found > was ? 'new' : ''}"><b>${esc(x.title)}</b><i>${{ app: 'Spotify app', api: 'For developers', version: 'Update', cap: 'New here' }[x.kind] || ''} • ${new Date(x.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</i></a>`).join('')}</div>
        ${mine.length ? `<p class="spsmall">Spotify keeps these closed to other apps. They switch on here by themselves if it opens them: ${esc(mine.join(', '))}.</p>` : ''}</div>`, null, keepPos);
    getTop(topR); if (!socErr) getSoc(); if (unread()) { w.was = w.seenAt; w.seenAt = Date.now(); drawMe(); cc.call('sp-watch', 'seen'); }
  }

  // ---- search, like Spotify's: results as you type; All = top result + songs side by side, then artists / albums / playlists
  let qT = 0, qN = 0, ff = 'all';
  q.addEventListener('input', () => { clearTimeout(qT); if (q.value.trim().length >= 2) qT = setTimeout(search, 250); });
  q.addEventListener('keydown', e => {
    e.stopPropagation();                      // keep the chat's own keys (Esc, Enter, /, @) out of the search box
    if (e.key === 'Escape') return e.target.blur();
    if (e.key === 'Enter' && q.value.trim()) { clearTimeout(qT); search(); }
  });
  async function search() {
    const n = ++qN, text = q.value.trim(); if (cur?.type === 'search' && cur.q === text) return; $('.spsearch').classList.add('busy'); const isDay = /^(my )?day ?list/i.test(text); if (isDay) await dayNow(60e3);
    const r = await api('GET', '/search?type=track,artist,album,playlist,show' + (caps.bestMatch === 'yes' ? '&best_match=true' : '') + '&limit=10&q=' + encodeURIComponent(text));   // 10 = Spotify's max per type
    if (n !== qN) return;                     // a newer search is on its way
    $('.spsearch').classList.remove('busy'); if (r.status !== 200) return say(why(r));
    const j = r.json, v = { type: 'search', q: text, tracks: (j.tracks?.items || []).map(x => track(x)).filter(Boolean), artists: (j.artists?.items || []).map(artistIt).filter(Boolean),
      albums: (j.albums?.items || []).map(albumIt).filter(Boolean).map(a => ({ ...a, sub: a.sub.split(' • ')[0] + ' • ' + a.by })), playlists: (j.playlists?.items || []).map(plIt).filter(Boolean), shows: (j.shows?.items || []).map(showIt).filter(Boolean), best: ((b = j.best_match?.items?.[0]) => ({ track, artist: artistIt, album: x => byLine(albumIt(x)), playlist: plIt, show: showIt })[b?.type]?.(b))() };
    const F = forView(), made = [F.day, ...F.mixes, ...F.moods].filter(x => x && (x.day && isDay || text.length > 2 && x.name.toLowerCase().includes(text.toLowerCase())));   // Spotify's search leaves out the lists it makes for you
    if (made.length) { const has = new Set(made.map(x => x.uri)); v.playlists = [...made, ...v.playlists.filter(x => !has.has(x.uri))]; if (isDay && F.day) v.best = { ...F.day }; }
    if (cur?.type === 'search') { cur = v; searchView(v, true); view.scrollTop = 0; } else go(v);   // typing on refines the same search page
  }
  function searchView(v, keepPos) {
    rows = [];
    const chips = `<div class="spchips" data-chips="search">${[['all', 'All'], ['songs', 'Songs'], ['artists', 'Artists'], ['albums', 'Albums'], ['playlists', 'Playlists'], ['shows', 'Podcasts']].map(([k, l]) => `<a data-f="${k}" class="${ff === k ? 'on' : ''}">${l}</a>`).join('')}</div>`;
    if (ff === 'songs') return paint(chips + tracks(v.tracks, 0, { album: 1, head: 1 }), null, keepPos);
    if (ff !== 'all') return paint(chips + grid(v[ff], 0), null, keepPos);
    // top result: the artist when the search is (nearly) their name, else the best song, as Spotify does
    const ql = v.q.toLowerCase(), a0 = v.artists[0], top = v.best || (a0 && (a0.name.toLowerCase() === ql || a0.name.toLowerCase().startsWith(ql))) ? v.best || a0 : v.tracks[0] || a0 || v.albums[0] || v.playlists[0];
    if (!top) return paint(chips + `<p class="spnone">No results found for “${esc(v.q)}”</p>`, null, keepPos);
    const topHtml = `<div class="sptopres${top.kind === 'artist' ? ' round' : ''}" data-i="${reg({ ...top }, 9)}">${cover({ ...top, art: top.big || top.art })}<h3>${esc(top.name)}</h3>
      <span>${top.kind === 'track' ? 'Song • <b>' + names(top) + '</b>' : esc(top.kind[0].toUpperCase() + top.kind.slice(1)) + (top.by ? ' • <b>' + names({ ...top, sub: top.by }) + '</b>' : '')}</span><a class="spfab" data-play="1" title="Play">${I.play}</a></div>`;
    paint(chips + `<div class="sptop2"><div><h2>Top result</h2>${topHtml}</div><div><h2>Songs</h2>${tracks(v.tracks.slice(0, 4), 1, {})}</div></div>`
      + shelf('Artists', v.artists, 2) + shelf('Albums', v.albums, 3) + shelf('Playlists', v.playlists, 4) + shelf('Podcasts', v.shows, 5), null, keepPos);
  }

  // ---- playing. The panel shows the result at once (npGuess, index.html) and Spotify's answer corrects it if need be
  let from = null;                              // what we started that Spotify has no name for (a mix, a run of songs): { key, uris }
  const playingFrom = k => !!np && (np.ctx ? np.ctx === k : from?.key === k && from.uris.has(np.uri));
  const guess = (t, ctx, pos = 0) => t && npGuess({ title: t.name, artist: t.sub, art: t.art, big: t.big || t.art, uri: t.uri, dur: t.dur, pos, playing: true, ctx, album: t.album, albumId: t.albumId, artistId: t.artistId, artistName: t.artistName, arts: t.arts });
  const heard = k => { if (!k) return; rec[k] = Date.now(); cc.call('sp-stamp', k); drawLib(); };
  async function play(body, k, first) {
    guess(first, body.context_uri && !/:collection$/.test(body.context_uri) ? body.context_uri : body.context_uri ? 'liked' : null, body.position_ms || 0);
    const r = await api('PUT', '/me/player/play', body), ok = r.status >= 200 && r.status < 300;
    if (ok) { heard(k); queueSoon(700, 2000); } else { npWant = null; cc.np(); } return { ...r, ok };
  }
  async function playList(it, t) {              // a playlist / album / artist / Liked Songs, from song t (or its start)
    const k = keyOf(it), c = cache.get(k), first = t || (!np?.shuffle && it.kind !== 'artist' ? c?.items[0] : null); let r;
    if (dips(k)) return playMixFrom(it, t); if (k === DAY) dayNow(60e3);
    if (orders[k]) { const p = c || await load(it); if (!p.fail && p.items.length) return playOrder(k, MIX.arrange(p.items, orders[k]), t); }
    if (inMix[k]) await api('PUT', '/me/player/shuffle?state=false');   // Spotify's transitions need the playlist's own order
    from = null;
    if (it.kind === 'liked') { meId ||= (await api('GET', '/me')).json?.id;
      if (meId) r = await play({ context_uri: `spotify:user:${meId}:collection`, ...(t && { offset: { uri: t.uri } }) }, k, first);
      if (!r?.ok && r?.status !== 404) { const p = c || await load(it), i = Math.max(0, p.items?.findIndex(x => x.uri === t?.uri) ?? 0), u = (p.items || []).slice(i, i + 50).map(x => x.uri); if (u.length) { from = { key: k, uris: new Set(u) }; r = await play({ uris: u }, k, first); } } }
    else { r = await play({ context_uri: it.uri, ...(t && { offset: { uri: t.uri } }) }, k, first);
      if ([400, 403, 404].includes(r.status) && /:37i9dQ\w+$/.test(it.uri)) { await dayP; const p = (t && c) || cache.get(k) || await load(it), i = Math.max(0, p.items?.findIndex(x => x.uri === t?.uri) ?? 0), u = (p.items || []).slice(i).map(x => x.uri); if (u.length) { from = { key: k, uris: new Set(u) }; r = await play({ uris: u }, k, p.items[i]); } } }   // a daylist or mix Spotify won't start by name: its songs are handed over instead
    if (r && !r.ok) say(why(r));
  }
  async function playOrder(k, list, t) {        // a list in an order Spotify doesn't know (sorted, true shuffle): the songs are handed over one by one, top to bottom
    list = list.slice(Math.max(0, t ? list.findIndex(x => x.uri === t.uri) : 0)); from = { key: k, uris: new Set(list.map(x => x.uri)), list, how: orders[k] || '' };
    await api('PUT', '/me/player/shuffle?state=false'); if (np) np.shuffle = false;
    let r; for (const n of [500, 100]) { r = await play({ uris: list.slice(0, n).map(x => x.uri) }, k, list[0]); if (r.ok || ![400, 413].includes(r.status)) break; }   // shortcut: the first 500 songs from there; more would need topping up
    if (!r.ok) say(why(r));
  }
  const dips = k => !!mixes[k]?.on && !inMix[k];   // our own volume-only transitions play this list; with Spotify's Mix on, Spotify does it
  const playRun = async (list, it) => { from = null; const r = await play({ uris: list.slice(0, 50).map(x => x.uri) }, null, it); if (!r.ok) say(why(r)); };   // songs with no list of their own (search, Popular)
  const live = k => playingFrom(k) && (dips(k) ? mixing?.key === k && !mixing.stale : (orders[k] || '') === (from?.key === k && from.how || ''));   // Mix or another order chosen while it plays: its button offers to start that
  const playItem = it => { const k = keyOf(it); return it.kind === 'track' ? playRun([it], it) : live(k) ? npDo(np.playing ? 'pause' : 'play') : playingFrom(k) && dips(k) ? playMixFrom(it, { uri: np.uri }, Math.round(npPct(performance.now()) / 100 * np.dur)) : playList(it); };
  const playPage = () => cur?.type === 'page' && (cur.item.kind === 'song' ? cur.page?.by && playRun([cur.page.by], cur.page.by) : playItem(cur.item));

  // ---- clicks in the main view
  const artistClick = e => { const ar = e.target.closest('[data-artist]'); if (ar && cur?.item?.id !== ar.dataset.artist) go({ type: 'page', item: { kind: 'artist', id: ar.dataset.artist, name: ar.textContent, uri: 'spotify:artist:' + ar.dataset.artist } }); return !!ar; };
  artClick($('.spbignow img')); $('.spbignow').addEventListener('click', artistClick);
  view.addEventListener('click', async e => {
    const big = e.target.closest('[data-zoom]'); if (big) return cc.call('art', big.dataset.zoom);
    const all = e.target.closest('[data-all]'); if (all) { const s = all.closest('.spshelf'), on = s.classList.toggle('all'), w = cur.wide ||= new Set(); w[on ? 'add' : 'delete'](s.dataset.shelf); all.textContent = on ? 'Show less' : 'Show all'; if (!on) s.scrollIntoView({ block: 'nearest' }); return; }
    const arr = e.target.closest('[data-arr]'); if (arr) { const c = arr.closest('.spshelf').querySelector('.spcar'); return c.scrollBy({ left: arr.dataset.arr * c.clientWidth * .85, behavior: still.matches ? 'auto' : 'smooth' }); }
    if (artistClick(e)) return;
    const chip = e.target.closest('[data-chips] [data-f]');
    if (chip) { const kind = chip.parentElement.dataset.chips;
      if (kind === 'top') { topR = chip.dataset.f; return meView(true); }
      if (kind === 'search') { ff = chip.dataset.f; return searchView(cur, true); }
      disc = chip.dataset.f; return draw(cur, cur.page); }
    const mx = e.target.closest('[data-mx]'); if (mx) return mixAct(mx);
    const act = e.target.closest('[data-act]')?.dataset.act; if (act === 'bio') return e.target.closest('.spbio').classList.toggle('all'); if (act === 'extras') return getExtras(cur, true); if (act === 'songs') return allSongs(cur); if (act === 'social') return cur.type === 'user' ? getUser(cur, true) : getSoc(true);
    const fr = e.target.closest('[data-friend]'); if (fr) { const x = soc.activity.find(x => x.id === fr.dataset.friend); return x && go({ type: 'user', item: friend(x) }); }
    if (act === 'link') return link(); if (act === 'watch') { say('Checking Spotify for updates…'); return getWatch('now').then(() => say(watch ? 'Checked. Everything here is current.' : 'Couldn\'t check just now.')); }
    const url = e.target.closest('[data-url]'); if (url) return cc.call('open', url.dataset.url);
    if (act) { const it = cur.item;
      if (act === 'shuffle') return npDo('shuffle');
      if (act === 'app') return cc.call('open', it.uri); if (act === 'more') return itemMenu(it, e.target.closest('[data-act]'));
      if (act === 'mix' && mine(it)) return setReal(cur, !inMix[keyOf(it)]);
      if (act === 'mix' || act === 'mixmenu') return mixMenu(cur, e.target.closest('[data-act]'));
      if (act === 'flip') return setOrder(cur, flip(orders[keyOf(it)]));
      if (act === 'sort') return sortMenu(cur, e.target.closest('[data-act]'));
      if (act === 'save') return setLove(it.uri, !loveKnown.get(it.uri), it.name);
      return playPage(); }
    const node = e.target.closest('[data-i]'), it = node && rows[+node.dataset.i]; if (!it) return;
    const more = e.target.closest('.spmore'); if (more) return ctxMenu(it, more);
    const pl = e.target.closest('.sppl'); if (pl) return plMenu(it, pl);
    if (it.kind === 'user') return go({ type: 'user', item: it }); if (node.classList.contains('spfr')) return playRun([it], it);
    if (e.target.closest('[data-play]')) return playItem(it);
    if (it.kind !== 'track') return go({ type: 'page', item: it });
    if (e.target.closest('[data-alb]')) return go({ type: 'page', item: { kind: 'album', id: it.albumId, name: it.album, art: it.big, uri: 'spotify:album:' + it.albumId } });
    if (e.target.closest('[data-tog]') && np?.uri === it.uri) return npDo(np.playing ? 'pause' : 'play');
    // a song: inside an album / playlist, play on from it in that list; elsewhere it and the songs after it in its list
    if (cur?.type === 'page' && it.sec === 0 && cur.item.kind !== 'artist') return playList(cur.item, it);
    playRun(rows.slice(+node.dataset.i).filter(x => x.sec === it.sec && x.kind === 'track'), it);
  });

  // ---- Mix: tempo and key of each song, a transition for each gap, Smart Reorder (mix.js). Kept per playlist on this PC; the playlist itself isn't changed
  const inMix = store('spReal', {}), orders = store('spOrder', {}), mixes = store('spMix', {}), tempo = store('spTempo', {});   // tempo: uri -> { bpm, key }, or 0 when there's no reading to be had
  let mixing = null;                            // the mix playing now: { key, uris }
  const MAXMIX = 100;                           // shortcut: a mix covers the first 100 songs; more would need topping up the play request
  const orderName = (o, it) => MIX.ORDERS[(o || '').replace('-', '')]?.[0] || (it.kind === 'liked' ? 'Recently added' : 'Custom order');
  const mixOf = k => mixes[k] ||= { on: false, order: [], tr: {}, all: 'auto' };
  function mixList(k, items) { if (inMix[k]) return items;                  // your saved order, then songs added since; each song once
    const by = new Map(items.map(t => [t.uri, t])), m = mixOf(k), out = m.order.filter(u => by.has(u)); const has = new Set(out); for (const u of by.keys()) if (!has.has(u)) out.push(u);
    return out.slice(0, MAXMIX).map(u => by.get(u));
  }
  const picked = (m, a, b) => m.tr[a + '>' + b] || m.all, real = (m, a, b) => { const t = picked(m, a, b); return t === 'auto' ? MIX.autoPick(tempo[a], tempo[b]) : t; };
  const trMap = (m, uris) => Object.fromEntries(uris.slice(0, -1).map((u, i) => [u, real(m, u, uris[i + 1])]));
  const mixCells = it => { const t = tempo[it.uri]; return `<span class="spkey">${t ? `<u style="--h:${(parseInt(t.key) * 30 + 150) % 360}">${t.key}</u>` : t === 0 ? '–' : '·'}</span><span class="spbpm">${t ? t.bpm : t === 0 ? '–' : '·'}</span>`; };
  const chipText = (a, b) => { if (inMix[keyOf(cur.item)]) return '▶ Hear transition'; const m = mixOf(keyOf(cur.item)); return I.mix + (picked(m, a, b) === 'auto' ? 'Auto • ' : '') + MIX.TRANS[real(m, a, b)].name; };
  const mixChip = (a, b) => b ? `<a class="sptx" data-mx="gap" data-a="${esc(a)}" data-b="${esc(b)}" title="Transition into the next song">${chipText(a, b)}</a>` : '';
  function mixBody(k, p) {
    const list = mixList(k, p.items), m = mixOf(k);
    return `<div class="spmixbar"><a data-mx="order">Smart Reorder</a>${inMix[k] ? '<a data-mx="edit">Edit transitions in Spotify</a>' : `<a data-mx="all">Transitions: ${m.all === 'auto' ? 'Auto' : MIX.TRANS[m.all].name}</a>${m.order.length ? '<a data-mx="reset">Playlist order</a>' : ''}`}${mine(cur.item) ? '' : '<a data-mx="save">Save as playlist</a>'}<span class="spmixst"></span></div>
      ${tracks(list, 0, { mix: 1, head: 1, next: list.slice(1).map(t => t.uri) })}${p.items.length > MAXMIX && !inMix[k] ? `<p class="spnone">A mix covers the first ${MAXMIX} songs.</p>` : ''}`;
  }
  const mixSave = k => { keep('spMix', mixes); if (mixing?.key === k) { mixing.tr = mixOf(k).on ? trMap(mixOf(k), mixing.uris) : {}; cc.call('mix-set', mixing.tr); } };   // edits reach the mix that's playing
  function toggleMix(v) { const k = keyOf(v.item), m = mixOf(k); m.on = !m.on; mixSave(k); if (v.page) draw(v, v.page); }
  // Spotify's own Mix (overlap, EQ, filter, effects) for playlists you made: its switch is pressed in the Spotify app, its editor is there too. inMix: which ones we turned on
  const mine = it => it.kind === 'playlist' && !!it.own && it.own === meId, opt = (name, about) => `<span>${name}<i>${about}</i></span>`;
  async function setReal(v, on) {
    const it = v.item, k = keyOf(it); say(`Turning Mix ${on ? 'on' : 'off'} in Spotify…`); const job = cc.call('sp-mix-real', { uri: it.uri, on }).catch(() => 'stuck'), lit = p => cur === v && ack(p, view.querySelector('.spmixb')); lit(job.then(r => r === (on ? 'on' : 'off'))); const r = await job;
    if (r !== 'on' && r !== 'off') return say({ closed: 'Open the Spotify app first, then try again.', none: 'Spotify has no Mix switch for this playlist.' }[r] || 'Couldn\'t switch it. Use the Mix button in the Spotify app.');
    if (r === 'on') { inMix[k] = 1; delete orders[k]; keepOrders(); } else delete inMix[k];
    keep('spReal', inMix); const c = cache.get(k); if (c) c.t = 0; if (cur === v) { v.top = view.scrollTop; if (v.page) draw(v, v.page); show(v); lit(Promise.resolve(true)); }
    const live = playingFrom(k) && np.playing; if (live && r === 'on') await playAt(k, np, Math.round(npPct(performance.now()) / 100 * np.dur));   // the song that's on was started without it: carry on from the same spot with it
    say(r === 'on' ? L('Mix is live.', live ? 'Mix is on: the next song blends in.' : 'Mix is on. Press play to hear it.') : 'Mix is off.');
  }
  async function playAt(k, t, pos) { await api('PUT', '/me/player/shuffle?state=false'); from = null; const r = await play({ context_uri: k, offset: { uri: t.uri }, position_ms: pos }, k, t.name ? t : null); if (!r.ok) say(why(r)); return r.ok; }
  const points = new Map(); let hearing = 0;    // where Spotify leaves one song for the next, read from its app once per pair (about 4 s)
  async function hear(v, a, b, chip) {
    if (!a || !b) return; const k = keyOf(v.item), g = k + a.uri + b.uri, me = ++hearing; let at = points.get(g);
    if (at === undefined) { say(L('Tracing the blend…', 'Finding the transition in Spotify…')); const job = cc.call('sp-mix-point', { uri: k, a: a.name, b: b.name }).catch(() => 'stuck'); ack(job.then(x => typeof x === 'number'), chip); at = await job; if (typeof at === 'number') points.set(g, at); }
    if (me !== hearing) return;                 // you picked another one meanwhile
    if (at === 'off') return say('Spotify has no transition between these two songs.');
    if (typeof at !== 'number') return say({ closed: 'Open the Spotify app first, then try again.', game: 'Not while a full-screen game is running.' }[at] || 'Couldn\'t find this transition in the Spotify app. Try again.');
    if (await playAt(k, a, Math.max(0, at - 8000))) say(np?.local === false ? 'Spotify only mixes in its app on this PC, not on another device.' : `The transition starts at ${fmt(at)}, 8 seconds from here.`);
  }
  // ---- a new order for a playlist of yours, in Spotify itself. Songs are moved, never removed and added, so their "date added" stays
  let moving = false;
  async function writeOrder(v, items) {
    if (moving) return say('Still saving the last change. One moment.'); moving = true; const it = v.item, k = keyOf(it);
    try {
      const { all, r } = await pages(`/playlists/${it.id}/items?limit=100`, null, 1e4); if (r.status !== 200) return say(why(r));
      const pool = new Map(); all.forEach((y, i) => { const u = (y.item || y.track)?.uri; pool.set(u, [...(pool.get(u) || []), i]); });
      const want = items.map(t => pool.get(t.uri)?.shift()).filter(i => i !== undefined), has = new Set(want);
      all.forEach((_, i) => { if (!has.has(i)) want.splice(i ? want.indexOf(i - 1) + 1 : 0, 0, i); });   // songs we can't show (local files) stay behind the one they followed
      const ms = MIX.moves(all.map((_, i) => i), want); let n = 0;
      for (const body of ms) { let x; for (let t = 0; t < 4; t++) { x = await api('PUT', `/playlists/${it.id}/items`, body); if (x.status !== 429) break; await new Promise(z => setTimeout(z, 3000)); }
        if (!good(x)) { say(`Stopped after ${n} of ${ms.length} moves. ` + why(x)); return; } if (!(++n % 10) && ms.length > 20) say(`Saving the order: ${n} of ${ms.length}`); }
      say('Order saved in Spotify.'); return true;
    } finally { moving = false; const c = cache.get(k); if (c) c.t = 0; if (cur === v) { v.top = view.scrollTop; show(v).then(() => {}); } }
  }
  const saveOrder = (v, items, at) => popList('Change the order in Spotify too?', [[opt('Save this order', 'Moves the songs in your playlist. Their added dates stay'), async () => { say('Saving the order…'); if (await writeOrder(v, items)) { delete orders[keyOf(v.item)]; keepOrders(); if (cur === v && v.page) draw(v, v.page); } }]], at, 'spwide');
  const place = (v, t, to) => { const l = v.page.items.filter(x => x !== t); l.splice(to === 'top' ? 0 : to === 'end' ? l.length : l.indexOf(to.by) + to.after, 0, t); v.page.items = l; v.top = view.scrollTop; draw(v, v.page); return writeOrder(v, l); };
  async function saveCopy(v, items, name) {     // these songs, in this order, as a new playlist of yours
    const r = await makeList({ name }); if (!r.json?.id) return say(why(r)); let bad = null;
    for (let i = 0; i < items.length && !bad; i += 100) { const a = await api('POST', `/playlists/${r.json.id}/items`, { uris: items.slice(i, i + 100).map(t => t.uri) }); if (!good(a)) bad = a; }
    meId ||= r.json.owner?.id; await loadLib(true); if (cur === v) go({ type: 'page', item: plIt(r.json) }); say(bad ? 'Some songs didn\'t copy. ' + why(bad) : `Saved ${items.length} songs as ${name}.`);
  }
  function mixMenu(v, at) {
    const it = v.item, k = keyOf(it), on = mixes[k]?.on, p = v.page;
    popList('Mix', [...(mine(it) ? [
      [opt('Edit transitions in Spotify', 'Presets, volume, EQ, filter, effects, loops, bars and curves'), () => cc.call('open', it.uri)]]
      : p?.items.length ? [[opt('Copy to a playlist Spotify can mix', 'Spotify only mixes playlists you made'), () => saveCopy(v, MIX.arrange(p.items, orders[k]), it.name + ' (Mix)')]] : []),
      [opt(on ? 'Close tempo and key' : 'Tempo, key and Smart Reorder', on ? 'Back to the normal list' : inMix[k] ? 'And hear each transition' : 'Its own transitions only move the volume'), () => toggleMix(v)]], at, 'spwide');
  }
  // sorting a playlist here: Spotify's copy isn't changed, and play follows the order you see
  const keepOrders = () => keep('spOrder', Object.fromEntries(Object.entries(orders).filter(x => x[1] !== 'dupes')));
  const flip = o => o?.endsWith('-') ? o.slice(0, -1) : (o || '') + '-';
  function setOrder(v, o) {
    const k = keyOf(v.item), p = v.page; if (!p) return; if (o === 'dupes' && !MIX.arrange(p.items, o).length) return say('No duplicates in here.');
    if (o) orders[k] = o; else delete orders[k]; keepOrders(); draw(v, p); view.scrollTop = 0; if (o && inMix[k]) say('Spotify\'s transitions only play in Custom order.');
    if (k === 'liked' && o && p.items.length === 500) { p.t = 0; v.top = 0; show(v); }   // sorting needs every liked song, not just the newest 500
  }
  function sortMenu(v, at) {
    const k = keyOf(v.item), p = v.page, now = orders[k] || '', up = now.endsWith('-') ? '-' : '', base = now.replace('-', ''); if (!p) return;
    const tick = on => on ? '<i>✓</i>' : '';
    popList('Sort by', [['', v.item.kind === 'liked' ? 'Recently added' : 'Custom order'], ...Object.entries(MIX.ORDERS).filter(([o]) => o !== 'dupes' && !(o === 'added' && v.item.kind === 'liked')).map(([o, x]) => [o, x[0]])].map(([o, l]) => [`<span>${l}</span>${tick(o === base)}`, () => setOrder(v, o)])
      .concat(base === 'dupes' ? [] : [[`<span>↓ Top to bottom</span>${tick(!up)}`, () => setOrder(v, base)], [`<span>↑ Bottom to top</span>${tick(up)}`, () => setOrder(v, base + '-')]])
      .concat(now && base !== 'dupes' && mine(v.item) ? [['<span>Save this order in Spotify…</span>', () => saveOrder(v, MIX.arrange(p.items, now), box(at))]] : [])
      .concat([['<span>True shuffle: every song once, evenly random</span>', () => p.items.length && playOrder(k, MIX.shuffled(p.items))], ['<span>Show duplicates</span>', () => setOrder(v, 'dupes')]]), at);
  }
  function mixAct(b) {
    const v = cur, k = keyOf(v.item), m = mixOf(k), a = b.dataset.mx, opts = own => [['auto', 'Auto', 'Picked from tempo and key'], ...Object.entries(MIX.TRANS).map(([id, t]) => [id, t.name, t.about])].map(([id, name, about]) => [`<span>${name === own ? '<b>' + name + '</b>' : name}<i>${about}</i></span>`, id]);
    const nameOf = id => id === 'auto' ? 'Auto' : MIX.TRANS[id].name;
    if (a === 'edit') { points.clear(); return cc.call('open', v.item.uri); }
    if (a === 'gap' && inMix[k]) return hear(v, v.page.items.find(t => t.uri === b.dataset.a), v.page.items.find(t => t.uri === b.dataset.b), b);
    if (a === 'save') return saveCopy(v, mixList(k, v.page.items), v.item.name + ' (Mix)');
    if (a === 'reset') { m.order = []; reordered(k); return draw(v, v.page); }
    if (a === 'order') { const l = mixList(k, v.page.items), left = l.filter(t => tempo[t.uri] === undefined).length; if (left) { v.orderAfter = true; return say(`Reading ${left} more songs, then it reorders.`); } return reorder(v); }
    if (a === 'all') return popList('Every transition', opts(nameOf(m.all)).map(([l, id]) => [l, () => { m.all = id; m.tr = {}; mixSave(k); draw(v, v.page); }]), b, 'spwide');
    if (a === 'gap') { const g = b.dataset.a + '>' + b.dataset.b; const song = v.page.items.find(t => t.uri === b.dataset.a), T = MIX.TRANS[real(m, b.dataset.a, b.dataset.b)]; popList('Transition', [['<span><b>▶ Hear it</b><i>Plays the last few seconds before it</i></span>', () => song && playMixFrom(v.item, song, Math.max(0, song.dur - T.cut - T.out - 9000))]].concat(opts(nameOf(picked(m, b.dataset.a, b.dataset.b))).map(([l, id]) => [l, () => { m.tr[g] = id; mixSave(k); b.innerHTML = chipText(b.dataset.a, b.dataset.b); }])), b, 'spwide'); }
  }
  const reordered = k => { if (mixing?.key === k) mixing.stale = true; mixSave(k); markNow(); };   // the order playing now is the old one: play offers the new one, from the same spot in the song
  function reorder(v) { if (inMix[keyOf(v.item)]) { const by = new Map(v.page.items.map(t => [t.uri, t])); return saveOrder(v, MIX.smartOrder([...by.keys()], tempo).map(u => by.get(u)), view.querySelector('[data-mx=order]')); }
    const k = keyOf(v.item), m = mixOf(k), l = mixList(k, v.page.items).map(t => t.uri), box = view.querySelector('.sptracks'), old = new Map([...box.querySelectorAll('.sptr')].map(n => [n.dataset.uri, n.getBoundingClientRect().top]));
    m.order = MIX.smartOrder(l, tempo); reordered(k); draw(v, v.page); say(L('Resequenced. Smooth as chrome.', 'Reordered by tempo and key. Your playlist in Spotify stays as it was.'));
    if (!still.matches) view.querySelectorAll('.sptr').forEach(n => { const t = n.getBoundingClientRect().top, d = old.get(n.dataset.uri) - t; if (d && t < innerHeight) n.animate([{ transform: `translateY(${Math.max(-600, Math.min(600, d))}px)` }, { transform: 'none' }], { duration: 480, easing: EASE }); }); }
  async function reading(isrc) {                // the clip is decoded off the main thread, the maths runs in small slices (mix.js)
    if (!isrc) return 0; let c = await cc.call('mix-clip', isrc); if (c === 'retry') { await new Promise(r => setTimeout(r, 3000)); c = await cc.call('mix-clip', isrc); if (c === 'retry') return undefined; }
    if (!c) return 0;
    try { const b = await new OfflineAudioContext(1, 1, MIX.MIX_RATE).decodeAudioData(c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength)), x = b.getChannelData(0).slice(); if (b.numberOfChannels > 1) { const y = b.getChannelData(1); for (let i = 0; i < x.length; i++) x[i] = (x[i] + y[i]) / 2; }
      return await MIX.analyse(x) || 0; } catch { return 0; }
  }
  // drag a song to its place in the mix
  let dragU = null, dragIt = null; const dropAt = e => { const r = e.target.closest(':is(.mix, .drag) .sptr[data-uri]'); if (!r) return null; const b = r.getBoundingClientRect(); return { r, after: e.clientY > b.top + b.height / 2 }; }, unmark = () => view.querySelectorAll('.dropa, .dropb').forEach(n => n.classList.remove('dropa', 'dropb'));
  view.addEventListener('dragstart', e => { const r = e.target.closest?.(':is(.mix, .drag) .sptr[data-uri]'); if (!r) return; dragU = r.dataset.uri; dragIt = rows[+r.dataset.i]; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', ''); r.classList.add('dragging'); });
  view.addEventListener('dragover', e => { const d = dragU && dropAt(e); if (!d) return; e.preventDefault(); e.stopPropagation(); unmark(); d.r.classList.add(d.after ? 'dropa' : 'dropb'); });
  view.addEventListener('drop', e => { const d = dragU && dropAt(e); if (!d) return; e.preventDefault(); e.stopPropagation(); const k = keyOf(cur.item), u = d.r.dataset.uri; if (!mixes[k]?.on || inMix[k]) { const to = rows[+d.r.dataset.i]; if (to !== dragIt) place(cur, dragIt, { by: to, after: d.after }); return; } if (u !== dragU) { const l = mixList(k, cur.page.items).map(t => t.uri).filter(x => x !== dragU); l.splice(l.indexOf(u) + d.after, 0, dragU); mixOf(k).order = l; reordered(k); draw(cur, cur.page); } });
  view.addEventListener('dragend', () => { dragU = null; unmark(); view.querySelector('.dragging')?.classList.remove('dragging'); });
  function mixTick() {                          // what's coming: "Blend in 0:42", and the gap it belongs to lit up
    const T = mixing && np && mixing.uris.at(-1) !== np.uri && MIX.TRANS[mixing.tr[np.uri]], left = T && np.dur - T.cut - T.out - npPct(performance.now()) / 100 * np.dur, t = T && T !== MIX.TRANS.none ? left > 0 ? `${T.name} in ${fmt(left)}` : T.name : 'Mix';
    const s = $('.spmixon span'); if (s.textContent !== t) s.textContent = t; view.querySelectorAll('.sptx').forEach(c => c.classList.toggle('live', !!T && c.dataset.a === np.uri)); }
  let reads = 0;
  async function readMix(v) {
    const k = keyOf(v.item), me = ++reads, todo = mixList(k, v.page.items).filter(t => tempo[t.uri] === undefined), all = todo.length; let n = 0, i = 0;
    const alive = () => me === reads && cur === v && mixes[k].on && open(), st = () => { const s = view.querySelector('.spmixst'); if (!s) return; if (n < all) return void (s.textContent = `Reading tempo and key ${n} / ${all}`);
      const l = mixList(k, v.page.items), b = l.map(t => tempo[t.uri]?.bpm).filter(Boolean); s.textContent = `${l.length} songs, ${mins(l)}` + (b.length ? ` • ${Math.min(...b)}–${Math.max(...b)} BPM` : ''); };
    st(); await Promise.all([0, 1, 2].map(async () => { while (i < todo.length && alive()) { const t = todo[i++], r = await reading(t.isrc); n++; if (r !== undefined) tempo[t.uri] = r; if (!alive()) break; st();
      const row = view.querySelector(`.sptr[data-uri="${t.uri}"]`); if (row) { row.querySelectorAll('.spkey, .spbpm').forEach(x => x.remove()); row.querySelector('.sppl').insertAdjacentHTML('beforebegin', mixCells(t));
        for (const c of [row.querySelector('.sptx'), row.previousElementSibling?.querySelector('.sptx')]) if (c) c.innerHTML = chipText(c.dataset.a, c.dataset.b); } } }));
    if (all) { keep('spTempo', tempo); mixSave(k); }
    if (alive() && v.orderAfter) { v.orderAfter = false; reorder(v); }
  }
  async function playMixFrom(it, t, pos = 0) {    // pos: carry on inside the song that's already playing
    const k = keyOf(it), p = cache.get(k) || await load(it); if (p.fail) return say(p.fail);
    const list = mixList(k, p.items), i = Math.max(0, list.findIndex(x => x.uri === t?.uri)), uris = list.slice(i).map(x => x.uri); if (!uris.length) return;
    from = { key: k, uris: new Set(uris) }; const tr = trMap(mixOf(k), uris); mixing = { key: k, uris, tr }; if (np?.uri !== uris[0] || !pos) guess(list[i], null, pos); if (np) np.shuffle = false;
    const r = await cc.call('mix-play', { uris, pos, tr }) || { status: 0 };
    if (!(r.status >= 200 && r.status < 300)) { mixing = null; npWant = null; cc.np(); return say(why(r)); }
    mixing = { key: k, uris, tr }; heard(k); queueSoon(700, 2000); if (r.nofade) say('The volume helper didn\'t start, so this plays without transitions.');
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
    pop.innerHTML = `<div class="sppoph">Add "${esc(it.name)}" to</div><input placeholder="Find a playlist" spellcheck="false"><div class="sppopl"><div data-new="1">${I.plus}<span>New playlist</span></div>` +
      (mine.length ? mine.map(p => `<div data-pl="${esc(p.id)}">${cover(p)}<span>${esc(p.name)}</span></div>`).join('') : '<i>No playlists of yours yet.</i>') + '</div>';
    showPop(at);
    const f = pop.querySelector('input'); f.focus();
    f.oninput = () => pop.querySelectorAll('[data-pl]').forEach(d => d.style.display = d.textContent.toLowerCase().includes(f.value.toLowerCase()) ? '' : 'none');
    f.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') pop.hide(); if (e.key === 'Enter') [...pop.querySelectorAll('[data-pl]')].find(d => d.style.display !== 'none')?.click(); };
    pop.onclick = async e => { if (e.target.closest('[data-new]')) return newList(at, it); const d = e.target.closest('[data-pl]'); if (!d) return; pop.hide();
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
  function popAsk(head, value, at, ok, fn) {    // one line of text: a playlist's name
    pop.className = 'sppop'; pop.innerHTML = `<div class="sppoph">${esc(head)}</div><input spellcheck="false" maxlength="100"><div class="sppopl spcm"><div data-k="0">${esc(ok)}</div></div>`; showPop(at); const f = pop.querySelector('input'); f.value = value; f.focus(); f.select();
    const done = () => { const v = f.value.trim(); if (!v) return; pop.hide(); fn(v); }; pop.onclick = e => e.target.closest('[data-k]') && done(); f.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') done(); if (e.key === 'Escape') pop.hide(); };
  }
  const good = r => r.status >= 200 && r.status < 300;
  // ---- making and editing a playlist: cover, name, description, who sees it, folder. Text goes over the Web API, the rest through Spotify's command-line tool (main.js spPlaylist)
  async function makeList({ name, description, pub = false }) {
    const r = await api('POST', '/me/playlists', { name: name.slice(0, 100), ...(description && { description }), public: pub }); if (good(r) && r.json?.id && !pub) await cc.call('sp-pl', { uri: r.json.uri, pub: false }); return r; }
  const newList = (at, song) => sheet(null, song);
  const newFolder = (at, uri) => popAsk('New playlist folder', 'New folder', at, 'Create', async name => { const f = await cc.call('sp-folder', { op: 'create', name }), ok = f && (!uri || await cc.call('sp-folder', { op: 'move', uri, to: f })); say(ok ? (uri ? 'Moved to ' : 'Folder made: ') + name : 'Folders need Spotify open on this PC.'); });
  function folderOf(l, uri) { const path = []; for (const x of l) { path.length = Math.max(0, x.depth - 1); if (x.uri === uri) return path.findLast(Boolean) || 'root'; path[x.depth - 1] = x.type === 'folder' ? x.uri : null; } return 'root'; }
  async function folderMenu(it, at) { const l = await cc.call('sp-folder', { op: 'list' }); if (!l) return say('Folders need Spotify open on this PC.'); const now = folderOf(l, it.uri), to = (f, n) => async () => say(await cc.call('sp-folder', { op: 'move', uri: it.uri, to: f }) ? `${it.name}: ${n}` : 'That didn\'t work. Try it in the Spotify app.');
    popList('Move to folder', [['New folder…', () => newFolder(at, it.uri)], ...(now !== 'root' ? [['Take out of its folder', to('root', 'out of its folder')]] : []), ...l.filter(x => x.type === 'folder' && x.uri !== now).map(x => [esc(x.name), to(x.uri, 'moved to ' + x.name)])], at); }
  async function squareJpeg(file) {             // cropped to the middle square, at most 640 px and under 190 KB, whatever was picked
    const b = await createImageBitmap(file), n = Math.min(b.width, b.height), c = document.createElement('canvas'); if (n < 300) throw new Error('small'); c.width = c.height = Math.min(640, n);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.width); x.drawImage(b, (b.width - n) / 2, (b.height - n) / 2, n, n, 0, 0, c.width, c.width);
    let u = ''; for (const q of [.92, .85, .75, .6, .45]) { u = c.toDataURL('image/jpeg', q); if (u.length < 250e3) break; } return u; }
  async function sheet(it, song) {              // it = the playlist to edit; none = a new one (song goes in it)
    el.querySelector('.spsheet')?.remove(); const d = document.createElement('div'); d.className = 'spsheet'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', it ? 'Edit details' : 'New playlist');
    d.innerHTML = `<form><h2>${it ? 'Edit details' : song ? 'New playlist with ' + esc(song.name) : 'New playlist'}</h2><div class="spshc"><label class="spshart" title="Choose a photo, or drop one here"><img alt=""><span>${I.plus}Choose photo</span><input type="file" accept="image/jpeg,image/png,image/webp" aria-label="Choose photo"></label>
      <div><input name="name" maxlength="100" placeholder="Add a name" aria-label="Name" spellcheck="false"><textarea name="desc" maxlength="300" placeholder="Add an optional description" aria-label="Description"></textarea></div></div>
      <label class="spshr"><input type="checkbox" name="pub"><span>Public<i>Shows on your profile and in search</i></span></label><label class="spshr"><input type="checkbox" name="collab"><span>Collaborative<i>People you share it with can add and remove songs</i></span></label>
      <label class="spshr spshf"><span>Folder</span><select name="folder"><option value="root">None</option></select></label><p role="status"></p><div class="spshb">${it ? '<a data-s="app">More in Spotify (invite, pin)</a>' : ''}<button type="button" data-s="no">Cancel</button><button class="ok">${it ? 'Save' : 'Create'}</button></div></form>`;
    el.append(d); const f = d.firstChild, F = f.elements, note = t => f.querySelector('p').textContent = t, img = f.querySelector('img'), close = () => d.remove(); let was = { pub: false, collab: false, folder: 'root', name: '', desc: '' }, cover = '';
    const setPic = async file => { if (!file) return; try { cover = await squareJpeg(file); img.src = cover; img.classList.add('ld'); note(''); } catch (e) { note(e.message === 'small' ? 'That picture is too small. Use one at least 300 pixels wide and tall.' : 'That file isn\'t a picture I can open. Use a JPG or PNG.'); } };
    f.querySelector('[type=file]').onchange = e => setPic(e.target.files[0]); const art = f.querySelector('.spshart'); art.ondragover = e => { e.preventDefault(); e.stopPropagation(); }; art.ondrop = e => { e.preventDefault(); e.stopPropagation(); setPic(e.dataTransfer.files[0]); };
    d.onmousedown = e => { if (e.target === d) close(); }; d.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') close(); }; d.onpaste = e => { const p = [...e.clipboardData.files][0]; if (p) { e.preventDefault(); e.stopPropagation(); setPic(p); } };
    f.onclick = e => { const s = e.target.closest('[data-s]')?.dataset.s; if (s === 'no') close(); if (s === 'app') { cc.call('open', it.uri); close(); } };
    F.collab.onchange = () => { if (F.collab.checked) F.pub.checked = false; }; F.pub.onchange = () => { if (F.pub.checked) F.collab.checked = false; };   // Spotify only lets private playlists be collaborative
    F.name.value = it ? it.name : song ? song.name : 'My playlist'; F.name.focus(); F.name.select(); const ok = f.querySelector('.ok');
    const folders = cc.call('sp-folder', { op: 'list' }).then(l => { if (!l) { F.folder.disabled = true; return; } F.folder.insertAdjacentHTML('beforeend', l.filter(x => x.type === 'folder').map(x => `<option value="${esc(x.uri)}">${esc(x.name)}</option>`).join('')); if (it) F.folder.value = was.folder = folderOf(l, it.uri); });
    if (it) { ok.disabled = true; const r = await api('GET', '/playlists/' + it.id); if (r.status !== 200) return note(why(r)); const j = r.json; if (art && !cover && j.images?.[0]) { img.src = j.images[0].url; img.classList.add('ld'); }
      was = { ...was, pub: !!j.public, collab: !!j.collaborative, name: j.name, desc: new DOMParser().parseFromString(j.description || '', 'text/html').body.textContent }; F.desc.value = was.desc; F.pub.checked = was.pub; F.collab.checked = was.collab; ok.disabled = false; }
    f.onsubmit = async e => { e.preventDefault(); const name = F.name.value.trim(), desc = F.desc.value.replace(/\s+/g, ' ').trim(), pub = F.pub.checked, collab = F.collab.checked, bad = []; if (!name) return note('Give it a name first.'); if (ok.disabled) return; ok.disabled = true; note(it ? 'Saving…' : 'Creating…');
      let p = it; if (!p) { const r = await makeList({ name, description: desc, pub: true }); if (!r.json?.id) { ok.disabled = false; return note(why(r)); } p = plIt(r.json); was.pub = true; meId ||= r.json.owner?.id;   // made public, as Spotify does anyway, then set below
        if (song && !good(await api('POST', `/playlists/${p.id}/items`, { uris: [song.uri] }))) bad.push('the song'); }
      const ch = { ...(it && name !== was.name && { name }), ...(it && desc !== was.desc && { description: desc }), ...(collab !== was.collab && { collaborative: collab, ...(collab && { public: false }) }) };
      if (Object.keys(ch).length && !good(await api('PUT', '/playlists/' + p.id, ch))) bad.push('the details');
      if (cover || pub !== was.pub || 'collaborative' in ch) if (!await cc.call('sp-pl', { uri: p.uri, pub, ...(cover && { cover: cover.split(',')[1] }) })) bad.push(cover ? 'the photo and who can see it' : 'who can see it');
      await folders; if (!F.folder.disabled && F.folder.value !== was.folder && !await cc.call('sp-folder', { op: 'move', uri: p.uri, to: F.folder.value })) bad.push('the folder');
      const now = await api('GET', '/playlists/' + p.id); if (!bad.length && now.json && (now.json.public !== pub || now.json.collaborative !== collab)) bad.push(now.json.public !== pub ? 'who can see it' : 'collaborative');
      p.name = name; if (cover) p.art = cover; cache.delete(p.uri); close(); const done = bad.length ? `Saved, except ${bad.join(' and ')}. Spotify has to be open on this PC for that.` : it ? 'Saved.' : 'Created ' + name + '.';
      await loadLib(true); if (cover) setTimeout(() => loadLib(true), 6000);   // Spotify takes a few seconds to hand out the new cover
      if (!it) go({ type: 'page', item: p }); else if (cur?.type === 'page' && cur.item.id === p.id) { Object.assign(cur.item, { name, art: p.art }); await show(cur); }
      say(done); };
  }
  async function withSongs(it, fn) { const p = cache.get(it.uri) || await load(it); return p.fail ? say(p.fail) : fn(p.items); }
  async function pour(it, to) {                 // every song of one playlist into another, leaving out what's there already
    withSongs(it, async items => { const t = await load(to); if (t.fail) return say(t.fail); const has = new Set(t.items.map(x => x.uri)), add = [...new Set(items.map(x => x.uri))].filter(u => !has.has(u)); if (!add.length) return say(`${to.name} already has all of them.`);
      for (let i = 0; i < add.length; i += 100) { const r = await api('POST', `/playlists/${to.id}/items`, { uris: add.slice(i, i + 100) }); if (!good(r)) return say(`Added ${i} songs, then: ` + why(r)); }
      cache.delete(to.uri); say(`Added ${add.length} songs to ${to.name}.`); }); }
  async function bin(it) { const r = await api('DELETE', '/me/library?uris=' + encodeURIComponent(it.uri)); if (!good(r)) return say(why(r)); lib = lib.filter(x => x.uri !== it.uri); cache.delete(it.uri); if (cur?.type === 'page' && cur.item.uri === it.uri) go({ type: 'home' }); await loadLib(true); say(`Deleted ${it.name}. Spotify can restore it for 90 days, on your account page.`); }
  const box = at => at.getBoundingClientRect ? at.getBoundingClientRect() : at, linkOf = u => 'https://open.spotify.com/' + u.split(':').slice(1).join('/');
  const copy = u => navigator.clipboard.writeText(linkOf(u)).then(() => say('Link copied.'), () => say('Couldn\'t copy the link.'));
  function itemMenu(it, at) {             // right-click on a playlist, album, artist or podcast
    const a = box(at); if (it.kind === 'user') return popList(it.name, [['Go to profile', () => go({ type: 'user', item: it })], ['Open in Spotify', () => cc.call('open', it.uri)]], a); if (it.kind === 'liked') return popList(it.name, [['Play', () => playItem(it)]], a);
    const own = mine(it), saved = loveKnown.get(it.uri) ?? lib.some(x => x.uri === it.uri);   // from what's here already, so the menu opens at once
    popList(it.name, [['Play', () => playItem(it)],
      ...(own ? [['Edit details', () => sheet(it)], ['Move to folder ›', () => folderMenu(it, a)],
        ['Add its songs to ›', () => popList('Add to', lib.filter(x => mine(x) && x.uri !== it.uri).map(x => [esc(x.name), () => pour(it, x)]), a)],
        ['Delete', () => popList(`Delete ${it.name}?`, [['Yes, delete it', () => bin(it)], ['Keep it', () => {}]], a)]]
        : [...(it.kind === 'playlist' ? [['Save as a playlist of mine', () => withSongs(it, l => saveCopy({ item: it }, l, it.name))]] : []), [saved ? 'Remove from Your Library' : 'Save to Your Library', () => setLove(it.uri, !saved, it.name)]]),
      ...([...fy.mixes, ...fy.moods, ...fy.albums, ...fy.artists, ...fy.fresh].some(x => x.uri === it.uri) ? [['Not for me: hide it', () => { hide.push(it.uri); keep('spHide', hide); refresh(); say('Hidden from For you.'); }]] : []),
      ...(['album', 'playlist'].includes(it.kind) ? [['Add to queue', () => withSongs(it, l => queueAll(l, it.name))]] : []),
      ['Copy link', () => copy(it.uri)], ['Open in Spotify', () => cc.call('open', it.uri)]], a);
  }
  async function queueAll(l, name) {            // shortcut: the first 50 songs, one at a time is all Spotify's tool can do
    const some = l.filter(t => t.uri.startsWith('spotify:track:')).slice(0, 50); let n = 0; say(`Adding ${some.length} songs to the queue…`);
    for (const t of some) { if (!await cc.call('sp-queue', { op: 'add', uri: t.uri }).catch(() => false)) break; n++; } queueSoon(300);
    say(n ? `Added ${n}${n < l.length ? ` of ${l.length}` : ''} songs from ${name} to the queue.` : 'Adding to the queue needs Spotify open on this PC.'); }
  async function dropSong(it) {                 // take a song out of the playlist you're looking at
    const p = cur.item, r = await api('DELETE', `/playlists/${p.id}/items`, { items: [{ uri: it.uri }] }); say(good(r) ? `Removed from ${p.name}: ${it.name}` : why(r));
    if (good(r)) { const c = cache.get(p.uri); if (c) c.t = 0; if (cur?.item === p) { cur.top = view.scrollTop; show(cur); } }
  }
  async function queueUp(it) { const p = qAdd(it), r = await api('POST', '/me/player/queue?uri=' + encodeURIComponent(it.uri)), ok = r.status >= 200 && r.status < 300; qSent(p, ok); say(ok ? L('Queued. ' + it.name, 'Added to queue: ' + it.name) : why(r)); }
  // ⋯ / right-click on a song: what Spotify's menu offers that the Web API allows
  function ctxMenu(it, at, qi = -1) {
    if (!it || it.kind !== 'track') return;
    const anchor = at.getBoundingClientRect ? at.getBoundingClientRect() : at;
    popList(it.name, [
      ['Play next', async () => { const p = qAdd(it, true), ok = await ack(cc.call('sp-queue', { op: 'next', uri: it.uri })); qSent(p, ok); say(ok ? 'Plays next: ' + it.name : 'Play next needs Spotify open on this PC.'); }],
      ['Add to queue', () => queueUp(it)],
      ...(qi > 0 ? [['Move up', () => qMove(it, qNext.indexOf(it) - 1)]] : []), ...(qi >= 0 && qi < qNext.length - 1 ? [['Move down', () => qMove(it, qNext.indexOf(it) + 1)]] : []),
      ...(qi >= 0 ? [['Remove from queue', async () => { const ok = await ack(cc.call('sp-queue', { op: 'drop', uri: it.uri, i: qi })); if (ok) { if (qNext[qi] === it) { qNext.splice(qi, 1); drawQueue(); } queueSoon(600); } say(ok ? 'Removed from the queue: ' + it.name : 'That needs Spotify open on this PC.'); }]] : []),
      ['Add to playlist ›', () => plMenu(it, anchor)],
      [loveKnown.get(it.uri) ? 'Remove from Liked Songs' : 'Save to Liked Songs', () => setLove(it.uri, !loveKnown.get(it.uri))],
      ...(cur?.type === 'page' && cur.item.kind === 'playlist' && it.sec === 0 && cur.item.own && cur.item.own === meId ? [[cur.page?.items.filter(t => t.uri === it.uri).length > 1 ? 'Remove every copy from this playlist' : 'Remove from this playlist', () => dropSong(it)]] : []),
      ...(cur?.type === 'page' && mine(cur.item) && it.sec === 0 && !orders[keyOf(cur.item)] && cur.page?.items.includes(it) ? [['Move to top', () => place(cur, it, 'top')], ['Move to bottom', () => place(cur, it, 'end')]] : []),
      ['Go to song', () => go({ type: 'page', item: { kind: 'song', name: it.name, art: it.big || it.art, uri: it.uri } })],
      ...(it.artistId ? [['Go to artist', () => goArtist(it)]] : []),
      ...(it.albumId ? [['Go to album', () => go({ type: 'page', item: { kind: 'album', id: it.albumId, name: it.album, art: it.big, uri: 'spotify:album:' + it.albumId } })]] : []),
      ['Copy link', () => copy(it.uri)],
      ['Open in Spotify', () => cc.call('open', it.uri)],
    ], anchor);
  }
  const goArtist = it => go({ type: 'page', item: { kind: 'artist', id: it.artistId, name: it.artistName, uri: 'spotify:artist:' + it.artistId } });
  el.addEventListener('contextmenu', e => { const n = e.target.closest('[data-i], [data-l], [data-q]'); if (!n) return; e.preventDefault(); const at = { left: e.clientX, right: e.clientX + 1, top: e.clientY, bottom: e.clientY };
    const it = n.dataset.l ? libShown[+n.dataset.l] : n.dataset.q ? qNext[+n.dataset.q] : rows[+n.dataset.i]; if (it) it.kind === 'track' ? ctxMenu(it, at, n.dataset.q ? +n.dataset.q : -1) : itemMenu(it, at); });
  // search in this playlist / album: filters the rows you can see
  const refilter = () => { const f = (view.querySelector('.spfind input')?.value || '').toLowerCase(); view.querySelectorAll('.sptr').forEach(r => r.style.display = !f || r.textContent.toLowerCase().includes(f) ? '' : 'none'); };
  view.addEventListener('input', e => e.target.closest('.spfind') && refilter());
  el.addEventListener('keydown', e => { if (e.target.matches('.spfind input, .splibs input')) { e.stopPropagation(); if (e.key === 'Escape') e.target.blur(); } });

  // ---- Your Library (left): playlists, albums, singles / EPs and artists in one list, the last played first
  let lib = store('spLib', []), rec = store('spRec', {}), linked = true, libShown = [], libF = '', libQ = '', libS = store('spSort', 'recents'), libT = 0, topOk = true;
  for (const k of Object.keys(rec)) if (k.includes('?')) { const u = k.split('?')[0]; rec[u] = Math.max(rec[u] || 0, rec[k]); delete rec[k]; }
  const meta = store('spMeta', {}); for (const k of Object.keys(meta)) if (k.includes('?')) delete meta[k];             // names and covers of things you played but haven't saved
  const SORTS = { recents: 'Recents', added: 'Recently added', name: 'Alphabetical', by: 'Creator' };
  const KINDS = [['foryou', 'For you'], ['playlist', 'Playlists'], ['album', 'Albums'], ['single', 'Singles & EPs'], ['artist', 'Artists'], ['show', 'Podcasts']];
  const cmp = { added: (a, b) => (b.added || 0) - (a.added || 0), name: (a, b) => a.name.localeCompare(b.name), by: (a, b) => (a.by || a.name).localeCompare(b.by || b.name) };
  const played = n => { const by = new Map([['liked', LIKED], ...Object.entries(meta), ...lib.map(x => [x.uri, x])]); return Object.entries(rec).sort((a, b) => b[1] - a[1]).map(([k]) => by.get(k)).filter(Boolean).slice(0, n); };
  async function loadLib(force) {
    const rcP = cc.call('sp-recents').catch(() => null); if (!force && Date.now() - libT < 120e3) { await gotRecents(await rcP); return refresh(); }
    libT = Date.now(); getMe(); getWatch(); rcP.then(gotRecents).then(refresh);
    const [p, a, sh] = await Promise.all([pages('/me/playlists?limit=50', null, 300), pages('/me/albums?limit=50', null, 500), pages('/me/shows?limit=50', null, 100)]), rc = await rcP;
    const f = rc?.linked ? await pages('/me/following?type=artist&limit=50', 'artists', 1000) : { all: [], r: { status: 200 } };
    const part = (x, kind, conv) => x.r.status === 200 ? x.all.map(conv).filter(Boolean) : lib.filter(y => y.kind === kind);   // a part that didn't load keeps what was there
    lib = [...part(p, 'playlist', plIt), ...part(a, 'album', x => x.album && { ...byLine(albumIt(x.album)), added: Date.parse(x.added_at) || 0 }), ...part(f, 'artist', artistIt), ...part(sh, 'show', x => x.show && { ...showIt(x.show), added: Date.parse(x.added_at) || 0 })];
    const d = lib.find(x => x.uri === DAY), m = meta[DAY]; if (d && m) Object.assign(d, { name: m.name, art: m.art || d.art, full: m.full || d.full });   // the library calls it just "daylist"
    if ([p, a, f, sh].some(x => x.r.status !== 200)) libT = 0; keep('spLib', lib); refresh();
  }
  async function gotRecents(rc) { if (!rc) return; linked = rc.linked; topOk = rc.top; for (const [k, t] of Object.entries(rc.at || {})) if (!(rec[k] >= t)) rec[k] = t; keep('spRec', rec); await learn(); }
  async function learn() {                      // names for played things that aren't in the library
    const has = new Set(['liked', ...lib.map(x => x.uri), ...Object.keys(meta)]), miss = Object.entries(rec).sort((a, b) => b[1] - a[1]).slice(0, 28).map(x => x[0]).filter(k => !has.has(k)), idOf = u => u.split(':')[2];
    const al = miss.filter(u => u.startsWith('spotify:album:')).slice(0, 20); if (!miss.length) return;
    if (al.length) for (const x of (await api('GET', '/albums?ids=' + al.map(idOf).join(','))).json?.albums || []) if (x) meta[x.uri] = byLine(albumIt(x));
    for (const u of miss.filter(u => !meta[u] && /^spotify:(playlist|artist|album|show):/.test(u))) { const kind = u.split(':')[1], r = kind === 'album' ? {} : await api('GET', `/${kind}s/${idOf(u)}` + (kind === 'playlist' ? '?fields=name,uri,id,images,owner(id,display_name)' : ''));
      if (r.status === 200 && r.json?.name) meta[u] = kind === 'playlist' ? plIt(r.json) : kind === 'show' ? showIt(r.json) : artistIt(r.json);
      else { const o = await cc.call('sp-oembed', u); if (o) meta[u] = { kind, name: o.name, art: o.art, uri: u, id: idOf(u), sub: kind[0].toUpperCase() + kind.slice(1) }; } }   // Daily Mix and the like: closed to apps, but named publicly
    keep('spMeta', meta);
  }
  const ago = t => { const m = (Date.now() - t) / 6e4; return m < 2 ? 'just now' : m < 60 ? Math.round(m) + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' d ago'; };
  const refresh = () => { drawLib(); if (cur?.type === 'home') homeView(true); };
  function drawLib() {
    const heads = {}, inKind = x => !libF || (libF === 'single' ? ['Single', 'EP'].includes(x.type) : libF === 'album' ? x.kind === 'album' && !['Single', 'EP'].includes(x.type) : x.kind === libF);
    const find = x => !libQ || (x.name + ' ' + (x.by || '')).toLowerCase().includes(libQ), liked = !libF || libF === 'playlist' ? [LIKED] : [];
    // Recents = what you really played (saved or not), newest first; under it the rest, never mixed in: playlists in Spotify's order, then newest saved
    if (libF === 'foryou') { const F = forView(); libShown = []; for (const [h, l] of [['Daylist', [F.day, ...F.moods].filter(Boolean)], ['Your mixes', F.mixes], ['Albums to try', F.albums], ['Artists to try', F.artists], ['New from artists you follow', F.fresh]]) { const x = l.filter(find); if (x.length) heads[libShown.length] = h; libShown.push(...x); } }
    else if (libS === 'recents' || !cmp[libS]) { const heard = played(60).filter(x => x.kind !== 'liked' && inKind(x) && find(x)), has = new Set(heard.map(keyOf)), rest = lib.filter(x => !has.has(x.uri) && inKind(x) && find(x)).sort((x, y) => (y.kind === 'playlist') - (x.kind === 'playlist') || (y.added || 0) - (x.added || 0)); const pinned = liked.filter(find);
      libShown = [...pinned, ...heard, ...rest]; if (heard.length && rest.length) heads[pinned.length + heard.length] = 'Not played lately'; }
    else libShown = [...liked, ...lib.filter(inKind).sort(cmp[libS])].filter(find);
    glide(libList, libShown.map((it, i) => `${heads[i] ? `<h3>${heads[i]}</h3>` : ''}<div class="splibrow${it.kind === 'artist' ? ' round' : ''}" data-l="${i}" data-k="${esc(keyOf(it))}" title="${esc(it.name)}${rec[keyOf(it)] ? ' • played ' + ago(rec[keyOf(it)]) : ''}"><span class="spcov">${cover(it, 'ck')}<a data-play="1" title="Play">${I.play}</a></span><span class="spltx"><b>${esc(it.name)}</b><i>${it.kind === 'liked' ? I.pin : ''}${esc(it.sub)}</i></span></div>`).join('') || `<p class="spnone">${libF === 'foryou' && !libQ ? 'Finding things for you…' : 'Nothing here matches.'}</p>`, '.splibrow');
    markLib(); markNow();
  }
  const drawChips = () => { $('.splibc').innerHTML = (libF ? '<a data-f="" title="Clear filter">✕</a>' : '') + KINDS.filter(([k]) => (!libF || k === libF) && (!['artist', 'show'].includes(k) || lib.some(x => x.kind === k))).map(([k, l]) => `<a data-f="${k}" class="${k === libF ? 'on' : ''}">${l}</a>`).join(''); $('.spsort').style.display = libF === 'foryou' ? 'none' : ''; $('.spsort').innerHTML = esc(SORTS[libS] || 'Recents') + I.sort; };
  $('.splibc').addEventListener('click', e => { const f = e.target.closest('[data-f]'); if (!f) return; libF = f.dataset.f === libF ? '' : f.dataset.f; if (libF === 'foryou') forYou(); drawChips(); libList.scrollTop = 0; drawLib(); });
  $('.spnew').addEventListener('click', e => { const at = e.currentTarget.getBoundingClientRect(); popList('Create', [['New playlist', () => sheet()], ['New playlist folder', () => newFolder(at)]], at); });
  $('.splibs input').addEventListener('input', e => { libQ = e.target.value.trim().toLowerCase(); drawLib(); });
  $('.spsort').addEventListener('click', e => popList('Sort by', Object.entries(SORTS).map(([k, l]) => [`<span>${l}</span>${k === libS ? '<i>✓</i>' : ''}`, () => { libS = k; keep('spSort', k); drawChips(); drawLib(); }]), e.currentTarget));
  const markLib = () => libList.querySelectorAll('.splibrow').forEach(r => r.classList.toggle('on', cur?.type === 'page' && keyOf(cur.item) === r.dataset.k));
  libList.addEventListener('click', e => { const r = e.target.closest('[data-l]'), it = r && libShown[+r.dataset.l]; if (!it) return; if (e.target.closest('[data-play]')) return playItem(it);
    if (cur?.type === 'page' && keyOf(cur.item) === keyOf(it)) return view.scrollTo({ top: 0, behavior: 'smooth' }); go({ type: 'page', item: it }); });
  async function link() { const r = await cc.call('sp-link'); say(r?.ok ? L('Consent page is up in your browser.', 'Spotify\'s page is open in your browser. Press Agree there.') : r?.error || 'Couldn\'t open Spotify\'s page.'); }
  cc.on('sp-linked', ok => { say(ok ? L('Linked. Full history online.', 'Linked. Your play history is in.') : 'Spotify wasn\'t linked. Nothing changed.'); if (ok) { loveKnown.clear(); topOk = true; fy.t = 0; loadLib(true).then(() => forYou()); if (cur?.type === 'me') meView(true); } });

  // ---- Queue (right): follows Spotify. It reshuffles ~1 s after shuffle flips (measured 0.95-1.1 s), so look again at +1.2 s and +3 s
  let qNext = [];
  npNext = () => qNext[0] && { title: qNext[0].name, artist: qNext[0].sub, art: qNext[0].art, big: qNext[0].big, uri: qNext[0].uri, dur: qNext[0].dur, album: qNext[0].album, albumId: qNext[0].albumId, artistId: qNext[0].artistId, artistName: qNext[0].artistName, arts: qNext[0].arts };
  const drawQueue = () => glide(qList, qNext.length ? `<h3>Next up</h3>${qNext.map((it, i) => `<div class="spqrow" draggable="true" data-q="${i}" data-k="${esc(it.uri)}" title="${esc(it.name + ' • ' + it.sub)}">${cover(it)}<span><b>${esc(it.name)}</b><i>${names(it)}</i></span></div>`).join('')}` : '<p class="spnone">Nothing queued.</p>', '.spqrow');
  // drag a queued song (or right-click › Move up / down): shown at once, then Spotify's own queue follows. One move at a time, each counts on the one before
  let qBusy = 0, qJob = Promise.resolve(), qDrag = null;
  async function qMove(it, to) {
    const i = qNext.indexOf(it), at = qNext[to]; if (i < 0 || !at || to === i) return; qNext.splice(i, 1); qNext.splice(to, 0, it); drawQueue();
    qBusy++; const ok = await ack(qJob = qJob.then(() => cc.call('sp-queue', { op: 'move', uri: it.uri, i, to, at: at.uri })).catch(() => false)); qBusy--;
    if (!ok) say(L('Queue wouldn\'t budge. Spotify\'s gotta be open on this deck.', 'Spotify didn\'t move it. The app has to be open on this PC.')); if (!qBusy) queueSoon(ok ? 600 : 0);
  }
  const qUnmark = () => qList.querySelectorAll('.dropa, .dropb, .dragging').forEach(n => n.classList.remove('dropa', 'dropb', 'dragging'));
  const qAt = e => { const n = qDrag && e.target.closest('[data-q]'); if (!n) return null; const b = n.getBoundingClientRect(); return { n, q: +n.dataset.q, after: e.clientY > b.top + b.height / 2 }; };
  qList.addEventListener('dragstart', e => { const n = e.target.closest?.('[data-q]'); if (!n) return; qDrag = qNext[+n.dataset.q]; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', ''); n.classList.add('dragging'); addEventListener('pointermove', () => qEnd(), { once: true }); });   // the mouse only moves again once the drag is over: catches a dragend lost to a redraw
  qList.addEventListener('dragover', e => { const d = qAt(e); if (!d) return; e.preventDefault(); e.stopPropagation(); qList.querySelectorAll('.dropa, .dropb').forEach(n => n.classList.remove('dropa', 'dropb')); d.n.classList.add(d.after ? 'dropa' : 'dropb'); });
  qList.addEventListener('drop', e => { const d = qAt(e); if (!d) return; e.preventDefault(); e.stopPropagation(); const it = qDrag, i = qNext.indexOf(it), to = d.q + d.after; qDrag = null; qMove(it, to > i ? to - 1 : to); });   // cleared here: the redraw removes the dragged row, so its dragend never arrives
  const qEnd = () => { if (!qDrag) return; qDrag = null; qUnmark(); if (!qBusy) queueSoon(600); }; qList.addEventListener('dragend', qEnd);
  // songs you add show at once, below the ones you added before (Play next: on top), and stay until Spotify's own list has them, or 8 s
  let qPend = [], qN2 = 0; const qInfo = new Map(), isQ = x => x.queued !== false, qCount = (l, u) => l.filter(x => x.uri === u && isQ(x)).length;
  const qPut = (l, p) => l.splice(p.top ? 0 : l.filter(x => x.queued).length, 0, { ...p.it, queued: true });
  function qAdd(it, top) { const p = { it, top, had: qCount(qNext, it.uri), t: Date.now() }; qPend.push(p); qPut(qNext, p); drawQueue(); return p; }
  function qSent(p, ok) { p.t = Date.now(); if (!ok) { qPend = qPend.filter(x => x !== p); const i = qNext[p.top ? 'findIndex' : 'findLastIndex'](x => x.uri === p.it.uri && x.queued); if (i >= 0) qNext.splice(i, 1); drawQueue(); } queueSoon(400, 1500, 3500, 8500); }
  async function loadQueue() {
    if (qBusy || qDrag) return; const me = ++qN2, old = x => npWant && x !== np?.uri; let list, now;
    const c = np?.local === false ? null : await cc.call('sp-queue', { op: 'list' }).catch(() => null);   // the app's own list: up to date at once, 50 songs, and it knows which ones you added
    if (c?.now) { now = c.now; const miss = c.list.map(x => x.uri).filter(u => !qInfo.has(u) && /:track:/.test(u)); if (qInfo.size > 600) qInfo.clear();
      for (const x of [...qNext, ...(miss.length ? (await cc.call('sp-tracks', [...new Set(miss)]).catch(() => null) || []).map(t => track(t)).filter(Boolean) : [])]) if (x.art) qInfo.set(x.uri, x);
      list = c.list.map(x => ({ kind: 'track', name: x.name, sub: x.by || '', art: '', uri: x.uri, ...qInfo.get(x.uri), queued: x.queued })); }
    else { const r = await api('GET', '/me/player/queue'); if (r.status !== 200) return; now = r.json.currently_playing?.uri; list = (r.json.queue || []).map(x => track(x)).filter(Boolean); }
    if (me !== qN2 || qBusy || qDrag) return; if (old(now)) return void queueT.push(setTimeout(loadQueue, 800));   // an answer from before your click: look again
    qPend = qPend.filter(p => Date.now() - p.t < 8000 && qCount(list, p.it.uri) <= p.had); for (const p of qPend) qPut(list, p); qNext = list; drawQueue();
  }
  setInterval(() => { if (open() && document.hasFocus()) loadQueue(); }, 10e3);   // songs added elsewhere: the Spotify app, your phone
  cc.on('npfx', () => queueSoon(400, 1500));    // or from the chat
  let queueT = [];
  const queueSoon = (...ms) => { queueT.forEach(clearTimeout); if (open()) queueT = (ms.length ? ms : [1200, 3000]).map(t => setTimeout(loadQueue, t)); };
  qList.addEventListener('click', async e => { if (artistClick(e)) return; const n = e.target.closest('[data-q]'), i = n && +n.dataset.q, it = qNext[i]; if (!it) return;   // jump to it, keeping the list it belongs to
    if (mixing?.uris.includes(it.uri)) { const m = [...lib, LIKED, ...Object.values(meta)].find(x => keyOf(x) === mixing.key); if (m) return playMixFrom(m, it); }
    if (from?.list && !np?.ctx && from.uris.has(it.uri)) return playOrder(from.key, from.list, it);
    const rest = qNext.slice(i), ctx = np?.ctx; qNext = rest.slice(1); drawQueue();
    if (/^spotify:(album|playlist):/.test(ctx || '')) { const r = await play({ context_uri: ctx, offset: { uri: it.uri } }, ctx, it); if (r.ok) return; }   // not in that list (you queued it by hand): play the queue from it
    playRun(rest, it); });

  // ---- player bar (bottom)
  $('.spctl').addEventListener('click', e => { const c = e.target.closest('[data-c]')?.dataset.c; if (!c) return;
    if (c === 'app') return cc.call('open', 'spotify:');
    npDo(c === 'toggle' ? (np && np.playing ? 'pause' : 'play') : c); });
  $('.npadd').addEventListener('click', e => np?.uri && plMenu({ uri: np.uri, name: np.title }, e.currentTarget));   // the song playing now
  $('.spnow').addEventListener('click', e => { const to = e.target.closest('[data-to]')?.dataset.to || (e.target.closest('.spart') && 'album'); if (!to || !np) return;
    if (to === 'artist' && np.artistId) goArtist(np); if (to === 'album' && np.albumId) go({ type: 'page', item: { kind: 'album', id: np.albumId, name: np.album, art: np.big, uri: 'spotify:album:' + np.albumId } }); });
  const loveKnown = new Map(); let loveAsk = '';
  const drawLove = () => { const on = !!loveKnown.get(np?.uri), b = $('.splove'); if (b._on === on) return; if (b._on !== undefined && on && !still.matches) b.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.25)' }, { transform: 'none' }], { duration: 320, easing: 'ease-out' });
    b._on = on; b.innerHTML = on ? I.check : I.plus; b.classList.toggle('on', on); b.title = on ? 'Remove from Liked Songs' : 'Save to Liked Songs'; };
  async function askLove() { const u = np?.uri; drawLove(); if (!u || loveKnown.has(u) || loveAsk === u || !open()) return; loveAsk = u;
    const r = await api('GET', '/me/library/contains?uris=' + encodeURIComponent(u)); if (r.status === 200) loveKnown.set(u, !!r.json?.[0]); loveAsk = ''; drawLove(); }
  const drawSaved = () => { const b = view.querySelector('.spsave'), on = !!loveKnown.get(cur?.item?.uri); if (!b) return; b.innerHTML = on ? I.check : I.plus; b.classList.toggle('on', on); b.title = on ? 'Remove from Your Library' : 'Save to Your Library'; };
  async function askSaved() { const u = cur?.type === 'page' && cur.item.uri; if (!u) return; drawSaved(); if (loveKnown.has(u)) return; const r = await api('GET', '/me/library/contains?uris=' + encodeURIComponent(u)); if (r.status === 200) loveKnown.set(u, !!r.json?.[0]); drawSaved(); }
  async function setLove(uri, on, name) { const was = loveKnown.get(uri); loveKnown.set(uri, on); drawLove(); drawSaved(); const r = await api(on ? 'PUT' : 'DELETE', '/me/library?uris=' + encodeURIComponent(uri)), ok = r.status >= 200 && r.status < 300;
    if (ok) { const c = cache.get('liked'); if (c) c.t = 0; } else { loveKnown.set(uri, was); drawLove(); drawSaved(); }
    if (name) { if (ok) loadLib(true); return say(ok ? (on ? 'Saved to Your Library: ' : 'Removed from Your Library: ') + name : needs(r) || why(r)); }
    say(ok ? (on ? 'Added to Liked Songs.' : 'Removed from Liked Songs.') : needs(r) || why(r)); }
  const needs = r => r.status === 403 && !linked && 'That needs one more permission: press Link on Home.';
  $('.splove').addEventListener('click', () => np?.uri && setLove(np.uri, !loveKnown.get(np.uri)));
  npFail = r => open() ? say(why(r)) : volSay(r.text || 'Spotify refused that', 2500);
  seekBar($('.npseek'), r => say(why(r || {})));   // shared with the strip (index.html)
  const vol = $('.spvol input'); let volT = 0, volAt = 0, volWas = 50;
  const volDraw = () => { vol.style.setProperty('--v', vol.value + '%'); const b = $('.spmute'), m = +vol.value === 0; if (b._m !== m) { b._m = m; b.innerHTML = m ? I.mute : I.vol; b.title = m ? 'Unmute' : 'Mute'; } };
  const setVol = v => { vol.value = v; volAt = Date.now(); volDraw(); clearTimeout(volT); volT = setTimeout(async () => { const r = await api('PUT', '/me/player/volume?volume_percent=' + Math.round(vol.value), undefined, $('.spmute')); if (!good(r)) { volAt = 0; cc.np(); say(why(r)); } }, 150); };
  vol.addEventListener('input', () => setVol(vol.value)); volDraw();
  $('.spmute').addEventListener('click', () => { if (+vol.value) { volWas = vol.value; setVol(0); } else setVol(volWas); });
  // equalizer (eq.js): its page here, the short list on a right-click of the volume; its messages go to the panel's own line while that's open
  const goEq = () => { if (cur?.type !== 'eq') go({ type: 'eq' }); }; EQ.open = () => { if (!open()) cc.app('spotify'); goEq(); }; EQ.sayWith(t => open() && (say(t), true));
  EQ.watch(k => { const b = $('.speqbtn'), on = !!k && k !== 'off'; b.classList.toggle('on', on); b.title = 'Equalizer: ' + EQ.label(k); });
  $('.speqbtn').addEventListener('click', goEq); for (const s of ['.spmute', '.spvol input', '.speqbtn']) $(s).addEventListener('contextmenu', e => { e.preventDefault(); EQ.menu(e.currentTarget); });
  $('.spvol').addEventListener('wheel', e => { e.preventDefault(); setVol(+vol.value - Math.sign(e.deltaY) * 5); }, { passive: false });
  $('.spdev').addEventListener('click', async e => { const btn = e.currentTarget, r = await api('GET', '/me/player/devices'); if (r.status !== 200) return say(why(r));
    const ds = r.json.devices || []; if (!ds.length) return say(L('No decks online. Open Spotify somewhere.', 'No devices found. Open Spotify on a device.'));
    popList('Connect to a device', ds.map(d => [(d.is_active ? '▶ ' : '') + esc(d.name) + ` <i>${esc(d.type)}</i>`, async () => {
      const t = await api('PUT', '/me/player', { device_ids: [d.id], play: !!np?.playing }); say(t.status >= 200 && t.status < 300 ? L('Moved to ' + d.name + '.', 'Playing on ' + d.name + '.') : why(t)); }]), btn); });
  let napOn = null; cc.on('sp-nap', n => { napOn = n; const b = $('.spnap'); b.classList.toggle('on', !!n); b.title = !n ? 'Sleep timer' : n.song ? 'Stops after this song' : 'Stops at ' + new Date(n.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); });
  $('.spnap').addEventListener('click', e => popList(napOn ? $('.spnap').title : 'Stop the music in', [...(napOn ? [['Turn off timer', 0]] : []), ['End of this song', 'song'], ...[15, 30, 45, 60, 90, 120, 180].map(m => [m % 60 ? m + ' minutes' : m / 60 + (m === 60 ? ' hour' : ' hours'), m])].map(([l, v]) => [l, () => { cc.call('sp-sleep', v); say(v ? L('Timer set. Sweet dreams.', 'Sleep timer set.') : 'Sleep timer off.'); }]), e.currentTarget));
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
    el.querySelectorAll('.spsh').forEach(b => shufLook(b, np));
    view.querySelectorAll('.sptr.now').forEach(r => { if (r.dataset.uri !== np?.uri) { r.classList.remove('now'); r.querySelector('.speq')?.remove(); } });
    if (np) view.querySelectorAll(`.sptr[data-uri="${CSS.escape(np.uri)}"]`).forEach(r => { if (!r.classList.contains('now')) { r.classList.add('now'); r.firstElementChild.insertAdjacentHTML('beforeend', '<u class="speq"><s></s><s></s><s></s><s></s></u>'); } });
    const face = (b, on) => { if (!b || b._on === on) return; b._on = on; b.innerHTML = on ? I.pause : I.play; b.title = on ? 'Pause' : 'Play'; };
    view.querySelectorAll('.sptr [data-tog]').forEach(b => { const on = !!np?.playing && b.closest('.sptr').dataset.uri === np.uri; if (on || b._on) face(b, on); });
    el.querySelectorAll('[data-k]:is(.spcard, .sptile, .splibrow, .spday)').forEach(n => { const on = playingFrom(n.dataset.k); n.classList.toggle('now', on); if (on || n._now) face(n.querySelector('[data-play]'), on && live(n.dataset.k) && np.playing); n._now = on; });
    const pg = cur?.type === 'page' && live(keyOf(cur.item)) && np.playing; face(view.querySelector('.spbig'), pg); face($('.spstick .spfab'), pg); $('.spstick b').textContent = cur?.type === 'page' ? cur.item.name : '';
    face($('.sppp'), !!np?.playing);
    repLook($('.sprep'), np?.repeat);
  }
  // ---- lyrics: the words from LRCLIB (lyrics.js), following the song; click a line to go there
  let ly = { uri: '', lines: null, at: -2 };
  function lyView() { const n = np; paint(`<div class="sply">${ly.uri !== n?.uri ? `<p>${L('Tuning in…', 'Looking for the lyrics…')}</p>` : ly.lines ? ly.lines.map(([, t], i) => `<p data-ly="${i}">${esc(t || '♪')}</p>`).join('') : `<p>${L('No words on the wire for this one.', 'No timed lyrics for this song.')}</p>`}</div>`); ly.at = -2; lyTick();
    tintOf(n?.art).then(t => cur?.type === 'lyrics' && setTint(t));
    if (n?.uri && ly.uri !== n.uri) cc.call('sp-lyrics').then(r => { if (np?.uri !== n.uri) return; if (r && r.uri !== n.uri) return setTimeout(() => cur?.type === 'lyrics' && np?.uri === n.uri && lyView(), 1500); ly = { uri: n.uri, lines: r?.lines || null, at: -2 }; if (cur?.type === 'lyrics') lyView(); }).catch(() => {}); }
  function lyTick() { if (cur?.type !== 'lyrics' || !ly.lines || ly.uri !== np?.uri) return; const ms = npPct(performance.now()) / 100 * np.dur, i = ly.lines.findLastIndex(x => x[0] <= ms + 200); if (i === ly.at) return; ly.at = i;
    view.querySelectorAll('[data-ly]').forEach((n, k) => { n.classList.toggle('on', k === i); n.classList.toggle('past', k < i); }); if (Date.now() - lyHand > 4000) view.querySelector(`[data-ly="${Math.max(0, i)}"]`)?.scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' }); }
  let lyHand = 0; view.addEventListener('wheel', () => { lyHand = Date.now(); }, { passive: true });   // scrolled by hand: it stops following for a moment
  view.addEventListener('click', async e => { const n = e.target.closest('[data-ly]'); if (!n || cur?.type !== 'lyrics' || !ly.lines) return; lyHand = 0; const r = await api('PUT', '/me/player/seek?position_ms=' + ly.lines[+n.dataset.ly][0]); if (!good(r)) say(why(r)); cc.np(); });
  $('.splyb').addEventListener('click', () => cur?.type === 'lyrics' ? hist.length ? step(hist, fwd) : go({ type: 'home' }) : go({ type: 'lyrics' }));
  // ---- beside the queue: the song's streams and who's singing; and what you played last
  let nfo = ''; async function drawNfo() { const n = np, box = $('.spnfo'); if (!open() || cols.q === 0 || nfo === (n?.uri || '')) return; nfo = n?.uri || ''; box.innerHTML = ''; if (!/^spotify:track:/.test(nfo) || !n.artistId) return;
    const au = 'spotify:artist:' + n.artistId, r = await cc.call('sp-info', [n.uri, au]).catch(() => null); if (np?.uri !== n.uri) return; const t = r?.[n.uri], a = r?.[au], who = n.arts?.[0]?.name || a?.name || '';
    box.innerHTML = (+t?.total_plays ? `<i>${num(+t.total_plays)} streams</i>` : '') + (a ? `<div data-artist="${esc(n.artistId)}" title="Go to artist"><b>About ${esc(who)}</b>${+a.monthly_listeners ? `<i>${num(+a.monthly_listeners)} monthly listeners</i>` : ''}${a.about ? `<p>${esc(noTags(a.about))}</p>` : ''}</div>` : ''); }
  $('.spnfo').addEventListener('click', e => { if (np && e.target.closest('[data-artist]')) goArtist({ artistId: np.artistId, artistName: np.arts?.[0]?.name || np.artist }); });
  let recs = [], recOn = false; const rList = $('.sprlist');
  async function loadRecs() { const r = await api('GET', '/me/player/recently-played?limit=50'); if (r.status !== 200) { rList.innerHTML = `<p class="spnone">${esc(needs(r) || why(r))}</p>`; return; }
    recs = (r.json?.items || []).map(x => { const t = track(x.track); return t && { ...t, at: Date.parse(x.played_at) }; }).filter(Boolean);
    rList.innerHTML = recs.map((it, i) => `<div class="spqrow" data-r="${i}" title="${esc(it.name + ' • ' + it.sub)}">${cover(it)}<span><b>${esc(it.name)}</b><i>${ago(it.at)} • ${names(it)}</i></span></div>`).join('') || '<p class="spnone">Nothing yet.</p>'; }
  $('.spqh').addEventListener('click', e => { const t = e.target.closest('[data-qt]'); if (!t) return; recOn = t.dataset.qt === 'r'; $('.spqh').querySelectorAll('a').forEach(n => n.classList.toggle('on', n === t)); $('.spqueue').classList.toggle('rec', recOn); if (recOn) loadRecs(); });
  rList.addEventListener('click', e => { if (artistClick(e)) return; const it = recs[+e.target.closest('[data-r]')?.dataset.r]; if (it) playRun([it], it); });
  rList.addEventListener('contextmenu', e => { const it = recs[+e.target.closest('[data-r]')?.dataset.r]; if (it) { e.preventDefault(); ctxMenu(it, { left: e.clientX, top: e.clientY, right: e.clientX, bottom: e.clientY }); } });
  // ---- Spotify's own shortcuts, while the panel is up and you're not typing. Ahead of the chat's keys (capture); Ctrl+arrows stay with the chat's tabs
  addEventListener('keydown', e => { if (!open() || e.isComposing || e.target.matches?.('input:not([type=range]), textarea, select, [contenteditable]') || e.key === ' ' && (navEl || e.target.closest?.('[role=button], button'))) return;
    const k = e.key.toLowerCase(), mod = (e.ctrlKey ? 'c' : '') + (e.altKey ? 'a' : '') + (e.shiftKey ? 's' : '');
    const f = { ' ': () => np && npDo(np.playing ? 'pause' : 'play'), m: () => $('.spmute').click(), 'c+s': () => npDo('shuffle'), 'c+r': () => npDo('repeat'), 'c+l': () => { q.focus(); q.select(); }, 'c+k': () => { q.focus(); q.select(); }, 'c+f': () => (view.querySelector('.spfind input') || q).focus(),
      'as+b': () => $('.splove').click(), 'as+h': () => $('[data-nav=home]').click(), 'as+s': () => go({ type: 'page', item: { ...LIKED } }), 'as+q': () => $('.spqbtn').click() }[mod ? mod + '+' + k : k];
    if (f) { e.preventDefault(); e.stopImmediatePropagation(); f(); } }, true);
  let npKey = '', nowKey = '', endT = 0;
  const text = (n, t) => { if (n.textContent === t) return; n.textContent = t; if (!still.matches && open()) n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 }); };
  npSubs.push(d => {
    const k = d ? d.uri + '|' + d.shuffle + d.smart : '', moved = npKey && k !== npKey; if (moved) queueSoon(); npKey = k;   // shuffle flipped or the song moved on
    if (moved && d && qNext[0]?.uri === d.uri) { qNext.shift(); drawQueue(); }                                    // the queue steps up at once, Spotify's own list follows
    const title = d ? d.title : L('Nothing on the deck.', 'Nothing playing.'), by = d ? d.artist : '';
    text($('.spnow b'), title); text($('.spnow span'), by); text($('.spbignow b'), title); const bn = $('.spbignow span'), links = names({ sub: by, arts: d?.arts }); text(bn, by); if (bn._links !== links) bn.innerHTML = bn._links = links;
    swapImg($('.spart'), d?.art || ''); if (open()) swapImg($('.spbignow img'), d?.big || d?.art || '');
    $('.t1').textContent = fmt(d?.dur);
    if (d && typeof d.vol === 'number' && Date.now() - volAt > 3000 && +vol.value !== d.vol) { vol.value = d.vol; volDraw(); }   // not while you're dragging it
    if (d?.playing && d.ctx && (d.ctx !== nowKey || !rec[d.ctx])) { rec[d.ctx] = Date.now(); learn().then(refresh); } nowKey = d?.playing ? d.ctx : nowKey;   // what you just put on goes to the top of Recents
    clearTimeout(endT); if (d?.playing && open()) endT = setTimeout(() => cc.np(), Math.max(300, d.dur - d.pos + 350));   // look the moment the song should have changed
    markNow(); askLove(); spTick(); drawNfo(); if (moved && recOn) setTimeout(loadRecs, 1500); if (cur?.type === 'lyrics' && d?.uri !== lySong) lyView(); lySong = d?.uri;
  });
  let pctWas = 0, lySong = '';
  const spTick = () => { if (!open() || !np) return;
    const pct = npPct(performance.now()), bar = $('.spseek i'); bar.classList.toggle('jump', npHold != null || !np.playing || Math.abs(pct - pctWas) > 1.5); pctWas = pct;   // glides between ticks, jumps when you seek
    bar.style.width = pct.toFixed(2) + '%'; $('.t0').textContent = fmt(pct / 100 * np.dur);
    if (npHold == null) $('.npseek').value = pct; if (mixing) mixTick(); lyTick(); };
  setInterval(spTick, 500); $('.npseek').addEventListener('input', spTick);   // the time follows the drag
  drawChips(); drawLib(); depth();
  cc.on('spview', on => {
    if (!on) { if (!open()) return; el.classList.add('spout'); setTimeout(() => { el.classList.remove('spout'); document.body.classList.remove('sp'); }, 160); return chatIn(); }   // fades out, the chat glitches back
    el.classList.remove('spout'); document.body.classList.add('sp');
    cc.np(); loadQueue(); drawNfo(); if (np) swapImg($('.spbignow img'), np.big || np.art || ''); drawMe(); dayNow(60e3); loadLib().then(() => { drawChips(); forYou(); });
    if (!cur) { cur = { type: 'home' }; homeView(); } else if (cur.type === 'home') homeView(true);
  });
})();
