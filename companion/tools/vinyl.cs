// Plays Spotify through a record: takes its sound (only its own, through Windows' per-app capture), keeps the last 87 s in memory and plays them at whatever speed the platter turns,
// backwards too, with a little warmth and surface noise. Nothing is written to disk. It runs a few seconds behind Spotify: that is the music a faster record can run into.
// Spotify itself is turned down to a thousandth meanwhile (32-bit float sound: nothing is lost) and put back at the end. Its own volume is kept in %TEMP%\neon-vinyl.txt, for "vinyl.exe restore" after a crash.
// "run <program> mix", or "mix on" / "mix off" while running: Spotify is blending the songs itself, so it is left alone and heard directly. The record only listens, and takes over while it is held (mode 2).
// stdin: "hand <speed>" (1 = normal, -1 = backwards), "free", "pause", "play", "lift" (another song was asked for: needle up until it comes, 1.2 s at most), "skip" (here it is: drop what is buffered). "base <speed>" = the speed it turns at by itself, .5 to 1.5 (above 1 it uses up what is buffered, so now and then it goes back a few beats, to where the music matches best, and blends over: Plan), "rest on|off" = Spotify is paused so a slow record can catch up: play on, keep the silence off the record. End of stdin = fade out, put Spotify back, leave. stdout: "lag <seconds>"
// Build: csc /target:winexe vinyl.cs. Test: vinyl.test.cs ("probe" writes what a program plays to a file)
using System; using System.Collections.Generic; using System.Diagnostics; using System.Globalization; using System.IO; using System.Runtime.InteropServices; using System.Threading;
public static class Vinyl {
  [ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")] class Enumerator { }
  [Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IDevEnum { [PreserveSig] int EnumAudioEndpoints(int flow, int mask, out IDevs d); [PreserveSig] int GetDefaultAudioEndpoint(int flow, int role, out IDev d); }
  [Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IDevs { [PreserveSig] int GetCount(out int n); [PreserveSig] int Item(int i, out IDev d); }
  [Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IDev { [PreserveSig] int Activate(ref Guid iid, int ctx, IntPtr p, [MarshalAs(UnmanagedType.IUnknown)] out object o); [PreserveSig] int OpenPropertyStore(int a, out IntPtr p); [PreserveSig] int GetId([MarshalAs(UnmanagedType.LPWStr)] out string id); }
  [Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMgr { [PreserveSig] int a(); [PreserveSig] int b(); [PreserveSig] int GetSessionEnumerator(out ISessions s); }
  [Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface ISessions { [PreserveSig] int GetCount(out int n); [PreserveSig] int GetSession(int i, [MarshalAs(UnmanagedType.IUnknown)] out object s); }
  [Guid("bfb7ff88-7239-4fc9-8fa2-07c950be9c6d"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface ICtl2 { [PreserveSig] int a(); [PreserveSig] int b(); [PreserveSig] int c(); [PreserveSig] int d(); [PreserveSig] int e(); [PreserveSig] int f(); [PreserveSig] int g(); [PreserveSig] int h(); [PreserveSig] int i(); [PreserveSig] int j(); [PreserveSig] int k(); [PreserveSig] int GetProcessId(out uint pid); }
  [Guid("87CE5498-68D6-44E5-9215-6DA47EF883D8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IVol { [PreserveSig] int SetMasterVolume(float v, ref Guid ctx); [PreserveSig] int GetMasterVolume(out float v); }
  [Guid("1CB9AD4C-DBFA-4c32-B178-C2F568A703B2"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IClient { [PreserveSig] int Initialize(int share, uint flags, long dur, long period, IntPtr fmt, IntPtr s); [PreserveSig] int GetBufferSize(out int n); [PreserveSig] int GetStreamLatency(out long l); [PreserveSig] int GetCurrentPadding(out int n);
    [PreserveSig] int IsFormatSupported(int s, IntPtr f, IntPtr c); [PreserveSig] int GetMixFormat(out IntPtr f); [PreserveSig] int GetDevicePeriod(out long a, out long b); [PreserveSig] int Start(); [PreserveSig] int Stop(); [PreserveSig] int Reset(); [PreserveSig] int SetEventHandle(IntPtr h); [PreserveSig] int GetService(ref Guid iid, [MarshalAs(UnmanagedType.IUnknown)] out object o); }
  [Guid("C8ADBD64-E71E-48a0-A4DE-185C395CD317"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface ICapture { [PreserveSig] int GetBuffer(out IntPtr p, out int n, out int flags, out long a, out long b); [PreserveSig] int ReleaseBuffer(int n); [PreserveSig] int GetNextPacketSize(out int n); }
  [Guid("F294ACFC-3146-4483-A7BF-ADDCA7C260E2"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IRender { [PreserveSig] int GetBuffer(int n, out IntPtr p); [PreserveSig] int ReleaseBuffer(int n, int flags); }
  [Guid("72A22D78-CDE4-431D-B8CC-843A71199B6D"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] public interface IAsyncOp { [PreserveSig] int GetActivateResult(out int hr, [MarshalAs(UnmanagedType.IUnknown)] out object o); }
  [ComImport, Guid("41D949AB-9862-444A-80F6-C261334DA5EB"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] public interface IDone { void ActivateCompleted(IAsyncOp op); }
  [ComImport, Guid("94ea2b94-e9cc-49e0-c0ff-ee64ca8f5b90"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] public interface IAgile { }
  [ComVisible(true)] public class Done : IDone, IAgile { public ManualResetEvent ev = new ManualResetEvent(false); public void ActivateCompleted(IAsyncOp op) { ev.Set(); } }
  [DllImport("mmdevapi.dll", CharSet = CharSet.Unicode)] static extern int ActivateAudioInterfaceAsync(string path, ref Guid iid, IntPtr p, IDone done, out IAsyncOp op);
  [DllImport("avrt.dll", CharSet = CharSet.Unicode)] static extern IntPtr AvSetMmThreadCharacteristicsW(string n, ref int i);
  [DllImport("ntdll.dll")] static extern int NtQueryInformationProcess(IntPtr h, int c, IntPtr[] info, int len, out int got);

  const int SR = 48000, SIZE = 1 << 22, MASK = SIZE - 1; const float QUIET = .001f; static Guid none = Guid.Empty; static string app = "Spotify"; static readonly string NOTE = Path.Combine(Path.GetTempPath(), "neon-vinyl.txt");
  static readonly float[] ringL = new float[SIZE], ringR = new float[SIZE]; static long write; static volatile bool paused, ending, silentEnd, mix, cut, rest; static double cruise = 1; static volatile int mode;   // mode 0: everything plays through the record; 1: Spotify itself is heard; 2: like 1, with the record in someone's hand
  static bool post = true; static readonly AutoResetEvent poke = new AutoResetEvent(false); static bool Held() { lock (gate) return handAt >= 0 && Stopwatch.GetTimestamp() - handAt < Stopwatch.Frequency * .4; }   // post: turning Spotify down also turns down what we hear of it
  static volatile string order; static double hand; static long handAt = -1; static readonly object gate = new object();
  static volatile float back = 1f / QUIET, heard; static float own = 1f;

  static IntPtr Format() { IntPtr f = Marshal.AllocHGlobal(18); Marshal.WriteInt16(f, 0, 3); Marshal.WriteInt16(f, 2, 2); Marshal.WriteInt32(f, 4, SR); Marshal.WriteInt32(f, 8, SR * 8); Marshal.WriteInt16(f, 12, 8); Marshal.WriteInt16(f, 14, 32); Marshal.WriteInt16(f, 16, 0); return f; }   // 32-bit float, stereo
  static int Parent(Process p) { try { var i = new IntPtr[6]; int g; return NtQueryInformationProcess(p.Handle, 0, i, IntPtr.Size * 6, out g) == 0 ? (int)i[5] : 0; } catch { return 0; } }
  static int Root() { var all = Process.GetProcessesByName(app); var ids = new HashSet<int>(); foreach (var p in all) ids.Add(p.Id); foreach (var p in all) if (!ids.Contains(Parent(p))) return p.Id; return 0; }
  static List<IVol> Volumes() {
    var r = new List<IVol>(); var pids = new HashSet<uint>(); foreach (var p in Process.GetProcessesByName(app)) pids.Add((uint)p.Id); IDevs ds; int n; if (((IDevEnum)new Enumerator()).EnumAudioEndpoints(0, 1, out ds) != 0) return r; ds.GetCount(out n);
    for (int i = 0; i < n; i++) { IDev d; object o; ISessions ss; int m; Guid g = typeof(IMgr).GUID; if (ds.Item(i, out d) != 0 || d.Activate(ref g, 23, IntPtr.Zero, out o) != 0 || ((IMgr)o).GetSessionEnumerator(out ss) != 0) continue; ss.GetCount(out m);
      for (int j = 0; j < m; j++) { object s; uint pid; if (ss.GetSession(j, out s) != 0) continue; var c = s as ICtl2; var v = s as IVol; if (c == null || v == null) continue; c.GetProcessId(out pid); if (pids.Contains(pid)) r.Add(v); } }
    return r;
  }
  // Spotify down, or back. A volume that is not ours any more (someone moved it in the mixer) becomes the new own volume
  static bool Hush() { bool moved = false; foreach (var v in Volumes()) { float now; if (v.GetMasterVolume(out now) != 0) continue; if (now > own * QUIET * 1.5f) { if (!File.Exists(NOTE) || now > .01f) { own = now; File.WriteAllText(NOTE, own.ToString("R", CultureInfo.InvariantCulture)); }
        for (int i = 1; i <= 10; i++) { v.SetMasterVolume(now * (float)Math.Pow(own * QUIET / now, i / 10.0), ref none); Thread.Sleep(8); } moved = true; } } return moved; }
  static void Restore() { float o = 1f; try { if (!File.Exists(NOTE)) return; float.TryParse(File.ReadAllText(NOTE), NumberStyles.Float, CultureInfo.InvariantCulture, out o); } catch { } if (!(o > 0 && o <= 1)) o = 1f; var all = Volumes(); if (all.Count == 0) return; float now; all.RemoveAll(v => v.GetMasterVolume(out now) == 0 && now > o * .5f);   // closed: keep the note, Windows remembers the low volume
    for (int i = 1; i <= 10; i++) { foreach (var v in all) v.SetMasterVolume(o * i * i / 100f, ref none); Thread.Sleep(15); } try { File.Delete(NOTE); } catch { } }

  static IClient Listen(int pid, AutoResetEvent ev, out ICapture cap) {
    cap = null; IntPtr blob = Marshal.AllocHGlobal(12), pv = Marshal.AllocHGlobal(24); Marshal.WriteInt32(blob, 0, 1); Marshal.WriteInt32(blob, 4, pid); Marshal.WriteInt32(blob, 8, 0); for (int i = 0; i < 24; i += 4) Marshal.WriteInt32(pv, i, 0); Marshal.WriteInt16(pv, 0, 65); Marshal.WriteInt32(pv, 8, 12); Marshal.WriteIntPtr(pv, 16, blob);
    Guid g = typeof(IClient).GUID; var done = new Done(); IAsyncOp op; int hr; object o; if (ActivateAudioInterfaceAsync("VAD\\Process_Loopback", ref g, pv, done, out op) != 0 || !done.ev.WaitOne(3000)) return null; op.GetActivateResult(out hr, out o); if (hr != 0 || o == null) return null;
    var c = (IClient)o; IntPtr f = Format(); if (c.Initialize(0, 0x88060000, 400000, 0, f, IntPtr.Zero) != 0) return null; c.SetEventHandle(ev.SafeWaitHandle.DangerousGetHandle()); g = typeof(ICapture).GUID; if (c.GetService(ref g, out o) != 0) return null; cap = (ICapture)o; return c.Start() == 0 ? c : null;
  }
  static void Capture(int pid, Action<float[], int> take) {
    var ev = new AutoResetEvent(false); ICapture cap; var c = Listen(pid, ev, out cap); if (c == null) { Console.WriteLine("deaf"); return; } int x = 0; AvSetMmThreadCharacteristicsW("Pro Audio", ref x); var buf = new float[SR * 2];
    while (!silentEnd) { ev.WaitOne(200); int n; while (cap.GetNextPacketSize(out n) == 0 && n > 0) { IntPtr p; int fl; long a, b; if (cap.GetBuffer(out p, out n, out fl, out a, out b) != 0) break; n = Math.Min(n, SR); if ((fl & 2) != 0) Array.Clear(buf, 0, n * 2); else Marshal.Copy(p, buf, 0, n * 2); cap.ReleaseBuffer(n); take(buf, n); }
      if (pid != 0 && Gone(pid)) break; }
    c.Stop(); Marshal.ReleaseComObject(cap); Marshal.ReleaseComObject(c);
  }
  static int goneN; static bool Gone(int pid) { if (++goneN % 200 != 0) return false; try { return Process.GetProcessById(pid).HasExited; } catch { return true; } }
  static void Keep(float[] b, int n) { float k = back, top = 0; for (int i = 0; i < n * 2; i++) top = Math.Max(top, Math.Abs(b[i])); if (k > 1 && top > QUIET * 3) k = 1;   // turned up behind our back: already loud enough
    if (paused || rest) { bool any = false; for (int i = 0; i < n * 2 && !any; i++) any = Math.Abs(b[i]) * k > 1e-5f; if (!any) return; }   // paused: don't fill the record with silence
    long w = Interlocked.Read(ref write); bool join = cut; cut = false; if (join) for (int i = 1; i <= 240 && i <= w; i++) { int j = (int)((w - i) & MASK); ringL[j] *= (i - 1) / 240f; ringR[j] *= (i - 1) / 240f; }   // a moment is missing here: no click
    for (int i = 0; i < n; i++) { int j = (int)((w + i) & MASK); float f = join && i < 240 ? k * i / 240f : k; ringL[j] = b[i * 2] * f; ringR[j] = b[i * 2 + 1] * f; } Interlocked.Exchange(ref write, w + n); }

  // reading between the samples: a windowed sinc, wider above normal speed so nothing folds back as hiss
  const int HALF = 8, FINE = 512; static readonly float[] sinc = Table();
  static float[] Table() { var t = new float[HALF * FINE + 2]; for (int i = 0; i < t.Length; i++) { double x = (double)i / FINE, w = x >= HALF ? 0 : .5 + .5 * Math.Cos(Math.PI * x / HALF); t[i] = (float)(x == 0 ? 1 : Math.Sin(Math.PI * x) / (Math.PI * x) * w); } return t; }
  static void Read(double at, double speed, out float l, out float r) {
    double k = 1 / Math.Max(1, Math.Min(4, Math.Abs(speed))); int half = (int)Math.Ceiling(HALF / k); long c = (long)Math.Floor(at); double sl = 0, sr = 0, sw = 0;
    for (long i = c - half + 1; i <= c + half; i++) { double x = Math.Abs(at - i) * k * FINE; int q = (int)x; if (q >= HALF * FINE) continue; double w = sinc[q] + (sinc[q + 1] - sinc[q]) * (x - q); int j = (int)(i & MASK); sl += ringL[j] * w; sr += ringR[j] * w; sw += w; }
    l = (float)(sl / sw); r = (float)(sr / sw);
  }

  // how far back (in samples) the music sounds most like it does at `at`: 1.2 to 8 s. 0 = not enough of this song yet. Takes some ms, so it runs beside the sound (want -> found)
  static volatile bool want; static double wantAt, found;
  static double Plan(double at) {
    const int D = 24, N = SR / D; long end = (long)at; int far = (int)Math.Min(8.0 * N, (end - from) / (double)D - N - 50), near = N * 6 / 5; if (far < near) return 0;
    var x = new float[far + N]; long s0 = end - (long)x.Length * D; for (int i = 0; i < x.Length; i++) { float v = 0; for (int j = 0; j < D; j++) { int q = (int)((s0 + i * D + j) & MASK); v += ringL[q] + ringR[q]; } x[i] = v; }
    double e = 0, own = 1e-9, best = -9; int b = near; for (int i = 0; i < N; i++) { own += x[far + i] * x[far + i]; e += x[far - near + i] * x[far - near + i]; }
    for (int d = near; d <= far; d++) { double c = 0; int o = far - d; for (int i = 0; i < N; i++) c += x[far + i] * x[o + i]; double k = c / Math.Sqrt(own * Math.Max(e, 1e-9)) + .012 * d / N; if (k > best) { best = k; b = d; }   // a little rather far than near: fewer jumps
      if (o > 0) e += x[o - 1] * x[o - 1] - x[o + N - 1] * x[o + N - 1]; }
    best = -1e9; int fine = b * D; for (int d = b * D - D; d <= b * D + D; d++) { double c = 0; for (int i = 1; i <= 7200; i += 2) c += ringL[(int)((end - i) & MASK)] * ringL[(int)((end - i - d) & MASK)]; if (c > best) { best = c; fine = d; } }
    return fine;
  }

  // ---- the record
  static double read, rate, lagS, old, blend; static bool hopped; static long from, upTill, planAt; static int state; static double gain, gainTo = 1, fill = 2.5, wob, env, lpL, lpR, dcL, dcR, pop, popLp, hiss; static readonly Random rnd = new Random(); static long clock;   // state 0: the needle is down, waiting for music; 1: playing; 2: lifting for a skip
  static void Fill(float[] o, int n) {
    string cmd = Interlocked.Exchange(ref order, null); int md = mode; if (md == 0 && cmd != null) { upTill = cmd == "lift" ? clock + SR * 6 / 5 : 0; if (state == 1) state = 2; else if (state == 0) from = -1; } bool held; double h, own1; lock (gate) { h = hand; held = handAt >= 0 && Stopwatch.GetTimestamp() - handAt < Stopwatch.Frequency * .4; if (mode == 0) own1 = cruise; else own1 = 1; }
    long w = Interlocked.Read(ref write); if (md == 1 && gain <= 0) { state = 1; rate = 1; read = Math.Max(0, w - SR / 4); hopped = false; blend = 0; }   // ready to take over where Spotify is
    double ahead = (w - 40 - read) / SR, behind = (read - Math.Max(0, w - SIZE + SR * 2)) / SR;
    if (state == 0 && from < 0) { from = Math.Max(0, w - SR / 4); read = from; ahead = (w - 40 - read) / SR; }   // the news of the song comes a little after its sound
    if (state == 0 && upTill > clock) { if (ahead > fill) { read = w - 40 - fill * SR; from = (long)read; ahead = fill; } }
    else if (state == 0 && ahead >= fill) { state = 1; rate = 0; }
    if (md == 0) { if (!held) hopped = false; else if (ahead >= 1.5) hopped = true; } double hop = Math.Min(3, Math.Min((read - from) / SR - .1, behind - .5));
    if (state == 1 && held && h > 1.1 && ahead < (md == 2 ? .3 : 1.5) && hop > .5 && !hopped) { hopped = true; old = read; blend = 1; read -= hop * SR; ahead += hop; behind -= hop; }   // faster than live needs music to run into: the needle goes back up to 3 s (never into the song before a skip), once per grab
    if (md == 0 && state == 1 && !held && !paused && own1 > 1) { double low = .25 + (own1 - 1) / 1.5, back = Volatile.Read(ref found);
      if (ahead < low + 1 && back == 0 && !want && clock > planAt) { planAt = clock + SR / 2; wantAt = read; want = true; }
      if (ahead < low && back > 0 && read - back > from) { old = read; blend = 1; read -= back; ahead += back / SR; behind -= back / SR; Volatile.Write(ref found, 0); } } else if (!want) Volatile.Write(ref found, 0);
    double trim = md == 2 || own1 != 1 ? 0 : ahead > 7 ? .006 : ahead < 6 ? -.006 : 0, goal = state == 0 ? 0 : held ? h * own1 : paused ? 0 : own1 + trim, soft = 1 - Math.Exp(-1.0 / (SR * (state != 1 ? .06 : held ? .035 : paused ? .22 : .32)));   // a tenth of a semitone slow until there are 6 s to run into
    for (int i = 0; i < n; i++) {
      if (state == 2) { gain -= 1.0 / (SR * .18); if (gain <= 0) { gain = 0; state = 0; fill = .6; read = from = Math.Max(0, w - SR / 4); rate = 0; goal = 0; ahead = .25; } } else { double g = 1.0 / (SR * (md == 0 ? .2 : .05)); gain += Math.Max(-g, Math.Min(g, gainTo - gain)); }
      rate += (goal - rate) * soft; double hi = ahead < .1 ? Math.Max(0, (ahead - .03) / .07) : 1 + (ahead - .1) * 1.5, lo = -Math.Max(0, behind - .5) * 1.5; if (rate > hi) rate = hi; if (rate < lo) rate = lo;   // eases off before the music it has runs out, at both ends
      wob += 1.0 / SR; double sp = rate * (1 + .0006 * Math.Sin(wob * 3.49) + .00015 * Math.Sin(wob * 39)); float l = 0, r = 0; double turn = Math.Abs(rate);
      if (state != 0) { if (turn > 1e-4) { Read(read, sp, out l, out r); if (blend > 0) { float ol, or; Read(old, sp, out ol, out or); l += (float)((ol - l) * blend); r += (float)((or - r) * blend); old += sp; blend -= 1.0 / (SR * .04); } } read += sp; ahead -= sp / SR; behind += sp / SR; }
      double pick = Math.Min(1, turn / .3); pick = pick * (2 - pick);   // a needle hears movement: the slower, the quieter
      dcL += (l - dcL) * .002; dcR += (r - dcR) * .002; double a = (l - dcL * (1 - pick)) * pick, b = (r - dcR * (1 - pick)) * pick; env = Math.Max(Math.Abs(a) + Math.Abs(b), env * .99998);
      lpL += (a - lpL) * .6; lpR += (b - lpR) * .6; a = lpL + (a - lpL) * .55; b = lpR + (b - lpR) * .55;   // warmth: a softer top, and peaks that round off
      a = own * Warm(a / own); b = own * Warm(b / own);   // and so it can never be louder than Spotify at its own volume
      double dust = state == 0 ? .8 : env > .002 ? Math.Min(1, turn) : 0; if (dust > 0 && rnd.NextDouble() < 5.0 * dust / SR) { double z = rnd.NextDouble(); pop += (rnd.Next(2) * 2 - 1) * (.006 + .05 * z * z * z * z); } popLp += (pop - popLp) * .35; pop *= .86; hiss += ((rnd.NextDouble() - .5) * .006 - hiss) * .25; double s = popLp + hiss * .35 * dust;
      o[i * 2] = (float)((a + s * own) * gain); o[i * 2 + 1] = (float)((b + s * own * .8) * gain); }
    lagS = md == 1 ? 0 : ahead; clock += n;
  }
  static double Warm(double x) { double m = Math.Abs(x); return m < .5 ? x : Math.Sign(x) * (.5 + .5 * Math.Tanh((m - .5) / .5)); }
  static void Play() {
    int x = 0; AvSetMmThreadCharacteristicsW("Pro Audio", ref x); var o = new float[SR * 2]; long said = 0;
    while (true) { var ev = new AutoResetEvent(false); IDev d; object u; string id, now; Guid g = typeof(IClient).GUID; var en = (IDevEnum)new Enumerator(); int size;
      if (en.GetDefaultAudioEndpoint(0, 0, out d) != 0 || d.GetId(out id) != 0 || d.Activate(ref g, 23, IntPtr.Zero, out u) != 0) { if (ending) return; Thread.Sleep(500); continue; }
      var c = (IClient)u; if (c.Initialize(0, 0x88040000, 250000, 0, Format(), IntPtr.Zero) != 0) { if (ending) return; Thread.Sleep(500); continue; } c.SetEventHandle(ev.SafeWaitHandle.DangerousGetHandle()); c.GetBufferSize(out size); g = typeof(IRender).GUID; c.GetService(ref g, out u); var r = (IRender)u; c.Start(); long check = clock + SR;
      while (true) { ev.WaitOne(100); int pad; if (c.GetCurrentPadding(out pad) != 0) break; int n = size - pad; if (n > 0) { IntPtr p; if (r.GetBuffer(n, out p) != 0) break; Fill(o, n); Marshal.Copy(o, 0, p, n * 2); r.ReleaseBuffer(n, 0); }
        if (clock - said > SR) { said = clock; Console.WriteLine("lag " + lagS.ToString("0.00", CultureInfo.InvariantCulture)); }
        if (clock > check) { check = clock + SR; IDev e2; if (en.GetDefaultAudioEndpoint(0, 0, out e2) == 0 && e2.GetId(out now) == 0 && now != id) break; }   // another speaker was picked
        if (ending) { gainTo = 0; if (gain <= 0) { Thread.Sleep(40); c.Stop(); return; } } }
      c.Stop(); Marshal.ReleaseComObject(r); Marshal.ReleaseComObject(c); }
  }

  // ---- mix: Spotify's own sound, until the record is grabbed
  static List<IVol> vols = new List<IVol>();
  static void Watch() { vols = Volumes(); foreach (var v in vols) { float now; if (v.GetMasterVolume(out now) == 0 && now > .01f && (now != own || !File.Exists(NOTE))) { own = now; File.WriteAllText(NOTE, own.ToString("R", CultureInfo.InvariantCulture)); } } }   // noted beforehand, so grabbing never waits for the disk
  static void Take(ref bool ready) { Volatile.Write(ref ready, false); foreach (var v in vols) { float now; if (v.GetMasterVolume(out now) == 0 && now > own * QUIET) v.SetMasterVolume(own * QUIET, ref none); } mode = 2; gainTo = 1;
    for (int i = 0; i < 12; i++) { heard = 0; Thread.Sleep(20); if (heard < QUIET * 3) break; } back = post ? 1f / QUIET : own; cut = true; Volatile.Write(ref ready, true); }
  static void Give(ref bool ready) { gainTo = 0; Thread.Sleep(mode == 0 ? 230 : 80); Volatile.Write(ref ready, false); Restore(); Thread.Sleep(60); back = post ? 1f : own; mode = 1; cut = true; Watch(); Volatile.Write(ref ready, vols.Count > 0); }

  [MTAThread] static void Main(string[] a) {
    CultureInfo inv = CultureInfo.InvariantCulture; if (a.Length > 1) app = a[1]; mix = a.Length > 2 && a[2] == "mix";
    if (a.Length > 0 && a[0] == "restore") { Restore(); return; }
    if (a.Length > 3 && a[0] == "probe") { var end = Stopwatch.StartNew(); double secs = double.Parse(a[2], inv); using (var f = new BinaryWriter(File.Create(a[3]))) { var t = new Thread(() => Capture(Root(), (b, n) => { for (int i = 0; i < n * 2; i++) f.Write(b[i]); })); t.Start(); while (end.Elapsed.TotalSeconds < secs) Thread.Sleep(20); silentEnd = true; t.Join(); } return; }
    using (var one = new Mutex(false, "NeonVinyl")) { try { if (!one.WaitOne(3000)) return; } catch (AbandonedMutexException) { }
      Restore();   // left low by a crash
      var rd = new Thread(() => { string l; while ((l = Console.In.ReadLine()) != null) { var p = l.Trim().Split(' '); double v; if (p[0] == "hand" && p.Length == 2 && double.TryParse(p[1], NumberStyles.Float, inv, out v) && Math.Abs(v) <= 8) { bool first; lock (gate) { first = handAt < 0; hand = v; handAt = Stopwatch.GetTimestamp(); } if (first) poke.Set(); } else if (p[0] == "free") lock (gate) handAt = -1; else if (p[0] == "pause") paused = true; else if (p[0] == "play") paused = false; else if (p[0] == "skip" || p[0] == "lift") order = p[0]; else if (p[0] == "rest" && p.Length == 2) rest = p[1] == "on"; else if (p[0] == "base" && p.Length == 2 && double.TryParse(p[1], NumberStyles.Float, inv, out v) && v >= .5 && v <= 1.5) lock (gate) cruise = v; else if (p[0] == "mix" && p.Length == 2) { mix = p[1] == "on"; poke.Set(); } } ending = true; }); rd.IsBackground = true; rd.Start();
      var plan = new Thread(() => { while (!silentEnd) { if (want) { double f = 0; try { f = Plan(wantAt); } catch { } Volatile.Write(ref found, f); want = false; } Thread.Sleep(15); } }); plan.IsBackground = true; plan.Start();
      Thread play = null, cap = null; bool ready = false;
      try { while (!ending) {
          int pid = Root(); if (pid != 0 && (cap == null || !cap.IsAlive)) { int id = pid; cap = new Thread(() => { try { Capture(id, (b, n) => { float m = heard; for (int i = 0; i < n * 2; i++) m = Math.Max(m, Math.Abs(b[i])); heard = m; if (Volatile.Read(ref ready)) Keep(b, n); }); } catch { } }); cap.IsBackground = true; cap.Start(); Thread.Sleep(300); }
          bool on = pid != 0 && cap != null && cap.IsAlive;
          if (mix) { if (on && mode == 0) Give(ref ready); else if (on && mode == 1) { Watch(); Volatile.Write(ref ready, vols.Count > 0); } }
          else if (mode != 0 && ready) Volatile.Write(ref ready, false);   // back to playing everything through the record
          if (mix) { } else if (on && !ready) {   // take over only once music is heard, and see what turning Spotify down does to what we hear: that decides how much to turn it up again
            heard = 0; Thread.Sleep(400); float was = heard; if (was > .0005f && Hush()) { Thread.Sleep(250); heard = 0; Thread.Sleep(400); post = heard < was * .05f; back = post ? 1f / QUIET : own; cut = true; Volatile.Write(ref ready, true); if (mode != 0) { mode = 0; order = "skip"; gainTo = 1; } } }
          else if (ready && on && Hush()) order = "skip";
          if (play == null && ready) { read = Interlocked.Read(ref write); play = new Thread(Play); play.IsBackground = true; play.Priority = ThreadPriority.Highest; play.Start(); }
          for (int i = 0; i < 20 && !ending && (mix ? mode != 0 : mode == 0 || i < 4); i++) { if (mix && mode == 1 && ready && Held()) Take(ref ready); else if (mode == 2 && !Held()) Give(ref ready); if (poke.WaitOne(mode == 2 ? 20 : 50) && !mix && mode != 0) break; } }
        if (play != null) play.Join(1500); }
      finally { silentEnd = true; Restore(); } }
  }
}
