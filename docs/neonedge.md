# NeonEdge

`neonedge/neonedge.py` is a small always-on-top overlay (Python + tkinter, no dependencies). It does two jobs.

## 1. Glitch frame around the focused window

- Faint TV static along the edge of whichever window has focus.
- A short RGB-split glitch when focus changes ("signal acquired") and every 4–9 seconds.
- It hides while a window moves or resizes, then re-acquires, so it never trails behind.
- It skips the desktop, taskbar, Start/search, maximised and fullscreen windows, and apps listed in `DARK`.

The overlay is click-through and never takes focus: it uses the extended styles `WS_EX_LAYERED`,
`TRANSPARENT`, `TOOLWINDOW` and `NOACTIVATE`. One colour (`#010101`) is keyed transparent, so never
draw with it.

## 2. Invisible window borders, everywhere

Windows 11 draws a 1px border around every window. Every 2 seconds NeonEdge sets
`DWMWA_BORDER_COLOR` to `DWMWA_COLOR_NONE` (`0xFFFFFFFE`) on every visible top-level window. Rounded
corners stay.

Why not just use the Invisible Borders Windhawk mod? It works per app, so any app you exclude from it,
or can't inject into, keeps its border. `DwmSetWindowAttribute` works from outside the app, so
NeonEdge covers everything.

Limits: windows **running as administrator** keep their border, because NeonEdge runs unelevated. A new
window can show its border for up to 2 seconds before it's hidden.

## Run

```powershell
python neonedge\neonedge.py --selftest   # checks the helper functions
pythonw neonedge\neonedge.py             # no console window
```

[`startup/startup.ps1`](../startup/startup.ps1) adds a Startup-folder shortcut for it.

## Tweak

| Constant | Meaning |
|---|---|
| `CYAN`, `MAGENTA` | frame colours (`MAGENTA` is the red accent) |
| `M`, `GAP` | overlay margin; how far the frame sits outside the window |
| `DARK` | processes with no overlay, just a black title bar |
| `SKIP_PROCS`, `SKIP_CLASSES` | never framed |

## Undo

Quit `pythonw.exe` (the NeonEdge one) and delete `NeonEdge.lnk` from `shell:startup`. Borders return when each window next redraws.
