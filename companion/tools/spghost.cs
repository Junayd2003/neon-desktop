// Keeps the Spotify app out of sight while the companion works in it. Until stdin closes, its windows are see-through, can't be clicked, and hand the
// keyboard straight back; then each one is put back as it was (minimised, behind your other windows, or closed to the tray). Usage: spghost.exe [process name] [idle: leave at once if the app is closed or its window is showing]
// stdout: "closed" (no window yet: start the app now, it stays invisible and ends up in the tray), "ready" (its window is awake)
// Awake matters: a minimised or fully covered Spotify doesn't save what is pressed in it, so the invisible window is kept open and on top.
using System; using System.Collections.Generic; using System.Diagnostics; using System.Runtime.InteropServices; using System.Text; using System.Threading;
static class SpGhost {
  delegate bool Each(IntPtr h, IntPtr l);
  [StructLayout(LayoutKind.Sequential)] struct INPUT { public uint type, pad; public int dx, dy; public uint data, flags, time, pad2; public IntPtr extra; }   // 64-bit layout; type 0 = mouse
  [StructLayout(LayoutKind.Sequential)] struct RECT { public int l, t, r, b; }
  [DllImport("user32.dll")] static extern bool EnumWindows(Each f, IntPtr l);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll")] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern int GetWindowTextLength(IntPtr h);
  [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr h, uint cmd);
  [DllImport("user32.dll")] static extern bool IsWindow(IntPtr h);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr h, int i);
  [DllImport("user32.dll")] static extern int SetWindowLong(IntPtr h, int i, int v);
  [DllImport("user32.dll")] static extern bool SetLayeredWindowAttributes(IntPtr h, uint key, byte alpha, uint flags);
  [DllImport("user32.dll")] static extern bool ShowWindowAsync(IntPtr h, int n);
  [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int w, int t, uint flags);
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] static extern uint SendInput(uint n, INPUT[] i, int size);
  [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr h, int a, out int v, int n);
  [DllImport("winmm.dll")] static extern uint timeBeginPeriod(uint ms);
  const int EX = -20, LAYERED = 0x80000, THROUGH = 0x20, TOOL = 0x80, TOP = 8, GHOST = LAYERED | THROUGH; const uint STAY = 0x4013;   // no size, no move, no activate, async
  class Was { public int ex; public bool hidden, down, away; public IntPtr above; public Stopwatch seen = Stopwatch.StartNew(); }
  static Dictionary<IntPtr, Was> held = new Dictionary<IntPtr, Was>(); static HashSet<uint> pids = new HashSet<uint>();
  static uint Pid(IntPtr h) { uint p; GetWindowThreadProcessId(h, out p); return p; }
  static bool Until(int ms, Func<bool> f) { var w = Stopwatch.StartNew(); while (!f()) { if (w.ElapsedMilliseconds > ms) return false; Thread.Sleep(5); } return true; }

  static void Take(IntPtr h, bool boot) {
    int no; int ex = GetWindowLong(h, EX); if ((ex & GHOST) == GHOST) ex &= ~(GHOST | TOP | TOOL);   // left over from a helper that was killed
    var w = new Was { ex = ex, hidden = boot || !IsWindowVisible(h), down = IsIconic(h), above = GetWindow(h, 3) };
    while (w.above != IntPtr.Zero && (!IsWindowVisible(w.above) || (GetWindowLong(w.above, EX) & TOP) != 0)) w.above = GetWindow(w.above, 3);
    w.away = !w.hidden && DwmGetWindowAttribute(h, 14, out no, 4) == 0 && no != 0;   // on another virtual desktop: Windows would switch to it, so it is reopened on this one
    held[h] = w; if (w.away) { ShowWindowAsync(h, 0); Until(500, () => !IsWindowVisible(h)); }
    Veil(h, w);
  }
  static void Veil(IntPtr h, Was w) {
    int want = w.ex | GHOST | (w.hidden || w.away ? TOOL : 0), now = GetWindowLong(h, EX);   // TOOL: no taskbar button for a window that had none
    if ((now & (GHOST | TOOL)) != (want & (GHOST | TOOL))) { SetWindowLong(h, EX, want | (now & TOP)); SetLayeredWindowAttributes(h, 0, 0, 2); }
  }
  static void Back(IntPtr h, Was w) {
    if (!IsWindow(h)) return;
    if (w.hidden || w.away) { ShowWindowAsync(h, 0); Until(500, () => !IsWindowVisible(h)); }
    else if (w.down) { ShowWindowAsync(h, 7); Until(500, () => IsIconic(h)); Thread.Sleep(300); }   // the minimise animation stays invisible too
    SetWindowPos(h, new IntPtr(-2), 0, 0, 0, 0, 0x13); if (w.above != IntPtr.Zero && IsWindow(w.above)) SetWindowPos(h, w.above, 0, 0, 0, 0, 0x13); else if (w.away) SetWindowPos(h, new IntPtr(1), 0, 0, 0, 0, 0x13);
    SetLayeredWindowAttributes(h, 0, 255, 2); SetWindowLong(h, EX, w.ex); SetWindowPos(h, IntPtr.Zero, 0, 0, 0, 0, 0x37);
    if (w.away) ShowWindowAsync(h, w.down ? 7 : 4);
  }
  static void Main(string[] a) {
    string app = a.Length > 0 ? a[0] : "Spotify"; bool end = false, boot = false, ready = false; timeBeginPeriod(1);
    if (a.Length > 1 && a[1] == "idle") { bool runs = false; foreach (var p in Process.GetProcessesByName(app)) { runs = true; if (p.MainWindowHandle != IntPtr.Zero && IsWindowVisible(p.MainWindowHandle) && !IsIconic(p.MainWindowHandle)) return; } if (!runs) return; }
    var rd = new Thread(() => { while (Console.In.ReadLine() != null) { } end = true; }); rd.IsBackground = true; rd.Start();
    IntPtr user = IntPtr.Zero, main = IntPtr.Zero; var clock = Stopwatch.StartNew(); long pidT = -1000, topT = 0; bool first = true;
    try {
      while (!end) {
        if (clock.ElapsedMilliseconds - pidT > (boot && main == IntPtr.Zero ? 15 : 60)) { pidT = clock.ElapsedMilliseconds; pids.Clear(); foreach (var p in Process.GetProcessesByName(app)) { pids.Add((uint)p.Id); p.Dispose(); } }
        EnumWindows((h, l) => { if (!pids.Contains(Pid(h))) return true; Was w; if (held.TryGetValue(h, out w)) { Veil(h, w); return true; }
          var c = new StringBuilder(64); GetClassName(h, c, 64); if (c.ToString().StartsWith("Chrome_WidgetWin_")) Take(h, boot); return true; }, IntPtr.Zero);
        if (main == IntPtr.Zero || !IsWindow(main)) { main = IntPtr.Zero; foreach (var k in held) { RECT r; if (IsWindow(k.Key) && GetWindow(k.Key, 4) == IntPtr.Zero && GetWindowTextLength(k.Key) > 0 && (IsIconic(k.Key) || GetWindowRect(k.Key, out r) && r.r - r.l > 300 && r.b - r.t > 200)) { main = k.Key; break; } } }
        if (first) { first = false; if (main == IntPtr.Zero) { boot = true; Console.Out.WriteLine("closed"); Console.Out.Flush(); } }
        if (main != IntPtr.Zero) {
          var w = held[main]; bool shut = !IsWindowVisible(main) || IsIconic(main);
          if (shut && (!boot || w.seen.ElapsedMilliseconds > 1500)) { ShowWindowAsync(main, 4); Until(500, () => IsWindowVisible(main) && !IsIconic(main)); }   // a starting app opens its own window
          else if (!shut && clock.ElapsedMilliseconds - topT > 100) { topT = clock.ElapsedMilliseconds; SetWindowPos(main, new IntPtr(-1), 0, 0, 0, 0, STAY); }
          if (!ready && !shut && w.seen.ElapsedMilliseconds > 400) { ready = true; Console.Out.WriteLine("ready"); Console.Out.Flush(); }
        }
        IntPtr f = GetForegroundWindow(); if (f != IntPtr.Zero) { if (!pids.Contains(Pid(f))) user = f; else if (user != IntPtr.Zero) { SendInput(1, new INPUT[1], Marshal.SizeOf(typeof(INPUT))); SetForegroundWindow(user); } }   // empty mouse event: see focus-back.ps1
        Thread.Sleep(4);
      }
    } finally { foreach (var k in held) try { Back(k.Key, k.Value); } catch (Exception) { } }
  }
}
