# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Plain static HTML/CSS/JS on a Cloudflare Worker (tractionlabs.tech, ./deploy.sh). worker.js adds /api/script (Kat via Claude, `@anthropic-ai/sdk`), /api/lead (D1 `tractionlabs-leads`) and the private /leads page.

**Kat's brains** (worker.js `BRAINS`), first one with a key wins: DeepSeek (`DEEPSEEK_API_KEY`, `deepseek-flash`, thinking off), Gemini, Claude. Visitors in Europe always get Claude. What he knows beyond the prompt comes from `knowledge/` (`uv run knowledge.py`).

## Users
Owners of small and local businesses in Nepal (car rentals, cafes, gyms, shops, clinics), usually on a phone, arriving from a DM, Reel or WhatsApp message. They want to know who Traction Labs is, what they would get, and how to talk to someone.

## Product Purpose
**Since 2026-12-28 (owner Lokesh): not only video.** We also make websites (simple/static, one the client updates: blog, newsletter, products, booking, or a system for their work = backend, always explained in plain words first), chatbots that answer from the client's PDFs in any language, and AI automations. Page: /services, text in pages.py. Video ads can also have the client's own cloned voice, face, and shop or office (owner, 2026-12-28); only with that person's yes, no extra price named. Video ads stay first and keep their fixed prices. **Projects (/projects):** our own products Tung and Dream Crafter as demos to click, front end only with sample data (owner, 2026-12-28). They are our products, never call them client work. **The price of websites, chatbots and automations is discussed in a meeting, after the client says what they need** (owner, 2026-12-28). The site and Kat say exactly that. Do not write a number, a number of days or a guarantee for them.

Traction Labs is an **ad studio** (owner, 2026-12-15): we study the business, write the sales script and make the finished vertical ad (Reels, TikTok, Facebook). Not a full marketing team. The script is always included, never sold alone. Success = a lead from Kat (WhatsApp number or email, business name optional) that the owner follows up.

## Positioning
We write the script and make the whole ad, without a film crew or shoot day.

## Capabilities and Constraints
- Prices (new plan, live since 2026-12-26; source of truth ~/Projects/web/video_reference/business/pricing/pricing.json, reasons in new_plan_2026-12/README.md there): Basic **from Rs. 2,000** (about 6 scenes, no voice), Advanced from Rs. 4,000 (recommended; a funny story **or** a presenter, about 12 scenes), Premium from Rs. 6,000 (18 scenes or more + a 15 s short version). Monthly plan 4 Advanced ads Rs. 14,000/mo (instead of 16,000), stop any time. Motion graphics from Rs. 2,000. 8+ ads a month or a season pack: no price on the site, talk on WhatsApp. Rush: 24 h preview + Rs. 1,000 (Basic/Advanced). Dollar page: $29/$59/$89, $199/mo. Free remake once if they don't love the first preview.
- **Price by scenes, never by seconds.** No bonuses with a "worth Rs." any more.
- **The way an ad is sold:** 3 free ideas (A, B, C) > they pick one > storyboard with pictures and one exact price > 50% > preview in 48 h. Kat does the ideas and a free script for the picked one (`/api/ideas`, then `/api/script`); the team makes the storyboard and sends it on WhatsApp.
- No scarcity lines ("only N a week"): the team has no real limit. Urgency only from real dated offers. Offer plan: video_reference/business/offer/01_hormozi_offer.md.
- 50% advance, watermarked preview, 2 rounds of small changes free, rest paid before the final file.
- Vertical 9:16, 1080x1920. Nepali or English.
- Site must work in English and Nepali (switch).
- Main CTA is Kat, never "book a call" or WhatsApp (owner, 2026-12-15): "Get 3 free ideas" (2026-12-26, was "Get my free ad script"). Kat is a Claude chat (worker /api/chat, Opus 5.5, streams word by word, English or Nepali): asks what they sell + at most 3 questions, gives 3 ideas (two funny stories and a presenter), writes a free script for the picked one (no free video), then asks for a WhatsApp number or email for the storyboard and price. Without an API key or past the daily cap, Kat falls back to the scripted router (formula ideas + script). The owner decides per lead whether to make a demo.
- Kat's brain (owner, 2026-12-26): Gemini 3.5 Flash-Lite with one of our free keys (worker secret GEMINI_API_KEY), then Claude (ANTHROPIC_API_KEY), else the guided builder in kat.js (formulas from the Tanmay Bhat PLAYBOOK).
- WhatsApp +977 9714806425 (second number +977 9717904580) stays small (footer, FAQ, and the fallback when a lead can't be saved).

## Brand Commitments
Name "Traction Labs", logo in video_reference/business/brand/logo. Instagram @tractionlabs.studio.
The user asked for a site that is unique, fun to navigate, with working hover and interaction, and clearly a video agency. 2026-12-14: an illustrated street version was rejected as too cartoony; the look must be professional. The plain professional version (ad row, green accent, price table) was rejected the same day: the user wants minimal, sleek, cool, and properly good on phones. The minimal ad-first version was rejected too: the user wants a full brand site (your idea, our vision, we write the script), no ad videos on it (quality too poor), other pictures may be generated. The shutter version ("Your idea. Our vision.", momo shop, sample script tabs) was "fine" but the opening and shop were not liked and the script part confused; the user then asked for our videos and customer reviews to lead, because showing work and reviews is what makes people hire us. The accordion-of-ads version that followed was rejected too: the user asked to scrap the layout and follow popular companies selling the same service (sources in DESIGN.md).

## Evidence on Hand
- "10+ clients": stated by the owner 2026-12-14. Local files document one (Yatra Rental).
- Client ads: 4 finished Yatra Rental ads; two are shown on the site.
- The site shows two Yatra Rental client ads and two demo ads for made-up shops, labelled as such. No written customer review exists yet.
- No real reviews yet. Sample reviews must be labelled "Sample" and must not go on the live site.
- Total video count: not confirmed.
- Owner 2026-12-16: first preview within **48 hours** of the advance (replaces "30-second ad in 3 days"). Confirmed 2026-12-14: Yatra Rental ads may be shown; meetings open every day (Cal.com 9am-5pm, all 7 days).

## Product Principles
- Kat leads: tell Kat about your business, get 3 ideas and a script free, earn the ad.
- Show the work right under the ask box.
- One tap to Kat from anywhere (the floating Kat button).
- Never present a demo or sample as a real client.

## Later (not built)
A per-client Telegram/WhatsApp bot with 24/7 support and memory, tied to video_reference/clients/<name>/. Only after a customer works with us.
