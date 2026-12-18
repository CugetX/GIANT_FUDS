import http.server
import os

PORT = 8787
os.chdir(os.path.dirname(os.path.abspath(__file__)))


class FastHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, format, *args):
        pass  # Keep console clean


class ReusableThreadingServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 128


if __name__ == "__main__":
    with ReusableThreadingServer(("127.0.0.1", PORT), FastHandler) as httpd:
        print(f"SURREAL FUDS CANDY MACHINE (multi-threaded) running at http://127.0.0.1:{PORT}/", flush=True)
        httpd.serve_forever()
