"""Local push-to-talk server for Neon Companion: Whisper speech-to-text only (no TTS), CPU only, localhost only.
POST /stt  body = recorded audio (webm/opus or wav)   -> {"text": "..."}
GET  /health -> "ok"
"""
import json, subprocess, threading, time

import numpy as np
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from faster_whisper import WhisperModel

PORT = 8765
# shortcut: CPU int8 Whisper small.en (~1 s per short clip); move to GPU (cuBLAS/cuDNN DLLs) if it feels slow
# loaded on the first push-to-talk, dropped after 5 idle minutes (~330 MB of RAM back); first use after that takes ~2 s
_stt, _used, _lock = None, 0.0, threading.Lock()


def stt():
    global _stt, _used
    with _lock:
        if _stt is None:
            _stt = WhisperModel("small.en", device="cpu", compute_type="int8")
        _used = time.time()
        return _stt


def _reaper():
    global _stt
    while True:
        time.sleep(60)
        with _lock:
            if _stt is not None and time.time() - _used > 300:
                _stt = None


class H(BaseHTTPRequestHandler):
    def _send(self, code, body, ctype):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/health":
            return self._send(200, b"ok", "text/plain")
        self._send(404, b"", "text/plain")

    def do_POST(self):
        n = int(self.headers.get("Content-Length", 0))
        if n > 50_000_000:
            return self._send(413, b"too big", "text/plain")
        body = self.rfile.read(n)
        try:
            if self.path == "/stt":
                # decode with ffmpeg (PyAV's API drifted from faster-whisper's) to 16 kHz mono float32
                pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", "pipe:0", "-f", "f32le", "-ac", "1", "-ar", "16000", "pipe:1"],
                                     input=body, capture_output=True, check=True, creationflags=0x08000000).stdout
                segs, _ = stt().transcribe(np.frombuffer(pcm, np.float32), language="en", vad_filter=True, beam_size=1)
                text = " ".join(s.text.strip() for s in segs).strip()
                return self._send(200, json.dumps({"text": text}).encode(), "application/json")
        except Exception as e:  # keep serving; the overlay shows the error in the bubble
            return self._send(500, str(e).encode(), "text/plain")
        self._send(404, b"", "text/plain")

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    threading.Thread(target=_reaper, daemon=True).start()
    print(f"voice server ready on {PORT}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever()
