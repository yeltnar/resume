#!/usr/bin/env bash
set -euo pipefail

export path="./pdf/AndrewBrantleyResume.pdf"
export url="http://127.0.0.1:9999"

npm run build

# Serve locally with the already installed Vite; no container runtime is needed.
server_log=$(mktemp)
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 9999 --strictPort >"$server_log" 2>&1 &
server_pid=$!
cleanup() {
    kill "$server_pid" 2>/dev/null || true
    wait "$server_pid" 2>/dev/null || true
    rm -f "$server_log"
}
trap cleanup EXIT

ready=false
for i in {1..120}; do
    if ! kill -0 "$server_pid" 2>/dev/null; then
        cat "$server_log"
        echo "HTTP server exited before becoming ready" >&2
        exit 1
    fi
    if curl -fsS "$url" >/dev/null 2>&1; then
        ready=true
        break
    fi
    sleep 1
done
if [ "$ready" != true ]; then
    cat "$server_log"
    echo "HTTP server failed to become ready" >&2
    exit 1
fi

mkdir -p pdf
node print/index.js
cp "$path" ./pdf/resume.pdf
printf 'saved to %s\n' "$path"
