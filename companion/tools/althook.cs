// Neon Companion's Alt + cursor helper. Watches the mouse only (plus the state of the left Alt key):
//   Alt + right-click            -> "R" line (the click is swallowed so the app's own menu stays shut)
//   Alt + left-drag (text/area)  -> "S" line once Alt is let go
// stdin: "copy" = Ctrl+C now (reports "C"), "paste <hwnd>" = bring that window forward and Ctrl+V (reports "V").
// Exits when the companion closes its stdin. Build: csc /target:winexe /r:UIAutomationClient.dll /r:UIAutomationTypes.dll /r:WindowsBase.dll althook.cs
using System; using System.Diagnostics; using System.Runtime.InteropServices; using System.Text; using System.Threading;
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
  delegate IntPtr LL(int n, IntPtr w, IntPtr l);
  [StructLayout(LayoutKind.Sequential)] struct POINT { public int x, y; }
  [StructLayout(LayoutKind.Sequential)] struct MS { public POINT pt; public uint data, flags, time; public IntPtr extra; }
  static LL keep; static bool eatUp, drag; static POINT down;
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
        if (msg == 0x204 && Alt()) { eatUp = true; Mask(); var p = m.pt; var h = Top(p);
          ThreadPool.QueueUserWorkItem(_ => Out("R\t" + p.x + "\t" + p.y + "\t" + h.ToInt64() + "\t" + Info(h) + "\t" + Name(p))); return (IntPtr)1; }
        if (msg == 0x205 && eatUp) { eatUp = false; return (IntPtr)1; }
        if (msg == 0x201) { drag = Alt(); down = m.pt; if (drag) Mask(); }
        if (msg == 0x202 && drag) { drag = false; var a = down; var b = m.pt;
          if (Math.Abs(a.x - b.x) + Math.Abs(a.y - b.y) > 8) { var h = Top(b);
            ThreadPool.QueueUserWorkItem(_ => {   // straight away: the copy lets go of Alt itself
              Out("S\t" + a.x + "\t" + a.y + "\t" + b.x + "\t" + b.y + "\t" + h.ToInt64() + "\t" + Info(h)); }); } } } }
    return CallNextHookEx(IntPtr.Zero, n, w, l);
  }
  [STAThread] static void Main() {
    SetProcessDPIAware();                                        // physical pixels, like the screenshots
    new Thread(() => { string line; while ((line = Console.In.ReadLine()) != null) {
        if (line == "copy") { if (Alt()) { Mask(); keybd_event(0xA4, 0, 2, UIntPtr.Zero); Thread.Sleep(30); } Keys(0x43); Out("C"); }   // Alt still held: release it (for Windows) so this is Ctrl+C, not Ctrl+Alt+C
        else if (line.StartsWith("paste ")) { Mask(); SetForegroundWindow(new IntPtr(long.Parse(line.Substring(6)))); Thread.Sleep(120); Keys(0x56); Out("V"); } }
      Environment.Exit(0); }) { IsBackground = true }.Start();
    keep = Hook; SetWindowsHookEx(14, keep, GetModuleHandle(null), 0);
    Application.Run();
  }
}
