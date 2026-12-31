// Silent: runs the record on numbers only, no sound device is opened.  csc /main:T vinyl.cs vinyl.test.cs && vinyl.exe
// The song is a fixed 400 Hz tone (its pitch in the output = the speed) and one that rises 30 Hz a second (= the place in the song)
using System; using System.Diagnostics; using System.Reflection;
static class T {
  const int SR = 48000, B = 480; static readonly Type V = typeof(Vinyl); const BindingFlags F = BindingFlags.Static | BindingFlags.NonPublic;
  static object Get(string n) { return V.GetField(n, F).GetValue(null); } static void Set(string n, object v) { V.GetField(n, F).SetValue(null, v); }
  static readonly MethodInfo keep = V.GetMethod("Keep", F), fill = V.GetMethod("Fill", F); static double song, last; static double jump, peak; static readonly float[] o = new float[B * 2]; static bool on = true; static int plans;
  static double Speed, Place, Level; static int bad;
  static void Run(double secs, double? hand) {
    int n = (int)(secs * SR / B); var tail = new double[SR / 5]; int tn = 0; jump = peak = 0;
    for (int k = 0; k < n; k++) {
      if (on) { var b = new float[B * 2]; for (int i = 0; i < B; i++) { double t = song; song += 1.0 / SR; b[i * 2] = b[i * 2 + 1] = (float)(.001 * (.2 * Math.Sin(2 * Math.PI * 400 * t) + .2 * Math.Sin(2 * Math.PI * (1000 * t + 15 * t * t)))); } keep.Invoke(null, new object[] { b, B }); }
      Set("hand", hand ?? 0.0); Set("handAt", hand == null ? -1L : Stopwatch.GetTimestamp()); fill.Invoke(null, new object[] { o, B }); if ((bool)Get("want")) { Set("found", V.GetMethod("Plan", F).Invoke(null, new object[] { Get("wantAt") })); Set("want", false); if ((double)Get("found") > 0) plans++; }
      for (int i = 0; i < B; i++) { double v = o[i * 2]; if (double.IsNaN(v)) throw new Exception("NaN"); jump = Math.Max(jump, Math.Abs(v - last)); last = v; peak = Math.Max(peak, Math.Abs(v)); tail[tn++ % tail.Length] = v; } }
    var s = new double[tail.Length]; double e = 0; for (int i = 0; i < s.Length; i++) { s[i] = tail[(tn + i) % s.Length]; e += s[i] * s[i]; } Level = Math.Sqrt(e / s.Length);
    double f1 = Top(s, 30, 1000 * 3, -1), f2 = Top(s, 30, 9000, f1), lo = Math.Min(f1, f2), hi = Math.Max(f1, f2); Speed = lo / 400; Place = (hi / Speed - 1000) / 30;
  }
  static readonly double[] Han = MakeHan(); static double[] MakeHan() { var h = new double[SR / 5]; for (int i = 0; i < h.Length; i++) h[i] = .5 - .5 * Math.Cos(2 * Math.PI * i / h.Length); return h; }
  static double Top(double[] s, double from, double to, double not) { double best = 0, at = 0; for (double f = from; f < to; f += 2.5) { if (not > 0 && Math.Abs(f - not) < 45) continue; double re = 0, im = 0, w = 2 * Math.PI * f / SR; double c = 1, d = 0, cw = Math.Cos(2 * w), sw = Math.Sin(2 * w); for (int i = 0; i < s.Length; i += 2) { double v = s[i] * Han[i]; re += v * c; im += v * d; double n = c * cw - d * sw; d = d * cw + c * sw; c = n; } double p = re * re + im * im; if (p > best) { best = p; at = f; } } return at; }
  static void Say(string what, bool ok) { Console.WriteLine((ok ? "ok   " : "FAIL ") + what + string.Format("  [speed {0:0.00}, at {1:0.0} s of {2:0.0}, level {3:0.000}, biggest step {4:0.000}]", Speed, Place, song, Level, jump)); if (!ok) bad++; }
  // a drum loop with a tune over it: the place it goes back to must be on the beat
  static void Beat() { var r = new Random(5); double step = SR * 60 / 97.0; var loop = new float[(int)(step * 4)]; for (int b = 0; b < 4; b++) for (int i = 0; i < 9000; i++) { int at = (int)(b * step) + i; if (at < loop.Length) loop[at] += (float)(Math.Exp(-i / 2500.0) * (b % 2 == 0 ? Math.Sin(i * .0105) : r.NextDouble() - .5) * .5 + Math.Exp(-i / 4000.0) * .2 * Math.Sin(i * .03 * (1 + b * .13))); }
    var L = (float[])Get("ringL"); var R2 = (float[])Get("ringR"); int n = SR * 14; for (int i = 0; i < n; i++) L[i] = R2[i] = loop[i % loop.Length] + (float)(r.NextDouble() - .5) * .02f; Set("from", 0L); var w = Stopwatch.StartNew(); double d = (double)V.GetMethod("Plan", F).Invoke(null, new object[] { (double)(SR * 12) }), bars = d / loop.Length; bool ok = d > 0 && Math.Abs(bars - Math.Round(bars)) * loop.Length < 48; if (!ok) bad++;
    Console.WriteLine("{0} goes back whole bars: {1:0.0000} ({2:0} ms to find)", ok ? "ok  " : "FAIL", bars, w.Elapsed.TotalMilliseconds); }
  static int Main() {
    var w = Stopwatch.StartNew();
    Run(2, null); Say("waits for music to run into", Level < .02);
    Run(4, null); double lag = song - Place; Say("normal speed, a little behind", Math.Abs(Speed - 1) < .03 && lag > 2 && lag < 3.5); double p0 = Place; Say("smooth (no clicks above the crackle)", jump < .12 && peak < .6);
    Run(1, 2); Say("clockwise: twice as fast", Math.Abs(Speed - 2) < .1 && jump < .2); Run(1.5, null); Say("lets go: back to normal", Math.Abs(Speed - 1) < .03); Say("the song really got ahead", Place - p0 > 3.1);
    Run(6, 2); Say("eases off when it catches up with Spotify", Speed < 1.1 && song - Place < .5 && Level > .05); p0 = Place;
    Run(2, -1); Say("anticlockwise: backwards", Math.Abs(Speed - 1) < .1 && Place < p0 - .8 && jump < .2); Run(1, 0); Say("held still: silent", Level < .01); Run(2, null); Say("on again", Math.Abs(Speed - 1) < .03);
    Set("paused", true); on = false; Run(1.5, null); Say("pause: winds down", Level < .01); Set("paused", false); on = true; Run(2, null); Say("play", Math.Abs(Speed - 1) < .03);
    Set("order", "skip"); p0 = song; Run(.9, null); Say("skip: the new song within a second", Level > .1 && Place > p0 - .35); Run(4, null); Say("skip: only the new song", Place > p0 && Math.Abs(Speed - 1) < .03);
    Set("order", "lift"); Run(.8, null); Say("skip key: silent until the song comes", Level < .02); p0 = song; Set("order", "skip"); Run(1, null); Say("skip key: then at once the new song", Level > .1 && Place > p0 - .35 && jump < .2);
    Set("order", "lift"); Run(3, null); Say("skip key, no new song: goes on by itself", Level > .1 && Math.Abs(Speed - 1) < .05);
    // a mix: Spotify is heard directly until the record is held
    Set("back", 1000f); Set("mode", 1); Set("gainTo", 0.0); Run(1.5, null); Say("mix: the record is silent", Level == 0 && jump < .2); Set("mode", 2); Set("gainTo", 1.0); Run(.6, 1); Say("mix, held: carries on where Spotify is", Math.Abs(Speed - 1) < .05 && song - Place < .5 && Level > .1 && jump < .2);
    Run(1, 2); Say("mix, clockwise: has music to run into", Math.Abs(Speed - 2) < .1 && jump < .25); p0 = Place; Run(2, -1); Say("mix, anticlockwise", Math.Abs(Speed - 1) < .1 && Place < p0 - .8 && jump < .25); Set("mode", 1); Set("gainTo", 0.0); Run(.5, null); Say("mix, let go: silent again", Level == 0 && jump < .2);
    Set("mode", 0); Set("gainTo", 1.0); Set("order", "skip"); Run(5, null); Say("mix off: everything through the record again", Math.Abs(Speed - 1) < .03 && song - Place > .5 && Level > .1);
    Set("cruise", .8); Run(1.5, null); Say("set to 80%: slower and deeper", Math.Abs(Speed - .8) < .02); lag = song - Place; Run(5, null); Say("falls behind meanwhile", song - Place > lag + .8); lag = song - Place;
    Set("rest", true); on = false; Run(1, null); Say("Spotify rests: catches up, still playing", Math.Abs(Speed - .8) < .02 && song - Place < lag - .6 && Level > .1); Set("rest", false); on = true;
    Set("cruise", 1.2); Run(1, null); Say("set to 120%: faster and higher", Math.Abs(Speed - 1.2) < .03); Run(40, null); Say("and stays so, long after the buffer is gone", Math.Abs(Speed - 1.2) < .03 && Level > .1 && jump < .2 && plans > 0); Run(1, 2); Say("turned by hand on top of that", Speed > 1.9 && jump < .25); Run(6, null); Say("let go: back to the set speed", Math.Abs(Speed - 1.2) < .03);
    Set("order", "skip"); Run(6, null); Say("after a seek: still the set speed", Math.Abs(Speed - 1.2) < .03 && Level > .1); Set("cruise", .8); Run(1, 1.5); Run(3, null); Say("slower, turned and let go: still slower", Math.Abs(Speed - .8) < .02); Set("cruise", 1.0); Run(1, null); Beat();
    double was = song; var c = w.Elapsed.TotalSeconds; Stopwatch q = Stopwatch.StartNew(); for (int i = 0; i < 300; i++) { Set("hand", 3.0); Set("handAt", Stopwatch.GetTimestamp()); fill.Invoke(null, new object[] { o, B }); } Console.WriteLine("cost of 1 s of sound: {0:0} ms", q.Elapsed.TotalMilliseconds / 3);
    Set("own", .2f); Set("back", 1000f); { var b = new float[B * 2]; for (int i = 0; i < b.Length; i++) b[i] = i / 2 % 40 < 20 ? .9f : -.9f; for (int k = 0; k < 900; k++) { keep.Invoke(null, new object[] { b, B }); fill.Invoke(null, new object[] { o, B }); for (int i = 0; i < o.Length; i++) if (Math.Abs(o[i]) > .24) { bad++; Console.WriteLine("FAIL louder than Spotify: " + o[i]); k = 900; break; } } Console.WriteLine("ok   full blast in: never above Spotify's own volume"); }
    Console.WriteLine(bad == 0 ? "all ok" : bad + " failed"); return bad;
  }
}
