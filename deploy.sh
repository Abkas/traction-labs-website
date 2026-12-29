#!/bin/sh
# Copies only the public files, so private notes in this folder are never uploaded.
set -e
cd "$(dirname "$0")"
rm -rf .wrangler/site
mkdir -p .wrangler/site
cp -r index.html np.html about.html work.html contact.html privacy.html terms.html refund.html 404.html 87fd0f9d0e48dd59b371bc6a3546fd24.txt robots.txt sitemap.xml _headers favicon.svg apple-touch-icon.png style.css site.js kat.js guides.html guides media clips work pay fonts .wrangler/site/
# Kat = bot-avatars cloud (kat-bot.js + vendor/bot.js) + thinking orb (vendor/orb.js); the test pages in kat/ stay private
rm -rf .wrangler/site/kat && mkdir -p .wrangler/site/kat/vendor && cp kat/kat-bot.js .wrangler/site/kat/ && cp kat/vendor/bot.js kat/vendor/LICENSE-bot-avatars kat/vendor/orb.js kat/vendor/LICENSE-thinking-orbs .wrangler/site/kat/vendor/
# motion pieces: only what the page loads, not their source or render logs
for d in motion/*/; do
  [ -f "$d/live.html" ] || continue
  mkdir -p ".wrangler/site/$d"
  cp "$d/live.html" "$d/out.mp4" "$d/poster.jpg" "$d/poster-t.jpg" ".wrangler/site/$d" 2>/dev/null || true
done

# Traction Labs has its own Cloudflare login, kept apart from the default one.
XDG_CONFIG_HOME="$HOME/.config/cloudflare-tractionlabs" npx --yes wrangler deploy "$@"
# leads table; safe to run every time (the first deploy creates the database)
XDG_CONFIG_HOME="$HOME/.config/cloudflare-tractionlabs" npx --yes wrangler d1 execute tractionlabs-leads --remote --file schema.sql -y

# tell Bing, and the others that share IndexNow, about every page (Google has no such door, it needs Search Console)
key=87fd0f9d0e48dd59b371bc6a3546fd24
urls=$(sed -n 's:.*<loc>\(.*\)</loc>.*:"\1":p' sitemap.xml | paste -sd, -)
curl -s -o /dev/null -w 'IndexNow: %{http_code}\n' -H 'content-type: application/json' -d "{\"host\":\"tractionlabs.tech\",\"key\":\"$key\",\"urlList\":[$urls]}" https://api.indexnow.org/indexnow || true
