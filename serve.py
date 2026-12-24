#!/usr/bin/env python3
"""Local preview server for calmnestlife.com.

Python's stock http.server only serves real files, so extensionless URLs like
/privacy would 404 locally even though GitHub Pages serves them. This server
maps an extensionless path to <path>.html, exactly like the live site.

    python3 serve.py [port]        # default 8080
"""
import http.server
import os
import socketserver
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def translate_path(self, path):
        resolved = super().translate_path(path)
        if os.path.isdir(resolved):
            index = os.path.join(resolved, 'index.html')
            if os.path.exists(index):
                return index
        if not os.path.exists(resolved) and not os.path.splitext(resolved)[1]:
            candidate = resolved + '.html'
            if os.path.exists(candidate):
                return candidate
        return resolved

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stderr.write("  %s\n" % (fmt % args))


if __name__ == '__main__':
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(('127.0.0.1', PORT), Handler) as httpd:
        print('CalmNest preview: http://localhost:%d/' % PORT)
        print('Extensionless URLs work locally, e.g. http://localhost:%d/privacy' % PORT)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print('\nstopped')
