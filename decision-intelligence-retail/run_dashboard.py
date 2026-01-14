# Simple HTTP Server for Decision Intelligence Dashboard
# Run this script to serve the web application locally

import http.server
import socketserver
import os
import sys

# Configuration
PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    
    def end_headers(self):
        # Add CORS headers to allow local file access
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', '*')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

def run_server():
    print("=" * 60)
    print("DECISION INTELLIGENCE DASHBOARD - WEB SERVER")
    print("=" * 60)
    print(f"\n✓ Server starting on port {PORT}...")
    print(f"✓ Serving directory: {DIRECTORY}")
    print(f"\n🌐 Open your browser and navigate to:")
    print(f"\n   http://localhost:{PORT}/web/index.html")
    print(f"\n📊 Dashboard Features:")
    print(f"   - Interactive charts and visualizations")
    print(f"   - Data explorer with search and pagination")
    print(f"   - Recommendations and alerts")
    print(f"\n⚠️  Press Ctrl+C to stop the server")
    print("=" * 60)
    print()
    
    try:
        with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\n✓ Server stopped")
        sys.exit(0)
    except OSError as e:
        if e.errno == 10048:  # Port already in use
            print(f"\n❌ Error: Port {PORT} is already in use")
            print(f"   Try closing other applications or use a different port")
        else:
            print(f"\n❌ Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    run_server()
