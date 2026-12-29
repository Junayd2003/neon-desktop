// Reads followers, profiles and friends' listening activity off the Spotify app's own pages: the Web API has no door to them, but the pages can be read the way a screen reader does.
// In: spotify:user:<id>[:followers], spotify:artist:<id> and / or "activity". A profile or artist page is followed by a line "#more", then the full lists behind its "Show all" links. Out (stdout, UTF-8): per argument a line "#<argument>", then "<type>\t<name>\t<address>" for each thing on it (sp-social.js makes sense of them),
// or "closed" (app not running). It presses nothing but the Listening activity button, and leaves the app on the page it was on
// The window must be open but not seen: main.js runs this while tools/spghost.exe keeps it invisible
// shortcut: finds things by their English names, add other languages if the Spotify app is ever switched
using System; using System.Collections.Generic; using System.Diagnostics; using System.Text; using System.Text.RegularExpressions; using System.Threading; using System.Windows.Automation;
static class SpSocial {
  static AutomationElement root;
  static AutomationElement Find(AutomationElement e, ControlType t, string name) { return e.FindFirst(TreeScope.Descendants, new AndCondition(new PropertyCondition(AutomationElement.ControlTypeProperty, t), new PropertyCondition(AutomationElement.NameProperty, name))); }
  static T Until<T>(int ms, Func<T> f) where T : class { var w = Stopwatch.StartNew(); while (true) { T r = null; try { r = f(); } catch (Exception) { } if (r != null || w.ElapsedMilliseconds > ms) return r; Thread.Sleep(150); } }
  static void Press(AutomationElement b) { object p; if (b != null && b.Current.IsEnabled && b.TryGetCurrentPattern(InvokePattern.Pattern, out p)) ((InvokePattern)p).Invoke(); }
  static string Clean(string s) { return (s ?? "").Replace('\t', ' ').Replace('\r', ' ').Replace('\n', ' '); }
  static AutomationElement last;                 // the last link seen: scrolling to it makes a long list load more

  static List<string> Read(AutomationElement scope) {
    var o = new List<string>(); last = null; if (scope == null) return o;
    var c = new CacheRequest(); c.Add(AutomationElement.NameProperty); c.Add(AutomationElement.ControlTypeProperty); c.Add(ValuePattern.Pattern); c.Add(ValuePattern.ValueProperty);
    Func<ControlType, Condition> of = t => new PropertyCondition(AutomationElement.ControlTypeProperty, t);
    using (c.Activate()) foreach (AutomationElement e in scope.FindAll(TreeScope.Descendants, new OrCondition(of(ControlType.Group), of(ControlType.Hyperlink), of(ControlType.Text), of(ControlType.Image)))) {
      object p; string v = "", n = Clean(e.Cached.Name), t = e.Cached.ControlType.ProgrammaticName.Substring(12);
      if (t == "Hyperlink") { last = e; if (e.TryGetCachedPattern(ValuePattern.Pattern, out p)) v = Clean(((ValuePattern)p).Cached.Value); }
      if (n != "" || v != "") o.Add(t + "\t" + n + "\t" + v);
    }
    return o;
  }
  static AutomationElement Main_() { var c = new CacheRequest { TreeFilter = Automation.RawViewCondition }; AutomationElement m; using (c.Activate()) m = root.FindFirst(TreeScope.Descendants, new PropertyCondition(AutomationElement.AutomationIdProperty, "main-view")); return m; }   // nameless, so the default view of the tree skips it
  static List<string> Try(Func<AutomationElement> scope) { try { return Read(scope()); } catch (Exception) { return new List<string>(); } }
  // reads until two looks in a row agree; was = what stood there before, so an old page isn't taken for the new one
  static List<string> Settled(Func<AutomationElement> scope, string was, int ms) {
    var w = Stopwatch.StartNew(); string prev = null; int same = 0; List<string> l;
    while (true) { l = Try(scope); string s = string.Join("\n", l.ToArray()); same = s == prev && l.Exists(x => x.StartsWith("Hyperlink")) ? same + 1 : 0; prev = s;
      if (w.ElapsedMilliseconds > ms || same >= 2 && (s != was || w.ElapsedMilliseconds > 2500)) return l; Thread.Sleep(250); }
  }
  static readonly Stopwatch Clock = Stopwatch.StartNew(); const int Budget = 40000;   // ms for everything: the app is out of sight meanwhile, and other jobs wait
  static int moved = 0;
  static void More(Func<AutomationElement> scope, List<string> all) {   // long lists only hold what's near the screen: scroll on and add what's new
    var seen = new HashSet<string>(all); int none = 0;
    while (last != null && Clock.ElapsedMilliseconds < Budget) { object p; try { if (!last.TryGetCurrentPattern(ScrollItemPattern.Pattern, out p)) return; ((ScrollItemPattern)p).ScrollIntoView(); } catch (Exception) { return; }
      Thread.Sleep(450); int n = 0; foreach (var x in Try(scope)) if (x.StartsWith("Hyperlink") && seen.Add(x)) { all.Add(x); n++; } none = n == 0 ? none + 1 : 0; if (none == 2) return; }   // twice nothing new = the end; once can be a slow load
  }

  static List<string> Down(List<string> l) {   // an artist page fills its lower shelves only once they come into view
    for (int i = 0; i < 4 && last != null; i++) { object p; try { if (!last.TryGetCurrentPattern(ScrollItemPattern.Pattern, out p)) break; ((ScrollItemPattern)p).ScrollIntoView(); } catch (Exception) { break; }
      Thread.Sleep(600); var n = Settled(Main_, null, 2500); if (n.Count <= l.Count) break; l = n; }
    return l;
  }
  static List<string> Visit(string a, out bool there) {
    string was = string.Join("\n", Try(Main_).ToArray()); Process.Start(new ProcessStartInfo(a) { UseShellExecute = true }); var l = Settled(Main_, was, 8000);
    there = string.Join("\n", l.ToArray()) != was; if (there) moved++; return l;
  }
  static void Print(string a, List<string> l) { Console.Out.Write("#" + a + "\n"); foreach (var x in l) Console.Out.Write(x + "\n"); Console.Out.Flush(); }
  static void Run(string[] args) {
    IntPtr h = IntPtr.Zero; foreach (var p in Process.GetProcessesByName("Spotify")) if (p.MainWindowHandle != IntPtr.Zero) h = p.MainWindowHandle;
    if (h == IntPtr.Zero) { Console.Out.Write("closed\n"); return; }
    root = AutomationElement.FromHandle(h); Until(4000, Main_);
    try {
      foreach (var a in args) {
        if (a == "activity") {
          Func<AutomationElement> panel = () => Find(root, ControlType.Group, "Listening activity"); bool open = panel() != null, queue = Find(root, ControlType.TabItem, "Queue") != null;
          if (!open) { Press(Find(root, ControlType.Button, "Listening activity")); Until(4000, panel); }
          Print(a, Settled(panel, null, 5000));
          if (!open) { Press(Find(root, ControlType.Button, "Listening activity")); Thread.Sleep(400); if (queue && Find(root, ControlType.TabItem, "Queue") == null) Press(Find(root, ControlType.Button, "Queue")); }
        } else {
          bool there, artist = a.StartsWith("spotify:artist:"); var l = Visit(a, out there);
          if (a.EndsWith(":followers")) More(Main_, l); else if (artist) l = Down(l); Print(a, l); if (a.Split(':').Length != 3) continue;
          Print("more", new List<string>()); var subs = new List<string>();
          foreach (var x in l) { var m = Regex.Match(x, artist ? "^Hyperlink\tShow all\t.*/artist/[^/]+/(playlists|discovered-on)$" : "^Hyperlink\tShow all\t.*/user/[^/]+/(playlists|following|followers|recently-played-artists|top/tracks)$"); if (m.Success && !subs.Contains(m.Groups[1].Value)) subs.Add(m.Groups[1].Value); }
          foreach (var s in subs) { if (Clock.ElapsedMilliseconds > Budget) break; string sub = a + ":" + s.Replace('/', ':'); var f = Visit(sub, out there); if (!there) continue; More(Main_, f); Print(sub, f); }   // page didn't open: the short shelf stays
        }
      }
    } finally { for (; moved > 0; moved--) { try { Press(Find(root, ControlType.Button, "Go back")); } catch (Exception) { } Thread.Sleep(400); } }
  }
  static void Main(string[] a) { Console.SetOut(new System.IO.StreamWriter(Console.OpenStandardOutput(), new UTF8Encoding(false))); try { Run(a); } catch (Exception e) { Console.Error.Write(e); } Console.Out.Flush(); }
}
