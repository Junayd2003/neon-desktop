// The sound stage: splits stereo music live into voice, drums, bass and the rest, puts each of them (and each frequency range) anywhere round the listener,
// for headphones or speakers, and adds the room and the limits of a sound system.
// How: short overlapping spectra. Every bin gets four shares that add up to 1, and one 2x2 matrix that turns left/right of the recording into left/right of the output.
// With nothing moved that matrix is exactly 1, so the recording comes out as it went in.
using System; using System.Globalization;
public sealed class Stage {
  const int H = 512, Look = 64, Past = 15, Near = 8, Fine = 16;   // Past: spectra in the harmonic median (160 ms), Near: bins each way in the percussive one, Fine: steps per sample of the ear delay
  const int AZ = 0, DIST = 1, WIDTH = 2, GAIN = 3, SPIN = 4, BAND = 20, X1 = 32, ROOM = 35, SIZE = 36, DAMP = 37, XFEED = 38, SUB = 39, TILT = 40, LO = 41, HI = 42, DRIVE = 43, MONO = 44, OUT = 45, ON = 46, ANGLE = 47, COUNT = 48;
  static readonly string[] Names = new string[COUNT]; static readonly float[] Min = new float[COUNT], Max = new float[COUNT], Def = new float[COUNT];
  static void Name(int i, string name, float min, float max, float def) { Names[i] = name; Min[i] = min; Max[i] = max; Def[i] = def; }
  static Stage() {
    int i = 0; foreach (string s in new[] { "voice", "drums", "bass", "rest" }) { Name(i++, s + ".az", -180, 180, 0); Name(i++, s + ".dist", 0, 1, .3f); Name(i++, s + ".width", 0, 2, 1); Name(i++, s + ".gain", -60, 16, 0); Name(i++, s + ".spin", -1, 1, 0); }
    foreach (string s in new[] { "low", "lowmid", "highmid", "high" }) { Name(i++, s + ".az", -90, 90, 0); Name(i++, s + ".width", 0, 2, 1); Name(i++, s + ".gain", -60, 16, 0); }
    Name(X1, "x1", 20, 20000, 150); Name(X1 + 1, "x2", 20, 20000, 800); Name(X1 + 2, "x3", 20, 20000, 4000); Name(ROOM, "room", 0, 1, 0); Name(SIZE, "size", 0, 1, .3f); Name(DAMP, "damp", 0, 1, .5f); Name(XFEED, "xfeed", 0, 1, 0);
    Name(SUB, "sub", -24, 16, 0); Name(TILT, "tilt", -12, 12, 0); Name(LO, "lo", 20, 400, 20); Name(HI, "hi", 2000, 20000, 20000); Name(DRIVE, "drive", 0, 1, 0); Name(MONO, "mono", 0, 1000, 0); Name(OUT, "out", 0, 1, 0); Name(ON, "on", 0, 1, 0); Name(ANGLE, "angle", 20, 90, 60);
  }

  readonly int sr, N, K, mask; readonly float[] want = new float[COUNT], cur = new float[COUNT];   // want: written by any thread, one float at a time; cur: glides after it
  public int Latency { get { return N + Look; } }

  public Stage(int sampleRate) {
    sr = Math.Max(8000, sampleRate); N = 2048; while (N * 50000L < sr * 2048L) N *= 2; K = N / 2 + 1; mask = 2 * N - 1;
    Def.CopyTo(want, 0); Def.CopyTo(cur, 0);
    inL = new float[2 * N]; inR = new float[2 * N]; win = new float[N]; re = new float[N]; im = new float[N]; sre = new float[N]; sim = new float[N]; olaL = new float[N]; olaR = new float[N]; olaSL = new float[N]; olaSR = new float[N];
    for (int i = 0; i < N; i++) win[i] = (float)(Math.Sin(Math.PI * i / N));   // the root of a Hann window, used on the way in and on the way out
    cosT = new float[N / 2]; sinT = new float[N / 2]; for (int i = 0; i < N / 2; i++) { cosT[i] = (float)Math.Cos(2 * Math.PI * i / N); sinT[i] = (float)Math.Sin(2 * Math.PI * i / N); }
    rev = new int[N]; for (int i = 0, j = 0; i < N; i++) { rev[i] = j; int b = N >> 1; while (b > 0 && (j & b) != 0) { j ^= b; b >>= 1; } j |= b; }
    turn = N * Fine - 1; cosF = new float[N * Fine]; sinF = new float[N * Fine]; for (int i = 0; i <= turn; i++) { cosF[i] = (float)Math.Cos(2 * Math.PI * i / (N * Fine)); sinF[i] = (float)Math.Sin(2 * Math.PI * i / (N * Fine)); }
    past = new float[Past][]; for (int i = 0; i < Past; i++) past[i] = new float[K]; mag = new float[K]; held = new float[K]; wide = new float[K]; pLL = new float[K]; pRR = new float[K]; pLR = new float[K];
    share = new float[4][]; fresh = new float[4][]; for (int s = 0; s < 4; s++) { share[s] = new float[K]; fresh[s] = new float[K]; }
    bassW = new float[K]; voiceW = new float[K]; far = new float[K]; solid = new float[K]; curve = new float[K]; bandAz = new float[K]; bandW = new float[K]; monoW = new float[K];
    Tables(); Room0();
  }

  public void Set(string line) {
    if (line == null) return;
    foreach (string part in line.Split(new[] { ' ', '\t', '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries)) {
      int e = part.IndexOf('='); if (e < 1) continue; int i = Array.IndexOf(Names, part.Substring(0, e)); if (i < 0) continue; string t = part.Substring(e + 1); float v;
      if (i == OUT) { if (t == "phones") v = 0; else if (t == "speakers") v = 1; else continue; }
      else if (!float.TryParse(t, NumberStyles.Float, CultureInfo.InvariantCulture, out v) || float.IsNaN(v) || float.IsInfinity(v)) continue;
      v = Math.Max(Min[i], Math.Min(Max[i], v)); if (i == ON) v = v >= .5f ? 1 : 0;
      System.Threading.Thread.VolatileWrite(ref want[i], v);
    }
  }
  public void Levels(float[] out8) { for (int i = 0; i < 8 && i < out8.Length; i++) out8[i] = shown[i]; }

  // ---- audio thread
  readonly float[] inL, inR, win, re, im, sre, sim, olaL, olaR, olaSL, olaSR; int pos, hop, ola, warm; bool live; double mix; float driveNow, driveBy, roomNow, roomBy;
  public void Process(float[] b, int n) {
    for (int done = 0; done < n; ) {
      int m = Math.Min(n - done, H - hop), p = pos, back = Latency;
      for (int i = done; i < done + m; i++) { float l = b[i * 2], r = b[i * 2 + 1]; if (!(l > -64 && l < 64)) l = 0; if (!(r > -64 && r < 64)) r = 0; inL[p & mask] = l; inR[p & mask] = r; p++; }   // not a number, or absurd: silence, so it can't get stuck in here
      if (!live) for (int i = 0; i < m; i++) { int q = pos + i - back & mask; b[(done + i) * 2] = inL[q]; b[(done + i) * 2 + 1] = inR[q]; }
      else for (int i = 0; i < m; i++) {
        int o = ola + hop + i & N - 1; float l = olaL[o], r = olaR[o]; olaL[o] = olaR[o] = 0;
        driveNow += driveBy; roomNow += roomBy; if (driveNow > 1e-5f) Drive(ref l, ref r);
        if (roomOn) { float sl = olaSL[o], s2 = olaSR[o]; olaSL[o] = olaSR[o] = 0; Echo(sl, s2); l += wetL * roomNow; r += wetR * roomNow; }
        float over = Math.Max(Math.Abs(l), Math.Abs(r)) * ease / Top; if (over > 1.12f) ease *= 1 - Math.Min(1, over - 1) / (.015f * sr); else if (ease < 1) ease = Math.Min(1, ease + .06f * ease / sr);   // a big boost turns everything down a little, as you would on an amplifier, so the limiter doesn't squash the song. A recording as it is never gets here
        l *= ease; r *= ease; Limit(ref l, ref r);
        if (fading) { mix = Math.Max(0, Math.Min(1, mix + (want[ON] > 0 && warm > 7 ? 1 : -1) / (.06 * sr))); int q = pos + i - back & mask; l = (float)(inL[q] + (l - inL[q]) * mix); r = (float)(inR[q] + (r - inR[q]) * mix); }
        b[(done + i) * 2] = l; b[(done + i) * 2 + 1] = r; }
      pos = p & mask; done += m; hop += m; if (hop == H) { hop = 0; Tick(); }
    }
  }
  bool fading = true;
  void Tick() {
    bool on = want[ON] > 0;
    if (!live) { if (!on) { for (int i = 0; i < 8; i++) shown[i] = 0; return; } Wake(); }
    else if (!on && mix <= 0) { live = false; return; }
    if (warm < 100) warm++; fading = !on || mix < 1; ola = ola + H & N - 1; Frame();
  }
  void Wake() {   // the last N samples are still in the ring, so it only needs a few spectra before it can be heard
    live = true; warm = 0; mix = 0; hit = thump = 0; foreach (float[] a in past) Array.Clear(a, 0, K); foreach (float[] a in share) Array.Clear(a, 0, K); for (int k = 0; k < K; k++) share[3][k] = 1;
    Array.Clear(pLL, 0, K); Array.Clear(pRR, 0, K); Array.Clear(pLR, 0, K); foreach (float[] a in adds) Array.Clear(a, 0, a.Length); Array.Clear(spun, 0, 4);
    for (int i = 0; i < COUNT; i++) cur[i] = Goal(i); fresh0 = true; driveNow = cur[DRIVE]; roomNow = cur[ROOM]; roomOn = false; eIn = eOut = usual = 0; lowL = lowR = 0;
    for (int i = 0; i < Look; i++) { hold[i] = 1; lateL[i] = lateR[i] = 0; } sum = Look; gainNow = 1; qn = 0; }
  float[][] adds; bool fresh0;

  // ---- parameters
  float Goal(int i) { float v = want[i]; if (i < BAND ? i % 5 == GAIN : i < X1 && (i - BAND) % 3 == 2) return v <= -60 ? 0 : (float)Math.Pow(10, v / 20); return v; }
  readonly float[] spun = new float[4]; readonly bool[] plain = new bool[4]; readonly float[] level = new float[4], dull = new float[4], send = new float[4], az = new float[4], turning = new float[4];
  static float Wrap(float a) { while (a > 180) a -= 360; while (a < -180) a += 360; return a; }
  static double Ease(double x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  void Glide() {
    float a = (float)(1 - Math.Exp(-H / (.02 * sr))); bool curves = fresh0; if (fresh0) Speakers(); fresh0 = false;
    for (int i = 0; i < COUNT; i++) {
      float g = Goal(i), d = g - cur[i]; if (d == 0) continue; bool isAz = i < BAND && i % 5 == AZ; if (isAz) d = Wrap(d);   // the short way round
      if (Math.Abs(d) < 1e-4f * (Max[i] - Min[i])) cur[i] = g; else { cur[i] += d * a; if (isAz) cur[i] = Wrap(cur[i]); } if (i >= BAND) curves = true; if (i == ANGLE) Speakers(); }
    if (curves) Curves();
    bool still = true; for (int b = 0; b < 4; b++) if (cur[BAND + b * 3] != 0 || cur[BAND + b * 3 + 1] != 1) still = false;
    for (int s = 0; s < 4; s++) {
      float sp = cur[s * 5 + SPIN], d = cur[s * 5 + DIST]; if (sp != 0 || want[s * 5 + SPIN] != 0) spun[s] = Wrap(spun[s] + sp * 360 * H / sr); else if (spun[s] != 0) spun[s] = Math.Abs(spun[s]) < .1f ? 0 : spun[s] * .96f;   // stopped: drifts home to where it was put
      turning[s] = Math.Min(1, Math.Abs(sp) * 50); az[s] = Wrap(cur[s * 5 + AZ] + spun[s]); plain[s] = still && az[s] == 0 && turning[s] == 0 && cur[s * 5 + WIDTH] == 1 && cur[XFEED] == 0;
      double twice = 5 * (d - .3f), rear = want[OUT] > 0 ? behind[(int)(az[s] + 180.5f)] : 0;   // doublings of the distance
      level[s] = cur[s * 5 + GAIN] * (float)Math.Pow(10, -3 * twice / 20); dull[s] = (float)Math.Pow(10, -twice / 20) - 1; send[s] = (float)(Math.Pow(10, (3 * twice - (s == 0 ? 4 : 0)) / 20) * (1 + .6 * rear)); }   // the room stays as loud while the direct sound fades: that is what distance sounds like. The voice gets less of it, and speakers need more of it for what is behind
    driveBy = (cur[DRIVE] - driveNow) / H; roomBy = (cur[ROOM] * (.93f + .35f * (float)Math.Pow(1 - cur[SIZE], 4)) - roomNow) / H; RoomSet();
  }
  readonly float[] bassW, voiceW, far, solid, curve, bandAz, bandW, monoW;
  static double Oct(double f, double at, double wide) { return Ease(Math.Log(Math.Max(1, f) / at, 2) / wide + .5); }   // 0 below, 1 above, half at `at`
  void Curves() {
    double lo = cur[LO], hi = cur[HI], loBy = Math.Min(1, (lo - 20) / 20), hiBy = Math.Min(1, (20000 - hi) / 2000), mono = cur[MONO], db = Math.Log(10) / 20;
    for (int k = 0; k < K; k++) {
      double f = Math.Max(5, k * (double)sr / N), a = cur[BAND], w = cur[BAND + 1], g = cur[BAND + 2];
      for (int b = 1; b < 4; b++) { double t = Oct(f, cur[X1 + b - 1], .6); a += (cur[BAND + b * 3] - a) * t; w += (cur[BAND + b * 3 + 1] - w) * t; g += (cur[BAND + b * 3 + 2] - g) * t; }
      bandAz[k] = (float)a; bandW[k] = (float)w; double e = cur[SUB] / (1 + Math.Pow(f / 80, 4)) + cur[TILT] * .5 * Math.Log10(f / 1000); if (e != 0) g *= Math.Exp(e * db);
      if (loBy > 0) g *= Math.Pow(1 + Math.Pow(lo / f, 4), -.5 * loBy); if (hiBy > 0) g *= Math.Pow(1 + Math.Pow(f / hi, 8), -.5 * hiBy);
      curve[k] = (float)g; monoW[k] = mono < 1 ? 0 : (float)(1 - Ease((f / mono - 1) / .25)); }
  }

  // ---- the head, and two speakers in front of it
  float[] amp, rearB, xaR, xaI, xbR, xbI, cosF, sinF; readonly float[] delay = new float[361], behind = new float[361]; int turn;
  static double Shadow(double f, double fromEar) { double x = f / 1248, al = 1.05 + .95 * Math.Cos(fromEar * 1.2 * Math.PI / 180); return Math.Sqrt((1 + al * al * x * x) / (1 + x * x)); }   // a ball the size of a head (Brown & Duda): louder at the near ear, duller at the far one
  static double Bump(double f, double at, double oct) { double x = Math.Log(f / at, 2) / oct; return Math.Exp(-x * x); }
  static double Lag(double deg) { double s = Math.Asin(Math.Abs(Math.Sin(deg * Math.PI / 180))); return .0875 / 343 * (s + Math.Sin(s)); }   // seconds between the ears (Woodworth)
  void Tables() {
    amp = new float[361 * K]; rearB = new float[K]; xaR = new float[K]; xaI = new float[K]; xbR = new float[K]; xbI = new float[K];
    for (int i = 0; i < 361; i++) { double t = i - 180; delay[i] = t > 0 ? (float)(Lag(t) * sr * Fine) : 0; behind[i] = (float)Math.Max(0, -Math.Cos(t * Math.PI / 180)); }   // for the left ear: the whole delay is on the far side, so the near one never shifts against the plain recording
    for (int k = 0; k < K; k++) {
      double f = Math.Max(5, k * (double)sr / N), front = Shadow(f, 90);
      rearB[k] = (float)Math.Pow(10, (2.5 * Bump(f, 1000, .8) - 4 * Bump(f, 3500, .9) - 3 * Oct(f, 8000, 1)) / 20);   // the outer ear shades what is behind
      for (int i = 0; i < 361; i++) { double t = i - 180, l = Shadow(f, Math.Abs(Wrap((float)t + 90))) / front, r = Shadow(f, Math.Abs(Wrap((float)t - 90))) / front; amp[k * 361 + i] = (float)(Math.Sqrt(.5) * l * Math.Pow((l * l + r * r) / 2, -.35) * (1 + (rearB[k] - 1) * behind[i])); }   // the power keeps the sides from being brighter than the front
      bassW[k] = (float)(1 - Oct(f, 190, 1)); voiceW[k] = (float)(Oct(f, 130, .6) * (1 - Oct(f, 9000, 1))); far[k] = (float)(f * f / (f * f + 6000.0 * 6000)); solid[k] = (float)Oct(f, 130, .8); }
  }
  void Speakers() {   // what the other speaker must play so that the far ear hears less of this one. Only ever used for what is put beyond a speaker, so centred sound is not coloured
    half = cur[ANGLE] / 2; for (int k = 0; k < K; k++) { double f = Math.Max(5, k * (double)sr / N), c = Shadow(f, 90 + half) / Shadow(f, 90 - half), kk = .75 * Oct(f, 250, 1) * (1 - Oct(f, 5000, 1)), w = 2 * Math.PI * f * Lag(half), dr = 1 - kk * c * c * Math.Cos(2 * w), di = kk * c * c * Math.Sin(2 * w), q = dr * dr + di * di;
      xaR[k] = (float)(dr / q); xaI[k] = (float)(-di / q); double br = -kk * c * Math.Cos(w), bi = kk * c * Math.Sin(w); xbR[k] = (float)(br * xaR[k] - bi * xaI[k]); xbI[k] = (float)(br * xaI[k] + bi * xaR[k]); } }
  float lr, li, rr, ri, half;
  void Place(int k, float th, float by, float pl, float pr, float spk) {   // one source at th degrees: what each side plays. pl, pr: where the recording has it; by: how far it has left that for the head's version. Levels and delays move, never two copies at once, so there is no comb filter on the way
    if (th > 180) th -= 360; else if (th < -180) th += 360; int i = (int)(th + 180.5f); lr = li = rr = ri = 0;
    if (spk < 1) {
      int row = k * 361; float a = pl + (amp[row + i] - pl) * by, b = pr + (amp[row + 360 - i] - pr) * by; if (spk > 0) { a *= 1 - spk; b *= 1 - spk; }
      int q = (int)(delay[i] * by + .5f) * k & turn; lr = a * cosF[q]; li = -a * sinF[q]; q = (int)(delay[360 - i] * by + .5f) * k & turn; rr = b * cosF[q]; ri = -b * sinF[q]; }
    if (spk > 0) {
      float m = Math.Abs(th), g = spk * (1 + (rearB[k] - 1) * behind[i]); if (m > 90) m = m < 150 ? 90 : (180 - m) * 3; float ar, ai, br, bi;   // a: this side's speaker, b: the other one
      if (m <= half) { float x = m / half; ar = 1 + x; br = 1 - x; float u = (float)Math.Sqrt(ar * ar + br * br); ar /= u; br /= u; ai = bi = 0; } else { float e = (m - half) / (90 - half); ar = 1 + (xaR[k] - 1) * e; ai = xaI[k] * e; br = xbR[k] * e; bi = xbI[k] * e; }
      if (th < 0) { lr += g * ar; li += g * ai; rr += g * br; ri += g * bi; } else { rr += g * ar; ri += g * ai; lr += g * br; li += g * bi; } }
  }

  // ---- which instrument a bin belongs to
  readonly float[][] past, share, fresh; readonly float[] mag, held, wide, pLL, pRR, pLR, shown = new float[8], row2 = new float[2 * Near + 1], col = new float[Past]; int pastAt; float hit, thump; const float Ring = .85f, Thump = .9f;
  static void Insert(float[] a, int n, float v) { int j = n; while (j > 0 && a[j - 1] > v) { a[j] = a[j - 1]; j--; } a[j] = v; }
  void Split() {
    float[] v = fresh[0], d = fresh[1], b = fresh[2]; float[] now = past[pastAt]; pastAt = (pastAt + 1) % Past; Array.Copy(mag, now, K); int W = 2 * Near + 1;
    for (int k = 0; k < K; k++) { for (int t = 0; t < Past; t++) Insert(col, t, past[t][k]); held[k] = col[Past * 3 / 5]; }   // what stays: harmonic
    for (int k = 0; k < W; k++) Insert(row2, k, mag[k]);   // what is everywhere at once: percussive
    for (int k = 0; k < K; k++) {
      if (k > Near && k + Near < K) { float old = mag[k - Near - 1]; int j = 0; while (j < W - 1 && row2[j] != old) j++; for (; j < W - 1; j++) row2[j] = row2[j + 1]; Insert(row2, W - 1, mag[k + Near]); }
      wide[k] = row2[Near]; }
    float[] was = past[(pastAt + Past - 3) % Past]; int k1 = 200 * N / sr, k2 = Math.Min(K, 10000 * N / sr), kl = 300 * N / sr, grew = 0, some = 1; float floor = 1e-4f * N;
    for (int k = 0; k < K; k++) { float h2 = held[k] * held[k], w2 = wide[k] * wide[k]; d[k] = w2 / (w2 + Math.Max(h2, mag[k] * mag[k] * .25f) + 1e-12f); if (k >= k1 && k < k2) { some++; if (mag[k] > floor * .01f && mag[k] > 2 * was[k]) grew++; } }
    hit = Math.Max((float)Ease(((double)grew / some - .15) / .25), hit * Ring);   // a new note fools the two medians for 60 ms, a drum also makes everything louder at once
    thump = Math.Max(hit, thump * Thump); float ring = Math.Min(1, hit * 1.6f), boom = Math.Min(1, thump * 1.6f);
    for (int k = 0; k < K; k++) {
      float p = d[k] * ring; if (k < kl) { float e = mag[k] * mag[k], x = Math.Max(0, e - 1.5f * held[k] * held[k]) / (e + 1e-12f) * boom, t = bassW[k]; p += (x - p) * t; }   // a kick is as narrow as a note down there: it is what swells while something strikes higher up
      float centre = 2 * pLR[k] / (pLL[k] + pRR[k] + 1e-12f); centre = (centre - .4f) / .5f; centre = centre < 0 ? 0 : centre > 1 ? 1 : centre; centre = centre * centre * (3 - 2 * centre);
      float h = 1 - p; d[k] = p; b[k] = h * bassW[k]; v[k] = h * (1 - bassW[k]) * centre * voiceW[k]; }
    int low = 300 * N / sr;   // not blurred below 300 Hz, where kick and bass are one bin apart
    for (int s = 0; s < 3; s++) { float[] f = fresh[s]; float before = f[low - 1]; for (int k = low; k < K - 1; k++) { float x = f[k]; f[k] = .25f * before + .5f * x + .25f * f[k + 1]; before = x; } }
    for (int k = 0; k < K; k++) { float a = d[k] > share[1][k] ? .9f : .6f, t = 0; for (int s = 0; s < 3; s++) t += share[s][k] += (fresh[s][k] - share[s][k]) * a; share[3][k] = Math.Max(0, 1 - t); }   // one speed for all four, so they still add up to 1
  }

  // ---- one spectrum
  readonly float[] cosT, sinT; readonly int[] rev;
  void Fft(float[] x, float[] y) {
    for (int i = 0; i < N; i++) { int j = rev[i]; if (j > i) { float t = x[i]; x[i] = x[j]; x[j] = t; t = y[i]; y[i] = y[j]; y[j] = t; } }
    for (int i = 0; i < N; i += 4) {   // the first two rounds need no multiplying
      float a = x[i] + x[i + 1], b = x[i] - x[i + 1], c = x[i + 2] + x[i + 3], d = x[i + 2] - x[i + 3], e = y[i] + y[i + 1], f = y[i] - y[i + 1], g = y[i + 2] + y[i + 3], h = y[i + 2] - y[i + 3];
      x[i] = a + c; x[i + 2] = a - c; y[i] = e + g; y[i + 2] = e - g; x[i + 1] = b + h; x[i + 3] = b - h; y[i + 1] = f - d; y[i + 3] = f + d; }
    for (int half = 4; half < N; half *= 2) { int step = N / 2 / half; for (int i = 0; i < N; i += half * 2) for (int j = 0, t = 0; j < half; j++, t += step) { int p = i + j, q = p + half; float c = cosT[t], s = sinT[t], u = x[q] * c + y[q] * s, w = y[q] * c - x[q] * s; x[q] = x[p] - u; y[q] = y[p] - w; x[p] += u; y[p] += w; } }
  }
  void Out(float[] r, float[] i, float[] oL, float[] oR) { Fft(i, r); float g = 2f * H / N / N; for (int j = 0; j < N; j++) { int o = ola + j & N - 1; float w = win[j] * g; oL[o] += r[j] * w; oR[o] += i[j] * w; } }   // swapped in and out = backwards
  void Frame() {
    for (int i = 0; i < N; i++) { int q = pos + N + i & mask; re[i] = inL[q] * win[i]; im[i] = inR[q] * win[i]; }
    Glide(); Fft(re, im);
    for (int k = 0; k < K; k++) {   // two real signals in one transform: taken apart here
      int j = N - k & N - 1; float a = .5f * (re[k] + re[j]), b = .5f * (im[k] - im[j]), c = .5f * (im[k] + im[j]), d = -.5f * (re[k] - re[j]), ll = a * a + b * b, rr2 = c * c + d * d;
      mag[k] = (float)Math.Sqrt(ll + rr2); pLL[k] += (ll - pLL[k]) * .5f + 1e-20f; pRR[k] += (rr2 - pRR[k]) * .5f + 1e-20f; pLR[k] += (a * c + b * d - pLR[k]) * .5f + 1e-20f; }
    Split();
    bool rooms = roomOn; float xfeed = cur[XFEED], spk = cur[OUT]; double e0 = 0, e1 = 0, e2 = 0, e3 = 0, f0 = 0, f1 = 0, f2 = 0, f3 = 0; double hz = (double)sr / N;
    for (int k = 0; k < K; k++) {
      int j = N - k & N - 1; float a = .5f * (re[k] + re[j]), b = .5f * (im[k] - im[j]), c = .5f * (im[k] + im[j]), d = -.5f * (re[k] - re[j]);
      // what the bin is made of: one source at a place between left and right (part `one`), and two unrelated sides
      float df = pLL[k] - pRR[k], x2 = 2 * Math.Max(0, pLR[k]), D = (float)Math.Sqrt(df * df + x2 * x2), tot = pLL[k] + pRR[k], one = D / (tot + 1e-18f), cs = D > 0 ? df / D : 0, sn = D > 0 ? x2 / D : 1;
      float pa = .5f * (1 + cs), pb = .5f * (1 - cs), pc = .5f * sn, ga = (float)Math.Sqrt(Math.Max(0, pa)), gb = (float)Math.Sqrt(Math.Max(0, pb)), lean = (gb - ga) / (gb + ga); pa *= one; pb *= one; pc *= one;
      float m0 = 0, m1 = 0, m2 = 0, m3 = 0, m4 = 0, m5 = 0, m6 = 0, m7 = 0, s0 = 0, s1 = 0, s2 = 0, s3 = 0, s4 = 0, s5 = 0, s6 = 0, s7 = 0, pw = mag[k] * mag[k], heard = 0;   // matrix: L from L (0,1), L from R (2,3), R from L (4,5), R from R (6,7)
      for (int s = 0; s < 4; s++) {
        float g = share[s][k] * level[s] * curve[k] * (1 + dull[s] * far[k]), q = rooms ? g * send[s] : 0, e = g * g * pw; heard += e; if (s == 0) e0 += e; else if (s == 1) e1 += e; else if (s == 2) e2 += e; else e3 += e;
        if (g == 0) continue; if (plain[s]) { m0 += g; m6 += g; s0 += q; s6 += q; continue; }
        float w = Math.Min(2, cur[s * 5 + WIDTH] * bandW[k]), th = az[s] + bandAz[k], off = Math.Min(1, Math.Abs(Wrap(th)) / 6), by = Math.Max(Math.Max(xfeed, turning[s]), off * off * (3 - 2 * off)), side = w <= 1 ? w : 1 + .8f * (w - 1) * solid[k], mid = w <= 1 ? 1 : 1 - .2f * (w - 1) * solid[k], at1 = 30 + (half - 30) * spk, spread = w <= 1 ? at1 * w : at1 + (90 - at1) * (w - 1) * solid[k];
        float st = .5f * (mid + side), cr = .5f * (mid - side);
        Place(k, th + spread * lean, by, ga * st + gb * cr, gb * st + ga * cr, spk); float vlr = lr, vli = li, vrr = rr, vri = ri;   // the one source
        float n0, n1, n2, n3, n4, n5, n6, n7, t1 = one * ga, t2 = one * gb;
        n0 = vlr * t1; n1 = vli * t1; n2 = vlr * t2; n3 = vli * t2; n4 = vrr * t1; n5 = vri * t1; n6 = vrr * t2; n7 = vri * t2;
        Place(k, th - spread, by, st, cr, spk); float u = 1 - pa; n0 += lr * u; n1 += li * u; n2 -= lr * pc; n3 -= li * pc; n4 += rr * u; n5 += ri * u; n6 -= rr * pc; n7 -= ri * pc;   // what is left of the left side
        Place(k, th + spread, by, cr, st, spk); u = 1 - pb; n0 -= lr * pc; n1 -= li * pc; n2 += lr * u; n3 += li * u; n4 -= rr * pc; n5 -= ri * pc; n6 += rr * u; n7 += ri * u;
        m0 += g * n0; m1 += g * n1; m2 += g * n2; m3 += g * n3; m4 += g * n4; m5 += g * n5; m6 += g * n6; m7 += g * n7;
        if (rooms) { s0 += q * n0; s1 += q * n1; s2 += q * n2; s3 += q * n3; s4 += q * n4; s5 += q * n5; s6 += q * n6; s7 += q * n7; } }
      double f = k * hz; if (f < cur[X1]) f0 += heard; else if (f < cur[X1 + 1]) f1 += heard; else if (f < cur[X1 + 2]) f2 += heard; else f3 += heard;
      if (monoW[k] > 0) { float t = .5f * monoW[k], u = (m0 - m4) * t; m0 -= u; m4 += u; u = (m1 - m5) * t; m1 -= u; m5 += u; u = (m2 - m6) * t; m2 -= u; m6 += u; u = (m3 - m7) * t; m3 -= u; m7 += u; }
      Put(re, im, k, j, a * m0 - b * m1 + c * m2 - d * m3, a * m1 + b * m0 + c * m3 + d * m2, a * m4 - b * m5 + c * m6 - d * m7, a * m5 + b * m4 + c * m7 + d * m6);
      if (rooms) Put(sre, sim, k, j, a * s0 - b * s1 + c * s2 - d * s3, a * s1 + b * s0 + c * s3 + d * s2, a * s4 - b * s5 + c * s6 - d * s7, a * s5 + b * s4 + c * s7 + d * s6);
    }
    Show(0, e0); Show(1, e1); Show(2, e2); Show(3, e3); Show(4, f0); Show(5, f1); Show(6, f2); Show(7, f3);
    Out(re, im, olaL, olaR); if (rooms) Out(sre, sim, olaSL, olaSR);
  }
  static void Put(float[] x, float[] y, int k, int j, float a, float b, float c, float d) { if (j == k) b = d = 0; x[k] = a - d; y[k] = b + c; if (j != k) { x[j] = a + d; y[j] = c - b; } }
  void Show(int i, double e) { double v = Math.Max(0, Math.Min(1, (10 * Math.Log10(e * 4 / N / N + 1e-12) + 54) / 48)); shown[i] += (float)((v - shown[i]) * (v > shown[i] ? .6 : .1)); }   // -54..-6 dB

  // ---- the system pushed hard: only what is below about 5 kHz bends, the rest would fold back as noise
  float lowL, lowR; double eIn, eOut, usual;
  void Drive(ref float l, ref float r) {
    // against the usual loudness of the music, so it bends as much with the volume turned down
    float d = driveNow, a = .48f; lowL += (l - lowL) * a; lowR += (r - lowR) * a; double now = lowL * (double)lowL + lowR * (double)lowR; usual += (now - usual) / (sr * (now > usual ? .3 : 5)) + 1e-12; double g = (1 + 5 * d) * .25 / Math.Sqrt(Math.Max(usual, 1e-6)), x = Math.Tanh(lowL * g), y = Math.Tanh(lowR * g), c = 20.0 / (6 * sr);
    eIn += (now - eIn) * c + 1e-15; eOut += (x * x + y * y - eOut) * c + 1e-15; double back = Math.Sqrt(eIn / eOut); d = Math.Min(1, d * 4);
    l += (float)((x * back - lowL) * d); r += (float)((y * back - lowR) * d);
  }

  // ---- the limiter: looks 64 samples ahead, does nothing below -.2 dB
  const float Top = .977f; readonly float[] hold = new float[Look], lateL = new float[Look], lateR = new float[Look], qv = new float[Look * 2]; readonly int[] qt = new int[Look * 2]; int lim, qh, qn; double sum = Look; float gainNow = 1, ease = 1;
  void Limit(ref float l, ref float r) {
    float p = Math.Max(Math.Abs(l), Math.Abs(r)), g = p > Top ? Top / p : 1; int M = Look * 2 - 1; lim++;
    while (qn > 0 && lim - qt[qh] > Look) { qh = qh + 1 & M; qn--; } while (qn > 0 && qv[qh + qn - 1 & M] >= g) qn--; qv[qh + qn & M] = g; qt[qh + qn & M] = lim; qn++;   // the smallest gain of the last 64
    gainNow = Math.Min(qv[qh], gainNow + (1 - gainNow) * .0005f + 1e-7f); int i = lim & Look - 1; sum += gainNow - hold[i]; hold[i] = gainNow; float a = lateL[i], b = lateR[i]; lateL[i] = l; lateR[i] = r; g = (float)(sum / Look); a *= g; b *= g;
    l = a > 1 ? 1 : a < -1 ? -1 : a; r = b > 1 ? 1 : b < -1 ? -1 : b;
  }

  // ---- the room: eight early reflections for each ear, then eight delay lines that feed each other
  static readonly double[] LineMs = { 61.1, 67.7, 73.3, 79.9, 86.3, 92.9, 101.3, 109.7 }, TapL = { 0, 3.1, 7.3, 11.9, 16.1, 21.7, 26.9, 32.3 }, TapR = { .7, 4.3, 6.1, 10.3, 17.9, 20.1, 28.3, 33 }; static readonly float[] TapG = { .42f, -.4f, .38f, .36f, -.34f, .32f, -.3f, .28f };
  float[][] line; float[] tapL, tapR, apL, apR; readonly float[] dampAt = new float[8], keepA = new float[8], keepB = new float[8], dullA = new float[8], dullB = new float[8], x8 = new float[8]; int rm, rp; bool roomOn; float wetL, wetR, soften, feedA, feedB, swap, usedSize, usedDamp; readonly int[] lenA = new int[8], lenB = new int[8], erA = new int[16], erB = new int[16];
  void Room0() { int size = 8192; while (size < sr * .125) size *= 2; rm = size - 1; line = new float[8][]; for (int i = 0; i < 8; i++) line[i] = new float[size]; tapL = new float[size]; tapR = new float[size]; apL = new float[4096]; apR = new float[4096]; adds = new[] { olaL, olaR, olaSL, olaSR }; soften = (float)(1 - Math.Exp(-2 * Math.PI * 4000 / sr)); }
  void Lengths() {   // another room: the lines are read at both lengths and faded over, because moving them would bend the pitch
    lenB.CopyTo(lenA, 0); erB.CopyTo(erA, 0); keepB.CopyTo(keepA, 0); dullB.CopyTo(dullA, 0); feedA = feedB; float size = usedSize = want[SIZE], damp = usedDamp = want[DAMP]; double wide = .25 + .75 * size, first = 5 + 12 * size, rt = .1 * Math.Pow(35, size), top = 1 / (1 - .84 * damp), g2 = 0;
    for (int i = 0; i < 8; i++) { lenB[i] = (int)(LineMs[i] * (.15 + .85 * size) * sr / 1000); erB[i] = (int)((first + TapL[i] * wide) * sr / 1000); erB[i + 8] = (int)((first + TapR[i] * wide) * sr / 1000);
      double db = -3.0 * lenB[i] / sr / rt; keepB[i] = (float)Math.Pow(10, db); dullB[i] = (float)Math.Pow(10, db * (top - 1)); g2 += keepB[i] * keepB[i] / 8; } feedB = (float)Math.Sqrt(1 - g2); }   // lows and mids die away in .1 * 35^size seconds, the top up to six times faster
  void RoomSet() {
    bool need = cur[ROOM] > 0 || want[ROOM] > 0 || roomNow > 1e-6f; if (!need) { roomOn = false; return; }
    if (!roomOn) { roomOn = true; foreach (float[] a in line) Array.Clear(a, 0, a.Length); Array.Clear(tapL, 0, tapL.Length); Array.Clear(tapR, 0, tapR.Length); Array.Clear(apL, 0, 4096); Array.Clear(apR, 0, 4096); Array.Clear(dampAt, 0, 8); Array.Clear(olaSL, 0, N); Array.Clear(olaSR, 0, N); Lengths(); swap = 1; }
    if (swap >= 1 && (Math.Abs(want[SIZE] - usedSize) > .002 || Math.Abs(want[DAMP] - usedDamp) > .002)) { Lengths(); swap = 0; }
  }
  static float All(float[] a, int p, int len, float x) { float y = a[p - len & 4095], v = x + .6f * y; a[p & 4095] = v; return y - .6f * v; }
  void Echo(float l, float r) {
    l += 1e-15f; r += 1e-15f; int p = ++rp; tapL[p & rm] = l; tapR[p & rm] = r; float ol = 0, or = 0, s = swap, t = 1 - s; if (s < 1) swap = Math.Min(1, s + 1 / (.06f * sr));
    for (int i = 0; i < 8; i++) { bool even = (i & 1) == 0; float[] a = even ? tapL : tapR, b = even ? tapR : tapL; float u = a[p - erB[i] & rm] * s, v = b[p - erB[i + 8] & rm] * s; if (t > 0) { u += a[p - erA[i] & rm] * t; v += b[p - erA[i + 8] & rm] * t; } ol += u * TapG[i]; or += v * TapG[i] * (i < 4 ? 1 : -1); }   // both ears get both sides, each at its own times
    float dl = All(apL, p, sr / 338, l), dr = All(apR, p, sr / 297, r);
    for (int i = 0; i < 8; i++) { float v = line[i][p - lenB[i] & rm]; if (t > 0) v = v * s + line[i][p - lenA[i] & rm] * t; dampAt[i] += (v - dampAt[i]) * soften; x8[i] = dampAt[i] + (v - dampAt[i]) * (dullA[i] * t + dullB[i] * s); }
    wetL = ol * Early + (x8[0] - x8[2] + x8[4] - x8[6]) * Tail; wetR = or * Early + (x8[1] - x8[3] + x8[5] - x8[7]) * Tail;
    for (int i = 0; i < 8; i++) x8[i] *= keepA[i] * t + keepB[i] * s;
    for (int h = 1; h < 8; h *= 2) for (int i = 0; i < 8; i++) if ((i & h) == 0) { float a = x8[i], b = x8[i + h]; x8[i] = a + b; x8[i + h] = a - b; }
    for (int i = 0; i < 8; i++) line[i][p & rm] = x8[i] * .35355339f + ((i & 1) == 0 ? dl : dr) * (feedA * t + feedB * s);
  }
  const float Early = .55f, Tail = .5f;   // set so that room=1 is as loud as the dry sound
}
