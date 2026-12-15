# Motion pieces

Six motion graphics for short ads, rebuilt in code (HyperFrames + GSAP). Every shop in them is made up and labelled "Demo".
Research and sources: `../docs/motion_research.md`.

| # | Slug | Title (EN / NE) | Use it for | Length |
|---|------|-----------------|------------|--------|
| 01 | `01-word-roll` | Word roll / शब्द घुम्ने | A slot of words rolls and lands on the brand: café or shop opening lines, taglines | 5 s |
| 02 | `02-price-slam` | Price slam / मूल्य धमाका | Old price struck through, new price rolls in, a discount sticker lands, countdown: festival sales, offers | 5.5 s |
| 03 | `03-chat-order` | Chat to order / च्याटबाट अर्डर | A DM thread that ends in an order card: "order on Messenger/WhatsApp" ads, delivery | 6 s |
| 04 | `04-shutter-reveal` | Shutter roll-up / सटर खुल्यो | A steel shop shutter rolls up to reveal the shop: openings, new branches, morning hours | 5 s |
| 05 | `05-card-flip` | Lookbook card flip / लुकबुक कार्ड | Brand cards flip to show products and prices: clothing drops, menus, new collections | 5.5 s |
| 06 | `06-proof-sting` | Proof + logo sting / भरोसा र लोगो | Rating and a count-up, then a logo sting: the last 2-3 s of any ad | 5 s |

Each folder holds:

- `index.html`: the HyperFrames composition (1080x1920, 30 fps).
- `out.mp4`: the rendered video (9:16, no sound).
- `poster.jpg`: one still frame, taken at the `data-poster` time.
- `live.html`: a self-contained page that plays the same animation in a 9:16 box.
  - Tap it, or press Enter/Space, to restart.
  - With prefers-reduced-motion it shows the poster frame and does not play.
  - The only network request it makes is to Google Fonts.

## Embed

```html
<iframe src="motion/02-price-slam/live.html" title="Price slam" style="aspect-ratio:9/16;width:100%;border:0"></iframe>
```

To restart from the parent page, call `iframe.contentWindow.restartMotion()` (for example when the iframe scrolls into view).

## Rebuild

```sh
cd motion/<slug> && npx hyperframes render --browser-gpu --workers 2 -o out.mp4 --quiet   # about 1 min each on the laptop
cd motion && python3 build_live.py [slug ...]                                            # regenerates live.html from index.html
```

- Fonts in `assets/fonts/` and `assets/gsap.min.js` are hard links to `_fonts/` and `_shared/`.
- `hyperframes check` reports contrast "errors" in 05. These are false alarms from the hidden back faces of the cards.
