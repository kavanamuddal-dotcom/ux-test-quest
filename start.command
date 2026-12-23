#!/bin/bash
# Double-click this file to launch UX Test Quest in your browser.
cd "$(dirname "$0")"
PORT=8765
echo "Starting UX Test Quest at http://localhost:$PORT  (close this window to stop)"
( sleep 1; open "http://localhost:$PORT/index.html" ) &
python3 -m http.server $PORT --bind 127.0.0.1
