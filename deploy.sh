#!/bin/sh
# Copies only the public files, so private notes in this folder are never uploaded.
set -e
cd "$(dirname "$0")"
rm -rf .wrangler/site
mkdir -p .wrangler/site
cp -r index.html style.css site.js media clips work .wrangler/site/
# Traction Labs has its own Cloudflare login, kept apart from the default one.
XDG_CONFIG_HOME="$HOME/.config/cloudflare-tractionlabs" npx --yes wrangler deploy "$@"
