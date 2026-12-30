// Monitor brightness, the monitor's own (the same setting its buttons change). No argument: reads it. "40": sets every screen that allows it to 40%. Out: the percentage, or "none" if no screen can be controlled
using System; using System.Collections.Generic; using System.Management; using System.Runtime.InteropServices;
static class Bright {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)] struct PM { public IntPtr h; [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 128)] public string d; }
  delegate bool Each(IntPtr m, IntPtr dc, IntPtr r, IntPtr l);
  [DllImport("user32")] static extern bool EnumDisplayMonitors(IntPtr a, IntPtr b, Each c, IntPtr d);
  [DllImport("dxva2")] static extern bool GetNumberOfPhysicalMonitorsFromHMONITOR(IntPtr m, out uint n); [DllImport("dxva2")] static extern bool GetPhysicalMonitorsFromHMONITOR(IntPtr m, uint n, [Out] PM[] a); [DllImport("dxva2")] static extern bool DestroyPhysicalMonitors(uint n, PM[] a);
  [DllImport("dxva2")] static extern bool GetMonitorBrightness(IntPtr h, out uint lo, out uint now, out uint hi); [DllImport("dxva2")] static extern bool SetMonitorBrightness(IntPtr h, uint v);
  static int got = -1;
  static void Desktop(int want) {
    EnumDisplayMonitors(IntPtr.Zero, IntPtr.Zero, (m, dc, r, l) => { uint n; if (!GetNumberOfPhysicalMonitorsFromHMONITOR(m, out n) || n == 0) return true; var a = new PM[n]; if (!GetPhysicalMonitorsFromHMONITOR(m, n, a)) return true;
      foreach (var p in a) { uint lo, now, hi; bool ok = false; lo = now = hi = 0; for (int i = 0; i < 3 && !ok; i++) ok = GetMonitorBrightness(p.h, out lo, out now, out hi);   // the cable's control line drops a message now and then
        if (!ok || hi <= lo) continue; if (want >= 0 && SetMonitorBrightness(p.h, lo + (uint)Math.Round((hi - lo) * want / 100.0))) got = want; else if (got < 0) got = (int)Math.Round((now - lo) * 100.0 / (hi - lo)); }
      DestroyPhysicalMonitors(n, a); return true; }, IntPtr.Zero);
  }
  static void Laptop(int want) {                 // built-in screens answer to Windows instead
    try { foreach (ManagementObject o in new ManagementObjectSearcher("root\\WMI", "SELECT * FROM WmiMonitorBrightness WHERE Active = TRUE").Get()) if (got < 0) got = Convert.ToInt32(o["CurrentBrightness"]);
      if (want >= 0) foreach (ManagementObject o in new ManagementObjectSearcher("root\\WMI", "SELECT * FROM WmiMonitorBrightnessMethods WHERE Active = TRUE").Get()) { o.InvokeMethod("WmiSetBrightness", new object[] { (uint)1, (byte)want }); got = want; } } catch (Exception) { }
  }
  static void Main(string[] a) { int want; if (a.Length == 0 || !int.TryParse(a[0], out want) || want < 0 || want > 100) want = -1; Desktop(want); Laptop(want); Console.Out.Write(got < 0 ? "none" : got.ToString()); }
}
