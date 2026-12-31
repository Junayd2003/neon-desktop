// Neon Companion's Alt + cursor helper. Watches the mouse only (plus the state of the left Alt key):
//   Alt + right-click            -> "R" line (the click is swallowed so the app's own menu stays shut)
//   Alt + left-drag (text/area)  -> "S" line once Alt is let go
// stdin: "front <hwnd>" = bring that window forward, "copy" = Ctrl+C now (reports "C"), "paste <hwnd>" = bring that window forward and Ctrl+V (reports "V"),
//   "game 1|0" = game mode: both Alt gestures off, clicks go straight to the game.
// It also reports, for game mode, desktop mode and push-to-talk (polling, no keyboard hook):
//   "FG <pid> <class> <hwnd>" foreground window changed, "FULL <pid> 0|1" it fills the screen, "KEY 1|0" Right Alt down / up, "SKIP 1|0" the keyboard's next / previous track key,
//   "HIM" right-click on him or just beside him, wherever the desktop shows (the click is swallowed; "him <l> <t> <r> <b>" on stdin says where he is, "him" = nowhere),
//   "HAND d|m|u <x> <y>" left button down on him, held (each move, and twice a second), let go, while he floats ("toss <l> <t> <r> <b> <his own window, 0 = none>" on stdin says where, "toss" = not now; the clicks are swallowed, so no icon or selection box gets them),
//   "WHEEL <120 a notch, + = up>" scrolled over the desktop (the 3D wallpapers' zoom),
//   "DESK <x> <y> <hwnd>" Ctrl+left-click on the desktop (the wallpaper's cover),
//   "GAME <key>" once per app run when a known app comes to the front (games: once their window fills the screen)
// Exits when the companion closes its stdin. Build: csc /target:winexe /r:UIAutomationClient.dll /r:UIAutomationTypes.dll /r:WindowsBase.dll althook.cs
using System; using System.Collections.Generic; using System.Diagnostics; using System.Runtime.InteropServices; using System.Text; using System.Threading;
using System.Windows.Automation; using System.Windows.Forms;
static class AltHook {
  [DllImport("user32.dll")] static extern IntPtr SetWindowsHookEx(int id, LL fn, IntPtr mod, uint tid);
  [DllImport("user32.dll")] static extern IntPtr CallNextHookEx(IntPtr h, int n, IntPtr w, IntPtr l);
  [DllImport("user32.dll")] static extern short GetAsyncKeyState(int vk);
  [DllImport("user32.dll")] static extern void keybd_event(byte vk, byte sc, uint f, UIntPtr x);
  [DllImport("user32.dll")] static extern IntPtr WindowFromPoint(POINT p);
  [DllImport("user32.dll")] static extern IntPtr GetAncestor(IntPtr h, uint f);
  [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
  [DllImport("kernel32.dll")] static extern IntPtr GetModuleHandle(string n);
  [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] static extern int GetSystemMetrics(int i);
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] static extern bool IsZoomed(IntPtr h);
  [DllImport("user32.dll")] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [StructLayout(LayoutKind.Sequential)] struct RECT { public int L, T, R, B; }
  delegate IntPtr LL(int n, IntPtr w, IntPtr l);
  [StructLayout(LayoutKind.Sequential)] struct POINT { public int x, y; }
  [StructLayout(LayoutKind.Sequential)] struct MS { public POINT pt; public uint data, flags, time; public IntPtr extra; }
  static LL keep; static bool eatUp, drag; static volatile bool game; static POINT down;
  static volatile int[] him; static int himT; static bool eatHim;          // his place in physical pixels, and when it was last said
  static bool OnHim(POINT p) { var b = him; return b != null && unchecked(Environment.TickCount - himT) < 5000 && p.x >= b[0] && p.y >= b[1] && p.x <= b[2] && p.y <= b[3]; }
  static void SetHim(string s) { var v = s.Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries); var b = new int[4]; bool ok = v.Length == 4; for (int i = 0; ok && i < 4; i++) ok = int.TryParse(v[i], out b[i]); himT = Environment.TickCount; him = ok ? b : null; }
  static volatile int[] toss; static int tossT; static volatile int gripN; static volatile bool grip; static POINT gripAt; static readonly object gripLock = new object(); static readonly AutoResetEvent gripGo = new AutoResetEvent(false);
  static void SetToss(string s) { var v = s.Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries); var b = new int[5]; bool ok = v.Length == 5; for (int i = 0; ok && i < 5; i++) ok = int.TryParse(v[i], out b[i]); tossT = Environment.TickCount; toss = ok ? b : null; }
  static bool OnToss(POINT p) { var b = toss; return b != null && unchecked(Environment.TickCount - tossT) < 5000 && p.x >= b[0] && p.y >= b[1] && p.x <= b[2] && p.y <= b[3]; }
  static bool Mine(POINT p) { var b = toss; return b != null && b[4] != 0 && Top(p).ToInt64() == b[4]; }   // the companion's see-through window turns solid under the mouse, right over him: that's still him
  static void Grip() {   // one thread says it all, so the order is always right
    while (true) { gripGo.WaitOne(); int n; POINT p, q; lock (gripLock) { n = gripN; p = gripAt; } Out("HAND d " + p.x + " " + p.y); int said = Environment.TickCount;
      while (true) { bool on; lock (gripLock) { on = grip && n == gripN; q = gripAt; } if (!on) { Out("HAND u " + q.x + " " + q.y); break; }
        if (q.x != p.x || q.y != p.y || unchecked(Environment.TickCount - said) > 500) { p = q; said = Environment.TickCount; Out("HAND m " + p.x + " " + p.y); } Thread.Sleep(8); } } }
  static bool Desk(POINT p) { var c = new StringBuilder(64); GetClassName(Top(p), c, 64); return c.ToString() == "Progman" || c.ToString() == "WorkerW"; }
  static bool Alt() { return (GetAsyncKeyState(0xA4) & 0x8000) != 0; }   // left Alt only (AltGr stays free for typing)
  static void Mask() { keybd_event(0xE8, 0, 0, UIntPtr.Zero); keybd_event(0xE8, 0, 2, UIntPtr.Zero); }   // so letting go of Alt doesn't open the app's menu bar
  static void Keys(byte k) { keybd_event(0x11, 0, 0, UIntPtr.Zero); keybd_event(k, 0, 0, UIntPtr.Zero); keybd_event(k, 0, 2, UIntPtr.Zero); keybd_event(0x11, 0, 2, UIntPtr.Zero); }
  static IntPtr Top(POINT p) { return GetAncestor(WindowFromPoint(p), 2); }
  static string Clean(string s) { s = (s ?? "").Replace('\t', ' ').Replace('\r', ' ').Replace('\n', ' '); return s.Length > 300 ? s.Substring(0, 300) : s; }
  static string Info(IntPtr h) { var sb = new StringBuilder(256); GetWindowText(h, sb, 256); uint pid; GetWindowThreadProcessId(h, out pid); string proc = "";
    try { proc = Process.GetProcessById((int)pid).ProcessName; } catch { } return Clean(proc) + "\t" + Clean(sb.ToString()); }
  static string Name(POINT p) { try { var e = AutomationElement.FromPoint(new System.Windows.Point(p.x, p.y));
    return Clean(e.Current.ControlType.ProgrammaticName.Replace("ControlType.", "") + ": " + e.Current.Name); } catch { return ""; } }
  static void Out(string s) { lock (Console.Out) { Console.Out.WriteLine(s); Console.Out.Flush(); } }
  static IntPtr Hook(int n, IntPtr w, IntPtr l) {
    if (n >= 0) { var m = (MS)Marshal.PtrToStructure(l, typeof(MS)); int msg = (int)w;
      if ((m.flags & 1) == 0) {                                  // ignore injected clicks
        if (msg == 0x204 && !game && Alt()) { eatUp = true; Mask(); var p = m.pt; var h = Top(p);
          ThreadPool.QueueUserWorkItem(_ => Out("R\t" + p.x + "\t" + p.y + "\t" + h.ToInt64() + "\t" + Info(h) + "\t" + Name(p))); return (IntPtr)1; }
        if (msg == 0x200 && grip) lock (gripLock) gripAt = m.pt;
        if (msg == 0x202 && grip) { lock (gripLock) { gripAt = m.pt; grip = false; } return (IntPtr)1; }
        if (msg == 0x201 && !game && !Alt() && (GetAsyncKeyState(0x11) & 0x8000) == 0 && OnToss(m.pt) && (Desk(m.pt) || Mine(m.pt))) { lock (gripLock) { gripAt = m.pt; gripN++; grip = true; } gripGo.Set(); return (IntPtr)1; }
        if (msg == 0x204 && OnHim(m.pt) && Desk(m.pt)) { eatHim = true; return (IntPtr)1; }
        if (msg == 0x205 && eatHim) { eatHim = false; ThreadPool.QueueUserWorkItem(_ => Out("HIM")); return (IntPtr)1; }   // on letting go, so the click can't land in the chat that opens
        if (msg == 0x205 && eatUp) { eatUp = false; return (IntPtr)1; }
        if (msg == 0x201 && (GetAsyncKeyState(0x11) & 0x8000) != 0) { var p = m.pt; ThreadPool.QueueUserWorkItem(_ => { var h = Top(p); var c = new StringBuilder(64); GetClassName(h, c, 64);
          if (c.ToString() == "Progman" || c.ToString() == "WorkerW") Out("DESK " + p.x + " " + p.y + " " + h.ToInt64()); }); }
        if (msg == 0x20A && !game && (GetAsyncKeyState(0x11) & 0x8000) == 0) { var p = m.pt; int by = (short)(m.data >> 16); ThreadPool.QueueUserWorkItem(_ => { if (Desk(p)) Out("WHEEL " + by); }); }   // Ctrl+scroll sizes the desktop's icons
        if (msg == 0x201) { drag = !game && Alt(); down = m.pt; if (drag) Mask(); }
        if (msg == 0x202 && drag) { drag = false; var a = down; var b = m.pt;
          if (Math.Abs(a.x - b.x) + Math.Abs(a.y - b.y) > 8) { var h = Top(b);
            ThreadPool.QueueUserWorkItem(_ => {   // straight away: the copy lets go of Alt itself
              Out("S\t" + a.x + "\t" + a.y + "\t" + b.x + "\t" + b.y + "\t" + h.ToInt64() + "\t" + Info(h)); }); } } } }
    return CallNextHookEx(IntPtr.Zero, n, w, l);
  }
  // process name -> cameo key (main.js has the lines). Games wait for their full-screen window; the rest greet on first focus
  static readonly Dictionary<string, string> Apps = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) { { "Cyberpunk2077", "cyberpunk" }, { "DevilMayCry5", "dmc5" },
    { "Discord", "discord" }, { "steamwebhelper", "steam" }, { "FL64", "fl" }, { "FL64 (scaled)", "fl" } };
  static bool Running(string name) { var ps = Process.GetProcessesByName(name); foreach (var p in ps) p.Dispose(); return ps.Length > 0; }
  static void Watch() {
    string last = "", lastFull = "", name = ""; bool key = false, skip = false; IntPtr seen = IntPtr.Zero; uint namePid = 0; var greeted = new Dictionary<string, string>();
    for (int i = 0; ; i++, Thread.Sleep(50)) try {
      bool d = (GetAsyncKeyState(0xA5) & 0x8000) != 0;           // VK_RMENU = Right Alt / AltGr
      bool nx = GetAsyncKeyState(0xB0) != 0, pv = GetAsyncKeyState(0xB1) != 0; if ((nx || pv) && !skip) Out("SKIP " + (nx ? 1 : 0)); skip = nx || pv;   // != 0: also a tap between two looks
      if (d != key) { key = d; Out("KEY " + (d ? 1 : 0)); }
      IntPtr h = GetForegroundWindow(); if (h == seen && i % 5 != 0) continue; seen = h;   // a switch of window is noticed at once: closing the chat gives the keys back to exactly that one
      var sb = new StringBuilder(256); GetClassName(h, sb, 256); string cls = sb.ToString();
      uint pid; GetWindowThreadProcessId(h, out pid); RECT r; GetWindowRect(h, out r);
      bool fills = r.R - r.L >= GetSystemMetrics(0) && r.B - r.T >= GetSystemMetrics(1);
      bool full = fills && !IsZoomed(h) && cls != "Progman" && cls != "WorkerW";   // full screen + not the desktop = game mode in main.js
      string f = "FULL " + pid + " " + (full ? 1 : 0), s = "FG " + pid + " " + cls.Replace(' ', '_') + " " + h.ToInt64();
      if (f != lastFull) { lastFull = f; Out(f); }
      if (s != last) { last = s; Out(s); }
      if (pid != namePid) {                                      // looked up only when the window changes
        namePid = pid; name = ""; try { using (var p = Process.GetProcessById((int)pid)) name = p.ProcessName; } catch { }
        foreach (var k in new List<string>(greeted.Keys)) if (!Running(greeted[k])) greeted.Remove(k);   // app closed: greet again next launch
      }
      string app; if (!Apps.TryGetValue(name, out app) || greeted.ContainsKey(app)) continue;
      if ((app == "cyberpunk" || app == "dmc5") && !fills) continue;
      greeted[app] = name; Out("GAME " + app);
    } catch { }
  }
  [STAThread] static void Main() {
    SetProcessDPIAware();                                        // physical pixels, like the screenshots
    new Thread(() => { string line; while ((line = Console.In.ReadLine()) != null) {
        if (line == "copy") { if (Alt()) { Mask(); keybd_event(0xA4, 0, 2, UIntPtr.Zero); Thread.Sleep(30); } Keys(0x43); Out("C"); }   // Alt still held: release it (for Windows) so this is Ctrl+C, not Ctrl+Alt+C
        else if (line.StartsWith("him")) SetHim(line.Substring(3));
        else if (line.StartsWith("toss")) SetToss(line.Substring(4));
        else if (line.StartsWith("game ")) game = line == "game 1";
        else if (line.StartsWith("front ")) { Mask(); SetForegroundWindow(new IntPtr(long.Parse(line.Substring(6)))); }   // the empty key press is what makes Windows allow it
        else if (line.StartsWith("paste ")) { Mask(); SetForegroundWindow(new IntPtr(long.Parse(line.Substring(6)))); Thread.Sleep(120); Keys(0x56); Out("V"); } }
      Environment.Exit(0); }) { IsBackground = true }.Start();
    new Thread(Watch) { IsBackground = true }.Start(); new Thread(Grip) { IsBackground = true }.Start();
    keep = Hook; SetWindowsHookEx(14, keep, GetModuleHandle(null), 0);
    Application.Run();
  }
}
