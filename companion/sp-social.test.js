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
assert.deepEqual(S.split('closed\n'), {});
S.pictures([a[0]], async (...x) => JSON.stringify({ entities: [{ uri: x[1], image_url: 'https://i.scdn.co/image/ab67757000003b82ff' }] })).then(() => { assert.equal(a[0].art, 'https://i.scdn.co/image/ab6775700000ee85ff'); console.log('sp-social ok'); });
