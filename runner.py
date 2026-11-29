#!/usr/bin/env python3
"""
ns-3 CodeBuddy Local Companion Runner Bridge
Zero-dependency Python 3 server that connects the ns-3 CodeBuddy web UI to your local ns-3 installation.

Usage:
    python3 runner.py [path-to-ns3-root]
"""

import sys
import os
import json
import subprocess
import shutil
from http.server import HTTPServer, SimpleHTTPRequestHandler

PORT = 8080

def find_ns3_root(hint=None):
    candidates = []
    if hint:
        candidates.append(os.path.abspath(hint))
    candidates.extend([
        os.getcwd(),
        os.path.abspath(os.path.join(os.getcwd(), "..")),
        os.path.abspath(os.path.join(os.getcwd(), "..", "ns-allinone-3.45", "ns-3.45")),
        os.path.abspath(os.path.join(os.getcwd(), "ns-3.45")),
        "/home/jaswanth/Downloads/ns-allinone-3.45/ns-3.45"
    ])
    for c in candidates:
        if os.path.isfile(os.path.join(c, "ns3")):
            return c
    return None

NS3_ROOT = find_ns3_root(sys.argv[1] if len(sys.argv) > 1 else None)

class CodeBuddyHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        # Enable CORS for GitHub Pages
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        if self.path == "/api/health":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            resp = {
                "status": "online",
                "ns3_found": NS3_ROOT is not None,
                "ns3_root": NS3_ROOT
            }
            self.wfile.write(json.dumps(resp).encode("utf-8"))
            return
        
        # Serve static repository files
        return super().do_GET()

    def do_POST(self):
        if self.path == "/api/run":
            content_length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(content_length).decode("utf-8")
            
            try:
                data = json.loads(body)
                challenge_id = data.get("challenge_id", "submission")
                code = data.get("code", "")
            except Exception as e:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(json.dumps({"error": f"Invalid JSON: {e}"}).encode("utf-8"))
                return

            if not NS3_ROOT:
                self.send_response(500)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({
                    "success": False,
                    "stdout": "",
                    "stderr": "ns-3 root directory with executable './ns3' not found on local machine.",
                    "testResults": []
                }).encode("utf-8"))
                return

            # Target scratch folder
            scratch_dir = os.path.join(NS3_ROOT, "scratch", "codebuddy_submissions")
            os.makedirs(scratch_dir, exist_ok=True)
            target_file = os.path.join(scratch_dir, f"{challenge_id}.cc")

            with open(target_file, "w", encoding="utf-8") as f:
                f.write(code)

            # Execute ./ns3 run scratch/codebuddy_submissions/{challenge_id}.cc
            cmd = ["./ns3", "run", f"scratch/codebuddy_submissions/{challenge_id}.cc"]
            
            try:
                proc = subprocess.run(
                    cmd,
                    cwd=NS3_ROOT,
                    stdout=subprocess.PIPE,
                    stderr=subprocess.PIPE,
                    text=True,
                    timeout=30
                )
                
                success = proc.returncode == 0
                stdout = proc.stdout
                stderr = proc.stderr

                # Check for NetAnim trace
                anim_file = os.path.join(NS3_ROOT, "animation.xml")
                netanim_xml = ""
                if os.path.isfile(anim_file):
                    with open(anim_file, "r", encoding="utf-8") as af:
                        netanim_xml = af.read()

                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({
                    "success": success,
                    "returncode": proc.returncode,
                    "stdout": stdout,
                    "stderr": stderr,
                    "netanimXml": netanim_xml,
                    "testResults": [
                        {
                            "id": "tc_local_run",
                            "title": "Local ns-3 Native Build & Run",
                            "passed": success,
                            "expected": "Build and run with return code 0",
                            "actual": f"Exit status: {proc.returncode}"
                        }
                    ]
                }).encode("utf-8"))

            except subprocess.TimeoutExpired:
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({
                    "success": False,
                    "stdout": "",
                    "stderr": "Simulation timed out after 30 seconds.",
                    "testResults": []
                }).encode("utf-8"))

            except Exception as e:
                self.send_response(500)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({
                    "success": False,
                    "stdout": "",
                    "stderr": str(e),
                    "testResults": []
                }).encode("utf-8"))
            return

def run_server():
    server_address = ("", PORT)
    httpd = HTTPServer(server_address, CodeBuddyHandler)
    print("=" * 70)
    print(" 🚀 ns-3 CodeBuddy Local Companion Runner Bridge")
    print("=" * 70)
    print(f" • Server listening on:  http://localhost:{PORT}")
    print(f" • Detected ns-3 root:   {NS3_ROOT if NS3_ROOT else 'NOT FOUND'}")
    print(f" • Web UI available at:  http://localhost:{PORT}/ or GitHub Pages")
    print("=" * 70)
    print("Press Ctrl+C to terminate.")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping runner bridge...")
        httpd.server_close()

if __name__ == "__main__":
    run_server()
