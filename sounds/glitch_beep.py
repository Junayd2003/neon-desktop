"""Synthesises the soft-glitch volume sound: warm deep tone + tiny bit-reduced stutters + dark reverb.
python glitch_beep.py   -> vol_test/vol_g1.wav, vol_g2.wav (then levelled to -23 LUFS by the caller)"""
import wave, numpy as np

SR = 48000

def onepole_lp(x, hz):  # gentle 6 dB/oct low-pass, the main "not harsh" tool
    a = np.exp(-2 * np.pi * hz / SR); y = np.empty_like(x); s = 0.0
    for i, v in enumerate(x):
        s = (1 - a) * v + a * s; y[i] = s
    return y

def tone(f, dur, bright=0.18):
    t = np.arange(int(SR * dur)) / SR
    env = (1 - np.exp(-t / 0.006)) * np.exp(-t / 0.16)              # 6 ms soft attack, short decay
    body = np.sin(2*np.pi*f*t + 0.9*np.sin(2*np.pi*f*2*t) * np.exp(-t/0.05))  # FM bell, the "ping" fades fast
    return env * (body + bright * np.sin(2*np.pi*f*0.5*t))           # sub octave for depth

def crush(x, bits=6, hold=6):  # bit + sample-rate reduction = the digital glitch texture
    y = np.repeat(x[::hold], hold)[:len(x)]
    q = 2 ** (bits - 1)
    return np.round(y * q) / q

def reverb(x, secs, wet, hz):
    rng = np.random.default_rng(7)
    n = int(SR * secs); t = np.arange(n) / SR
    ir = rng.standard_normal(n) * np.exp(-t / (secs / 5)); ir = onepole_lp(ir, hz); ir[:int(.012*SR)] = 0  # 12 ms pre-delay
    m = len(x) + n
    wetsig = np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)
    wetsig /= np.max(np.abs(wetsig)) + 1e-9
    out = np.zeros(m); out[:len(x)] += x / (np.max(np.abs(x)) + 1e-9)
    return (1 - wet) * out + wet * wetsig

def build(f, stutters, rev_secs, wet, lp):
    main = tone(f, 0.5)
    out = np.zeros(int(SR * 0.6)); out[:len(main)] += main
    for at, gain, pitch in stutters:  # tiny retriggered grains, crushed and filtered warm
        g = crush(tone(f * pitch, 0.045)) * np.hanning(int(SR*0.045)) * gain
        g = onepole_lp(g, 2200)
        i = int(SR * at); out[i:i+len(g)] += g[:len(out)-i]
    out = onepole_lp(out, lp)
    out = reverb(out, rev_secs, wet, 1800)
    fade = int(SR * 0.3); out[-fade:] *= np.linspace(1, 0, fade) ** 2
    return out / np.max(np.abs(out)) * 0.5

def save(path, x):
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())

def centroid(x):  # brightness proxy: lower = warmer
    s = np.abs(np.fft.rfft(x)); f = np.fft.rfftfreq(len(x), 1/SR)
    return float((s * f).sum() / s.sum())

if __name__ == '__main__':
    v = {
        'vol_g1': build(196, [(0.055, .35, 1.0), (0.085, .22, 1.0)], 1.3, .38, 2600),               # G3, two stutters
        'vol_g2': build(165, [(0.045, .30, 1.0), (0.070, .22, 2.0), (0.095, .14, 1.0)], 1.6, .45, 2200),  # E3, octave blip
    }
    for n, x in v.items():
        assert np.isfinite(x).all() and np.max(np.abs(x)) <= 1
        save(f'vol_test/{n}.wav', x); print(n, f'{len(x)/SR:.2f}s centroid {centroid(x):.0f} Hz')
