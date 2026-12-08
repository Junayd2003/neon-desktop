# Terminal

Three parts: the Windows Terminal colour scheme, a boot banner that decodes your name out of noise,
and a two-line prompt.

## 1. Colour scheme and transparency

Merge [`terminal/windows-terminal-neon.json`](../terminal/windows-terminal-neon.json) into Windows
Terminal's `settings.json` (Settings > Open JSON file). It adds:

- the **Neon Blue** scheme (navy `#06122E` background, cyan cursor, soft blue-white text);
- a **Neon Blue** window theme (translucent tab row, blue active tab);
- defaults: `opacity: 65` with `useAcrylic: true`, Cascadia Code 11, bar cursor.

`opacity` is the main dial. 75 looks solid; 65 lets the wallpaper glow through without hurting
readability. Below about 55, text starts to fight the background.

## 2. Boot banner

`terminal/banner_build.py` generates a PowerShell profile that, in Windows Terminal only:

1. churns random noise (`01$/\|_<>#%:` in dim cyan and red) for about 0.25 s;
2. types the name in left to right behind a white `│` caret, each letter flashing white for 2 frames as it locks;
3. flashes the whole name hot red once;
4. draws the top rail in from the left and the bottom rail in from the right;
5. prints a `SYS::ONLINE` status bar with user, machine, date and time.

The whole sequence is clock-paced to about 1.5 s. Frames are timed with a stopwatch, not with fixed sleeps, so a slow
machine skips frames instead of running long.

The art is the figlet font `big_money-ne`. The `$` characters become the "faces" (random cyan
`0`/`1` bits); every other character is a hot-red "shadow". Odd rows are dimmed to 82% for a
scanline effect, a few bits are corrupted red or white, and one random row each boot becomes a red glitch band.

```powershell
pip install pyfiglet
python terminal\banner_build.py $PROFILE      # overwrites your profile; back it up first
```

To change the text, edit `TEXT = "QUAN'S PORT"` at the top of `banner_build.py`. Short words read
best; `big_money-ne` is wide, so about 12 characters fills a 1080p terminal. Edit the tag
(`QUAN'S PORT // v2.077`) in the same file.

Timing knobs, in the generated `& $show <ms> ...` calls:

| Phase | Frames x ms |
|---|---|
| Noise churn | 7 x 35 |
| Per letter | 4 x 22 (2 churn + 2 flash) |
| Final red flash | 2 x 35 |
| Rails draw-in | 6 x 25 |

The banner only runs when `$env:WT_SESSION` is set, so VS Code terminals and scripts stay clean.

## 3. Prompt

Also written by `banner_build.py`:

```
▚ ~\Tools
›
```

The `▚` is red and the path is cyan. After a failed command, the `›` turns red and shows the exit code (`✕ 3 ›`).

## Gotchas

- The profile **must be saved as UTF-8 with a BOM**, or PowerShell 5.1 garbles `─ ▚ │`.
  The generator does this.
- PowerShell variable names are **case-insensitive**: `$n` and `$N` are the same variable. This
  silently broke the banner once.
- Each cell in the generated art is a fixed-length colour code plus one character, so a row slice is
  just `Substring(cells * N)`. That is what keeps each frame cheap.

## Undo

Restore your profile backup, and set `colorScheme`/`theme` back in `settings.json`.
