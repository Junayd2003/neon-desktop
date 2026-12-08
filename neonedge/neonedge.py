"""NeonEdge: HUD corner brackets + faint TV static around the focused window,
with a short RGB-split glitch every few seconds and on focus change.
Every 2 s it also hides the 1px Windows 11 border on all windows (DWMWA_BORDER_COLOR = none).
Apps in DARK (Zen) get no overlay, just a black title bar.
Run with pythonw (no console). `python neonedge.py --selftest` checks the helpers."""
import ctypes, random, sys, time
from ctypes import wintypes as W
import tkinter as tk

u32, dwm, k32 = ctypes.windll.user32, ctypes.windll.dwmapi, ctypes.windll.kernel32
H = W.HWND
u32.GetForegroundWindow.restype = H
k32.OpenProcess.restype = W.HANDLE

CYAN, MAGENTA = '#00F0FF', '#FF2E4D'  # MAGENTA is the red accent
STATIC = ('#2b2b2b', '#5a5a5a', '#9a9a9a', '#d8d8d8')
KEY = '#010101'          # transparent colour of the overlay; never draw with it
M = 12                   # overlay margin around the window frame
GAP = 3                  # brackets sit this far outside the window edge
DARK = {'zen.exe'}       # windows that stay plain dark, no overlay
SKIP_PROCS = {'startmenuexperiencehost.exe', 'searchhost.exe', 'shellexperiencehost.exe'}
SKIP_CLASSES = {'Progman', 'WorkerW', 'Shell_TrayWnd', 'Shell_SecondaryTrayWnd'}


def colorref(hexstr):
    r, g, b = (int(hexstr[i:i + 2], 16) for i in (1, 3, 5))
    return r | g << 8 | b << 16


def perimeter_point(x0, y0, x1, y1, spread):
    """Random point on the rectangle's edge, jittered by up to `spread` px across it."""
    w, h = x1 - x0, y1 - y0
    p = random.uniform(0, 2 * (w + h))
    j = random.randint(-spread, spread)
    if p < w: return x0 + p, y0 + j
    if p < 2 * w: return x0 + p - w, y1 + j
    if p < 2 * w + h: return x0 + j, y0 + p - 2 * w
    return x1 + j, y0 + p - 2 * w - h


_names = {}  # shortcut: pid cache never evicts, so a reused pid keeps the old name until restart


def proc_name(hwnd):
    pid = W.DWORD()
    u32.GetWindowThreadProcessId(H(hwnd), ctypes.byref(pid))
    if pid.value not in _names:
        h = k32.OpenProcess(0x1000, False, pid.value)  # PROCESS_QUERY_LIMITED_INFORMATION
        buf, n = ctypes.create_unicode_buffer(260), W.DWORD(260)
        ok = h and k32.QueryFullProcessImageNameW(W.HANDLE(h), 0, buf, ctypes.byref(n))
        if h: k32.CloseHandle(W.HANDLE(h))
        _names[pid.value] = buf.value.rsplit('\\', 1)[-1].lower() if ok else ''
    return _names[pid.value]


def class_name(hwnd):
    buf = ctypes.create_unicode_buffer(256)
    u32.GetClassNameW(H(hwnd), buf, 256)
    return buf.value


def frame_rect(hwnd):
    r = W.RECT()  # DWMWA_EXTENDED_FRAME_BOUNDS: the visible frame, without the invisible resize border
    dwm.DwmGetWindowAttribute(H(hwnd), 9, ctypes.byref(r), ctypes.sizeof(r))
    return r.left, r.top, r.right, r.bottom


def cloaked(hwnd):
    v = W.DWORD()
    dwm.DwmGetWindowAttribute(H(hwnd), 14, ctypes.byref(v), 4)
    return v.value != 0


class MONITORINFO(ctypes.Structure):
    _fields_ = [('cbSize', W.DWORD), ('rcMonitor', W.RECT), ('rcWork', W.RECT), ('dwFlags', W.DWORD)]


def fullscreen(hwnd, rect):
    mi = MONITORINFO(cbSize=ctypes.sizeof(MONITORINFO))
    u32.GetMonitorInfoW(u32.MonitorFromWindow(H(hwnd), 2), ctypes.byref(mi))
    m = mi.rcMonitor
    return rect == (m.left, m.top, m.right, m.bottom)


def darken(hwnd):  # DWMWA_CAPTION_COLOR = 35: black title bar for the DARK apps
    v = W.DWORD(colorref('#000000'))
    dwm.DwmSetWindowAttribute(H(hwnd), 35, ctypes.byref(v), 4)


def no_border(hwnd):  # DWMWA_BORDER_COLOR = 34 -> DWMWA_COLOR_NONE: hide the 1px Win11 edge (rounded corners stay)
    v = W.DWORD(0xFFFFFFFE)
    dwm.DwmSetWindowAttribute(H(hwnd), 34, ctypes.byref(v), 4)


EnumProc = ctypes.WINFUNCTYPE(W.BOOL, H, W.LPARAM)


def darken_all():
    def cb(h, _):
        if u32.IsWindowVisible(h):
            no_border(h)  # every app; fails silently on elevated windows (we run unelevated)
            if proc_name(h) in DARK:
                darken(h)
        return True
    u32.EnumWindows(EnumProc(cb), 0)


class Overlay:
    def __init__(self):
        self.root = r = tk.Tk()
        r.overrideredirect(True)
        r.attributes('-topmost', True, '-transparentcolor', KEY)
        r.configure(bg=KEY)
        self.c = tk.Canvas(r, bg=KEY, highlightthickness=0)
        self.c.pack(fill='both', expand=True)
        r.update_idletasks()
        self.hwnd = int(r.wm_frame(), 16)
        ex = u32.GetWindowLongW(H(self.hwnd), -20)
        # LAYERED | TRANSPARENT (click-through) | TOOLWINDOW (no taskbar/alt-tab) | NOACTIVATE
        u32.SetWindowLongW(H(self.hwnd), -20, ex | 0x80000 | 0x20 | 0x80 | 0x08000000)
        self.shown = True
        self.target = self.rect = None
        self.glitch_until, self.next_glitch, self.last_darken, self.settled = 0, time.time() + 5, 0, 0
        self.tick()

    def show(self, on):
        if on != self.shown:
            u32.ShowWindow(H(self.hwnd), 4 if on else 0)  # SW_SHOWNOACTIVATE / SW_HIDE
            self.shown = on

    def track(self, h):
        if not h or not u32.IsWindowVisible(H(h)) or u32.IsIconic(H(h)) or u32.IsZoomed(H(h)) or cloaked(h):
            return None
        if class_name(h) in SKIP_CLASSES or proc_name(h) in DARK | SKIP_PROCS:
            return None
        rect = frame_rect(h)
        return None if fullscreen(h, rect) or rect[2] - rect[0] < 80 else rect

    def tick(self):
        now = time.time()
        if now - self.last_darken > 2:
            darken_all()
            self.last_darken = now
        fg = u32.GetForegroundWindow()
        if fg != self.hwnd:  # our own window never counts as focus
            rect = self.track(fg)
            if rect is None:
                self.show(False)
                self.target = None
            else:
                if fg != self.target:
                    self.target, self.glitch_until = fg, now + .22  # "signal acquired" on focus change
                if rect != self.rect:
                    # window moving/resizing: hide instead of trailing behind it
                    self.rect, self.settled = rect, now + .15
                    self.show(False)
                    l, t, r, b = rect
                    self.root.geometry(f'{r - l + 2 * M}x{b - t + 2 * M}+{l - M}+{t - M}')
                    self.root.update_idletasks()  # resize before drawing, or the frame lands misaligned
                elif now >= self.settled:
                    if not self.shown:
                        self.glitch_until = now + .2  # re-acquire the signal once the window stops
                    if now > self.next_glitch:
                        self.glitch_until = now + random.uniform(.12, .26)
                        self.next_glitch = now + random.uniform(4, 9)
                    self.draw(now < self.glitch_until)
                    self.show(True)
        self.root.after(33, self.tick)

    def draw(self, glitch):
        c = self.c
        c.delete('all')
        l, t, r, b = self.rect
        x0, y0, x1, y1 = M - GAP, M - GAP, M + r - l + GAP - 1, M + b - t + GAP - 1
        L = 16
        for x, y, dx, dy in ((x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)):
            c.create_line(x, y + dy * L, x, y, x + dx * L, y, fill=CYAN, width=2)
        # TV static: a few specks always, a burst of them during a glitch
        for _ in range(45 if glitch else 5):
            x, y = perimeter_point(x0, y0, x1, y1, 3 if glitch else 2)
            s = random.choice((1, 1, 2))
            c.create_rectangle(x, y, x + s, y + s, fill=random.choice(STATIC), width=0)
        if not glitch:
            return
        # every glitch piece stays between the corner brackets and on or outside the edge,
        # so it reads as interference on the frame, never as a misplaced frame
        for (a0, a1, edge, out, horiz) in ((x0, x1, y0, -1, True), (x0, x1, y1, 1, True),
                                           (y0, y1, x0, -1, False), (y0, y1, x1, 1, False)):
            inner0, inner1 = a0 + L + 4, a1 - L - 4
            if inner1 - inner0 < 30:
                continue
            for col, d in ((MAGENTA, 2), (CYAN, 1)):  # RGB-split ghost, pushed outward
                s = random.uniform(inner0, inner1 - 20)
                e = min(inner1, s + random.uniform(20, (inner1 - inner0) * .4))
                p = edge + out * d
                c.create_line(*((s, p, e, p) if horiz else (p, s, p, e)), fill=col)
            if not horiz:  # torn slices on the side edges, displaced outward only
                for _ in range(random.randint(1, 3)):
                    s = random.uniform(inner0, inner1 - 18)
                    p = edge + out * random.randint(3, 6)
                    c.create_line(p, s, p, s + random.randint(4, 14),
                                  fill=random.choice((CYAN, MAGENTA, '#d8d8d8')), width=2)


if __name__ == '__main__':
    if '--selftest' in sys.argv:
        assert colorref('#112233') == 0x332211
        for _ in range(1000):
            x, y = perimeter_point(0, 0, 100, 50, 3)
            assert -3 <= x <= 103 and -3 <= y <= 53
            assert min(abs(x), abs(x - 100), abs(y), abs(y - 50)) <= 3  # stays near an edge
        print('ok')
        sys.exit()
    ctypes.windll.shcore.SetProcessDpiAwareness(2)  # physical pixels, so rects match on scaled displays
    k32.CreateMutexW(None, False, 'NeonEdgeOverlay')
    if k32.GetLastError() == 183:  # ERROR_ALREADY_EXISTS: one copy only
        sys.exit()
    Overlay().root.mainloop()
