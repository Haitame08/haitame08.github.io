pkill -f "http.server 8199"; cd /home/claude/ftw/gh; setsid python3 -m http.server 8199 >/dev/null 2>&1 &
sleep 1
