// Plays Spotify through a record: takes its sound (only its own, through Windows' per-app capture), keeps the last 5:50 minutes in memory and plays them at whatever speed the platter turns,
// backwards too, with a little warmth and surface noise. Nothing is written to disk. It runs a few seconds behind Spotify: that is the music a faster record can run into.
// Spotify itself is turned down to a thousandth meanwhile (32-bit float sound: nothing is lost) and put back at the end. Its own volume is kept in %TEMP%\neon-vinyl.txt, for "vinyl.exe restore" after a crash.
// "run <program> mix", or "mix on" / "mix off" while running: Spotify is blending the songs itself, so it is left alone and heard directly. The record only listens.
// "run <program> plain" = no record at all: the sound goes straight through, about a tenth of a second late, for the sound stage (stage.cs).
// "stage <name=value ...>" = the sound stage, "levels on/off" = say "lv <8 numbers>" 20 times a second. Says "phones 1" or "phones 0" for the speakers in use
// stdin, turning: "hand <speed>" (1 = normal, -1 = backwards), "free", "span <from> <to> <stored from>" = how far the needle may go, "aim <needle>" = put it there.
//   Spotify keeps playing meanwhile. Where nothing is stored the record asks: "want <needle> <1 = turning backwards>". Answer: "away" (what Spotify plays now is not for the record), then "fresh <needle> <1 = backwards>" (after the next silence comes the sound of that place; "joined <needle now>" when it does) or "lost" (it won't)
//   "join <seconds>" = Spotify was paused and sent back that much: after the silence its sound goes over the same music on the record, so the pause and its fades are not on it
// stdin, playing: "pause", "play", "lift" (another song was asked for: needle up until it comes, 1.2 s at most), "skip" (here it is: drop what is buffered), "close" = catch up with Spotify unheard, "base <speed>" = the speed it turns at by itself, .5 to 1.5 (above 1 it uses up what is buffered; from then on only the pitch stays up: Slip), "vol <gain>" = louder or quieter than what Spotify delivers, at once (only while everything plays through the record), "rest on|off" = Spotify is paused so a slow record can catch up: play on, keep the silence off the record. End of stdin = fade out, put Spotify back, leave
// stdout: "land <needle>" = let go there; once a second and 20 times while it is held: "lag <seconds> <needle> <taken in> <speed>", the middle two in seconds of music since the start
// Build: csc /target:winexe vinyl.cs stage.cs. Test: vinyl.test.cs ("probe" writes what a program plays to a file)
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

  const int SR = 48000, SIZE = 1 << 24, MASK = SIZE - 1; const float QUIET = .001f; static Guid none = Guid.Empty; static string app = "Spotify"; static readonly string NOTE = Path.Combine(Path.GetTempPath(), "neon-vinyl.txt");
  static readonly float[] ringL = new float[SIZE], ringR = new float[SIZE]; static long write; static volatile bool paused, ending, silentEnd, mix, cut, rest; static double cruise = 1, loud = 1, loudNow = 1; static volatile bool swift; static volatile int mode;   // mode 0: everything plays through the record; 1: Spotify itself is heard
  static bool post = true; static readonly AutoResetEvent poke = new AutoResetEvent(false); static bool Held() { lock (gate) return handAt >= 0 && Stopwatch.GetTimestamp() - handAt < Stopwatch.Frequency * 1.2; }   // post: turning Spotify down also turns down what we hear of it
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
    var c = (IClient)o; IntPtr f = Format(); if (c.Initialize(0, 0x88060000, 2000000, 0, f, IntPtr.Zero) != 0) return null; c.SetEventHandle(ev.SafeWaitHandle.DangerousGetHandle()); g = typeof(ICapture).GUID; if (c.GetService(ref g, out o) != 0) return null; cap = (ICapture)o; return c.Start() == 0 ? c : null;
  }
  static void Capture(int pid, Action<float[], int> take) {
    var ev = new AutoResetEvent(false); ICapture cap; var c = Listen(pid, ev, out cap); if (c == null) { Console.WriteLine("deaf"); return; } int x = 0; AvSetMmThreadCharacteristicsW("Pro Audio", ref x); var buf = new float[SR * 2];
    while (!silentEnd) { ev.WaitOne(200); int n; while (cap.GetNextPacketSize(out n) == 0 && n > 0) { IntPtr p; int fl; long a, b; if (cap.GetBuffer(out p, out n, out fl, out a, out b) != 0) break; n = Math.Min(n, SR); if ((fl & 2) != 0) Array.Clear(buf, 0, n * 2); else Marshal.Copy(p, buf, 0, n * 2); cap.ReleaseBuffer(n); take(buf, n); }
      if (pid != 0 && Gone(pid)) break; }
    c.Stop(); Marshal.ReleaseComObject(cap); Marshal.ReleaseComObject(c);
  }
  static int goneN; static bool Gone(int pid) { if (++goneN % 200 != 0) return false; try { return Process.GetProcessById(pid).HasExited; } catch { return true; } }
  static void Keep(float[] b, int n) { float k = back, top = 0; for (int i = 0; i < n * 2; i++) top = Math.Max(top, Math.Abs(b[i])); if (k > 1 && top > QUIET * 3) k = 1;   // turned up behind our back: already loud enough
    bool any = false; for (int i = 0; i < n * 2 && !any; i++) any = Math.Abs(b[i]) * k > 1e-5f; quiet = any ? 0 : quiet + n; int ar = arm; if (ar == 1 && quiet >= SR * 3 / 100) arm = ar = 2;
    if (!any && (paused || rest || away || ar != 0)) return;   // paused: don't fill the record with silence
    if (ar == 2) { arm = 0; away = false; if (double.IsNaN(freshX)) { sn = 0; Interlocked.Exchange(ref joinAt, Math.Max(0, Interlocked.Read(ref write) - joinBack)); } else { cut = true; Interlocked.Exchange(ref joinAt, -1); Interlocked.Exchange(ref landed, Interlocked.Read(ref write)); } }
    if (away) return;
    if (Interlocked.Read(ref joinAt) >= 0) { int m = Math.Min(n, SR / 2 - sn); for (int i = 0; i < m * 2; i++) sb[sn * 2 + i] = b[i] * k; sn += m; if (sn >= SR / 2) Join(); return; }
    long w = Interlocked.Read(ref write); bool join = cut; cut = false; if (join) for (int i = 1; i <= 240 && i <= w; i++) { int j = (int)((w - i) & MASK); ringL[j] *= (i - 1) / 240f; ringR[j] *= (i - 1) / 240f; }   // a moment is missing here: no click
    for (int i = 0; i < n; i++) { int j = (int)((w + i) & MASK); float f = join && i < 240 ? k * i / 240f : k; ringL[j] = b[i * 2] * f; ringR[j] = b[i * 2 + 1] * f; } top = Math.Max(top, w + n); Interlocked.Exchange(ref write, w + n); }
  // Spotify was paused and sent back a little: its sound goes over the same music on the record. The exact spot is found by comparing the two, so nothing is heard of it. LEAD: Spotify fades in after a pause, that part isn't used
  static volatile int arm, joinBack; static volatile bool away; static double freshX = double.NaN; static bool freshBack; static long landed = -1; static int quiet; const int LEAD = SR * 7 / 20;   // arm 1: waiting for silence, 2: the next sound is the one asked for
  static long joinAt = -1, top; static readonly float[] sb = new float[SR]; static int sn;
  static void Join() { long w = Interlocked.Read(ref write), at = Align(Interlocked.Read(ref joinAt) + LEAD); int s = LEAD; if (at < 0) { at = w; s = 0; } else { long a = Math.Min(w, Math.Max(at, (long)read + SR / 10)); s = (int)Math.Min(sn, LEAD + a - at); at = a; }   // not the same music: it simply comes next
    for (int i = 0; s + i < sn; i++) { int j = (int)((at + i) & MASK); float f = at + i < w ? Math.Min(1, i / (SR / 10f)) : s == 0 ? Math.Min(1, i / 240f) : 1; if (at + i >= w) ringL[j] = ringR[j] = 0; ringL[j] += (sb[(s + i) * 2] - ringL[j]) * f; ringR[j] += (sb[(s + i) * 2 + 1] - ringR[j]) * f; } top = Math.Max(top, Math.Max(w, at + sn - s)); Interlocked.Exchange(ref write, at + sn - s); sn = 0; Interlocked.Exchange(ref joinAt, -1); asked = false; Console.WriteLine("joined"); }
  static long Align(long at) { const int S = 8, P = 700, D = SR * 3 / 5; var r = new float[2 * D + S * P]; var x = new float[P]; for (int i = 0; i < r.Length; i++) { long q = at - D + i; int j = (int)(q & MASK); r[i] = q < 0 ? 0 : ringL[j] + ringR[j]; } double ex = 1e-12; for (int i = 0; i < P; i++) { int j = (LEAD + i * S) * 2; x[i] = sb[j] + sb[j + 1]; ex += x[i] * x[i]; }
    double best = -2; int o = D; for (int d = 0; d < 2 * D; d++) { float c = 0, e = 1e-12f; for (int i = 0, q = d; i < P; i++, q += S) { float v = r[q]; c += v * x[i]; e += v * v; } double k = c / Math.Sqrt(e * ex); if (k > best) { best = k; o = d; } } return best > .7 ? at - D + o : -1; }   // every place up to .6 s off

  // reading between the samples: a windowed sinc, wider above normal speed so nothing folds back as hiss
  const int HALF = 8, FINE = 512; static readonly float[] sinc = Table();
  static float[] Table() { var t = new float[HALF * FINE + 2]; for (int i = 0; i < t.Length; i++) { double x = (double)i / FINE, w = x >= HALF ? 0 : .5 + .5 * Math.Cos(Math.PI * x / HALF); t[i] = (float)(x == 0 ? 1 : Math.Sin(Math.PI * x) / (Math.PI * x) * w); } return t; }
  static void Read(double at, double speed, out float l, out float r) {
    double k = 1 / Math.Max(1, Math.Min(4, Math.Abs(speed))); int half = (int)Math.Ceiling(HALF / k); long c = (long)Math.Floor(at); double sl = 0, sr = 0, sw = 0;
    for (long i = c - half + 1; i <= c + half; i++) { double x = Math.Abs(at - i) * k * FINE; int q = (int)x; if (q >= HALF * FINE) continue; double w = sinc[q] + (sinc[q + 1] - sinc[q]) * (x - q); int j = (int)(i & MASK); sl += ringL[j] * w; sr += ringR[j] * w; sw += w; }
    l = (float)(sl / sw); r = (float)(sr / sw);
  }

  // a faster record that has used up what was buffered keeps its pitch, at the song's own pace: every few hundredths of a second it slips back by one of the sound's own waves. Never more than 45 ms, so no word or beat comes twice
  static double Slip(double at, int way) {
    long a = (long)at; const int W = 480, S = 4; double best = -9; int b = SR / 40;
    for (int step = S, lo = SR * 12 / 1000, hi = SR * 45 / 1000; step > 0; step -= S - 1) { best = -9; int d0 = lo, d1 = hi; for (int d = d0; d <= d1; d += step) { double c = 0, e = 1e-9; for (int i = -W; i < W; i += S) { int p = (int)((a + i) & MASK), q = (int)((a + i + way * d) & MASK); double x = ringL[p] + ringR[p], y = ringL[q] + ringR[q]; c += x * y; e += y * y; } c /= Math.Sqrt(e); if (c > best) { best = c; b = d; } } lo = b - S; hi = b + S; }
    return b;
  }

  // ---- the record
  static double read, rate, lagS, old, blend, speedS, aim, aimTo = double.NaN, hopTo = double.NaN, lo = -1e15, hi = 1e15, seg, boost = 1, lastH, tug, dry = 1, dryTo = 1; static bool was, park; static volatile bool asked; static double handS; static long calmAt, landAt; static long grainT, talk, landW, closeT; static long from, upTill; static double fade = .04; static int state; static double gain, gainTo = 1, fill = 2.5, wob, env, lpL, lpR, dcL, dcR, pop, popLp, hiss; static readonly Random rnd = new Random(); static long clock;   // state 0: the needle is down, waiting for music; 1: playing; 2: lifting for a skip
  static void Fill(float[] o, int n) {
    string cmd = Interlocked.Exchange(ref order, null); int md = mode; if (md == 0 && cmd != null) { park = asked = false; upTill = cmd == "lift" ? clock + SR * 6 / 5 : 0; if (state == 1) state = 2; else if (state == 0) from = -1; } bool held; double h, own1, vol; lock (gate) { h = hand; vol = loud; held = handAt >= 0 && Stopwatch.GetTimestamp() - handAt < Stopwatch.Frequency * 1.2; if (mode == 0) own1 = cruise; else own1 = 1; }
    long w = Interlocked.Read(ref write); if (md == 1 && gain <= 0) { state = 1; rate = 1; read = Math.Max(0, w - SR * 3 / 20); blend = 0; was = false; }   // ready to take over where Spotify is
    double first = Math.Max(0, Math.Max(w, top) - SIZE + SR * 2), v = 0, ahead = (w - 40 - read) / SR, behind = (read - first) / SR; dryTo = park && state == 2 ? 0 : 1;
    if (state == 0 && from < 0) { from = Math.Max(0, w - SR / 4); read = from; ahead = (w - 40 - read) / SR; }   // the news of the song comes a little after its sound
    if (md == 0) { double ask, a = Math.Abs(h); lock (gate) { ask = aimTo; aimTo = double.NaN; } if (held && !was) { was = true; if (!asked) aim = read; handS = h; calmAt = clock; boost = 1; tug = 0; if (state == 0) { state = 1; rate = 0; upTill = 0; } }
      long ld = Interlocked.Exchange(ref landed, -1); if (ld >= 0) {   // the sound of the place the needle is at: from here on that is what the record has on it
        double by = ld - freshX * SR; aim += by; lo += by; hi += by; seg = ld; asked = false; calmAt = landAt = clock; if (!freshBack && Math.Abs(aim - ld) < SR * 2.5) aim = ld; if (!held) { landW = ld; if (state != 2) { state = 0; read = from = ld; fill = .35; } } Console.WriteLine(string.Format(CultureInfo.InvariantCulture, "joined {0:0.000}", ld / (double)SR)); }
      double low = Math.Max(first, seg), edge = w - SR * .12, aim0 = aim; bool jump = !double.IsNaN(ask) && clock - landAt > SR * 6 / 100, pinned = false;
      if (jump) { was = true; tug = Math.Max(-3, Math.Min(3, (ask * SR - aim) / SR * 8)); aim = Math.Max(lo, Math.Min(Math.Max(hi, edge), ask * SR)); if (Math.Abs(aim - aim0) > SR / 10) calmAt = clock; }
      if (held) {   // aim: the place in the song the hand has turned to. Turned slowly it is exactly where the needle is; the faster and longer you spin, the more song goes by with every turn
        handS += (h - handS) * (1 - Math.Exp(-n / (SR * (Math.Abs(h - 1) < .35 && Math.Abs(handS - 1) < .35 ? .12 : .008)))); double e = Math.Abs(handS - 1) / .25; e = e < 1 ? e * e * (3 - 2 * e) : 1; h = 1 + (handS - 1) * e; a = Math.Abs(h);   // a hand is never steady: about the right speed is the right speed
        double want = a < 1.6 ? 1 : Math.Min(40 / a, 1 + 1.6 * Math.Pow(a - 1.6, 1.4)); if (h * lastH < 0) boost = 1; lastH = h; boost += (want - boost) * (1 - Math.Exp(-(double)n / SR / (want > boost ? .45 : .1))); v = h * own1 * boost; if (Math.Abs(v) > 1.9) calmAt = clock;
        aim0 = aim; aim = Math.Max(lo, Math.Min(Math.Max(hi, edge), aim + v * n)); if (!jump && quiet < SR / 5 && !asked && v > 0 && v < 1.9 && aim > edge && aim0 <= w + SR / 2) { aim = Math.Max(low, edge); pinned = Math.Abs(aim - read) < SR / 4; }   // caught up with Spotify: the song itself, as it comes
        v += tug; tug *= Math.Exp(-n / (SR * .08)); if (pinned) v = 1 + Math.Max(-.04, Math.Min(.04, (edge - read) / SR * .8)); }
      bool inside = aim >= low && aim < w - 40 - SR / 20, gone = aim < low - SR * .3 || aim > w + SR / 2 && !(held && v < -.1);
      if (held && state == 1 && !pinned && (!inside || Math.Abs(v) > 3.5 || Math.Abs(aim - read) > SR / 4)) {   // too fast to play, or not heard yet: short bits of the music on the way. Past what is stored a fast spin is a blur of what there is, a slow one is silent until Spotify gets there
        double len = w - 40 - SR - low; if (!inside) { double k = Math.Max(0, Math.Min(1, (Math.Abs(v) - 1.2) / 1.2)); dryTo = len > SR ? k * k * (3 - 2 * k) : 0; }
        if (clock >= grainT && blend <= 0 && (inside || len > SR)) { grainT = clock + SR * 9 / 100; old = read; blend = 1; fade = .02; read = inside ? aim : low + SR / 2 + ((aim - low) % len + len) % len; } v = Math.Max(-3.5, Math.Min(3.5, v)); }
      else if (held && !pinned && Math.Abs(aim - read) > SR / 50) v += Math.Max(-1, Math.Min(1, (aim - read) / SR * 6));
      bool off = !held && was;
      if (off) {   // let go: it goes on from exactly there
        was = false; Console.WriteLine(string.Format(CultureInfo.InvariantCulture, "land {0:0.000}", aim / SR)); talk = clock + SR * 2; park = !inside && (gone || asked);
        if (park) { landW = w; if (state == 1) state = 2; else { read = from = w; fill = .35; } } else { double to = Math.Max(low, Math.Min(edge, aim)); hopTo = Math.Abs(to - read) > SR / 200 ? to : double.NaN; from = Math.Min(from, (long)to); } rate = Math.Max(0, Math.Min(own1, rate)); }
      if (gone && !asked && (off || held && clock - calmAt > SR * 9 / 50)) { asked = true; talk = clock + SR * 2; Console.WriteLine(string.Format(CultureInfo.InvariantCulture, "want {0:0.000} {1}", aim / SR, held && v < -.2 ? 1 : 0)); }
      if (held || state != 1) hopTo = double.NaN; else if (!double.IsNaN(hopTo) && blend <= 0) { old = read; blend = 1; fade = .03; read = hopTo; hopTo = double.NaN; }   // never in the middle of another crossfade: that would click
      ahead = (w - 40 - read) / SR; behind = (read - first) / SR; }
    if (state == 0 && upTill > clock) { if (ahead > fill) { read = w - 40 - fill * SR; from = (long)read; ahead = fill; } }
    else if (state == 0 && ahead >= fill) { state = 1; rate = 0; }
    bool slip = md == 0 && state == 1 && !held && !paused && (own1 > 1 || rate > 1.0005) && ahead < .5 && read - from > SR * .06;   // also while it is still slowing down from a faster BPM: without that the pitch lurched
    if (slip && ahead < .2 && blend <= 0) { double d = Slip(read, -1); old = read; blend = 1; fade = .015; read -= d; ahead += d / SR; behind -= d / SR; }
    if (md == 0 && state == 1 && !held && clock < closeT && ahead > .16 && blend <= 0 && clock >= grainT) { grainT = clock + SR * 3 / 20; double d = Slip(read, 1); old = read; blend = 1; fade = .015; read += d; ahead -= d / SR; behind += d / SR; }   // about to hand back to Spotify itself: closes the gap, a wave of the sound at a time
    double trim = own1 != 1 ? 0 : ahead > 12 ? 0 : ahead > 7 ? .006 : ahead < 6 ? -.006 : 0, goal = state == 0 ? 0 : held ? md == 0 ? v : h : paused ? 0 : own1 + trim, soft = 1 - Math.Exp(-1.0 / (SR * (state != 1 ? .06 : held ? .035 : paused ? .22 : .32)));   // a tenth of a semitone slow until there are 6 s to run into
    for (int i = 0; i < n; i++) {
      if (state == 2) { gain -= 1.0 / (SR * .18); if (gain <= 0) { gain = 0; state = 0; fill = park ? .35 : .6; read = from = park ? landW : Math.Max(0, w - SR / 4); rate = 0; goal = 0; ahead = (w - 40 - read) / SR; } } else { if (swift && gain >= gainTo) swift = false; double g = 1.0 / (SR * (md == 0 && !swift ? .2 : .1)); gain += Math.Max(-g, Math.Min(g, gainTo - gain)); }
      rate += (goal - rate) * soft; double hi = slip && ahead > .05 ? 9 : ahead < .1 ? Math.Max(0, (ahead - .03) / .07) : 1 + (ahead - .1) * 1.5, lo = -Math.Max(0, behind - .5) * 1.5; if (rate > hi) rate = hi; if (rate < lo) rate = lo;   // eases off before the music it has runs out, at both ends
      wob += 1.0 / SR; double sp = rate * (1 + .0006 * Math.Sin(wob * 3.49) + .00015 * Math.Sin(wob * 39)); float l = 0, r = 0; double turn = Math.Abs(rate);
      if (state != 0) { if (turn > 1e-4) { Read(read, sp, out l, out r); if (blend > 0) { float ol, or; Read(old, sp, out ol, out or); l += (float)((ol - l) * blend); r += (float)((or - r) * blend); old += sp; blend -= 1.0 / (SR * fade); } } read += sp; ahead -= sp / SR; behind += sp / SR; }
      double pick = Math.Min(1, turn / .3); pick = pick * (2 - pick);   // a needle hears movement: the slower, the quieter
      dcL += (l - dcL) * .002; dcR += (r - dcR) * .002; double a = (l - dcL * (1 - pick)) * pick, b = (r - dcR * (1 - pick)) * pick; env = Math.Max(Math.Abs(a) + Math.Abs(b), env * .99998);
      lpL += (a - lpL) * .6; lpR += (b - lpR) * .6; a = lpL + (a - lpL) * .55; b = lpR + (b - lpR) * .55;   // warmth: a softer top, and peaks that round off
      loudNow += ((md == 0 ? vol : 1) - loudNow) * .0015; dry += (dryTo - dry) * .0008; a *= loudNow * dry; b *= loudNow * dry;
      a = own * Warm(a / own); b = own * Warm(b / own);   // and so it can never be louder than Spotify at its own volume
      double dust = state == 0 ? .8 : env > .002 ? Math.Min(1, turn) : 0; if (dust > 0 && rnd.NextDouble() < 5.0 * dust / SR) { double z = rnd.NextDouble(); pop += (rnd.Next(2) * 2 - 1) * (.006 + .05 * z * z * z * z); } popLp += (pop - popLp) * .35; pop *= .86; hiss += ((rnd.NextDouble() - .5) * .006 - hiss) * .25; double s = (popLp + hiss * .35 * dust) * Math.Min(1, loudNow);
      o[i * 2] = (float)((a + s * own) * gain); o[i * 2 + 1] = (float)((b + s * own * .8) * gain); }
    lagS = md == 1 ? 0 : ahead; speedS = held && md == 0 ? h * own1 * boost : rate; clock += n;
  }
  // ---- the sound stage: placed in the sound's way the first time it is switched on. It is a moment late, so the plain sound goes on until it has filled up
  static volatile Stage stage; static volatile bool plain, levels; static int stageIn; static float[] dryB = new float[0]; static readonly float[] lv = new float[8]; static long lvAt;
  static void Staged(float[] o, int n) {
    Stage s = stage; if (s == null) return; int wait = s.Latency + SR / 50, fade = SR / 50; bool start = stageIn < wait + fade; if (start) { if (dryB.Length < n * 2) dryB = new float[SR * 2]; Array.Copy(o, dryB, n * 2); }
    float v = own > 0 ? own : 1; for (int i = 0; i < n * 2; i++) o[i] /= v; s.Process(o, n); for (int i = 0; i < n * 2; i++) o[i] *= v;   // it sees the song at its full level, whatever the mixer says
    if (start) for (int i = 0; i < n; i++, stageIn++) { float k = Math.Max(0, Math.Min(1, (stageIn - wait) / (float)fade)); o[i * 2] = dryB[i * 2] + (o[i * 2] - dryB[i * 2]) * k; o[i * 2 + 1] = dryB[i * 2 + 1] + (o[i * 2 + 1] - dryB[i * 2 + 1]) * k; }
    if (levels && clock - lvAt > SR / 20) { lvAt = clock; s.Levels(lv); var t = new System.Text.StringBuilder("lv"); foreach (float x in lv) t.Append(' ').Append(x.ToString("0.00", CultureInfo.InvariantCulture)); Console.WriteLine(t); } }
  // no record: a tenth of a second behind Spotify, and exactly as it is. Its clock and the speakers' drift apart: made up for by less than a hundredth of a semitone
  static bool primed; static void Through(float[] o, int n) {
    long w = Interlocked.Read(ref write); double ahead = (w - 40 - read) / SR; bool go = mode == 0;
    bool far = ahead > .6; if (far && gain <= 0) primed = false;   // too far behind: out first, then on from a place close by
    if (!primed) { if (ahead < 0) { read = w - 40; ahead = 0; } if (go && ahead >= .09) { read = w - 40 - SR * .1; ahead = .1; primed = true; gain = 0; } }
    double sp = 1 + Math.Max(-.0005, Math.Min(.0005, (ahead - .1) * .02)), g = 1.0 / (SR * .012), g1 = go && primed && !far ? gainTo : 0;
    for (int i = 0; i < n; i++) { float l = 0, r = 0; if (primed) { if (ahead < .001) { primed = false; g1 = 0; } else { Read(read, sp, out l, out r); read += sp; ahead -= sp / SR; } }
      double near = Math.Max(0, Math.Min(1, (ahead - .018) / .012)); gain += Math.Max(-g, Math.Min(g, g1 * (primed ? near : 1) - gain)); o[i * 2] = (float)(l * gain * own); o[i * 2 + 1] = (float)(r * gain * own); }   // fades before it runs out
    lagS = ahead; clock += n; }
  static double Warm(double x) { double m = Math.Abs(x); return m < .5 ? x : Math.Sign(x) * (.5 + .5 * Math.Tanh((m - .5) / .5)); }
  [StructLayout(LayoutKind.Sequential)] struct Key { public Guid f; public int id; } [StructLayout(LayoutKind.Explicit, Size = 24)] struct Var { [FieldOffset(0)] public short vt; [FieldOffset(8)] public uint u; }
  [Guid("886d8eeb-8cf2-4446-8d02-cdba1dbdcf99"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IProps { [PreserveSig] int GetCount(out int n); [PreserveSig] int GetAt(int i, out Key k); [PreserveSig] int GetValue(ref Key k, out Var v); }
  static bool Phones(IDev d) { IntPtr p = IntPtr.Zero; try { if (d.OpenPropertyStore(0, out p) != 0) return false; var s = (IProps)Marshal.GetObjectForIUnknown(p); var k = new Key { f = new Guid("1DA5D803-D492-4EDD-8C23-E0C0FFEE7F0E"), id = 0 }; Var v; return s.GetValue(ref k, out v) == 0 && v.vt == 19 && (v.u == 3 || v.u == 5); } catch { return false; } finally { if (p != IntPtr.Zero) Marshal.Release(p); } }   // what Windows calls them: 3 headphones, 5 headset
  static void Play() {
    int x = 0; AvSetMmThreadCharacteristicsW("Pro Audio", ref x); var o = new float[SR * 2]; long said = 0;
    while (true) { var ev = new AutoResetEvent(false); IDev d; object u; string id, now; Guid g = typeof(IClient).GUID; var en = (IDevEnum)new Enumerator(); int size;
      if (en.GetDefaultAudioEndpoint(0, 0, out d) != 0 || d.GetId(out id) != 0 || d.Activate(ref g, 23, IntPtr.Zero, out u) != 0) { if (ending) return; Thread.Sleep(500); continue; }
      var c = (IClient)u; if (c.Initialize(0, 0x88040000, 1000000, 0, Format(), IntPtr.Zero) != 0) { if (ending) return; Thread.Sleep(500); continue; } c.SetEventHandle(ev.SafeWaitHandle.DangerousGetHandle()); c.GetBufferSize(out size); Console.WriteLine("phones " + (Phones(d) ? 1 : 0)); g = typeof(IRender).GUID; c.GetService(ref g, out u); var r = (IRender)u; c.Start(); long check = clock + SR;
      while (true) { ev.WaitOne(100); int pad; if (c.GetCurrentPadding(out pad) != 0) break; int n = Math.Min(size, Held() || was || lagS < .6 ? SR * 3 / 100 : size) - pad; if (n > 0) { IntPtr p; if (r.GetBuffer(n, out p) != 0) break; if (plain) Through(o, n); else Fill(o, n); Staged(o, n); Marshal.Copy(o, 0, p, n * 2); r.ReleaseBuffer(n, 0); }
        if (!plain && clock - said > (Held() || clock < talk ? SR / 20 : SR)) { said = clock; Console.WriteLine(string.Format(CultureInfo.InvariantCulture, "lag {0:0.00} {1:0.000} {2:0.000} {3:0.000}", lagS, (was || asked ? aim : read) / SR, Interlocked.Read(ref write) / (double)SR, speedS)); }
        if (clock > check) { check = clock + SR; IDev e2; if (en.GetDefaultAudioEndpoint(0, 0, out e2) == 0 && e2.GetId(out now) == 0 && now != id) break; }   // another speaker was picked
        if (ending) { gainTo = 0; if (gain <= 0) { Thread.Sleep(40); c.Stop(); return; } } }
      c.Stop(); Marshal.ReleaseComObject(r); Marshal.ReleaseComObject(c); }
  }

  // ---- mix: Spotify's own sound, until the record is grabbed (the companion says "mix off" then)
  static List<IVol> vols = new List<IVol>();
  static void Watch() { vols = Volumes(); foreach (var v in vols) { float now; if (v.GetMasterVolume(out now) == 0 && now > .01f && (now != own || !File.Exists(NOTE))) { own = now; File.WriteAllText(NOTE, own.ToString("R", CultureInfo.InvariantCulture)); } } }   // noted beforehand, so grabbing never waits for the disk
  static void Take(ref bool ready) { Volatile.Write(ref ready, false); foreach (var v in vols) { float now; if (v.GetMasterVolume(out now) == 0 && now > own * QUIET) v.SetMasterVolume(own * QUIET, ref none); } swift = true; mode = 0; gainTo = 1;
    for (int i = 0; i < 12; i++) { heard = 0; Thread.Sleep(20); if (heard < QUIET * 3) break; } back = post ? 1f / QUIET : own; cut = true; Volatile.Write(ref ready, true); }
  static void Give(ref bool ready) { Volatile.Write(ref ready, false); gainTo = 0; Restore(); Thread.Sleep(80); back = post ? 1f : own; mode = 1; cut = true; Watch(); Volatile.Write(ref ready, vols.Count > 0); }

  [MTAThread] static void Main(string[] a) {
    System.Runtime.GCSettings.LatencyMode = System.Runtime.GCLatencyMode.SustainedLowLatency; CultureInfo inv = CultureInfo.InvariantCulture; if (a.Length > 1) app = a[1]; mix = a.Length > 2 && a[2] == "mix"; if (a.Length > 2 && a[2] == "plain") { plain = true; mode = 1; }
    if (a.Length > 0 && a[0] == "restore") { Restore(); return; }
    if (a.Length > 3 && a[0] == "probe") { var end = Stopwatch.StartNew(); double secs = double.Parse(a[2], inv); using (var f = new BinaryWriter(File.Create(a[3]))) { var t = new Thread(() => Capture(Root(), (b, n) => { for (int i = 0; i < n * 2; i++) f.Write(b[i]); })); t.Start(); while (end.Elapsed.TotalSeconds < secs) Thread.Sleep(20); silentEnd = true; t.Join(); } return; }
    using (var one = new Mutex(false, "NeonVinyl")) { try { if (!one.WaitOne(3000)) return; } catch (AbandonedMutexException) { }
      Restore();   // left low by a crash
      var rd = new Thread(() => { string l; while ((l = Console.In.ReadLine()) != null) { var p = l.Trim().Split(' '); double v; if (p[0] == "hand" && p.Length == 2 && double.TryParse(p[1], NumberStyles.Float, inv, out v) && Math.Abs(v) <= 10) { bool first; lock (gate) { first = handAt < 0; hand = v; handAt = Stopwatch.GetTimestamp(); } if (first) poke.Set(); } else if (p[0] == "free") lock (gate) handAt = -1; else if (p[0] == "pause") paused = true; else if (p[0] == "play") { paused = false; if (arm == 1 && !away) arm = 0; } else if (p[0] == "skip" || p[0] == "lift") { arm = 0; away = false; order = p[0]; } else if (p[0] == "away") { arm = 0; Interlocked.Exchange(ref joinAt, -1); away = asked = true; talk = clock + SR * 4; } else if (p[0] == "lost") { arm = 0; away = asked = false; calmAt = clock + SR / 2; } else if (p[0] == "rest" && p.Length == 2) rest = p[1] == "on"; else if (p[0] == "vol" && p.Length == 2 && double.TryParse(p[1], NumberStyles.Float, inv, out v) && v >= 0 && v <= 1000) lock (gate) loud = v; else if (p[0] == "base" && p.Length == 2 && double.TryParse(p[1], NumberStyles.Float, inv, out v) && v >= .5 && v <= 1.5) lock (gate) cruise = v; else if (p[0] == "span" && p.Length == 4) { double a1, b1, c1; if (double.TryParse(p[1], NumberStyles.Float, inv, out a1) && double.TryParse(p[2], NumberStyles.Float, inv, out b1) && double.TryParse(p[3], NumberStyles.Float, inv, out c1)) { lo = a1 * SR; hi = b1 * SR; seg = c1 * SR; } } else if (p[0] == "aim" && p.Length == 2 && double.TryParse(p[1], NumberStyles.Float, inv, out v)) lock (gate) aimTo = v; else if (p[0] == "join" && p.Length == 2 && double.TryParse(p[1], NumberStyles.Float, inv, out v) && v >= 0) { freshX = double.NaN; joinBack = (int)(Math.Min(v, 5) * SR); arm = 1; } else if (p[0] == "fresh" && p.Length == 3 && double.TryParse(p[1], NumberStyles.Float, inv, out v)) { freshX = v; freshBack = p[2] == "1"; arm = 1; } else if (p[0] == "stage") { Stage s = stage ?? new Stage(SR); s.Set(l.Trim().Substring(5)); if (stage == null && (" " + l + " ").Contains(" on=1 ")) { stageIn = 0; stage = s; } } else if (p[0] == "levels" && p.Length == 2) levels = p[1] == "on"; else if (p[0] == "close") closeT = clock + SR * 3; else if (p[0] == "mix" && p.Length == 2) { mix = p[1] == "on"; poke.Set(); } } ending = true; }); rd.IsBackground = true; rd.Start();
      Thread play = null, cap = null; bool ready = false;
      try { while (!ending) {
          int pid = Root(); if (pid != 0 && (cap == null || !cap.IsAlive)) { int id = pid; cap = new Thread(() => { try { Capture(id, (b, n) => { float m = heard; for (int i = 0; i < n * 2; i++) m = Math.Max(m, Math.Abs(b[i])); heard = m; if (Volatile.Read(ref ready)) Keep(b, n); }); } catch { } }); cap.IsBackground = true; cap.Start(); Thread.Sleep(300); }
          bool on = pid != 0 && cap != null && cap.IsAlive;
          if (plain && on && mode == 1 && !ready) { Watch(); Volatile.Write(ref ready, vols.Count > 0); }   // as from a mix: taken over without the long silence
          if (mix) { if (on && mode == 0) Give(ref ready); else if (on && mode == 1) { Watch(); Volatile.Write(ref ready, vols.Count > 0); } }
          else if (on && mode == 1 && ready && vols.Count > 0) Take(ref ready);   // everything through the record
          if (mix) { } else if (on && !ready) {   // take over only once music is heard, and see what turning Spotify down does to what we hear: that decides how much to turn it up again
            heard = 0; Thread.Sleep(400); float was = heard; if (was > .0005f && Hush()) { Thread.Sleep(250); heard = 0; Thread.Sleep(400); post = heard < was * .05f; back = post ? 1f / QUIET : own; cut = true; Volatile.Write(ref ready, true); if (mode != 0) { mode = 0; order = "skip"; gainTo = 1; } } }
          else if (ready && on) Hush();
          if (play == null && ready) { read = Interlocked.Read(ref write); play = new Thread(Play); play.IsBackground = true; play.Priority = ThreadPriority.Highest; play.Start(); }
          for (int i = 0; i < 20 && !ending && (mix ? mode != 0 : mode == 0 || i < 4); i++) if (poke.WaitOne(50) && !mix && mode != 0) break; }
        if (play != null) play.Join(1500); }
      finally { silentEnd = true; Restore(); } }
  }
}
