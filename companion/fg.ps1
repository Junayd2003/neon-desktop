# Helper for main.js (polling is far lighter than a global input hook):
#   "FG <pid> <class>" when the foreground window changes (is the desktop in front?)
#   "KEY 1" / "KEY 0" when Right Alt (push-to-talk) goes down / up
Add-Type @"
using System; using System.Runtime.InteropServices; using System.Text;
public class FG {
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);
  [DllImport("user32.dll")] public static extern short GetAsyncKeyState(int vk);
}
"@
$last = ''; $key = $false; $i = 0
while ($true) {
  $down = ([FG]::GetAsyncKeyState(0xA5) -band 0x8000) -ne 0          # VK_RMENU = Right Alt / AltGr
  if ($down -ne $key) { $key = $down; [Console]::Out.WriteLine("KEY " + [int]$down); [Console]::Out.Flush() }
  if ($i++ % 5 -eq 0) {
    $h = [FG]::GetForegroundWindow(); $sb = New-Object Text.StringBuilder 256; [void][FG]::GetClassName($h, $sb, 256)
    $p = 0; [void][FG]::GetWindowThreadProcessId($h, [ref]$p); $s = "FG $p $sb"
    if ($s -ne $last) { $last = $s; [Console]::Out.WriteLine($s); [Console]::Out.Flush() }
  }
  Start-Sleep -Milliseconds 50
}
