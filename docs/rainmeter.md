# HUD (Rainmeter)

`rainmeter/NeonHUD.ini` is a small top-right panel: the clock, the date, and CPU, RAM and GPU bars with network up/down
speeds, straight on the wallpaper with no background.

## Install

1. Install [Rainmeter](https://www.rainmeter.net).
2. Copy `NeonHUD.ini` to `Documents\Rainmeter\Skins\NeonHUD\`.
3. Rainmeter > Manage > Refresh all > NeonHUD > Load, and set its position to
   *Stay on desktop*. The skin makes itself fixed and click-through; to move it, take `OnRefreshAction` out for a moment.

## Notes

- **Colours** are in `[Variables]`: `Cyan`, `Red`, `Text`, `Dim`. The panel has no fill; the text has
  a shadow so it stays readable on any wallpaper.
- **CPU turns red** above 80% (`IfAboveAction` on `mCPU`): the one place red means something.
- **GPU is off by default** (the bar sits at 0). The built-in `UsageMonitor` plugin crashes Rainmeter on
  some Nvidia drivers, which kills the whole HUD. To turn it on, swap the `[mGPU]` Calc block for the
  commented-out `UsageMonitor` one under it (*GPU Engine / Utilization Percentage*, copy and video engines
  blacklisted so it reports 3D load) and refresh. If Rainmeter then crashes on load, swap it back.
- Shapes in a `Shape` meter **must be numbered without gaps** (`Shape`, `Shape2`, `Shape3`...).
  Rainmeter stops reading at the first gap. Deleting `Shape2` silently drops `Shape3` and every
  shape after it.
- I removed the cyan corner brackets I first had; plain edges look cleaner next to the borderless windows.

## Switch it on and off

The companion's visualiser menu has a *PC stats* switch when Rainmeter and this skin are installed.

## Undo

Unload the skin in Rainmeter.
