# Launch steps for the Kat site (2026-12-15)

The page is finished and tested locally (wrangler dev + headless Chrome: desktop, phone, Nepali).
These steps need you; nothing is deployed yet.

Prefix every wrangler command with `XDG_CONFIG_HOME=~/.config/cloudflare-tractionlabs` and run it in this folder.

1. **Log in again with D1 rights.** The saved Cloudflare login has no D1 permission (error 10000).
   `XDG_CONFIG_HOME=~/.config/cloudflare-tractionlabs npx wrangler login`
2. **Deploy:** `./deploy.sh`. The first deploy creates the D1 database `tractionlabs-leads` and then makes its tables (schema.sql).
3. **Password for /leads:** `... npx wrangler secret put LEADS_PASS`, then type a password.
   Open https://tractionlabs.tech/leads with any user name and that password.
   Until this is set, /leads stays locked for everyone.
4. **Kat's brain (optional, later):** `... npx wrangler secret put ANTHROPIC_API_KEY` and paste a key from console.anthropic.com.
   Without it, Kat writes from the built-in formulas, which already work.
   - Model is set in wrangler.jsonc `vars.MODEL` (claude-opus-5-5). Change it to `claude-haiku-5-5` for a cheaper option.
   - Each visitor is capped at 20 scripts and 5 leads a day.
   - **DeepSeek (2026-12-28):** `... npx wrangler secret list` must show DEEPSEEK_API_KEY. If not: `... npx wrangler secret put DEEPSEEK_API_KEY` and paste the key there, nowhere else. Then `./deploy.sh`. `DEEPSEEK = True` in pages.py keeps DeepSeek and China on the privacy page.
   - Kat's facts: files in `knowledge/`, then `uv run knowledge.py`, then deploy.
5. **Email alert per lead (optional):**
   - Cloudflare dashboard > tractionlabs.tech > Email > Email Routing: turn it on and verify your inbox.
   - Add to wrangler.jsonc: `"send_email": [{ "name": "MAIL" }]`, plus `"ALERT_TO": "<your inbox>"` in vars.
   - Deploy again.
6. **Launch pack price:** the card says "3 ads" with no number. Give a price and it goes in np.html (`data-t="p2a"`; the global index.html is built from it by pages.py) and in site.js NE.p2a.

Local preview: `XDG_CONFIG_HOME=~/.config/cloudflare-tractionlabs npx wrangler dev` (local D1, password from .dev.vars).
