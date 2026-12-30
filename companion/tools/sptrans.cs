// Spotify's own Mix, worked through the app's buttons the way a screen reader does: neither the Web API nor the command-line tool knows it.
// sptrans <playlist uri> <its name>                     is Mix on? "on" + a line per loaded song: title TAB the transition after it | "off" | "none" (no Mix button there)
// sptrans <uri> <song> <next song> [menus]              one transition: a line per setting: name TAB now TAB choices... ("menus" also reads the choices). "at" = where it starts, in ms
// sptrans <uri> <song> <next song> set <setting> <choice>   changes it, saves, then the same lines
// or one word: closed (app not running) | off (no transition can go there) | none (gap or choice not found) | stuck (panel didn't open or save)
// Opening the panel makes Spotify play the transition by itself for a moment; main.js starts the playlist at the right spot straight after
// The window must be open but not seen: main.js runs this while tools/spghost.exe keeps it invisible
// shortcut: finds things by their English names, add other languages if the Spotify app is ever switched
using System; using System.Collections.Generic; using System.Diagnostics; using System.Text; using System.Text.RegularExpressions; using System.Threading; using System.Windows.Automation;
static class SpTrans {
  static AutomationElement root;
  static Condition Is(ControlType t) { return new PropertyCondition(AutomationElement.ControlTypeProperty, t); }
  static Condition Named(string n) { return new PropertyCondition(AutomationElement.NameProperty, n); }
  static AutomationElement Find(ControlType t, string n) { return root.FindFirst(TreeScope.Descendants, new AndCondition(Is(t), Named(n))); }
  static T Until<T>(int ms, Func<T> f) where T : class { var w = Stopwatch.StartNew(); while (true) { T r = null; try { r = f(); } catch (Exception) { } if (r != null || w.ElapsedMilliseconds > ms) return r; Thread.Sleep(120); } }
  static bool Click(AutomationElement e) { object p; if (e == null || !e.Current.IsEnabled) return false;
    if (e.TryGetCurrentPattern(InvokePattern.Pattern, out p)) ((InvokePattern)p).Invoke(); else if (e.TryGetCurrentPattern(SelectionItemPattern.Pattern, out p)) ((SelectionItemPattern)p).Select(); else if (e.TryGetCurrentPattern(TogglePattern.Pattern, out p)) ((TogglePattern)p).Toggle(); else return false; return true; }
  static void Press(string n) { try { Click(Find(ControlType.Button, n)); } catch (Exception) { } }

  // ---- the playlist's page. Rows come as: play button (just "Pause" on the song that's on), "More options for <song> by <artists>", then the chip of the gap below
  static AutomationElement last; static string end;
  static AutomationElement Grid() { foreach (AutomationElement g in root.FindAll(TreeScope.Descendants, Is(ControlType.DataGrid))) if (g.Current.Name != "Your Library") return g; return null; }   // the first: "Recommended" is a list of its own further down
  static IEnumerable<KeyValuePair<string, AutomationElement>> Rows(AutomationElement grid) {   // song -> its chip, or null
    var c = new CacheRequest(); c.Add(AutomationElement.NameProperty); c.Add(AutomationElement.ControlTypeProperty); AutomationElementCollection all; string song = null; AutomationElement chip = null;
    using (c.Activate()) all = grid.FindAll(TreeScope.Descendants, new OrCondition(Is(ControlType.Button), Is(ControlType.CheckBox)));
    foreach (AutomationElement e in all) {
      if (e.Cached.ControlType == ControlType.CheckBox) { if (song != null) chip = e; continue; }
      string n = e.Cached.Name; if (!n.StartsWith("More options for ")) continue; last = e; end = n;
      if (song != null) yield return new KeyValuePair<string, AutomationElement>(song, chip); song = n.Substring(17); chip = null;
    }
    if (song != null) yield return new KeyValuePair<string, AutomationElement>(song, chip);
  }
  static AutomationElement Chip(string a, string b) {   // two songs in a row with these names = our gap
    last = null; var grid = Grid(); if (grid == null) return null; AutomationElement chip = null;
    foreach (var r in Rows(grid)) { if (chip != null && r.Key.StartsWith(b + " by ")) return chip; chip = r.Key.StartsWith(a + " by ") ? r.Value : null; }
    return null;
  }
  static string State(string name) {   // shortcut: two playlists with the same name can't be told apart if the other one was open; the next look puts it right
    if (Until(6000, () => { var g = Grid(); return g != null && g.Current.Name.Trim() == name.Trim() ? g : null; }) == null) return "stuck";
    Func<string> look = () => { object p; foreach (AutomationElement b in root.FindAll(TreeScope.Descendants, new AndCondition(Is(ControlType.Button), Named("Mix")))) if (b.TryGetCurrentPattern(TogglePattern.Pattern, out p)) return ((TogglePattern)p).Current.ToggleState == ToggleState.On ? "on" : "off"; return null; };
    string s = null; var w = Stopwatch.StartNew(); while (w.ElapsedMilliseconds < 2500) { try { s = look() ?? s; } catch (Exception) { } if (s == "on") break; Thread.Sleep(150); }   // it says off for a moment before the playlist's own state arrives
    if (s != "on") return s ?? "none"; Thread.Sleep(300);
    var o = new StringBuilder("on"); foreach (var r in Rows(Grid())) o.Append('\n').Append(r.Key).Append('\t').Append(r.Value == null ? "" : r.Value.Cached.Name); return o.ToString();
  }

  // ---- the panel of one transition
  static readonly string[] Knobs = { "Volume", "EQ", "Filter", "Effects", "Looping", "Length" };
  static string Slider() { var s = root.FindFirst(TreeScope.Descendants, new AndCondition(Is(ControlType.Slider), Named("Outgoing track overlap position"))); object p; return s != null && s.TryGetCurrentPattern(RangeValuePattern.Pattern, out p) ? Math.Round(((RangeValuePattern)p).Current.Value).ToString("0") : null; }
  static AutomationElement Knob(string k, out string now) {   // its button reads "<name> <choice>"; the length's is just "8 bars"
    object p; now = null;
    foreach (AutomationElement b in root.FindAll(TreeScope.Descendants, Is(ControlType.Button))) { string n = b.Current.Name;
      if (k == "Length" ? !Regex.IsMatch(n, "^(\\d+ bars?|None)$") : !n.StartsWith(k)) continue; if (!b.TryGetCurrentPattern(ExpandCollapsePattern.Pattern, out p)) continue;
      now = k == "Length" ? n : Regex.Replace(n.Substring(k.Length), "^\\s*Beta", "").Trim(); return b; }
    return null;
  }
  static List<AutomationElement> Menu() { var l = new List<AutomationElement>(); foreach (AutomationElement m in root.FindAll(TreeScope.Descendants, Is(ControlType.Menu))) foreach (AutomationElement e in m.FindAll(TreeScope.Descendants, new OrCondition(Is(ControlType.MenuItem), Is(ControlType.RadioButton), Is(ControlType.CheckBox)))) l.Add(e); return l; }
  static void Turn(string k, bool open) { string n; try { var b = Knob(k, out n); if (b == null) return; var p = (ExpandCollapsePattern)b.GetCurrentPattern(ExpandCollapsePattern.Pattern); if (open) p.Expand(); else p.Collapse(); } catch (Exception) { } }
  static bool Shut(string k) { for (int i = 0; i < 3; i++) { if (Menu().Count == 0) return true; Turn(k, false); if (Until(700, () => Menu().Count == 0 ? "" : null) != null) return true; } return false; }   // gone for sure, or its choices would be read as the next setting's
  static List<AutomationElement> Drop(string k) { Turn(k, true); return Until(1500, () => { var l = Menu(); return l.Count > 0 ? l : null; }); }
  static List<AutomationElement> Styles(out string now) {
    object p; now = ""; var l = new List<AutomationElement>(); var box = Find(ControlType.List, "Presets"); if (box == null) return l;
    foreach (AutomationElement e in box.FindAll(TreeScope.Descendants, Is(ControlType.ListItem))) { l.Add(e); if (e.TryGetCurrentPattern(SelectionItemPattern.Pattern, out p) && ((SelectionItemPattern)p).Current.IsSelected) now = e.Current.Name; }
    if (now == "") now = "Custom"; return l;
  }
  static string Read(bool menus) {
    var o = new StringBuilder("at\t" + Slider()); string now; var s = Styles(out now); if (s.Count == 0) return "stuck";
    o.Append("\nStyle\t" + now); foreach (var e in s) if (e.Current.Name != "Custom") o.Append('\t').Append(e.Current.Name);   // Custom = curves drawn by hand, in Spotify
    foreach (string k in Knobs) { var b = Knob(k, out now); if (b == null) continue; o.Append("\n" + k + "\t" + now);
      if (menus && b.Current.IsEnabled) { var l = Drop(k); if (l != null) foreach (var e in l) if (e.Current.Name != "Custom") o.Append('\t').Append(e.Current.Name); if (!Shut(k)) menus = false; } }
    return o.ToString();
  }
  static string Set(string k, string v) {
    string now; AutomationElement e = null;
    if (k == "Style") e = Styles(out now).Find(x => x.Current.Name == v);
    else { var b = Array.IndexOf(Knobs, k) < 0 ? null : Knob(k, out now); if (b == null || !b.Current.IsEnabled) return "none"; var l = Drop(k); if (l != null) e = l.Find(x => x.Current.Name == v); if (e == null) Shut(k); }
    if (!Click(e)) return "none"; Thread.Sleep(500);
    var save = Until(2000, () => { var x = Find(ControlType.Button, "Save"); return x != null && x.Current.IsEnabled ? x : null; }); if (save != null) Click(save); Thread.Sleep(300);
    if (Until(8000, () => Find(ControlType.Button, "Saving…") == null ? "" : null) == null) return "stuck";
    return Until(2500, () => { string n; if (k == "Style") Styles(out n); else Knob(k, out n); return n == v ? n : null; }) == null || root.FindFirst(TreeScope.Descendants, Named("We're having trouble saving this transition. Please check your connection and try again.")) != null ? "stuck" : null;
  }

  static string Run(string[] a) {
    IntPtr h = IntPtr.Zero; foreach (var p in Process.GetProcessesByName(Environment.GetEnvironmentVariable("SPTRANS_APP") ?? "Spotify")) if (p.MainWindowHandle != IntPtr.Zero) h = p.MainWindowHandle;   // SPTRANS_APP: a stand-in, for tests
    if (h == IntPtr.Zero) return "closed"; root = AutomationElement.FromHandle(h); object q;
    bool queue = Find(ControlType.TabItem, "Queue") != null;
    if (Environment.GetEnvironmentVariable("SPTRANS_APP") == null) Process.Start(new ProcessStartInfo(a[0]) { UseShellExecute = true }); Thread.Sleep(700);
    try {
      if (a.Length == 2) return State(a[1]);
      var chip = Until(5000, () => Chip(a[1], a[2])); string was = null;
      for (int i = 0; chip == null && i < 40 && last != null && end != was; i++) { was = end; try { if (last.TryGetCurrentPattern(ScrollItemPattern.Pattern, out q)) ((ScrollItemPattern)q).ScrollIntoView(); } catch (Exception) { } Thread.Sleep(350); chip = Until(900, () => Chip(a[1], a[2])); }
      if (chip == null) return "none"; if (!chip.Current.IsEnabled) return "off";
      string before = Slider(); if (chip.TryGetCurrentPattern(TogglePattern.Pattern, out q) && ((TogglePattern)q).Current.ToggleState != ToggleState.On) { ((TogglePattern)q).Toggle(); Thread.Sleep(500); }
      string prev = null, now = null; int same = 0; var w = Stopwatch.StartNew();
      while (true) { string v = null; try { v = Slider() ?? (Styles(out now).Count > 0 && now == "No transition" ? "none" : null); } catch (Exception) { } same = v != null && v == prev ? same + 1 : 0; prev = v; if (same >= 2 && (v != before || w.ElapsedMilliseconds > 2500)) break; if (w.ElapsedMilliseconds > 7000) return "stuck"; Thread.Sleep(150); }
      if (a.Length == 6 && a[3] == "set") { string bad = Set(a[4], a[5]); if (bad != null) return bad; Thread.Sleep(300); }
      return Read(a.Length == 4 && a[3] == "menus");
    } finally {
      if (Find(ControlType.List, "Presets") != null || Slider() != null) { Press("Close"); Thread.Sleep(300); Press("Discard"); }   // the transition's panel, or it would stay open where the queue was. Discard: only asked when a change wasn't saved
      Press("Go back"); if (queue && Find(ControlType.TabItem, "Queue") == null) Press("Queue");
    }
  }
  static void Main(string[] a) { Console.SetOut(new System.IO.StreamWriter(Console.OpenStandardOutput(), new UTF8Encoding(false))); string r; try { r = Run(a); } catch (Exception e) { r = "stuck"; Console.Error.Write(e); } Console.Out.Write(r); Console.Out.Flush(); }
}
