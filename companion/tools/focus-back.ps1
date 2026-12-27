# Gives the keyboard back to the app or game you were in when the chat closes. main.js starts it when the chat gets the keyboard, so it's
# ready by the time you press Esc. stdin: "<window handle> <1 if it was a full-screen game>"; answers True / False. Ends when stdin closes.
# Windows refuses SetForegroundWindow from a background program and flashes the app's taskbar button instead, which brings up an auto-hidden
# taskbar. The program that made the last input may, so it first sends an empty mouse event: no movement, no click. (Joining the chat's
# input queue with AttachThreadInput isn't enough: live test 2026-12-27, it worked once and then was refused.)
$w = Add-Type -PassThru -TypeDefinition @'
using System; using System.Runtime.InteropServices; using System.Text; using System.Threading;
public static class NeonFocus {
  delegate bool Each(IntPtr h, IntPtr l);
  [StructLayout(LayoutKind.Sequential)] struct FLASH { public uint size; public IntPtr h; public uint flags, count, time; }
  [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] static extern IntPtr GetShellWindow();
  [StructLayout(LayoutKind.Sequential)] struct INPUT { public uint type, pad; public int dx, dy; public uint data, flags, time, pad2; public IntPtr extra; }   // 64-bit layout; type 0 = mouse
  [DllImport("user32.dll")] static extern uint SendInput(uint n, INPUT[] i, int size);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] static extern bool ShowWindowAsync(IntPtr h, int n);
  [DllImport("user32.dll")] static extern bool EnumWindows(Each f, IntPtr l);
  [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr h, int i);
  [DllImport("user32.dll")] static extern int GetWindowTextLength(IntPtr h);
  [DllImport("user32.dll")] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern bool FlashWindowEx(ref FLASH f);
  [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr h, int a, out int v, int n);
  static uint Pid(IntPtr h) { uint p; GetWindowThreadProcessId(h, out p); return p; }
  // the top ordinary app window that isn't the chat's; none = the desktop. Never the taskbar
  public static IntPtr Next(uint chat) {
    IntPtr hit = IntPtr.Zero;
    EnumWindows((h, l) => {
      int cloaked; var c = new StringBuilder(64); GetClassName(h, c, 64); string n = c.ToString();
      if (!IsWindowVisible(h) || IsIconic(h) || Pid(h) == chat || GetWindowTextLength(h) == 0 || (GetWindowLong(h, -20) & 0x08000080) != 0 || h == GetShellWindow() || n == "WorkerW" || n.StartsWith("Shell_")) return true;
      if (DwmGetWindowAttribute(h, 14, out cloaked, 4) == 0 && cloaked != 0) return true;   // on another virtual desktop, or a suspended Store app
      hit = h; return false; }, IntPtr.Zero);
    return hit != IntPtr.Zero ? hit : GetShellWindow();
  }
  public static bool Go(IntPtr h, bool game) {
    if (!IsWindowVisible(h) || IsIconic(h) && !game) h = Next(Pid(GetForegroundWindow()));   // closed or minimised since
    else if (IsIconic(h)) ShowWindowAsync(h, 9);           // exclusive full screen minimises itself when it loses the keyboard
    uint pid = Pid(h);
    for (int i = 0; i < 12; i++) {
      if (Pid(GetForegroundWindow()) == pid) return true;
      SendInput(1, new INPUT[1], Marshal.SizeOf(typeof(INPUT))); SetForegroundWindow(h);
      if (Pid(GetForegroundWindow()) == pid) return true;
      Thread.Sleep(25);
    }
    var s = new FLASH { h = h }; s.size = (uint)Marshal.SizeOf(s); FlashWindowEx(ref s);   // flags 0 = stop flashing, so the taskbar stays away
    return false;
  }
}
'@ | Where-Object Name -eq 'NeonFocus'
while ($null -ne ($l = [Console]::In.ReadLine())) { $a = $l.Split(' '); [Console]::Out.WriteLine($w::Go([IntPtr][long]$a[0], $a[1] -eq '1')) }
