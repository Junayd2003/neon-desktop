# Helper for main.js (polling is far lighter than a global input hook):
#   "FG <pid> <class>" when the foreground window changes (is the desktop in front?)
#   "KEY 1" / "KEY 0" when Right Alt (push-to-talk) goes down / up
#   "GAME <key>" once per app run, when a known app comes to the front (games: once their window fills the screen)
Add-Type @"
using System; using System.Runtime.InteropServices; using System.Text;
public class FG {
  public struct RECT { public int L, T, R, B; }
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern int GetSystemMetrics(int i);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool IsZoomed(IntPtr h);
  [DllImport("user32.dll")] public static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);
  [DllImport("user32.dll")] public static extern short GetAsyncKeyState(int vk);
}
"@
$last = ''; $lastFull = ''; $key = $false; $i = 0; $namePid = -1; $name = ''; $greeted = @{}
# process name -> cameo key (main.js has the lines). Games wait for their full-screen window; the rest greet on first focus
$apps = @{ 'Cyberpunk2077' = 'cyberpunk'; 'DevilMayCry5' = 'dmc5'; 'Discord' = 'discord'; 'steamwebhelper' = 'steam'; 'FL64' = 'fl'; 'FL64 (scaled)' = 'fl' }
$games = 'cyberpunk', 'dmc5'
while ($true) {
  $down = ([FG]::GetAsyncKeyState(0xA5) -band 0x8000) -ne 0          # VK_RMENU = Right Alt / AltGr
  if ($down -ne $key) { $key = $down; [Console]::Out.WriteLine("KEY " + [int]$down); [Console]::Out.Flush() }
  if ($i++ % 5 -eq 0) {
    $h = [FG]::GetForegroundWindow(); $sb = New-Object Text.StringBuilder 256; [void][FG]::GetClassName($h, $sb, 256)
    $p = 0; [void][FG]::GetWindowThreadProcessId($h, [ref]$p); $s = "FG $p $sb"
    $r = New-Object FG+RECT; [void][FG]::GetWindowRect($h, [ref]$r)   # full screen + not the desktop = game mode in main.js
    $full = [int](($r.R - $r.L) -ge [FG]::GetSystemMetrics(0) -and ($r.B - $r.T) -ge [FG]::GetSystemMetrics(1) -and -not [FG]::IsZoomed($h) -and "$sb" -notmatch '^(Progman|WorkerW)$')
    $f = "FULL $p $full"; if ($f -ne $lastFull) { $lastFull = $f; [Console]::Out.WriteLine($f); [Console]::Out.Flush() }
    if ($s -ne $last) { $last = $s; [Console]::Out.WriteLine($s); [Console]::Out.Flush() }
    if ($p -ne $namePid) {                                     # looked up only when the window changes
      $namePid = $p; $name = (Get-Process -Id $p -ErrorAction SilentlyContinue).ProcessName
      foreach ($k in @($greeted.Keys)) { if (-not (Get-Process -Name $greeted[$k] -ErrorAction SilentlyContinue)) { $greeted.Remove($k) } }   # app closed: greet again next launch
    }
    $k = if ($name) { $apps[$name] }                            # no name (protected process): indexing with $null errors every tick
    if ($k -and -not $greeted[$k]) {                           # launchers (REDprelauncher etc.) never match
      $ok = $true
      if ($games -contains $k) { $r = New-Object FG+RECT; [void][FG]::GetWindowRect($h, [ref]$r); $ok = ($r.R - $r.L) -ge [FG]::GetSystemMetrics(0) -and ($r.B - $r.T) -ge [FG]::GetSystemMetrics(1) }
      if ($ok) { $greeted[$k] = $name; [Console]::Out.WriteLine("GAME $k"); [Console]::Out.Flush() }
    }
  }
  Start-Sleep -Milliseconds 50
}
