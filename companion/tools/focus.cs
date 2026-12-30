// Focus mode (.focus in the companion): Windows' Do Not Disturb on, and games and game launchers closed as soon as they start. Runs only while focus mode is on.
// Closing stdin ends it and puts Do Not Disturb back, so it also ends by itself if the companion crashes. In: what Do Not Disturb was before, if focus mode is being picked up again after a restart.
// Out, one a line: "was <profile>", "open <game>" (already running: left alone, closing it could lose progress), "blocked <game>", "stuck <game>" (Windows wouldn't allow it)
using System; using System.Collections.Generic; using System.Diagnostics; using System.IO; using System.Runtime.InteropServices; using System.Text; using System.Threading;
static class Focus {
  // Windows' own switch for Do Not Disturb. Not documented; alarms and your priority list still come through
  [ComImport, Guid("6bff4732-81ec-4ffb-ae67-b6c1bc29631f"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IQuiet { [return: MarshalAs(UnmanagedType.LPWStr)] string Get(); void Set([MarshalAs(UnmanagedType.LPWStr)] string p); }
  const string P = "Microsoft.QuietHoursProfile.";
  static IQuiet Quiet() { return (IQuiet)Activator.CreateInstance(Type.GetTypeFromCLSID(new Guid("f53321fa-34f8-4b7f-b9a3-361877cb94cf"))); }
  [DllImport("kernel32")] static extern IntPtr OpenProcess(int a, bool i, int id); [DllImport("kernel32")] static extern bool CloseHandle(IntPtr h);
  [DllImport("kernel32", CharSet = CharSet.Unicode)] static extern bool QueryFullProcessImageName(IntPtr h, int f, StringBuilder s, ref int n);
  static string PathOf(int id) { var h = OpenProcess(0x1000, false, id); if (h == IntPtr.Zero) return ""; try { int n = 1024; var s = new StringBuilder(n); return QueryFullProcessImageName(h, 0, s, ref n) ? s.ToString() : ""; } finally { CloseHandle(h); } }

  static readonly string[] Not = { @"\wallpaper_engine\", @"\lossless scaling\", @"\steamworks shared\", @"\robloxstudio" };
  static readonly string[] Dirs = { @"\steamapps\common\", @"\riot games\", @"\rockstar games\", @"\ubisoft game launcher\", @"\gog galaxy\", @"\epic games\launcher\", @"\xboxgames\", @":\games\", @":\emulation\", @"\tekken6-native-online\", @"\ea games\", @"\tom clancy's " };
  static readonly string[] Exes = { "steam", "epicgameslauncher", "eadesktop", "battle.net", "minecraftlauncher", "minecraft", "robloxplayerbeta", "robloxplayerlauncher", "robloxplayerinstaller" };
  static string Game(string path) {              // the game's name, or null
    string p = path.ToLowerInvariant(); if (p == "") return null; foreach (var x in Not) if (p.Contains(x)) return null;
    string exe = Path.GetFileNameWithoutExtension(path); if (Array.IndexOf(Exes, exe.ToLowerInvariant()) >= 0) return exe;
    foreach (var d in Dirs) { int i = p.IndexOf(d); if (i < 0) continue; var rest = path.Substring(i + d.Length).Split('\\'); return rest.Length > 1 && (d.EndsWith(@"\common\") || d.StartsWith(":")) ? rest[0] : exe; }
    return null;
  }
  static void Say(string s) { try { Console.Out.Write(s + "\n"); Console.Out.Flush(); } catch (Exception) { } }
  static void Main(string[] a) {
    Console.SetOut(new StreamWriter(Console.OpenStandardOutput(), new UTF8Encoding(false)));
    string was = P + "Unrestricted"; try { was = a.Length > 0 && a[0].StartsWith(P) ? a[0] : Quiet().Get(); Quiet().Set(P + "PriorityOnly"); } catch (Exception) { Say("nodnd"); } Say("was " + was);
    var end = new ManualResetEvent(false); new Thread(() => { try { while (Console.In.Read() >= 0) { } } catch (Exception) { } end.Set(); }) { IsBackground = true }.Start();
    int me = Process.GetCurrentProcess().SessionId; var seen = new HashSet<int>(); bool first = true;
    do {
      var now = new HashSet<int>(); var said = new HashSet<string>();
      foreach (var p in Process.GetProcesses()) using (p) { try {
        now.Add(p.Id); if (seen.Contains(p.Id) || p.SessionId != me) continue; string g = Game(PathOf(p.Id)); if (g == null) continue;
        if (first) { if (said.Add(g)) Say("open " + g); continue; }
        string r = "blocked "; try { p.Kill(); } catch (Exception) { r = p.HasExited ? "blocked " : "stuck "; } if (said.Add(g)) Say(r + g);
      } catch (Exception) { } }
      seen = now; first = false;
    } while (!end.WaitOne(1000));
    try { Quiet().Set(was); } catch (Exception) { }
  }
}
