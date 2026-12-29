// Where a transition of Spotify's own Mix starts: the panel behind each gap's chip holds it to the millisecond ("Outgoing track overlap position"). Neither the Web API nor the command-line tool knows it.
// In: spotify:playlist:<id>, the song's title, the next song's title. Out (stdout): the start in ms | closed (app not running) | off (no transition there, or the songs can't be mixed) | none (gap not found) | stuck (panel didn't open)
// Opening the panel makes Spotify play the transition by itself for a moment; main.js starts the playlist at the right spot straight after
// The window must be open but not seen: main.js runs this while tools/spghost.exe keeps it invisible
// shortcut: finds things by their English names, add other languages if the Spotify app is ever switched
using System; using System.Diagnostics; using System.Text; using System.Threading; using System.Windows.Automation;
static class SpTrans {
  static AutomationElement root;
  static Condition Is(ControlType t) { return new PropertyCondition(AutomationElement.ControlTypeProperty, t); }
  static Condition Named(string n) { return new PropertyCondition(AutomationElement.NameProperty, n); }
  static AutomationElement Find(ControlType t, string n) { return root.FindFirst(TreeScope.Descendants, new AndCondition(Is(t), Named(n))); }
  static T Until<T>(int ms, Func<T> f) where T : class { var w = Stopwatch.StartNew(); while (true) { T r = null; try { r = f(); } catch (Exception) { } if (r != null || w.ElapsedMilliseconds > ms) return r; Thread.Sleep(120); } }
  static AutomationElement last; static string end;
  // rows come as: play button (just "Pause" on the song that's on), "More options for <song> by <artists>", then the chip of the gap below. Two songs in a row with these names = our gap
  static AutomationElement Chip(string a, string b) {
    last = null; AutomationElement chip = null; bool on = false; var c = new CacheRequest(); c.Add(AutomationElement.NameProperty); c.Add(AutomationElement.ControlTypeProperty);
    AutomationElement grid = null; foreach (AutomationElement g in root.FindAll(TreeScope.Descendants, Is(ControlType.DataGrid))) if (grid == null && g.Current.Name != "Your Library") grid = g;   // the first: "Recommended" is a list of its own further down
    if (grid == null) return null;
    using (c.Activate()) foreach (AutomationElement e in grid.FindAll(TreeScope.Descendants, new OrCondition(Is(ControlType.Button), Is(ControlType.CheckBox)))) {
      if (e.Cached.ControlType == ControlType.CheckBox) { if (on) chip = e; continue; }
      string n = e.Cached.Name; if (!n.StartsWith("More options for ")) continue; last = e; end = n; n = n.Substring(17);
      if (chip != null && n.StartsWith(b + " by ")) return chip; chip = null; on = n.StartsWith(a + " by ");
    }
    return null;
  }
  static string Slider() { var s = root.FindFirst(TreeScope.Descendants, new AndCondition(Is(ControlType.Slider), Named("Outgoing track overlap position"))); object p; return s != null && s.TryGetCurrentPattern(RangeValuePattern.Pattern, out p) ? Math.Round(((RangeValuePattern)p).Current.Value).ToString() : null; }
  static void Press(string n) { object p; var b = Find(ControlType.Button, n); if (b != null && b.Current.IsEnabled && b.TryGetCurrentPattern(InvokePattern.Pattern, out p)) ((InvokePattern)p).Invoke(); }
  static string Run(string[] a) {
    IntPtr h = IntPtr.Zero; foreach (var p in Process.GetProcessesByName("Spotify")) if (p.MainWindowHandle != IntPtr.Zero) h = p.MainWindowHandle;
    if (h == IntPtr.Zero) return "closed"; root = AutomationElement.FromHandle(h); object q;
    bool queue = Find(ControlType.TabItem, "Queue") != null;
    Process.Start(new ProcessStartInfo(a[0]) { UseShellExecute = true }); Thread.Sleep(700);
    try {
      var chip = Until(5000, () => Chip(a[1], a[2])); string was = null;
      for (int i = 0; chip == null && i < 40 && last != null && end != was; i++) { was = end; try { if (last.TryGetCurrentPattern(ScrollItemPattern.Pattern, out q)) ((ScrollItemPattern)q).ScrollIntoView(); } catch (Exception) { } Thread.Sleep(350); chip = Until(400, () => Chip(a[1], a[2])); }   // long lists only hold the rows near the screen
      if (chip == null) return "none"; if (!chip.Current.IsEnabled || chip.Current.Name == "No transition") return "off";
      string before = Slider(); if (chip.TryGetCurrentPattern(TogglePattern.Pattern, out q) && ((TogglePattern)q).Current.ToggleState != ToggleState.On) { ((TogglePattern)q).Toggle(); Thread.Sleep(500); }
      string prev = null; int same = 0; var w = Stopwatch.StartNew();
      while (w.ElapsedMilliseconds < 7000) { string v = null; try { v = Slider(); } catch (Exception) { } same = v != null && v == prev ? same + 1 : 0; prev = v; if (same >= 2 && (v != before || w.ElapsedMilliseconds > 2500)) return v; Thread.Sleep(150); }
      return "stuck";
    } finally {
      if (Slider() != null) { Press("Close"); Thread.Sleep(300); }   // the transition's panel, or it would stay open where the queue was
      Press("Go back"); if (queue && Find(ControlType.TabItem, "Queue") == null) Press("Queue");
    }
  }
  static void Main(string[] a) { Console.SetOut(new System.IO.StreamWriter(Console.OpenStandardOutput(), new UTF8Encoding(false))); string r; try { r = Run(a); } catch (Exception e) { r = "stuck"; Console.Error.Write(e); } Console.Out.Write(r); Console.Out.Flush(); }
}
