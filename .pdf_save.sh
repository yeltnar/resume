#!/usr/bin/env bash
set -euo pipefail

export path="./pdf/AndrewBrantleyResume.pdf"
export url="http://127.0.0.1:9999"

npm run build

# Keep the static server and its dependencies in a versioned container.
# Use the host's Podman so its rootless storage/runtime configuration is respected.
container_id=$(podman run --rm -d -p 127.0.0.1:9999:9999 \
    -v "$PWD/dist:/site:ro" \
    docker.io/library/caddy:2.10.2-alpine \
    caddy file-server --root /site --listen :9999)
cleanup() {
    podman rm -f "$container_id" >/dev/null 2>&1 || true
}
trap cleanup EXIT

ready=false
for i in {1..120}; do
    if curl -fsS "$url" >/dev/null 2>&1; then
        ready=true
        break
    fi
    sleep 1
done
if [ "$ready" != true ]; then
    podman logs "$container_id"
    echo "HTTP server failed to become ready" >&2
    exit 1
fi

mkdir -p pdf
node print/index.js
cp "$path" ./pdf/resume.pdf
printf 'saved to %s\n' "$path"
