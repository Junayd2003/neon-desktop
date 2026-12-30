// What every visualiser gets each frame, worked out from 64 levels (0-1, low to high) and, where there is one, the raw wave
export const N = 64;
const ease = (a, b, dt, up, down) => a + (b - a) * (1 - Math.exp(-dt * (b > a ? up : down)));
const NONE = new Float32Array(N);
export function ears() {
  const A = { spec: new Float32Array(N), bass: 0, mid: 0, treble: 0, level: 0, beat: false, pulse: 0, drop: 0, beats: 0, centroid: 0, wave: new Uint8Array(1024).fill(128), t: 0, swell: 0, flow: 0 };
  const phase = new Float32Array(28); let top = .3, was = 0, long = .2, flux = .05, at = -1;
  A.hear = (spec, wave, dt) => {
    spec ||= NONE;                                 // no sound yet
    A.t += dt; let max = 0; for (let i = 0; i < N; i++) max = Math.max(max, spec[i] || 0);
    top = Math.max(.12, max > top ? ease(top, max, dt, 8, 8) : ease(top, max, dt, 1, .12)); const k = .9 / top;   // quiet and loud songs fill the same height
    const avg = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += A.spec[i]; return s / (b - a); };
    let sum = 0, w = 0; for (let i = 0; i < N; i++) { A.spec[i] = ease(A.spec[i], Math.min(1, (spec[i] || 0) * k), dt, 40, 9); sum += A.spec[i]; w += A.spec[i] * i; }
    A.centroid = sum > .01 ? w / sum / N : 0;
    let raw = 0; for (let i = 0; i < 6; i++) raw += Math.min(1, (spec[i] || 0) * k) / 6;
    A.bass = ease(A.bass, raw, dt, 30, 7); A.mid = ease(A.mid, avg(10, 34), dt, 18, 5); A.treble = ease(A.treble, Math.min(1, avg(34, 64) * 1.6), dt, 25, 7); A.level = (A.bass + A.mid + A.treble) / 3;
    const f = Math.max(0, raw - was); was = raw; A.beat = f > flux * 1.7 && f > .05 && raw > .28 && A.t - at > .22; flux = ease(flux, f, dt, 2.5, 2.5);
    if (A.beat) { at = A.t; A.beats++; } A.pulse = A.beat ? 1 : A.pulse * Math.exp(-dt * 5);
    long = ease(long, A.level, dt, .25, .25); A.drop = ease(A.drop, Math.max(0, Math.min(1, (A.level - long * 1.15) * 6)), dt, 3, .8);
    // for anything that moves: flow only ever runs forward (faster when it's loud), swell is the bass over a second or so. Neither jumps
    A.swell = ease(A.swell, A.bass, dt, 1.6, .5); A.flow += dt * (.35 + A.level * 1.5 + A.pulse * .4);
    if (wave) A.wave.set(wave.subarray(0, 1024));
    else {                                         // the wallpaper only gets levels: a wave with the same levels in it
      const o = new Float32Array(1024); for (let j = 0; j < 28; j++) { const v = A.spec[j * 2]; if (v < .02) continue; const s = 2 * Math.PI * 45 * 1.27 ** j / 44100; phase[j] = (phase[j] + s * 44100 * dt) % (2 * Math.PI); if (s > 3) break; for (let i = 0; i < 1024; i++) o[i] += v * Math.sin(phase[j] + s * i); }
      for (let i = 0; i < 1024; i++) A.wave[i] = 128 + 110 * Math.tanh(o[i] * .28);
    }
  };
  return A;
}
