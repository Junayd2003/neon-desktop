// Smooth volume moves on one app's sound (Spotify) through the Windows mixer, for Mix transitions. Usage: spfade.exe [process name]
// stdin: "<level 0-1000> <ms>" = go to that share of the app's own mixer volume over that time. A new line replaces a move in progress.
// Exits when the companion closes its stdin, putting the volume back first. Build: csc /target:winexe spfade.cs
using System; using System.Collections.Generic; using System.Diagnostics; using System.Runtime.InteropServices; using System.Threading;
static class SpFade {
  [ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")] class Enumerator { }
  [Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IDevEnum { [PreserveSig] int EnumAudioEndpoints(int flow, int mask, out IDevs d); }
  [Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IDevs { [PreserveSig] int GetCount(out int n); [PreserveSig] int Item(int i, out IDev d); }
  [Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IDev { [PreserveSig] int Activate(ref Guid iid, int ctx, IntPtr p, [MarshalAs(UnmanagedType.IUnknown)] out object o); }
  [Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMgr { [PreserveSig] int a(); [PreserveSig] int b(); [PreserveSig] int GetSessionEnumerator(out ISessions s); }
  [Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface ISessions { [PreserveSig] int GetCount(out int n); [PreserveSig] int GetSession(int i, [MarshalAs(UnmanagedType.IUnknown)] out object s); }
  [Guid("bfb7ff88-7239-4fc9-8fa2-07c950be9c6d"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface ICtl2 { [PreserveSig] int a(); [PreserveSig] int b(); [PreserveSig] int c(); [PreserveSig] int d(); [PreserveSig] int e(); [PreserveSig] int f(); [PreserveSig] int g(); [PreserveSig] int h(); [PreserveSig] int i();
    [PreserveSig] int j(); [PreserveSig] int k(); [PreserveSig] int GetProcessId(out uint pid); }
  [Guid("87CE5498-68D6-44E5-9215-6DA47EF883D8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IVol { [PreserveSig] int SetMasterVolume(float v, ref Guid ctx); [PreserveSig] int GetMasterVolume(out float v); }

  static Guid none = Guid.Empty; static string app = "Spotify"; static float level = 1f;
  static List<KeyValuePair<IVol, float>> held = new List<KeyValuePair<IVol, float>>();   // each stream and its own volume, noted when a fade leaves full
  static void Find() {
    held.Clear(); var pids = new HashSet<uint>(); foreach (var p in Process.GetProcessesByName(app)) pids.Add((uint)p.Id);
    IDevs ds; int n; if (((IDevEnum)new Enumerator()).EnumAudioEndpoints(0, 1, out ds) != 0) return; ds.GetCount(out n);
    for (int i = 0; i < n; i++) { IDev d; object o; ISessions ss; int m; Guid g = typeof(IMgr).GUID; if (ds.Item(i, out d) != 0 || d.Activate(ref g, 23, IntPtr.Zero, out o) != 0 || ((IMgr)o).GetSessionEnumerator(out ss) != 0) continue; ss.GetCount(out m);
      for (int j = 0; j < m; j++) { object s; uint pid; if (ss.GetSession(j, out s) != 0) continue; var c = s as ICtl2; var v = s as IVol; if (c == null || v == null) continue; c.GetProcessId(out pid); float now;
        if (pids.Contains(pid) && v.GetMasterVolume(out now) == 0) held.Add(new KeyValuePair<IVol, float>(v, now)); } }
  }
  static void Set(float v) { level = v; foreach (var h in held) h.Key.SetMasterVolume(h.Value * v * v, ref none); }   // squared: sounds even to the ear
  [STAThread] static void Main(string[] a) {
    if (a.Length > 0) app = a[0];
    string next = null; bool end = false; var got = new AutoResetEvent(false); var gate = new object();
    var rd = new Thread(() => { string l; while ((l = Console.In.ReadLine()) != null) { lock (gate) next = l; got.Set(); } lock (gate) end = true; got.Set(); }); rd.IsBackground = true; rd.Start();
    while (true) {
      got.WaitOne(); 
      while (true) { string l; bool stop; lock (gate) { l = next; next = null; stop = end; }
        if (l == null) { if (stop) { Set(1f); return; } break; }
        var p = l.Trim().Split(' '); int to, ms; if (p.Length != 2 || !int.TryParse(p[0], out to) || !int.TryParse(p[1], out ms)) continue;
        to = Math.Max(0, Math.Min(1000, to)); ms = Math.Max(0, Math.Min(20000, ms)); if (level >= 1f) Find();
        float from = level, goal = to / 1000f; var w = Stopwatch.StartNew(); bool cut = false;
        while (w.ElapsedMilliseconds < ms && !cut) { Set(from + (goal - from) * w.ElapsedMilliseconds / ms); Thread.Sleep(12); lock (gate) cut = next != null || end; }
        if (!cut) Set(goal); }
    }
  }
}
