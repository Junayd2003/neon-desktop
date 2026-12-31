// "See-through apps": every app window at the given opacity, so the wallpaper shows through, until stdin closes (a number on stdin: another opacity). Then each one is put back as it was.
// Left alone: the desktop, taskbar and Start, menus and tooltips, the companion itself, whatever fills the whole screen without a title bar (games, films), and windows that draw their own transparency.
// Usage: clear.exe <percent> <process id to leave alone>. What a window looked like before is kept on the window itself (a property), so a helper that was killed leaves nothing behind for good: the next one knows it.
// Build: csc -target:winexe clear.cs
using System; using System.Collections.Generic; using System.Runtime.InteropServices; using System.Text; using System.Threading; using System.Windows.Forms;
static class Clear {
  delegate bool Each(IntPtr h, IntPtr l); delegate void Ev(IntPtr hook, uint e, IntPtr h, int obj, int child, uint thread, uint time);
  [StructLayout(LayoutKind.Sequential)] struct RECT { public int l, t, r, b; }
  [DllImport("user32.dll")] static extern bool EnumWindows(Each f, IntPtr l);
  [DllImport("user32.dll")] static extern IntPtr SetWinEventHook(uint a, uint b, IntPtr m, Ev f, uint pid, uint thread, uint flags);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] static extern IntPtr GetAncestor(IntPtr h, uint how);
  [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr h, uint cmd);
  [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr h, int i);
  [DllImport("user32.dll")] static extern int SetWindowLong(IntPtr h, int i, int v);
  [DllImport("user32.dll")] static extern bool GetLayeredWindowAttributes(IntPtr h, out uint key, out byte alpha, out uint flags);
  [DllImport("user32.dll")] static extern bool SetLayeredWindowAttributes(IntPtr h, uint key, byte alpha, uint flags);
  [DllImport("user32.dll")] static extern bool RedrawWindow(IntPtr h, IntPtr r, IntPtr g, uint flags);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern bool SetProp(IntPtr h, string n, IntPtr v);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr GetProp(IntPtr h, string n);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr RemoveProp(IntPtr h, string n);
  const int EX = -20, LAYERED = 0x80000, THROUGH = 0x20, SKIP = 0x80 | 0x08000000, CAPTION = 0xC00000; const string WAS = "NeonClear"; static double goal, level = 1; static uint self;   // SKIP: tool windows and ones that never take the keyboard
  static readonly HashSet<string> shell = new HashSet<string> { "Progman", "WorkerW", "Shell_TrayWnd", "Shell_SecondaryTrayWnd", "Windows.UI.Core.CoreWindow", "#32768" };

  static bool App(IntPtr h) {
    uint pid; GetWindowThreadProcessId(h, out pid); if (pid == self || !IsWindowVisible(h)) return false; int ex = GetWindowLong(h, EX), st = GetWindowLong(h, -16); bool cap = (st & CAPTION) == CAPTION; if ((ex & SKIP) != 0 || !cap && GetWindow(h, 4) != IntPtr.Zero) return false;
    var c = new StringBuilder(64); GetClassName(h, c, 64); if (shell.Contains(c.ToString())) return false;
    RECT r; if (!cap && (st & 0x01000000) == 0 && GetWindowRect(h, out r)) { var s = Screen.FromHandle(h).Bounds; if (r.l <= s.Left && r.t <= s.Top && r.r >= s.Right && r.b >= s.Bottom) return false; }
    return true;
  }
  static void Look(IntPtr h) {
    long was = GetProp(h, WAS).ToInt64(); int ex = GetWindowLong(h, EX); if ((ex & THROUGH) != 0) return;   // the companion is working in it unseen (spghost)
    if (!App(h)) { if (was != 0 && IsWindowVisible(h)) Back(h, was); return; }
    uint key = 0, f = 0; byte a = 255; bool lay = (ex & LAYERED) != 0; if (lay && !GetLayeredWindowAttributes(h, out key, out a, out f)) return;   // it draws its own transparency
    if (was == 0) { was = 0x100 | (lay ? 0x200 : 0) | ((f & 2) != 0 ? a : 255); if (!SetProp(h, WAS, new IntPtr(was))) return; }   // refused: it runs as administrator
    if (!lay) SetWindowLong(h, EX, ex | LAYERED); byte want = (byte)Math.Round((was & 255) * level); if (!lay || a != want || (f & 2) == 0) SetLayeredWindowAttributes(h, key, want, (f & 1) | 2);
  }
  static void Back(IntPtr h, long was) {
    RemoveProp(h, WAS); int ex = GetWindowLong(h, EX); if ((ex & THROUGH) != 0 || (ex & LAYERED) == 0) return; uint key, f; byte a; if (!GetLayeredWindowAttributes(h, out key, out a, out f)) return;
    SetLayeredWindowAttributes(h, key, (byte)(was & 255), (f & 1) | 2); if ((was & 0x200) == 0) { SetWindowLong(h, EX, ex & ~LAYERED); RedrawWindow(h, IntPtr.Zero, IntPtr.Zero, 0x485); }
  }
  static void All() { EnumWindows((h, l) => { Look(h); return true; }, IntPtr.Zero); }
  static void Fade(double from, double to) { for (int i = 1; i <= 14; i++) { double k = i / 14.0; level = from + (to - from) * k * k * (3 - 2 * k); All(); Thread.Sleep(15); } }

  static double Pct(int v) { return Math.Max(15, Math.Min(100, v)) / 100.0; }   // never so faint that you can't find a window again
  [STAThread] static void Main(string[] a) {
    goal = Pct(int.Parse(a[0])); self = uint.Parse(a[1]); Application.EnableVisualStyles();
    var ui = new Control(); ui.CreateControl(); var made = ui.Handle; Ev ev = (hook, e, h, obj, child, th, t) => { if (obj == 0 && child == 0 && h != IntPtr.Zero && GetAncestor(h, 2) == h) Look(h); };
    SetWinEventHook(0x8002, 0x8002, IntPtr.Zero, ev, 0, 0, 0); SetWinEventHook(3, 3, IntPtr.Zero, ev, 0, 0, 0);   // a window appears, or comes to the front
    var again = new System.Windows.Forms.Timer { Interval = 1000 }; again.Tick += (s, e) => All(); again.Start();   // went full screen, or set its own opacity
    try { Fade(1, goal);
      var rd = new Thread(() => { string l; int v; while ((l = Console.In.ReadLine()) != null) if (int.TryParse(l, out v)) ui.BeginInvoke((Action)(() => { level = goal = Pct(v); All(); })); ui.BeginInvoke((Action)Application.ExitThread); }); rd.IsBackground = true; rd.Start(); Application.Run();
      Fade(goal, 1); }
    finally { EnumWindows((h, l) => { long was = GetProp(h, WAS).ToInt64(); if (was != 0) Back(h, was); return true; }, IntPtr.Zero); GC.KeepAlive(ev); GC.KeepAlive(made); }
  }
}
