# Cursors

`cursors/make_cursors.py` draws a full cursor set with Pillow and installs it as the **Neon Glitch**
scheme. No downloads are involved: every shape is a polygon or arc in the script.

```powershell
pip install pillow
python cursors\make_cursors.py --selftest   # builds the .cur files and checks their headers
python cursors\make_cursors.py --apply      # builds them and switches Windows to them
```

## How it's drawn

- **Design canvas:** 256 px, downsampled with Lanczos to 32/48/64 px. All three sizes go in one
  `.cur` as PNG frames, so Windows picks the right one for your DPI.
- **Layers:** a dark halo (so the cursor shows on white pages), a navy fill, a cyan outline, a white
  glint, and a small red square as an accent.
- **The `glitch()` pass:** what makes it match the terminal banner. Each cursor gets:
  - a hot-red copy of its silhouette, offset down and to the right (the same red "shadow" as the
    ASCII art);
  - one horizontal "tear" band shifted sideways.

  The red "No" cursor gets a cyan shadow instead, because red on red turns to mud.
- **Size:** `k = .6` scales the artwork inside the cell to about stock Windows size. It shrinks
  around the hotspot, so the click point stays put. Full size looked too big.

## Cursors covered

Arrow, Hand (link), IBeam (text), Crosshair, Wait, AppStarting, No, SizeAll and the four resize
arrows. Edit `SET` at the bottom to add more.

## How it's applied

The script writes each file path to `HKCU\Control Panel\Cursors`, names the scheme, then calls
`SystemParametersInfo(SPI_SETCURSORS)` so the change shows immediately, with no sign-out.

## Undo

Settings > Accessibility > Mouse pointer, or Control Panel > Mouse > Pointers > Scheme: *Windows Default*.
