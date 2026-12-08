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
| Default beep (also the **volume slider**) | short warm pluck with a soft reverb tail, hand-tuned (see below) |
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

Windows plays **Default Beep** every time you move the volume slider, so it repeats rapidly and
needs to be short and soft. `default_beep.wav` is a soft pluck trimmed to 0.32 s, with an extra-warm
filter (low-pass 3.5 kHz, +3 dB low shelf at 250 Hz, 4 ms fade-in), then an 8-tap echo as a cheap
room reverb (29-293 ms taps, low-passed at 3.2 kHz so the tail stays warm), 0.85 s long, at **-23 LUFS**, a little under the Windows
level. Running `mix.py` again would overwrite it with the generic treatment, so keep a copy.

## Requirements for Windows sound files

Windows plays **PCM WAV** only (16-bit is safest). No MP3, no float WAV.

## Undo

Control Panel > Sound > Sounds > Sound Scheme: *Windows Default*.
