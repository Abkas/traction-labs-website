#!/bin/sh
# Copies only the public files, so private notes in this folder are never uploaded.
set -e
cd "$(dirname "$0")"
rm -rf .wrangler/site
mkdir -p .wrangler/site
cp -r index.html style.css site.js kat.js media clips work .wrangler/site/
# motion pieces: only what the page loads, not their source or render logs
for d in motion/*/; do
  [ -f "$d/live.html" ] || continue
  mkdir -p ".wrangler/site/$d"
  cp "$d/live.html" "$d/out.mp4" "$d/poster.jpg" ".wrangler/site/$d" 2>/dev/null || true
done

# Traction Labs has its own Cloudflare login, kept apart from the default one.
XDG_CONFIG_HOME="$HOME/.config/cloudflare-tractionlabs" npx --yes wrangler deploy "$@"
# leads table; safe to run every time (the first deploy creates the database)
XDG_CONFIG_HOME="$HOME/.config/cloudflare-tractionlabs" npx --yes wrangler d1 execute tractionlabs-leads --remote --file schema.sql -y
