r"""Mixes raw/*.wav into wav/ : band-limit (no rumble/fizz), level-match the Windows 11 sound each replaces, tail fade.
Targets = measured LUFS of C:\Windows\Media originals (ffmpeg ebur128, 2026-12-08)."""
import os, re, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__))
T = {  # name: target LUFS (the Windows sound it replaces)
 'default_beep': -20.5, 'asterisk': -20.5, 'exclamation': -20.5, 'error': -22.1, 'notification': -21.7,
 'reminder': -22.3, 'mail': -21.7, 'im': -25.2, 'sms': -25.2, 'nudge': -24.0, 'device_connect': -26.0,
 'device_disconnect': -26.0, 'device_fail': -28.2, 'uac': -22.1, 'battery_low': -20.5, 'battery_critical': -22.1,
 'logon': -22.7, 'unlock': -22.7, 'proximity': -24.0}
EQ = 'highpass=f=90,lowpass=f=10000'

def lufs(path):  # padded so sub-400 ms sounds still get a reading, like the 1-2 s Windows files with their tails
    o = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'apad=whole_dur=1.3,ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', o)[-1])

def dur(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout)

if __name__ == '__main__':
    for name, target in T.items():
        src, tmp, out = os.path.join(D, 'raw', name + '.wav'), os.path.join(D, 'raw', name + '.eq.wav'), os.path.join(D, 'wav', name + '.wav')
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-af', EQ, tmp], check=True)
        i, pk = lufs(tmp)
        gain = min(target - i, -3.0 - pk)  # never push peaks above -3 dBFS
        d = dur(tmp)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-af', f'volume={gain:.2f}dB,afade=t=out:st={max(0, d - .04):.3f}:d=0.04',
                        '-c:a', 'pcm_s16le', out], check=True)
        os.remove(tmp)
        fi, fp = lufs(out)
        assert abs(fi - target) < 1.5 or fp > -3.5, (name, fi, target)
        print(f'{name:18} {fi:6.1f} LUFS (target {target}), peak {fp:5.1f}')
