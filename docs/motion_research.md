# Motion graphics research: what we can put in a client's ad (2026-12-15)

Question: which short motion-graphics moves make a 9:16 shop/café/brand ad look expensive, and which of them can we rebuild at full quality in HTML/CSS/GSAP (HyperFrames renders the same page frame by frame)?

Sources read first: our own notes (`~/Projects/Claude/WORKING/marketing_intern/docs/research/research_notes/Tung video craft and styles/motion_graphics_craft.md`, `~/Projects/web/video_reference/business/showcase/research/tanmay_bhat/PLAYBOOK.md`, `~/Projects/Claude/motion_design_research/`), the HyperFrames registry items that carry measured values (`kinetic-type-swap`, `chat-message`, `typing-indicator`, `number-wheel`, `logo-sting`), then the web (links per pick).

## The shortlist (12 looked at)

| # | Move | Seen in | Kept? |
|---|---|---|---|
| 1 | Masked line rise + one word rolling like a slot machine | Apple "Don't Blink", GSAP SplitText demos, every launch reel | **yes** (01) |
| 2 | Price slam: old price struck, new price rolls in, sticker stamps | Teleshopping parody (Tanmay Bhat), Lenskart "Fair Prices", Daraz/Flipkart sale reels | **yes** (02) |
| 3 | Chat thread that ends in an order (typing dots, bubbles, confirm card) | Swiggy "GROOM" search-bar ad, iMessage-style story ads | **yes** (03) |
| 4 | Shutter / slat wipe that opens on the product | Kathmandu shop shutters, Material "container transform", our own Kat intro | **yes** (04) |
| 5 | 3D card flip + fan (lookbook) | Zara/Uniqlo drop reels, Apple Wallet card motion | **yes** (05) |
| 6 | Social-proof counter + logo sting end card | Apple money count, Stripe/Linear stat reels, every brand end card | **yes** (06) |
| 7 | Split-screen before/after wipe | salons, cleaning, renovation reels | later (needs real photos) |
| 8 | Map pin + route draw ("we deliver here") | Foodmandu/Pathao promos | later |
| 9 | Receipt printing out line by line | Uber Eats, café menus | later |
| 10 | Marquee ticker band ("NEW DROP - NEW DROP") | streetwear reels | used inside 05 as texture |
| 11 | Glitch / RGB split | tech launches | no: reads cheap unless the story is about an error |
| 12 | Liquid/blob morphs | Lottie packs | no: template look, says nothing about the product |

Why these six: each one shows something a camera can't (a price, a chat, a count, a reveal) - the PLAYBOOK rule "graphics appear only when they show something the camera can't" - and each is a moment a Nepali shop would put in its own ad: the offer, "DM us to order", "now open", the new collection, the proof, the logo.

## The six picks

### 01 Word roll (kinetic type)
- Source: Apple "Don't Blink" breakdown, https://motionographer.com/2016/09/14/4-ways-dont-blink-is-a-masterclass-of-type-and-rhythm/ ; GSAP SplitText masked-line example, https://gsap.com/docs/v3/Plugins/SplitText/ ; registry `kinetic-type-swap`.
- Why it works: the line holds still and only one word changes, so the eye reads the changing word as the whole message (one café, many reasons to come). Works muted.
- Timing: lines rise from `yPercent:100` inside a mask, 0.6 s `expo.out`, 0.1 s apart. Word roll: out `yPercent:-112` `power4.in`, in from `+112`; rolls start at ~0.1 s each and slow down (0.10 -> 0.14 -> 0.2 -> 0.32 s) like a reel braking; the last word lands on `back.out(1.6)` with a lime underline drawing 0.35 s `expo.out`. Hold the last line >= 1.5 s.

### 02 Price slam (offer reveal)
- Source: Tanmay Bhat PLAYBOOK ("price stickers and ticker in Teleshopping"; Lenskart Fair Prices), our `motion_graphics_craft.md` section 3 (anticipation before a price slam); registry `number-wheel` (digits roll 1.1 s `power3.out`).
- Why it works: the struck-out old price gives the new price meaning; the roll makes the viewer watch the number settle; the sticker is the one exaggerated beat.
- Timing: old price lands 0.5 s `expo.out`; strike draws left to right 0.35 s `power2.inOut`; old price shrinks to 0.55 and dims (0.5 s `power3.inOut`); anticipation `scale 0.92` 4 frames `power2.in`; digit columns roll 1.1 s `power3.out`, 0.06 s apart; sticker slams from `scale 2.2, rotate -30` to `1, -8` in 0.35 s `back.out(2.2)` with one ring (scale 0.34 -> 2.4, 0.6 s `power3.out`). Countdown ticks once a second.

### 03 Chat to order
- Source: Swiggy search-bar ad (PLAYBOOK section 5), PremiumBeat chat-over-footage tutorial https://www.premiumbeat.com/blog/text-chat-with-action-footage-in-after-effects/ ; registry `chat-message` (bubble: scale 0.75 -> 1, alpha 0.6 -> 1, 0.12 s `power2.out`, grows from the sender's corner) and `typing-indicator`.
- Why it works: every small shop in Nepal sells through DMs; seeing the conversation end in "order confirmed" is the ad's whole promise in 6 seconds.
- Timing: typing dots 0.9 s (three dots, 0.15 s apart, `sine.inOut` yoyo, finite repeats), bubble pops from its tail corner 0.12 s, the thread pushes up 0.4 s `power3.out` for each new bubble, 0.9-1.2 s between messages (reading time), confirm card morphs out of the last bubble 0.5 s `power3.inOut`, tick draws 0.3 s.

### 04 Shutter roll-up (product reveal)
- Source: the rolling steel shutters of every Kathmandu shop; Material "container transform" (an object opens into the next view, 300 ms in) https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md ; our `motion_graphics_craft.md` section 4 "shape wipe".
- Why it works: it is the local "we're open" moment, it hides the product until the beat, and it matches the Kat shutter intro on our own site.
- Timing: the shutter shakes once (anticipation, 0.15 s), then rolls up 0.9 s `power3.inOut`; the slats bunch as they roll (each slat's height eases to 30 % near the top, 0.03 s apart); product rises behind it 0.8 s `expo.out` with 1.04 -> 1 settle; headline per-word blur-in 0.13 s, 0.07 s apart.

### 05 Lookbook card flip
- Source: drop reels of fashion brands (Zara, Uniqlo, local thrift pages), Apple Wallet card motion; `motion_graphics_craft.md` sections 2-3 (stagger 80-150 ms, overshoot once).
- Why it works: a card that flips from the brand side to the product feels like unboxing; three cards fanning out reads "collection", not "one item".
- Timing: cards arrive stacked from below 0.7 s `expo.out`, 0.12 s apart; each flips `rotateY 180 -> 0` 0.8 s `power3.inOut` with perspective 1600 px, 0.15 s apart; fan out to -12 / 0 / 12 degrees 0.7 s `power3.inOut`; marquee band runs linear the whole time.

### 06 Proof counter + logo sting
- Source: registry `logo-sting` (wordmark from scale 1.15 on `expo.out`, one ring 0.34 -> 2.4, one white impact frame), `number-wheel` / Apple money count; logo-sting trend note https://www.renderforest.com/blog/logo-animation-trends .
- Why it works: a number the viewer can believe (stars, orders) earns the right to end on the logo; the sting is short (under 2 s) so it survives the swipe.
- Timing: stars fill left to right 0.08 s apart `back.out(2)`; 4.9 counts 0.0 -> 4.9 in 1 s `power3.out`; orders roll 1.2 s `power3.out`; everything collapses toward the centre 0.35 s `power3.in` (exits shorter than entries), white impact frame 2 frames, wordmark slams 1.15 -> 1 in 0.5 s `expo.out`, ring 0.6 s, tagline blurs in.

## Rules we keep for all six (from the notes)
- Arrive on long ease-outs (`expo.out`, `power4.out`), move on-screen with in-outs, exit with `power3.in` and 40-50 % shorter.
- One exaggerated beat per piece (the sticker, the logo slam); no bounce on body text, no floating/breathing loops.
- Frame 0 is already a picture (a line of type, a price), never black.
- Words between 168 px and 1330 px from the top on 1080x1920; below that only texture.
- Lime only as the accent on ink; text on lime is ink.

## Gaps
- Most web "trend" pages are vendor roundups; timings above come from our notes, the registry's measured items and frame study of the reference ads, not from published studio numbers.
