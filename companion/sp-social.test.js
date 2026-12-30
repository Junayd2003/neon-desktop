const assert = require('assert'), S = require('./sp-social'), X = 'https://xpui.app.spotify.com/';
const g = n => `Group\t${n}\t\n`, h = (n, p) => `Hyperlink\t${n}\t${X}${p}\n`, t = n => `Text\t${n}\t\n`;
const out = '#spotify:user:me:followers\n' + g('Followers') + g('#ann') + h('#ann', 'user/ann%20x') + g('Bo') + h('Bo', 'user/bo') + h('Bo', 'user/bo')
  + '#activity\n' + t('Listening activity') + g('Bo') + 'Image\tBo\t\n' + h('Bo', 'user/bo') + 'Image\tnow\t\n' + h('Song', 'track/t1') + h('Band', 'artist/a1') + h('Mix', 'playlist/p1') + g('Cy') + h('Cy', 'user/cy') + t('12 min') + h('B', 'track/t2') + h('C', 'artist/a2')
  + '#spotify:user:bo\n' + g('Bo') + t('Profile') + t('Bo') + t('14 Public Playlists') + h('55 Followers', 'user/bo/followers') + t('(Follows you)') + g('Public Playlists') + h('Show all', 'user/bo/playlists') + g('Followers') + h('Followers', 'playlist/p1') + g('Following') + g('Band') + h('Band', 'artist/a1') + g('Me') + h('Me', 'user/me');
const s = S.split(out), a = S.activity(s.activity), p = S.profile(s['spotify:user:bo']);
assert.deepEqual(S.people(s['spotify:user:me:followers']).map(x => x.uri), ['spotify:user:ann%20x', 'spotify:user:bo']);
assert.deepEqual(a.map(x => [x.name, x.when, x.track.id, x.artist.name, x.from?.uri]), [['Bo', 'now', 't1', 'Band', 'spotify:playlist:p1'], ['Cy', '12 min', 't2', 'C', undefined]]);
assert.deepEqual([p.stats, p.follows, p.secs.map(x => [x.title, x.items.map(y => y.kind + ':' + y.name)])], [['14 Public Playlists', '55 Followers'], true, [['Public Playlists', ['playlist:Followers']], ['Following', ['artist:Band', 'user:Me']]]]);
const ar = S.artist(S.split('#x\n' + t('Artist pick') + g('Z') + t('Posted By Z') + h('New one', 'album/n1') + g('Music videos') + h('Show all', 'artist/z/related-videos') + g('Clip') + h('Y', 'artist/y')
  + g('Discovered on') + h('Show all', 'artist/z/discovered-on') + g('L') + h('L', 'playlist/p1') + g('Fans also like') + h('Show all', 'artist/z/related') + g('W') + h('W', 'artist/w') + h('Z', 'artist/z')).x, 'z');
assert.deepEqual([ar.pick.uri, ar.secs.map(x => [x.title, x.items.map(y => y.uri)])], ['spotify:album:n1', [['Fans also like', ['spotify:artist:w']], ['Discovered on', ['spotify:playlist:p1']]]]);
// their top songs: "Duration" is a column label, not a heading, and the artists in the rows aren't a shelf
const row = (n, id) => h(n, 'track/' + id) + h('Moby', 'artist/m') + h('Play', 'album/p'), tt = x => S.profile(S.split('#u\n' + g('Bo') + t('Profile') + x + g('Duration') + row('Porcelain', 's1') + row('Natural Blues', 's2') + g('Following') + h('Show all', 'user/bo/following') + g('Moby') + h('Moby', 'artist/m')).u).secs.map(x => [x.title, !!x.songs, x.items.map(y => y.kind + ':' + y.name)]);
const want = [['Top tracks this month', true, ['track:Porcelain', 'track:Natural Blues']], ['Following', false, ['artist:Moby']]];
assert.deepEqual(tt(g('Top tracks this month') + h('Show all', 'user/bo/top/tracks') + t('Title')), want); assert.deepEqual(tt(t('Top tracks this month') + t('Title')), want);
assert.deepEqual(tt(g('Recently played artists') + h('Show all', 'x') + g('Seal') + h('Seal', 'artist/s') + t('Title')), [['Recently played artists', false, ['artist:Seal']], ...want]);
const al = S.webAlbum({ uri: 'spotify:album:a1', type: 'EP', name: 'E', image_url: 'https://i.scdn.co/image/ab67616d00004851ff', contributors: [{ name: 'Moby', uri: 'spotify:artist:m' }], metadata: [{ field: 'release_date', value: '1982-5-10' }] });
assert.deepEqual([al.id, al.release_date, al.album_type, al.total_tracks, al.artists[0].id, al.images[0].url], ['a1', '1982-05-10', 'single', 4, 'm', 'https://i.scdn.co/image/ab67616d0000b273ff']);
assert.deepEqual(S.popular([{ name: 'low', plays: 1 }, { name: 'hit', plays: 9 }, { name: 'hit again', plays: 9 }, { name: 'new', plays: 0 }]).map(x => x.name), ['hit', 'low', 'new']);
// the full lists behind "Show all" fill the short shelves; a page that didn't open leaves its shelf as it was
const got = S.split('#spotify:user:bo\n' + g('Bo') + t('Profile') + g('Public Playlists') + h('Show all', 'user/bo/playlists') + g('One') + h('One', 'playlist/p1') + g('Following') + h('Show all', 'user/bo/following') + g('Band') + h('Band', 'artist/a1')
  + '#more\n#spotify:user:bo:playlists\n' + g('Public Playlists') + h('One', 'playlist/p1') + h('Two', 'playlist/p2') + h('Bo', 'user/bo') + h('Three', 'playlist/p3'));
assert.deepEqual(S.fill(S.profile(got['spotify:user:bo']), got, 'spotify:user:bo').secs.map(x => x.items.map(y => y.name)), [['One', 'Two', 'Three'], ['Band']]);
assert.deepEqual(S.allSongs([{ name: 'A', plays: 5, uri: 1 }, { name: 'A - Remastered', plays: 5, uri: 2 }, { name: 'B', plays: 5, uri: 3 }, { name: 'C', plays: 0, uri: 4 }, { name: 'D', plays: 0, uri: 5 }]).map(x => x.name), ['A', 'B', 'C', 'D']);
assert.deepEqual(S.split('closed\n'), {});
assert.deepEqual(S.heard('1\t2890\t1 Play A by X A 2,890 listens\n3\t7\t3 Play C by X C 7 listens\n', [{ uri: 'a', name: 'A' }, { uri: 'c', name: 'C' }]), { a: 2890, c: 7 });   // the page has a song the tool left out
S.pictures([a[0]], async (...x) => JSON.stringify({ entities: [{ uri: x[1], image_url: 'https://i.scdn.co/image/ab67757000003b82ff' }] })).then(() => { assert.equal(a[0].art, 'https://i.scdn.co/image/ab6775700000ee85ff'); console.log('sp-social ok'); });
