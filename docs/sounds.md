# Sounds

A system sound scheme, **Neon Glitch**: 19 short digital sounds made as one family (the same voice, key and
room), each **level-matched to the Windows 11 sound it replaces**.

## Install

```powershell
sounds\apply-scheme.ps1                 # register and switch to it (per user, no admin)
sounds\apply-scheme.ps1 -RegisterOnly   # just add it to Control Panel > Sound > Sound Scheme
```

## Mapping

| Event | Sound |
|---|---|
| Default beep (also the **volume slider**) | deep soft-glitch tone, synthesised by `glitch_beep.py` (see below) |
| Asterisk, Exclamation | soft pluck, three-pulse warning |
| Critical Stop | two low notes falling: a muted "no" |
| Notification / Reminder | two-note chime / gentle rising chime |
| Mail (and fax) | one clear ringing note |
| Instant message / SMS / Nudge | short struck bell / three-note motif / small chime (all different from mail) |
| Device connect / disconnect | crisp switch click on / duller click off, with no melody so they don't sound happy or sad |
| Device fail, UAC | short crushed glitch, quick glitch chirp |
| Battery low / critical | two quick falling notes / a timer alarm |
| Logon / Unlock | short rising startup / quick confirm |
| Proximity (nearby device) | soft pop |

Looping alarms and ringtones (`Notification.Looping.*`) and the old speech-recognition sounds keep
the Windows files. The script copies those into the scheme so picking it doesn't silence them.

## Levels

I measured the stock Windows 11 files with ffmpeg's `ebur128`. Most sit around **−21 LUFS**; the
hardware sounds are quieter, down to **−28 LUFS**. My first version was 4–8 dB louder than that, which is a
big part of why it felt "obnoxious". `sounds/mix.py`:

1. **band-limits** each sound: high-pass 90 Hz (no rumble), low-pass 10 kHz (no fizz);
2. sets the level to the matching Windows target (with peaks capped at −3 dBFS);
3. adds a 40 ms fade-out so nothing ends in a click.

Short sounds are padded to 1.3 s before measuring, because EBU R128 integrates over 400 ms blocks
and would otherwise misread sub-400 ms sounds.

```powershell
python sounds\mix.py   # raw\*.wav -> wav\*.wav, prints LUFS vs target for each
```

The raw sounds were generated with the earshot sound tool (`make_set`, theme `digital`).
Any source works: put WAVs named like the ones in `wav/` into `raw/` and run the mix.

### The volume slider sound

Windows plays **Default Beep** every time you move the volume slider, so it repeats a lot and must
never be harsh. `sounds/glitch_beep.py` synthesises it from scratch with numpy:

- **Tone:** a deep FM bell at G3 (196 Hz) with a sub octave; the bright "ping" part fades within about 50 ms.
- **Glitch:** two tiny 45 ms re-triggers at 55 and 85 ms, bit-crushed (6-bit, sample-hold x6) and
  then low-passed at 2.2 kHz, so they flutter rather than buzz. This is the same idea as cyberpunk
  game interface sounds: the digital texture is there, but filtered warm.
- **Space:** a synthetic dark reverb (1.3 s noise tail low-passed at 1.8 kHz, 12 ms pre-delay, 38% wet).

Its spectral centroid is about 300 Hz, against about 690 Hz for the earlier pluck. Lower means
warmer, which is why it doesn't tire the ear. Change the pitch, stutter timing or reverb in the
`build(...)` calls at the bottom.

```powershell
python sounds\glitch_beep.py   # writes vol_test\vol_g1.wav / vol_g2.wav; level them to -23 LUFS
```

If Windows keeps playing the old sound: the old WAV is locked by a process that has it loaded, so
rename it aside instead of overwriting it, and restart `ShellHost.exe` (the quick settings panel), which
holds the sound in memory.

## Requirements for Windows sound files

Windows plays **PCM WAV** only (16-bit is safest). No MP3, no float WAV.

## Undo

Control Panel > Sound > Sounds > Sound Scheme: *Windows Default*.
