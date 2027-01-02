# Design

The layout follows companies that sell the same service: Yans Media (centred headline, service list with a preview, dark facts band, process line), Insense (row of tall ads under the headline), inBeat (client film beside a text card), Creative Zinc, Nepal (review cards, questions, WhatsApp button).

## Colour
White page, ink `#101011`, soft `#F4F4F2`, line `#DEDEDB`, grey text `#5D5E61`. Lime `#C8FF3D` only on dark areas and on hover. Text on lime is always ink. Sky `#7FD6FF` / sky-soft `#E3F4FF` = Kat's colour: the visitor's chat bubbles, the send button, his main chip and highlighted rows; text on sky is ink. The chat is light (white Kat bubbles), never all black.

## Type
Host Grotesk for English, Anek Devanagari for Nepali. Headlines weight 600, tight spacing in English, none in Nepali.

## Videos
- `work/<id>.mp4` (1080p), `work/<id>-720.mp4` (phones), `work/<id>.jpg`: full ads with sound, opened in the player.
- `clips/<id>.mp4` + `.jpg`: silent 4-6 s loops, cut from the finished original, never from a copy.
- Lists in site.js: `ADS` (approved ads, newest first, each watermarked: mark at 6% width, 60%, top-right; originals in _orig_work/). No ad under 15 seconds (owner, 2027-01-02): the Momo Dai shorts and the 5-second pieces in motion/ are off the site. The first screen shows the newest three from our Instagram. Client ads name the client; made-up shops always say "Demo", films for ourselves "Our own". Only approved ads.

- `media/steps/momo-*.jpg` (Nepal) and `tea-*.jpg` (global): the storyboard in "How it works", stills from our own demo ads.

## Layout
Shutter intro (first visit) > Kat + headline + ask box + seed chips > four ads > 10+ clients > Yatra Rental > what we make (story, product, motion) > facts > process (idea A/B/C, storyboard + exact price, preview) > prices > reviews > questions > footer. Kat chat = dialog#chat (side panel on desktop, full screen on phones). Rounded corners (1rem), round buttons. Phone: ads are a swipe row, services are a list with small clips.

## Motion
Shutter intro: roll-up about 1.2 s, first visit only (localStorage tl_intro), tap to skip. Kat (SVG clapperboard, kat.js) moods: idle, wave, talk, think, yay; blinks; pupils follow the pointer on the hero.
The four ads deal out once on load. Loops run only while visible and stop behind the player. Reduced motion or data saver: nothing plays by itself.

## Rules
- Prices only as in PRODUCT.md. Say scenes, never seconds, for what an ad costs. "Recommended", never "most popular". No big phone number.
- Real reviews go in `REVIEWS` in site.js; the section is hidden until there is one. Samples show on localhost only.
- All text in both languages: English in the HTML (`data-t`), Nepali in `NE`, pairs in `ADS`, `UI`; Kat's text in `T` in kat.js.
- After changing style.css, site.js or kat.js, change its `?v=` in np.html and run `python3 pages.py` (it builds the global index.html from np.html), or returning visitors get the old file.
