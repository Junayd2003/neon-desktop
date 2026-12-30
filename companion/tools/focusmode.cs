// Focus mode (.focus in the companion): Windows' Do Not Disturb on, the apps you picked closed, everything behind the chat darkened. Runs only while focus mode is on.
// Closing stdin ends it and puts Do Not Disturb back, so it also ends by itself if the companion crashes. Argument: what Do Not Disturb was before, if focus mode is being picked up again after a restart.
// In, one a line: "rules", then "<how>\t<name>\t<folder>\t<program>" each, then "go" (focus.js writes them; the first match counts); "dim <window> <1 = always on top>" darkens everything under that window, "undim" ends it
// how: allow = never touched; block = closed, an open one is asked first so unsaved work gets its question; game = closed as it starts, an open one is left alone (closing it could lose progress)
// Out, one a line: "was <profile>", "open <app>" (left alone), "shut <app>" (was open, closed now), "blocked <app>" (just started), "stuck <app>" (Windows wouldn't allow it), "nodnd"
using System; using System.Collections.Generic; using System.Diagnostics; using System.IO; using System.Runtime.InteropServices; using System.Text; using System.Threading; using System.Windows.Forms;
static class Focus {
  // Windows' own switch for Do Not Disturb. Not documented; alarms and your priority list still come through
  [ComImport, Guid("6bff4732-81ec-4ffb-ae67-b6c1bc29631f"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IQuiet { [return: MarshalAs(UnmanagedType.LPWStr)] string Get(); void Set([MarshalAs(UnmanagedType.LPWStr)] string p); }
  const string P = "Microsoft.QuietHoursProfile.";
  static IQuiet Quiet() { return (IQuiet)Activator.CreateInstance(Type.GetTypeFromCLSID(new Guid("f53321fa-34f8-4b7f-b9a3-361877cb94cf"))); }
  [DllImport("kernel32")] static extern IntPtr OpenProcess(int a, bool i, int id); [DllImport("kernel32")] static extern bool CloseHandle(IntPtr h);
  [DllImport("kernel32", CharSet = CharSet.Unicode)] static extern bool QueryFullProcessImageName(IntPtr h, int f, StringBuilder s, ref int n);
  static string PathOf(int id) { var h = OpenProcess(0x1000, false, id); if (h == IntPtr.Zero) return ""; try { int n = 1024; var s = new StringBuilder(n); return QueryFullProcessImageName(h, 0, s, ref n) ? s.ToString() : ""; } finally { CloseHandle(h); } }

  class Rule { public string how, name, dir, exe; }
  static volatile List<Rule> rules = new List<Rule>(); static volatile bool fresh; static readonly ManualResetEvent ready = new ManualResetEvent(false);
  static Rule Match(string path, out string name) {   // the rule for this program and the name to say; null = none of our business
    name = null; string p = path.ToLowerInvariant(); if (p == "") return null; string file = Path.GetFileNameWithoutExtension(path), exe = file.ToLowerInvariant();
    foreach (var r in rules) { int i = p.IndexOf(r.dir, StringComparison.Ordinal); if (i < 0 || r.exe != "" && r.exe != exe) continue; if (r.how == "allow") return null;
      var rest = path.Substring(i + r.dir.Length).Split('\\'); name = r.name != "" ? r.name : rest.Length > 1 && (r.dir.EndsWith(@"\common\") || r.dir.StartsWith(":")) ? rest[0] : file; return r; }
    return null;
  }
  static void Say(string s) { try { lock (rulesLock) { Console.Out.Write(s + "\n"); Console.Out.Flush(); } } catch (Exception) { } }
  static readonly object rulesLock = new object();

  // ---- the darkness: one black see-through window under the companion's. Clicks go through it, it never takes the keyboard, and it stays out of screenshots. Not over the taskbar: a screen-sized window makes Wallpaper Engine pause
  [DllImport("user32")] static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int w, int t, uint f); [DllImport("user32")] static extern bool SetProcessDPIAware(); [DllImport("user32")] static extern bool SetWindowDisplayAffinity(IntPtr h, uint a);
  class Dark : Form {
    public Dark(System.Drawing.Rectangle r) { FormBorderStyle = FormBorderStyle.None; ShowInTaskbar = false; StartPosition = FormStartPosition.Manual; BackColor = System.Drawing.Color.Black; Opacity = .55; Bounds = r; }
    protected override bool ShowWithoutActivation { get { return true; } }
    protected override CreateParams CreateParams { get { var c = base.CreateParams; c.ExStyle |= 0x80000 | 0x20 | 0x80 | 0x08000000; return c; } }   // layered, click-through, no taskbar / Alt+Tab, never active
  }
  static readonly List<Dark> dark = new List<Dark>(); static Control ui;
  static void Dim(IntPtr under, bool top) {
    var areas = Screen.AllScreens; if (dark.Count != areas.Length) { Undim(); foreach (var a in areas) { var d = new Dark(a.WorkingArea); var h = d.Handle; SetWindowDisplayAffinity(h, 0x11); dark.Add(d); } }
    for (int i = 0; i < dark.Count; i++) { dark[i].Bounds = areas[i].WorkingArea; const uint keep = 0x13;   // same place and size, not active
      SetWindowPos(dark[i].Handle, new IntPtr(top ? -1 : -2), 0, 0, 0, 0, keep); SetWindowPos(dark[i].Handle, under, 0, 0, 0, 0, keep | 0x40); }
  }
  static void Undim() { foreach (var d in dark) d.Dispose(); dark.Clear(); }

  static void Listen() {
    List<Rule> got = null; string l;
    try { while ((l = Console.In.ReadLine()) != null) { var a = l.Split(got != null && l.IndexOf('\t') >= 0 ? '\t' : ' ');
      if (l == "rules") got = new List<Rule>(); else if (l == "go" && got != null) { rules = got; got = null; fresh = true; ready.Set(); }
      else if (got != null) { if (a.Length == 4 && a[2].Length > 0) got.Add(new Rule { how = a[0], name = a[1], dir = a[2], exe = a[3] }); }
      else if (a[0] == "dim" && a.Length == 3) { long h; if (long.TryParse(a[1], out h)) { bool top = a[2] == "1"; ui.BeginInvoke((Action)(() => Dim(new IntPtr(h), top))); } }
      else if (l == "undim") ui.BeginInvoke((Action)Undim); } } catch (Exception) { }
  }
  static bool Kill(int id) { try { using (var p = Process.GetProcessById(id)) { try { p.Kill(); return true; } catch (Exception) { return p.HasExited; } } } catch (ArgumentException) { return true; } }
  static void Watch(ManualResetEvent end) {
    ready.WaitOne(5000); int me = Process.GetCurrentProcess().SessionId; var seen = new HashSet<int>();
    var left = new Dictionary<string, HashSet<int>>(); var asked = new Dictionary<string, KeyValuePair<int, HashSet<int>>>();   // left alone / asked to close, since when: app -> its processes
    do {
      bool first = fresh; if (first) { fresh = false; seen.Clear(); left.Clear(); asked.Clear(); }
      var now = new HashSet<int>(); var said = new HashSet<string>();
      foreach (var p in Process.GetProcesses()) using (p) { try {
        now.Add(p.Id); if (seen.Contains(p.Id) || p.SessionId != me) continue; string g; var r = Match(PathOf(p.Id), out g); if (r == null) continue;
        if (first && r.how == "game") { if (!left.ContainsKey(g)) { left[g] = new HashSet<int>(); Say("open " + g); } left[g].Add(p.Id); continue; }
        if (first) { if (!asked.ContainsKey(g)) asked[g] = new KeyValuePair<int, HashSet<int>>(Environment.TickCount, new HashSet<int>()); asked[g].Value.Add(p.Id); if (p.MainWindowHandle != IntPtr.Zero) p.CloseMainWindow(); continue; }
        if (asked.ContainsKey(g)) { asked[g].Value.Add(p.Id); continue; } if (left.ContainsKey(g)) { left[g].Add(p.Id); continue; }   // a part of an app that's being left alone
        bool dead = Kill(p.Id); if (said.Add(g)) Say((dead ? "blocked " : "stuck ") + g);
      } catch (Exception) { } }
      foreach (var g in new List<string>(left.Keys)) { left[g].IntersectWith(now); if (left[g].Count == 0) left.Remove(g); }
      foreach (var g in new List<string>(asked.Keys)) { var a = asked[g]; a.Value.IntersectWith(now); if (a.Value.Count > 0 && Environment.TickCount - a.Key < 4000) continue; asked.Remove(g);
        bool window = false; foreach (var id in a.Value) try { using (var p = Process.GetProcessById(id)) if (p.MainWindowHandle != IntPtr.Zero) window = true; } catch (Exception) { }
        if (window) { left[g] = a.Value; Say("open " + g); continue; }                   // still there: it's asking about unsaved work
        bool all = true; foreach (var id in a.Value) all &= Kill(id); Say((all ? "shut " : "stuck ") + g); }   // no window left: it only went to the tray (Discord)
      seen = now;
    } while (!end.WaitOne(1000));
  }
  [STAThread] static void Main(string[] a) {
    SetProcessDPIAware(); Console.SetOut(new StreamWriter(Console.OpenStandardOutput(), new UTF8Encoding(false))); Console.SetIn(new StreamReader(Console.OpenStandardInput(), new UTF8Encoding(false)));
    string was = P + "Unrestricted"; try { was = a.Length > 0 && a[0].StartsWith(P) ? a[0] : Quiet().Get(); Quiet().Set(P + "PriorityOnly"); } catch (Exception) { Say("nodnd"); } Say("was " + was);
    ui = new Control(); var made = ui.Handle; var end = new ManualResetEvent(false);
    new Thread(() => { Listen(); end.Set(); try { ui.BeginInvoke((Action)Application.ExitThread); } catch (Exception) { } }) { IsBackground = true }.Start();
    var w = new Thread(() => Watch(end)) { IsBackground = true }; w.Start(); Application.Run(); Undim(); w.Join(2000);
    try { Quiet().Set(was); } catch (Exception) { }
  }
}
