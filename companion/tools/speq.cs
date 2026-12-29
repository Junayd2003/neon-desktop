// Sets Spotify's own equalizer. The Web API has no door to it, but the sliders on the app's settings page can be read and moved the way a screen reader does.
// In: "off", or six gains in dB (60, 150, 400, 1k, 2.4k, 15k Hz). Out (stdout): ok | closed (app not running) | remote (playing on another device: sliders locked) | none (no equalizer on the page) | stuck (a slider didn't move)
// shortcut: finds things by their English names, add other languages if the Spotify app is ever switched
using System; using System.Diagnostics; using System.Globalization; using System.Runtime.InteropServices; using System.Threading; using System.Windows.Automation;
static class SpEq {
  [DllImport("user32.dll")] static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] static extern bool ShowWindowAsync(IntPtr h, int n);
  [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr h, uint cmd);
  [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int w, int t, uint flags);
  static AutomationElement root;
  static AutomationElement Find(ControlType t, string name) { return root.FindFirst(TreeScope.Descendants, new AndCondition(new PropertyCondition(AutomationElement.ControlTypeProperty, t), new PropertyCondition(AutomationElement.NameProperty, name))); }
  static AutomationElement[] Sliders() {
    string[] hz = { "60", "150", "400", "1000", "2400", "15000" }; var r = new AutomationElement[6]; int n = 0;
    foreach (AutomationElement s in root.FindAll(TreeScope.Descendants, new PropertyCondition(AutomationElement.ControlTypeProperty, ControlType.Slider)))
      for (int i = 0; i < 6; i++) if (s.Current.Name.Replace(",", "") == "Change decibels at " + hz[i] + "Hz") { r[i] = s; n++; }
    return n == 6 ? r : null;
  }
  static T Until<T>(int ms, Func<T> f) where T : class { var w = Stopwatch.StartNew(); while (true) { T r = null; try { r = f(); } catch (ElementNotAvailableException) { } if (r != null || w.ElapsedMilliseconds > ms) return r; Thread.Sleep(150); } }
  static RangeValuePattern Range(AutomationElement s) { return (RangeValuePattern)s.GetCurrentPattern(RangeValuePattern.Pattern); }
  static AutomationElement Switch() { foreach (var t in new[] { ControlType.CheckBox, ControlType.Button }) { var b = Find(t, "Equalizer"); object p; if (b != null && b.TryGetCurrentPattern(TogglePattern.Pattern, out p)) return b; } return null; }

  static string Run(string[] a) {
    bool off = a[0] == "off"; var want = new double[6]; if (!off) for (int i = 0; i < 6; i++) want[i] = Math.Max(-12, Math.Min(12, double.Parse(a[i], CultureInfo.InvariantCulture)));
    IntPtr h = IntPtr.Zero; foreach (var p in Process.GetProcessesByName("Spotify")) if (p.MainWindowHandle != IntPtr.Zero) h = p.MainWindowHandle;
    if (h == IntPtr.Zero) return "closed";
    root = AutomationElement.FromHandle(h); bool down = IsIconic(h), moved = false; IntPtr above = GetWindow(h, 3);
    try {
      var s = Until(600, Sliders);
      if (s == null) {                          // not on the settings page yet: open it, and put everything back afterwards
        moved = true; if (down) { ShowWindowAsync(h, 4); Thread.Sleep(500); }
        Process.Start(new ProcessStartInfo("spotify:preferences") { UseShellExecute = true }); s = Until(10000, Sliders);
        if (s == null) return "none";
        Thread.Sleep(500);                      // the saved values arrive a moment after the sliders
        s = Until(3000, Sliders); if (s == null) return "none";
      }
      if (!s[0].Current.IsEnabled) return "remote";
      var sw = Switch(); if (sw == null && off) return "none";
      if (sw != null) { var t = (TogglePattern)sw.GetCurrentPattern(TogglePattern.Pattern); if ((t.Current.ToggleState == ToggleState.On) == off) { t.Toggle(); Thread.Sleep(400); } if ((((TogglePattern)Switch().GetCurrentPattern(TogglePattern.Pattern)).Current.ToggleState == ToggleState.On) == off) return "stuck"; }
      if (off) return "ok";
      for (int go = 0; go < 2; go++) {
        for (int i = 0; i < 6; i++) if (Math.Abs(Range(s[i]).Current.Value - want[i]) > .06) { Range(s[i]).SetValue(want[i]); Thread.Sleep(260); }   // Spotify takes each one 0.1-0.2 s later and then redraws all six
        Thread.Sleep(300); s = Until(2000, Sliders); if (s == null) return "stuck";
        bool ok = true; for (int i = 0; i < 6; i++) ok &= Math.Abs(Range(s[i]).Current.Value - want[i]) <= .06; if (ok) return "ok";
      }
      return "stuck";
    } finally {
      if (moved) { var b = Find(ControlType.Button, "Go back"); object p; if (b != null && b.Current.IsEnabled && b.TryGetCurrentPattern(InvokePattern.Pattern, out p)) ((InvokePattern)p).Invoke();
        if (down) ShowWindowAsync(h, 7); else if (above != IntPtr.Zero) SetWindowPos(h, above, 0, 0, 0, 0, 0x13); }   // back to minimised, or behind what was in front of it, without taking the keyboard
    }
  }
  static void Main(string[] a) { string r; try { r = Run(a); } catch (Exception) { r = "stuck"; } Console.Out.Write(r); }
}
