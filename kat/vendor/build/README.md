# kat/vendor/bot.js

bot-avatars 0.2.2 (MIT, Jakub Antalik) rendered with Preact, one IIFE file. Rebuild:

    npm i bot-avatars@0.2.2 preact esbuild
    python3 patch.py node_modules/bot-avatars/dist/index.es.js   # adds the `lid` prop
    npx esbuild entry.js --bundle --minify --format=iife --alias:react=preact/compat --alias:react-dom=preact/compat --alias:react/jsx-runtime=preact/jsx-runtime --outfile=../bot.js
