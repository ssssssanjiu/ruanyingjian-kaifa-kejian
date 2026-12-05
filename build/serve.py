#!/usr/bin/env python3
"""本机预览：python3 build/serve.py [端口]，默认 8833。支持断点续传，视频能拖进度条。"""
import os, sys, re
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def send_head(self):
        rng = self.headers.get('Range')
        path = self.translate_path(self.path)
        if rng and os.path.isfile(path):
            m = re.match(r'bytes=(\d*)-(\d*)', rng)
            size = os.path.getsize(path); a = int(m.group(1) or 0); b = int(m.group(2) or size - 1); b = min(b, size - 1)
            self.send_response(206); self.send_header('Content-Type', self.guess_type(path)); self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Content-Range', f'bytes {a}-{b}/{size}'); self.send_header('Content-Length', str(b - a + 1)); self.end_headers()
            f = open(path, 'rb'); f.seek(a); self._range = (f, b - a + 1); return f
        return super().send_head()
    def copyfile(self, src, dst):
        r = getattr(self, '_range', None)
        if r: f, n = r; dst.write(f.read(n)); self._range = None
        else: super().copyfile(src, dst)
    def log_message(self, *a): pass
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8833
print(f'课件：http://localhost:{port}/   课件页：http://localhost:{port}/deck.html')
class S(ThreadingHTTPServer):
    # 课件一次要并发拉几十个文件；默认排队只有 5 个，多了浏览器会收到连接被重置
    request_queue_size = 128
    daemon_threads = True
S(('', port), H).serve_forever()
