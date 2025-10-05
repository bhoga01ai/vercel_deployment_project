#!/usr/bin/env python3

import http.server
import socketserver
import webbrowser
import os

# Set the port
PORT = 8081

# Change to the directory containing the HTML file
os.chdir(os.path.dirname(os.path.abspath(__file__)))

# Create the HTTP server
Handler = http.server.SimpleHTTPRequestHandler
httpd = socketserver.TCPServer(("localhost", PORT), Handler)

# Print a message
print(f"Serving Snake Game at http://localhost:{PORT}")
print("Press Ctrl+C to stop the server")

# Open the browser automatically
webbrowser.open(f"http://localhost:{PORT}")

# Start the server
try:
    httpd.serve_forever()
except KeyboardInterrupt:
    print("\nServer stopped.")
    httpd.server_close()