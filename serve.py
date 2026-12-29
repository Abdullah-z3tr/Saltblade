"""python serve.py [port]: serves this folder on this computer only.
The stock http.server queues 5 connections and refuses the rest, which breaks a page that asks for 90 files at once.
It also ignores Range, so a film cannot be resumed from the middle. This one does both."""
import os, re, sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2'}
    left = None

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def send_head(self):
        self.left = None
        m = re.fullmatch(r'bytes=(\d+)-(\d*)', self.headers.get('Range', ''))
        path = self.translate_path(self.path)
        if not m or not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        start, end = int(m[1]), min(int(m[2] or size - 1), size - 1)
        if start > end:
            self.send_response(416)
            self.send_header('Content-Range', f'bytes */{size}')
            self.send_header('Content-Length', '0')
            self.end_headers()
            return None
        f = open(path, 'rb')
        f.seek(start)
        self.left = end - start + 1
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(self.left))
        self.end_headers()
        return f

    def copyfile(self, src, out):
        try:
            if self.left is None:
                return super().copyfile(src, out)
            while self.left > 0:
                chunk = src.read(min(65536, self.left))
                if not chunk:
                    break
                out.write(chunk)
                self.left -= len(chunk)
        except ConnectionError:
            pass  # the browser stopped asking, which is normal for video

    def log_message(self, *a):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 256
    daemon_threads = True


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 3078
    here = os.path.dirname(os.path.abspath(__file__))
    print(f'http://127.0.0.1:{port}', flush=True)
    Server(('127.0.0.1', port), partial(Handler, directory=here)).serve_forever()
