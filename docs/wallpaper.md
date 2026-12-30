# Wallpaper

`wallpaper/index.html` is a single-file **web wallpaper** for
[Wallpaper Engine](https://store.steampowered.com/app/431960/). It's one `<canvas>` plus about 150
lines of JavaScript, with no libraries. It also opens in any browser, where the EQ runs on simulated
bars instead of live audio.

## What's on screen

![The wallpaper with music playing](media/wallpaper.webp)

Back to front:

1. **Sky:** a navy radial gradient.
2. **Perspective grid:** the lower ~38%, blue lines scrolling toward you, with a cyan horizon line.
   (I tried red; blue fit the palette better.)
3. **ASCII fragments:** 10 faint cyan strings drifting **sideways** in the sky, clipped above the
   horizon and drawn *behind* the EQ:
   - about 3 in 10 are **easter eggs**: Cyberpunk 2077 references disguised as code, never full words
     with one swapped character and a bit of code syntax each
     (`ara$aka.01`, `wake_up//s4murai`, `net:watch_03`, `black_w4ll::`, `rel1c_v1.2`), Breach Protocol codes `1C 55 BD` / `E9 7A FF`), famous
     constants (`0xDEADBEEF`, `0x5F3759DF`, the Quake fast inverse square root), the Konami code, `e^iπ+1=0`,
     `ζ(2)=π²/6`, `c=299792458`, and more;
   - every 6–20 s a fragment **freezes** for 0.25–0.7 s while its characters scramble and it flickers
     red, blue and grey with a split offset.
4. **Signature:** `//quanmadethis_`, slightly brighter, with a blinking cursor. It bounces off the
   screen's sides and top and off the horizon, in any direction, a little faster than the other
   fragments.
5. **EQ:** 64 cyan bars on the horizon, red peak caps, a faint reflection in the grid.
   - When a bar hits **max**, that bar alone glitches for 0.15–0.3 s: a red/blue ghost split, two
     torn slices, the bar brightening, and a thicker white/red cap with a faint echo line.
     A 0.7 s cooldown per bar stops loud music from glitching all the time.
6. **Dust:** 50 dots drifting up, a few in red. About 15% of them get pushed upward on **bass hits**,
   with momentum: a fast attack, then a glide back over about 0.5 s instead of stopping dead.
7. **Whole-screen glitch:** every 5–12 s, shifted slices, a red/cyan split line, and static.
8. **CRT layer:** scanlines and vignette in CSS (`body::after`), so they cost nothing per frame.

## The character

A pixel-art guy in a red jacket and headphones (`walkman.js`) appears once music has played for a few seconds and
leaves after a quiet spell. He teleports between spots with a red/cyan glitch, on every whole-screen glitch or when
you click him, nods on bass hits, and sends music notes up. With the [companion](companion.md) running he also talks,
and reacts to the chat; he stays put while you're chatting with him.

<p>
  <img src="wallpaper/lean.png" width="250" alt="Leaning on the EQ">
  <img src="wallpaper/couch.png" width="250" alt="At his desk, music notes rising">
  <img src="wallpaper/phone.png" width="250" alt="On his phone">
  <img src="wallpaper/lay.png" width="250" alt="Lying back">
</p>

Preview any pose in a browser: `index.html?demo&pose=couch&at=8` (`lean`, `couch`, `phone`, `lay`, `sleep`).

## Audio: an EQ that ignores calls

Wallpaper Engine hears your whole system mix and can't tell apps apart. To stop voice calls from moving
the EQ, `musicLike()` classifies each audio frame instead:

- **Stereo width:** call apps send mono voice, so left equals right. Music and games are nearly always stereo.
- **Bass share:** voice calls carry almost nothing below roughly 120 Hz; music nearly always does.

If neither cue is present, a `gate` value closes over about 1 s (it opens again in about 0.1 s) and every bar
is multiplied by it. Podcasts and talking-head videos are muted too, which keeps the EQ mostly
music-only.

**A media player playing overrides the guess.** When Spotify, a browser video or any other media session reports
*playing* (Wallpaper Engine's media integration), the gate stays open whatever the cues say. Some songs are
centred and thin on bass in places (Radiohead's *Idioteque*: mono-ish vocal over a centred drum machine) and the
cues alone would mistake them for a call. The trade-off: a call during playback moves the EQ too.

```js
function musicLike(a){ ... return tot>.05 && (side/tot > .06 || bass/tot > .12); }
```

### Auto-gain

Without it a quiet source (Spotify's loudness normalisation, a low app volume) draws short bars while a
loud one fills the EQ. `env` follows the loudest bin, rising in about 1 s and falling over about 5 s. Every bar is scaled so the song's peaks are drawn at
`eqTarget(env)`, worked out in decibels like a volume slider: through the quiet half (−40 to −28 dB) the peaks climb
fast from 24% to 62% of the EQ height, above that they only creep from 62% to 84%, so a loud song never fills it. Within a song the bars keep their real
proportions. `softTop` then bends any bar above .8 toward the top without reaching it (a 3× spike draws at .97), so
the EQ never becomes a solid block; the clip glitch fires at `.95`. The lift is capped at 20×; between songs the music gate closes, so
silence and hiss aren't blown up.

### Switching output devices

Wallpaper Engine keeps listening to whatever output was the Windows default when it started, so the EQ
goes flat after you switch to another device. `watch-audio-device.ps1` checks the default output every
2 s and restarts Wallpaper Engine when it changes. `install-audio-watch.ps1` adds it to the Startup folder
(run hidden through `conhost --headless`) and starts it now:

```
powershell -NoProfile -ExecutionPolicy Bypass -File wallpaper\install-audio-watch.ps1
```

Undo: delete `NeonAudioWatch.lnk` from the Startup folder.

If one app still doesn't move the EQ, check Settings > System > Sound > Volume mixer: an app pinned
to a specific device (instead of "Default") plays somewhere Wallpaper Engine isn't listening.

Wallpaper Engine sends 128 values, 0–63 left and 64–127 right. `wallpaperRegisterAudioListener` is
its API; `livelyAudioListener` is kept for Lively Wallpaper too.

## Tuning knobs

| Where | Value | Effect |
|---|---|---|
| `PLAT=.7`, `DB=55` | `.7`, `55` | how tall loud songs' peaks are drawn (×1.2 on screen), and how many dB below full still move the EQ (raise it to lift quiet songs more) |
| `softTop` | `.8`, `.17` | where bars start bending under the ceiling, and how much room is left above it |
| `musicLike` | `.06`, `.12` | stereo-width and bass-share thresholds; raise them if calls leak through |
| `kick=Math.max(0,bass-.55)*6` | `.55`, `6` | bass threshold and push strength for the dust |
| `d.b+=(kick-d.b)*(kick>d.b?.35:.05)` | `.35`, `.05` | dust momentum attack and release; lower `.05` for a longer glide |
| `dust=Array.from({length:50}` | `50` | dust count; `react:Math.random()<.15` sets the reacting share |
| `bits=Array.from({length:10}` | `10` | ASCII fragment count |
| `Math.random()<.3?EGG` | `.3` | share of fragments that are easter eggs |
| `v>=.995` | | what counts as a "max" bar |

## Wallpaper Engine or frame-rust

It runs in either. I use Wallpaper Engine because it looks better; [frame-rust](https://github.com/aliumutidiz/frame-rust) is free and lighter. With this wallpaper at 1080p and
15 fps on my PC (private memory, all processes):

| | Memory | CPU (one core) |
|---|---|---|
| Wallpaper Engine + audio-device watcher | ~380 MB | ~14% |
| frame-rust | ~180-230 MB | ~8-14% |

It is still a web page in a browser engine (WebView2), so don't expect the tiny numbers its native scenes get. It follows
output-device changes itself, so the watcher below isn't needed. Unzip the portable build into
`%USERPROFILE%\Tools\frame-rust` and run `deploy.ps1`; it is used when Wallpaper Engine isn't installed. Its page address is
`https://frame.localhost`, which the companion's bridge allows.

## Install / update

```powershell
wallpaper\deploy.ps1
```

It copies `index.html` and `project.json` into
`steamapps\common\wallpaper_engine\projects\myprojects\neon_glitch\` and runs
`wallpaper64.exe -control openWallpaper -file <project.json>`. Wallpaper Engine doesn't always notice
edited files, so this forces a reload.

The first time, choose it in Wallpaper Engine under *Installed > My Wallpapers*.

`project.json` has to be saved **without a BOM**, and the folder needs the preview image it names
(`preview.gif`). Without them Wallpaper Engine crashed on load.

## Making it yours

- **Colours:** constants at the top (`CYAN`, `RED`, `BLUE`) and the gradient stops in `frame()`.
- **Fragments:** edit the `FR` (generic) and `EGG` (easter egg) arrays. Keep them to one line each;
  multi-line ASCII drawings looked cluttered at this size, so I removed them.
- **Signature:** change `'//quanmadethis'` in `bit()`.

## Gotcha

If you generate or patch this file with a script, watch your **backslashes and `\n`**. A tool in the
chain halved `\\` and turned `'\n'` into a real line break, which breaks the JavaScript and gives a
blank wallpaper. The file now builds both from character codes (`BS`, `NL`). Before deploying, run:

```powershell
node --check (extract the <script> block)   # or open index.html in a browser and check the console
```

## Walkman character (`walkman.js`)

A 16-bit chibi version of the channel host who shows up while music plays.

- He glitches in after about 5 s of music, leaning on the EQ's left edge with his feet on the horizon line. He glitches out after 4 s of silence.
- Only his head nods to the beat (bass onsets, with a steady fallback pulse). Music notes rise from his head.
- On every full-screen glitch, or when you click him, he glitches and teleports to another pose:
  - lean on the EQ
  - stand holding a headphone
  - sip a soda
  - gaming on a neon couch in front of a small glowing TV
  - lying on his back throwing a ball up and catching it
- Away from the EQ he stays between the horizon and halfway down the floor. Seated and lying poses face the EQ.
- The sprites are pixel grids written out as text in the code (`HEAD`, `TORSO`, `LEGS_STAND`, `SEAT`, `LAY`). Arms, the couch and the TV are drawn in code. The head is traced from an Ichigo pixel sprite, with the hair recoloured black.
- Scale is `max(2, round(H / 450))` art pixels per pixel.
- Clicking needs mouse input enabled for the wallpaper in Wallpaper Engine.
- To test without audio, open `index.html?demo&at=N&pose=lean|stand|soda|couch|lay`. `at` fast-forwards N seconds, because headless screenshots only render a few frames. Add `&glitch` to force the glitch look.

**Album cover**: the companion's visualiser menu has an "Album cover" switch (off by default). It shows the playing album's cover, see-through behind the EQ. The picture comes from Wallpaper Engine's media info, so videos without an album show nothing.

**Lyrics**: the companion's visualiser menu has a "Lyrics" list with two styles (off by default). In *Road*, each line appears under the EQ as it's sung, in time with Spotify, moves toward you along the grid at a steady speed, and goes out of focus once it's over. They come from [LRCLIB](https://lrclib.net), which is sent the song's title, artist, album and length. Songs without timed lyrics there show nothing.
