import os
import sys
import json
import mimetypes
from http.server import HTTPServer, SimpleHTTPRequestHandler

PORT = 8080
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(BASE_DIR)
APK_DEBUG_PATH = os.path.join(PROJECT_ROOT, "app", "build", "outputs", "apk", "debug", "app-debug.apk")
APK_RELEASE_PATH = os.path.join(PROJECT_ROOT, "app", "build", "outputs", "apk", "release", "app-release-unsigned.apk")

class TractorHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def do_GET(self):
        if self.path == "/api/status":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            debug_exists = os.path.exists(APK_DEBUG_PATH)
            debug_size = os.path.getsize(APK_DEBUG_PATH) if debug_exists else 0
            res = {
                "status": "online",
                "app": "Smart Tractor Manager",
                "apk_debug_ready": debug_exists,
                "apk_debug_size": debug_size,
                "apk_debug_path": APK_DEBUG_PATH
            }
            self.wfile.write(json.dumps(res).encode("utf-8"))
            return

        elif self.path.startswith("/download/app-debug.apk"):
            target = APK_DEBUG_PATH
            if not os.path.exists(target):
                # Search for any generated apk in project
                found = None
                for root, _, files in os.walk(PROJECT_ROOT):
                    for f in files:
                        if f.endswith(".apk"):
                            found = os.path.join(root, f)
                            break
                    if found:
                        target = found
                        break
            if target and os.path.exists(target):
                self.send_response(200)
                self.send_header("Content-Type", "application/vnd.android.package-archive")
                self.send_header("Content-Disposition", 'attachment; filename="SmartTractorManager.apk"')
                self.send_header("Content-Length", str(os.path.getsize(target)))
                self.end_headers()
                with open(target, "rb") as f:
                    self.wfile.write(f.read())
            else:
                self.send_response(404)
                self.send_header("Content-Type", "text/plain")
                self.end_headers()
                self.wfile.write(b"APK is currently being compiled by Gradle. Please wait a moment and refresh.")
            return

        super().do_GET()

def run_server():
    server_address = ("", PORT)
    httpd = HTTPServer(server_address, TractorHandler)
    print(f"Smart Tractor Manager Web running at: http://localhost:{PORT}")
    print(f"Serving web from: {BASE_DIR}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
        httpd.server_close()

if __name__ == "__main__":
    run_server()
