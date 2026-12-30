// The screen: the monitor's own brightness (the setting its buttons change), Night Shift's warm tint and the vignette (everything behind the chat darkened). Stays running while one is in use, so a slider gets its answer at once.
// In, one a line: "b?" reads the brightness, "b 40" sets it (while the monitor is busy only the newest counts); "warm 50 1000" = tint 0-100, reached over so many ms. Closing stdin takes the tint off and ends it
// "dim <window> <1 = always on top>" darkens everything under that window, fading in; "undim" fades it out
// Out: "b 40", or "b none" if no screen can be controlled
using System; using System.Collections.Generic; using System.Diagnostics; using System.IO; using System.Management; using System.Runtime.InteropServices; using System.Threading; using System.Windows.Forms;
static class ScreenHelper {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)] struct PM { public IntPtr h; [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 128)] public string d; }
  class Mon { public IntPtr h; public uint lo, hi, now; }
  delegate bool Each(IntPtr m, IntPtr dc, IntPtr r, IntPtr l);
  [DllImport("user32")] static extern bool EnumDisplayMonitors(IntPtr a, IntPtr b, Each c, IntPtr d);
  [DllImport("dxva2")] static extern bool GetNumberOfPhysicalMonitorsFromHMONITOR(IntPtr m, out uint n); [DllImport("dxva2")] static extern bool GetPhysicalMonitorsFromHMONITOR(IntPtr m, uint n, [Out] PM[] a); [DllImport("dxva2")] static extern bool DestroyPhysicalMonitor(IntPtr h);
  [DllImport("dxva2")] static extern bool GetMonitorBrightness(IntPtr h, out uint lo, out uint now, out uint hi); [DllImport("dxva2")] static extern bool SetMonitorBrightness(IntPtr h, uint v);
  [DllImport("gdi32", CharSet = CharSet.Unicode)] static extern IntPtr CreateDC(string driver, string device, string port, IntPtr mode); [DllImport("gdi32")] static extern bool DeleteDC(IntPtr d);
  [DllImport("gdi32")] static extern bool GetDeviceGammaRamp(IntPtr d, [Out] ushort[] r); [DllImport("gdi32")] static extern bool SetDeviceGammaRamp(IntPtr d, ushort[] r);
  static bool Try3(Func<bool> f) { for (int i = 0; i < 3; i++) if (f()) return true; return false; }   // the cable's control line drops a message now and then
  static void Say(string s) { Console.Out.Write(s + "\n"); Console.Out.Flush(); }

  // ---- brightness
  static readonly List<Mon> mons = new List<Mon>(); static int want = -1; static bool ask; static readonly AutoResetEvent job = new AutoResetEvent(false);
  static void Find() {
    foreach (var m in mons) DestroyPhysicalMonitor(m.h); mons.Clear();
    EnumDisplayMonitors(IntPtr.Zero, IntPtr.Zero, (m, dc, r, l) => { uint n; if (!GetNumberOfPhysicalMonitorsFromHMONITOR(m, out n) || n == 0) return true; var a = new PM[n]; if (!GetPhysicalMonitorsFromHMONITOR(m, n, a)) return true;
      foreach (var p in a) { var x = new Mon { h = p.h }; if (Try3(() => GetMonitorBrightness(x.h, out x.lo, out x.now, out x.hi)) && x.hi > x.lo) mons.Add(x); else DestroyPhysicalMonitor(p.h); } return true; }, IntPtr.Zero);
  }
  static int Laptop(int v) {                     // built-in screens answer to Windows instead
    int got = -1; try { if (v < 0) foreach (ManagementObject o in new ManagementObjectSearcher("root\\WMI", "SELECT * FROM WmiMonitorBrightness WHERE Active = TRUE").Get()) got = Convert.ToInt32(o["CurrentBrightness"]);
      else foreach (ManagementObject o in new ManagementObjectSearcher("root\\WMI", "SELECT * FROM WmiMonitorBrightnessMethods WHERE Active = TRUE").Get()) { o.InvokeMethod("WmiSetBrightness", new object[] { (uint)1, (byte)v }); got = v; } } catch (Exception) { } return got;
  }
  static bool noLaptop;
  static int Set(int v) { int got = -1; foreach (var m in mons) if (Try3(() => SetMonitorBrightness(m.h, m.lo + (uint)Math.Round((m.hi - m.lo) * v / 100.0)))) got = v; if (!noLaptop) { int l = Laptop(v); if (l < 0) noLaptop = true; else got = l; } return got; }
  static void Brightness() {
    Find();
    while (true) { job.WaitOne(); int v = Interlocked.Exchange(ref want, -1), got = -1;
      if (v >= 0) { got = Set(v); if (got < 0) { Find(); got = Set(v); } }   // the screen was unplugged or slept: look again
      else if (ask) { Find(); foreach (var m in mons) got = (int)Math.Round((m.now - m.lo) * 100.0 / (m.hi - m.lo)); if (got < 0) got = Laptop(-1); } else continue;
      ask = false; Say("b " + (got < 0 ? "none" : got.ToString())); }
  }

  // ---- the tint: green and blue turned down in the graphics card's colour curves, on top of the screen's own calibration. Costs nothing while it's on
  static readonly Dictionary<string, ushort[]> plain = new Dictionary<string, ushort[]>(), last = new Dictionary<string, ushort[]>();
  static double Green(double k) { return 99.4708 * Math.Log(k) - 161.1196; } static double Blue(double k) { return 138.5177 * Math.Log(k - 10) - 305.0448; }   // k = colour temperature / 100
  static ushort[] Curve(ushort[] p, double w) {
    double k = 65 - .31 * w, g = Math.Min(1, Green(k) / Green(65)), b = Math.Min(1, Blue(k) / Blue(65)); var r = new ushort[768];   // 100 = 3400 K
    for (int i = 0; i < 256; i++) { r[i] = p[i]; r[256 + i] = (ushort)(p[256 + i] * g); r[512 + i] = (ushort)(p[512 + i] * b); } return r;
  }
  static bool Same(ushort[] a, ushort[] b) { for (int i = 0; i < 768; i += 5) if (Math.Abs(a[i] - b[i]) > 300) return false; return true; }
  static void Tint(double w, bool check) {       // check: only where something else (a game, the driver) has put its own curve back
    foreach (var s in Screen.AllScreens) { var dc = CreateDC(null, s.DeviceName, null, IntPtr.Zero); if (dc == IntPtr.Zero) continue; try {
      var cur = new ushort[768]; ushort[] p, l; if (!plain.TryGetValue(s.DeviceName, out p)) { bool ok = GetDeviceGammaRamp(dc, cur) && cur[767] > cur[255] * .97 && cur[255] > 50000; p = new ushort[768];   // a tint left over from a crash isn't the calibration
          for (int i = 0; i < 768; i++) p[i] = ok ? cur[i] : (ushort)(i % 256 * 257); plain[s.DeviceName] = p; }
      if (check && last.TryGetValue(s.DeviceName, out l) && GetDeviceGammaRamp(dc, cur) && Same(cur, l)) continue;
      for (double x = w; ; x -= 5) { var r = Curve(p, Math.Max(0, x)); if (SetDeviceGammaRamp(dc, r)) { last[s.DeviceName] = r; break; } if (x <= 0) break; }   // Windows refuses very strong curves: as far as it allows
    } finally { DeleteDC(dc); } }
  }
  static readonly object at = new object(); static double from, to, now; static int over; static Stopwatch clock = Stopwatch.StartNew(); static bool end;
  static void Warmth() {
    lock (at) { Tint(0, false); while (!end) {        // also clears what a crash left behind
      if (now != to) { double t = over <= 0 ? 1 : Math.Min(1, clock.ElapsedMilliseconds / (double)over); now = t >= 1 ? to : from + (to - from) * t; Tint(now, false); Monitor.Wait(at, 16); }
      else if (!Monitor.Wait(at, now > 0 ? 5000 : -1) && now > 0) Tint(now, true); }
      Tint(0, false); }
  }

  // ---- the vignette: a black see-through window under the companion's. Clicks go through it, it never takes the keyboard, and it stays out of screenshots. Never the whole screen: a screen-sized window makes Wallpaper Engine pause
  [DllImport("user32")] static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int w, int t, uint f); [DllImport("user32")] static extern bool SetProcessDPIAware(); [DllImport("user32")] static extern bool SetWindowDisplayAffinity(IntPtr h, uint a);
  class Dark : Form {
    public Dark(System.Drawing.Rectangle r) { FormBorderStyle = FormBorderStyle.None; ShowInTaskbar = false; StartPosition = FormStartPosition.Manual; BackColor = System.Drawing.Color.Black; Opacity = 0; Bounds = r; }
    protected override bool ShowWithoutActivation { get { return true; } }
    protected override CreateParams CreateParams { get { var c = base.CreateParams; c.ExStyle |= 0x80000 | 0x20 | 0x80 | 0x08000000; return c; } }   // layered, click-through, no taskbar / Alt+Tab, never active
  }
  const double Deep = .55; static readonly List<Dark> dark = new List<Dark>(); static Control ui; static System.Windows.Forms.Timer fade; static double shade, goal; static Stopwatch frame = new Stopwatch();
  static System.Drawing.Rectangle Area(Screen s) { var r = s.WorkingArea; if (r == s.Bounds) r.Height -= 2; return r; }   // a taskbar that hides itself leaves the whole screen: stay just short of it
  static void Dim(IntPtr under, bool top) {
    var areas = Screen.AllScreens; if (dark.Count != areas.Length) { foreach (var d in dark) d.Dispose(); dark.Clear(); foreach (var a in areas) { var d = new Dark(Area(a)) { Opacity = shade }; SetWindowDisplayAffinity(d.Handle, 0x11); dark.Add(d); } }
    for (int i = 0; i < dark.Count; i++) { if (dark[i].Bounds != Area(areas[i])) dark[i].Bounds = Area(areas[i]); const uint keep = 0x13;   // same place and size, not active
      SetWindowPos(dark[i].Handle, new IntPtr(top ? -1 : -2), 0, 0, 0, 0, keep); SetWindowPos(dark[i].Handle, under, 0, 0, 0, 0, keep | 0x40); }
    Fade(Deep);
  }
  static void Fade(double g) { goal = g; if (shade == g) return; frame.Restart(); fade.Start(); }
  static void Step(object o, EventArgs e) {      // 0.6 s in, 0.3 s out, eased
    double d = frame.Elapsed.TotalSeconds; frame.Restart(); shade = goal > shade ? Math.Min(goal, shade + Deep * d / .6) : Math.Max(goal, shade - Deep * d / .3); double u = shade / Deep; u = u * u * (3 - 2 * u);
    foreach (var w in dark) { w.Opacity = Deep * u; if (shade == 0) SetWindowPos(w.Handle, IntPtr.Zero, 0, 0, 0, 0, 0x97); } if (shade == goal) fade.Stop();   // 0x97: hidden, nothing else changes
  }
  static void Listen() {
    string s; try { while ((s = Console.In.ReadLine()) != null) { var a = s.Split(' '); int v, ms; long h;
      if (s == "b?") { ask = true; job.Set(); } else if (a[0] == "b" && a.Length == 2 && int.TryParse(a[1], out v) && v >= 0 && v <= 100) { Interlocked.Exchange(ref want, v); job.Set(); }
      else if (a[0] == "warm" && a.Length == 3 && int.TryParse(a[1], out v) && v >= 0 && v <= 100 && int.TryParse(a[2], out ms)) lock (at) { from = now; to = v; over = ms; clock.Restart(); Monitor.Pulse(at); }
      else if (a[0] == "dim" && a.Length == 3 && long.TryParse(a[1], out h)) { bool top = a[2] == "1"; ui.BeginInvoke((Action)(() => Dim(new IntPtr(h), top))); }
      else if (s == "undim") ui.BeginInvoke((Action)(() => Fade(0))); } } catch (Exception) { }
  }
  [STAThread] static void Main() {
    SetProcessDPIAware(); ui = new Control(); var made = ui.Handle; fade = new System.Windows.Forms.Timer { Interval = 10 }; fade.Tick += Step;
    Console.SetOut(new StreamWriter(Console.OpenStandardOutput())); new Thread(Brightness) { IsBackground = true }.Start(); var w = new Thread(Warmth); w.Start();
    new Thread(() => { Listen(); try { ui.BeginInvoke((Action)Application.ExitThread); } catch (Exception) { Environment.Exit(0); } }) { IsBackground = true }.Start(); Application.Run();
    lock (at) { end = true; Monitor.Pulse(at); } w.Join(2000); Environment.Exit(0);
  }
}
