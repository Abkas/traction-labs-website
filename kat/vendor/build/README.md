# kat/vendor/bot.js

bot-avatars 0.2.2 (MIT, Jakub Antalik) rendered with Preact, one IIFE file. Rebuild:

    npm i bot-avatars@0.2.2 preact esbuild
    python3 patch.py node_modules/bot-avatars/dist/index.es.js   # adds the `lid` prop
    python3 muffler_patch.py node_modules/bot-avatars/dist/index.es.js   # builds the muffler into the body so it stays on the neck
    npx esbuild entry.js --bundle --minify --format=iife --alias:react=preact/compat --alias:react-dom=preact/compat --alias:react/jsx-runtime=preact/jsx-runtime --outfile=../bot.js

# kat/vendor/orb.js

thinking-orbs 0.3.2 (MIT, Jakub Antalik, libraries.dev) for Kat's "thinking" bubble, same Preact build:

    npm i thinking-orbs@0.3.2 preact esbuild
    npx esbuild entry-orb.js --bundle --minify --format=iife --alias:react=preact/compat --alias:react-dom=preact/compat --alias:react/jsx-runtime=preact/jsx-runtime --outfile=../orb.js
