"""Builds the Neon Glitch cursor set (.cur, PNG-in-CUR, 32/48/64 px) and applies it.
Run: python make_cursors.py [--apply | --selftest]"""
import io, math, os, struct, sys
from PIL import Image, ImageDraw

OUT = os.path.dirname(os.path.abspath(__file__))
NAVY, CYAN, RED, DARK = (6, 18, 46, 225), (0, 240, 255, 255), (255, 46, 77, 255), (2, 7, 19, 255)
S = 256  # design canvas; downsampled for anti-aliasing

def arrow(fill, dot=RED):
    im = Image.new('RGBA', (S, S)); d = ImageDraw.Draw(im)
    pts = [(8, 8), (8, 196), (56, 152), (92, 232), (124, 218), (90, 140), (152, 140)]
    d.polygon(pts, fill=DARK); d.line(pts + [pts[0]], fill=DARK, width=22, joint='curve')  # dark halo for light backgrounds
    d.polygon(pts, fill=fill); d.line(pts + [pts[0]], fill=CYAN, width=10, joint='curve')
    d.line([(10, 14), (10, 60)], fill=(255, 255, 255, 200), width=6)  # glint
    d.rectangle([28, 150, 44, 166], fill=dot)
    return im, (8, 8)

def ibeam():
    im = Image.new('RGBA', (S, S)); d = ImageDraw.Draw(im)
    for col, w in ((DARK, 26), (CYAN, 10)):
        d.line([(128, 40), (128, 216)], fill=col, width=w)
        d.line([(92, 40), (164, 40)], fill=col, width=w); d.line([(92, 216), (164, 216)], fill=col, width=w)
    d.rectangle([150, 120, 164, 134], fill=RED)
    return im, (128, 128)

def cross():
    im = Image.new('RGBA', (S, S)); d = ImageDraw.Draw(im)
    for col, w in ((DARK, 24), (CYAN, 10)):
        for a, b in (((128, 24), (128, 100)), ((128, 156), (128, 232)), ((24, 128), (100, 128)), ((156, 128), (232, 128))):
            d.line([a, b], fill=col, width=w)
    d.ellipse([116, 116, 140, 140], fill=RED)
    return im, (128, 128)

def busy():
    im = Image.new('RGBA', (S, S)); d = ImageDraw.Draw(im)
    for i in range(8):
        a = math.radians(i * 45 + 8)
        d.arc([40, 40, 216, 216], math.degrees(a), math.degrees(a) + 30, fill=DARK, width=34)
        d.arc([40, 40, 216, 216], math.degrees(a), math.degrees(a) + 30, fill=RED if i == 0 else CYAN, width=20)
    return im, (128, 128)

def working():  # arrow with a small ring beside it
    im, hs = arrow(NAVY); d = ImageDraw.Draw(im)
    d.arc([150, 150, 246, 246], 0, 300, fill=DARK, width=26); d.arc([150, 150, 246, 246], 0, 300, fill=CYAN, width=12)
    d.rectangle([222, 150, 238, 166], fill=RED)
    return im, hs

def no():
    im = Image.new('RGBA', (S, S)); d = ImageDraw.Draw(im)
    d.ellipse([36, 36, 220, 220], outline=DARK, width=40); d.ellipse([44, 44, 212, 212], outline=RED, width=24)
    d.line([(78, 178), (178, 78)], fill=DARK, width=40); d.line([(80, 176), (176, 80)], fill=RED, width=24)
    return im, (128, 128)

def double(angle):
    im = Image.new('RGBA', (S, S)); d = ImageDraw.Draw(im)
    pts = [(128, 20), (176, 76), (144, 76), (144, 180), (176, 180), (128, 236), (80, 180), (112, 180), (112, 76), (80, 76)]
    d.polygon(pts, fill=DARK); d.line(pts + [pts[0]], fill=DARK, width=20)
    d.polygon(pts, fill=NAVY); d.line(pts + [pts[0]], fill=CYAN, width=9)
    d.rectangle([121, 121, 135, 135], fill=RED)
    return im.rotate(angle, resample=Image.BICUBIC), (128, 128)

def move():
    a, _ = double(0); b, _ = double(90)
    a.alpha_composite(b); return a, (128, 128)

def glitch(img, ghost_rgb=(255, 0, 60)):
    """Banner look: hot-red offset shadow behind the art + one horizontal tear shifted right."""
    a = img.getchannel('A').point(lambda v: v * 215 // 255)
    ghost = Image.new('RGBA', (S, S), ghost_rgb + (0,)); ghost.putalpha(a)
    out = Image.new('RGBA', (S, S)); out.alpha_composite(ghost, (18, 14)); out.alpha_composite(img)
    y0, y1 = 104, 122  # tear band in design px
    band = out.crop((0, y0, S, y1)); out.paste((0, 0, 0, 0), (0, y0, S, y1)); out.alpha_composite(band, (16, y0))
    return out

def save_cur(name, img_hs):
    img, (hx, hy) = img_hs
    img = glitch(img, (0, 200, 230) if name == 'No' else (255, 0, 60))  # red art gets a cyan ghost
    k = .6  # artwork scale inside the cell, about the size of the stock Windows cursors; shrinks around the hotspot so it stays put
    small = img.resize((round(S * k),) * 2, Image.LANCZOS); img = Image.new('RGBA', (S, S))
    img.alpha_composite(small, (round(hx * (1 - k)), round(hy * (1 - k))))
    pngs = []
    for n in (32, 48, 64):
        buf = io.BytesIO(); img.resize((n, n), Image.LANCZOS).save(buf, 'PNG')
        pngs.append((n, round(hx * n / S), round(hy * n / S), buf.getvalue()))
    head = struct.pack('<HHH', 0, 2, len(pngs)); off = 6 + 16 * len(pngs); ents = b''; data = b''
    for n, x, y, p in pngs:
        ents += struct.pack('<BBBBHHII', n % 256, n % 256, 0, 0, x, y, len(p), off + len(data)); data += p
    path = os.path.join(OUT, name + '.cur')
    open(path, 'wb').write(head + ents + data)
    return path

SET = {  # registry value -> image
    'Arrow': lambda: arrow(NAVY), 'Hand': lambda: arrow(CYAN), 'IBeam': ibeam, 'Crosshair': cross,
    'Wait': busy, 'AppStarting': working, 'No': no, 'SizeAll': move,
    'SizeNS': lambda: double(0), 'SizeWE': lambda: double(90), 'SizeNWSE': lambda: double(45), 'SizeNESW': lambda: double(-45),
}

def build():
    return {k: save_cur(k, f()) for k, f in SET.items()}

def apply(paths):
    import ctypes, winreg
    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, r'Control Panel\Cursors', 0, winreg.KEY_SET_VALUE) as k:
        winreg.SetValueEx(k, '', 0, winreg.REG_SZ, 'Neon Glitch')
        winreg.SetValueEx(k, 'Scheme Source', 0, winreg.REG_DWORD, 1)
        for name, p in paths.items():
            winreg.SetValueEx(k, name, 0, winreg.REG_EXPAND_SZ, p)
    ctypes.windll.user32.SystemParametersInfoW(0x57, 0, None, 3)  # SPI_SETCURSORS, persist + broadcast

if __name__ == '__main__':
    paths = build()
    if '--selftest' in sys.argv:
        for p in paths.values():
            b = open(p, 'rb').read(); assert struct.unpack('<HHH', b[:6]) == (0, 2, 3) and b[54:58] == b'\x89PNG', p
        print('ok', len(paths))
    if '--apply' in sys.argv:
        apply(paths); print('applied')
