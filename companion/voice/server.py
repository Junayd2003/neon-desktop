"""Local voice server for Neon Companion: Whisper speech-to-text and Kokoro text-to-speech, CPU only, localhost only.
POST /stt  body = recorded audio (webm/opus or wav)   -> {"text": "..."}
POST /tts  body = {"text": "...", "voice": "am_michael"} -> audio/wav
GET  /voices -> ["af_heart", ...]     GET /health -> "ok"
"""
import io, json, os, subprocess

import numpy as np
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import soundfile as sf
from faster_whisper import WhisperModel
from kokoro_onnx import Kokoro

HERE = os.path.dirname(os.path.abspath(__file__))
PORT = 8765
# shortcut: CPU int8 Whisper small.en (~1 s per short clip); move to GPU (cuBLAS/cuDNN DLLs) if it feels slow
stt = WhisperModel("small.en", device="cpu", compute_type="int8")
tts = Kokoro(os.path.join(HERE, "kokoro-v1.0.int8.onnx"), os.path.join(HERE, "voices-v1.0.bin"))
VOICES = sorted(tts.get_voices())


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
        if self.path == "/voices":
            return self._send(200, json.dumps(VOICES).encode(), "application/json")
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
                segs, _ = stt.transcribe(np.frombuffer(pcm, np.float32), language="en", vad_filter=True, beam_size=1)
                text = " ".join(s.text.strip() for s in segs).strip()
                return self._send(200, json.dumps({"text": text}).encode(), "application/json")
            if self.path == "/tts":
                req = json.loads(body)
                voice = req.get("voice") if req.get("voice") in VOICES else "am_michael"
                samples, sr = tts.create(req["text"][:2000], voice=voice, speed=float(req.get("speed", 1.05)), lang="en-us")
                out = io.BytesIO()
                sf.write(out, samples, sr, format="WAV")
                return self._send(200, out.getvalue(), "audio/wav")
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
    print(f"voice server ready on {PORT}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever()
