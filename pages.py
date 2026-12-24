# builds about/contact/privacy/terms.html from one shell so header and footer match the home page
# run: python3 pages.py after any style.css change, so the pages pick up the new ?v=
import pathlib, re
root = pathlib.Path(__file__).resolve().parent
idx = (root/'np.html').read_text()   # Nepal home; the global index.html is built from it at the end
fonts = re.search(r'<link rel="preconnect".*?display=swap">', idx, re.S).group(0)
logo = '<svg viewBox="-8 -8 336 236" aria-hidden="true"><g fill="currentColor" stroke="currentColor" stroke-width="10" stroke-linejoin="round"><path d="M0 220 L50 120 H100 L50 220Z"/><path d="M85 220 L160 60 H210 L135 220Z"/><path d="M170 220 L270 0 H320 L220 220Z"/></g></svg>'
foot = re.search(r'<footer class="foot">.*?</footer>', idx, re.S).group(0).replace('href="#', 'href="/#').replace(' data-t="', ' data-x="')
foot = re.sub(r' data-x="[^"]*"', '', foot)
css = re.search(r'style\.css\?v=[0-9a-f]+', idx).group(0)

def seo(slug, title, desc):
    # 404 gets no canonical (it is served at whatever path was wrong) and is kept out of search
    url = 'https://tractionlabs.tech/' + ('' if slug == 'index' else slug)
    head = '<meta name="robots" content="noindex">' if slug == '404' else f'<link rel="canonical" href="{url}">\n<meta property="og:url" content="{url}">'
    return f'''{head}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Traction Labs">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="https://tractionlabs.tech/media/share.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">'''

def page(slug, title, desc, body):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Traction Labs</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#FFFFFF">
{seo(slug, title + ' · Traction Labs', desc)}
{fonts}
<link rel="stylesheet" href="/{css}">
</head>
<body class="textpage">
<header class="top">
  <a class="brand" href="/" aria-label="Traction Labs home">{logo}<span>Traction Labs</span></a>
  <nav class="nav" aria-label="Main"><a href="/#how">How it works</a><a href="/#work">Our ads</a><a href="/#prices">Prices</a><a href="/about"{' aria-current="page"' if slug=='about' else ''}>About</a></nav>
  <div class="end"><a class="cta" href="/#kat">Ask Kat<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a><details class="menu"><summary aria-label="Menu"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg></summary><nav aria-label="Menu"><a href="/#how">How it works</a><a href="/#work">Our ads</a><a href="/#prices">Prices</a><a href="/about">About</a><a href="/contact">Contact</a></nav></details></div>
</header>
<main class="doc">
<p class="ne-note" hidden lang="ne">यो पृष्ठ अहिले अंग्रेजीमा मात्र छ। <a href="/">नेपालीमा गृहपृष्ठ</a></p>
<script>try{{if(localStorage.getItem("lang")==="1")document.querySelector(".ne-note").hidden=false}}catch(e){{}}</script>
{body}
</main>
{foot}
</body>
</html>
'''

WA = '<a href="https://wa.me/9779714806425">WhatsApp +977 971-4806425</a> or <a href="https://wa.me/9779717904580">+977 971-7904580</a>'
MAIL = '<a href="mailto:tractionlabs123@gmail.com">tractionlabs123@gmail.com</a>'

def hero(eyebrow, h1, lede):
    return f'''<section class="doc-hero"><div class="wrap"><p class="eyebrow">{eyebrow}</p><h1>{h1}</h1><p class="lede">{lede}</p></div></section>'''

END = '''<section class="end"><div class="wrap"><h2>Your ad starts with one message.</h2><p>Tell Kat what you sell. The script is free.</p><a class="btn lime" href="/">Get my free ad script</a></div></section>'''

def split(title, body):
    return f'<section class="split wrap"><h2>{title}</h2><div>{body}</div></section>'

about = hero('About', 'We make ads for businesses that never had one.',
  'Traction Labs is a small video ad studio in Kathmandu. We write and make short vertical ads for Nepali businesses: shops, cafés, rentals, brands. The kind of ads that get people to stop scrolling and walk in.') + \
'''<section class="wrap stats">
<div><b>10+</b><span>businesses in Nepal so far</span></div>
<div><b>48 hours</b><span>to your first preview, after the advance</span></div>
<div><b>Rs. 2,000</b><span>is where a single ad starts</span></div>
</section>''' + \
split('What we do', '<p>Most small businesses here know they need video, but a shoot costs too much and takes too long. So we skip the shoot. We write the script, make the scenes with AI, and finish the ad by hand: voice, captions, music and the edit.</p>') + \
split('Who it\'s for', '<p>Owners who sell something real and want more people to know about it. You don\'t need a marketing team, a script or a camera. You need to tell us what you sell and who buys it.</p>') + \
split('Why Kat', '<p>Kat is the little cloud on our home page. He asks you three questions and writes a free ad script, scene by scene, on the spot, before you pay anything. We\'d rather show you what your ad could say than ask you to book a call.</p>') + \
split('How we work', '''<ol class="cards">
<li><b>Script first</b><span>Every ad is written for one business, never a template.</span></li>
<li><b>Preview before final</b><span>Two rounds of changes are included.</span></li>
<li><b>50% to start</b><span>The rest before the final file.</span></li>
<li><b>Made for phones</b><span>Nepali or English, 9:16 for Reels, TikTok and Facebook.</span></li>
</ol>''') + \
split('The facts', '''<dl class="facts">
<dt>Based in</dt><dd>Kathmandu, Nepal</dd>
<dt>Makes</dt><dd>Short vertical video ads, scripts and motion graphics</dd>
<dt>Languages</dt><dd>Nepali and English</dd>
<dt>Starts from</dt><dd>Rs. 2,000 for a Basic ad up to 30 seconds</dd>
</dl><p class="more">Questions? See the <a href="/contact">contact page</a>.</p>''') + END

contact = hero('Contact', 'Talk to a person.', 'Kat on the home page answers most questions and writes your free script. For anything else, we\'re one message away.') + \
f'''<section class="wrap reach">
<a class="r-card main" href="https://wa.me/9779714806425" target="_blank" rel="noopener"><small>Fastest</small><b>WhatsApp</b><span>+977 971-4806425</span><i aria-hidden="true">→</i></a>
<a class="r-card main" href="https://wa.me/9779717904580" target="_blank" rel="noopener"><small>Second number</small><b>WhatsApp</b><span>+977 971-7904580</span><i aria-hidden="true">→</i></a>
<a class="r-card" href="mailto:tractionlabs123@gmail.com"><small>Invoices, privacy, work with us</small><b>Email</b><span>tractionlabs123@gmail.com</span><i aria-hidden="true">→</i></a>
<a class="r-card" href="https://www.instagram.com/tractionlabs.studio/" target="_blank" rel="noopener"><small>See new ads first</small><b>Instagram</b><span>@tractionlabs.studio</span><i aria-hidden="true">→</i></a>
<a class="r-card" href="https://www.facebook.com/profile.php?id=61597248477298" target="_blank" rel="noopener"><small>Message or follow</small><b>Facebook</b><span>Traction Labs</span><i aria-hidden="true">→</i></a>
</section>''' + \
split('Who to ask', f'''<table class="routes">
<thead><tr><th scope="col">For</th><th scope="col">Best way</th></tr></thead>
<tbody>
<tr><td>A new ad, prices or a quote</td><td>{WA}, or <a href="/">ask Kat</a></td></tr>
<tr><td>An ad we're making for you</td><td>{WA}</td></tr>
<tr><td>Invoices and payments</td><td>{MAIL}</td></tr>
<tr><td>Your data and privacy</td><td>{MAIL}, subject "Privacy"</td></tr>
<tr><td>Working with us, press</td><td>{MAIL}</td></tr>
</tbody>
</table>''') + \
split('Where we are', '<p>Kathmandu, Nepal. We work online, so there\'s no need to visit: everything happens over WhatsApp and email.</p>') + END

# shortcut: items the owner hasn't decided are shown with class "todo" (highlighted); remove before going live
TODO = lambda t: f'{t}'
UPDATED = '15 December 2026'

privacy = f'''<div class="wrap narrow">
<p class="eyebrow">Privacy</p>
<h1>Privacy policy</h1>
<p class="fine">Last updated {UPDATED}</p>

<h2>The short version</h2>
<ul class="ticks">
<li>We collect only what you type to Kat and what you choose to send us.</li>
<li>We use it to write your script and to get back to you. Nothing else.</li>
<li>We don't sell your data, and we don't run ad trackers or analytics on this site.</li>
<li>Ask us any time to see or delete what we hold about you.</li>
</ul>

<h2>Who we are</h2>
<p>Traction Labs ("we", "us") is a video ad studio in Kathmandu, Nepal. This policy covers tractionlabs.tech and our chat assistant, Kat. Questions about it go to {MAIL}.</p>

<h2>What we collect</h2>
<h3>What you tell Kat</h3>
<p>When you chat with Kat, your answers (what you sell, who buys it, what makes you different, what you want people to do, and your language) are sent to our server and to Anthropic (the maker of Claude, the AI behind Kat) so Kat can reply and write your script.</p>
<h3>Details you send us</h3>
<p>If you fill in the form to hear back from us, we store your business name, your phone number or email, your chat with Kat (including the script), which ads you liked and the time you sent it.</p>
<h3>A visit counter</h3>
<p>To stop abuse, our server counts how many chat messages and scripts are asked for from one connection each day. It stores a one-way scrambled code made from the date and your IP address, never the IP address itself, and it can't be turned back into it.</p>
<h3>What stays in your browser</h3>
<p>Your browser keeps your chat, your language choice and whether you've seen the opening animation, so the page remembers you next time. This is stored only on your device (in "local storage"), and we can't read it. Clearing your browser data, or tapping "New chat", removes the chat.</p>
<h3>Messages</h3>
<p>If you write to us on WhatsApp, Instagram, Facebook or email, we get whatever you send there, under that service's own privacy rules.</p>

<h2>How we use it</h2>
<ul>
<li>To write your ad script.</li>
<li>To reply to you, quote a price and make your ad.</li>
<li>To keep the site working and safe from abuse.</li>
</ul>
<p>We don't use your information for advertising, and we don't sell it or rent it to anyone.</p>

<h2>AI and your answers</h2>
<p>Kat's replies and scripts are written by Claude, an AI model made by Anthropic. Your chat answers are sent to Anthropic to write the script and are handled under <a href="https://www.anthropic.com/legal/privacy" rel="noopener">Anthropic's privacy policy</a> and commercial terms. If the AI isn't available, a simpler writer on our own server makes the script instead. Please don't type passwords, ID numbers or other private details into the chat: Kat doesn't need them.</p>

<h2>Who else handles data</h2>
<ul>
<li><b>Cloudflare</b> hosts this site and stores the details you send us.</li>
<li><b>Anthropic</b> writes Kat's scripts.</li>
<li><b>Google Fonts</b> serves our fonts, so Google sees your browser's request for them.</li>
<li><b>Meta</b> (WhatsApp, Instagram, Facebook), only if you message us there.</li>
</ul>
<p>We may share information if the law requires it.</p>

<h2>Cookies</h2>
<p>We don't set cookies for tracking or ads. The only things stored on your device are the chat, language and animation settings above.</p>

<h2>How long we keep it</h2>
<p>We keep the details you send us for as long as we're talking or working together, and {TODO("up to 2 years after that")}, unless you ask us to delete them sooner. The daily abuse counters hold no personal details.</p>

<h2>Keeping it safe</h2>
<p>The site runs over HTTPS, and only our team can open the list of messages, behind a password. No system is perfect, so we keep as little as we can.</p>

<h2>Your rights</h2>
<p>Under Nepal's Individual Privacy Act, 2075 (2018), you can ask to see the information we hold about you, have it corrected, or have it deleted. Write to {MAIL} with the subject "Privacy" and the phone number you gave us, and we'll answer within {TODO("30 days")}.</p>

<h2>Children</h2>
<p>This site is for business owners. We don't knowingly collect details from anyone under 16.</p>

<h2>Changes</h2>
<p>If we change this policy, we'll update it here and change the date at the top.</p>

<h2>Contact</h2>
<p>{MAIL} · Traction Labs, Kathmandu, Nepal</p>
</div>'''

terms = f'''<div class="wrap narrow">
<p class="eyebrow">Terms</p>
<h1>Terms of service</h1>
<p class="fine">Last updated {UPDATED}</p>

<h2>The agreement</h2>
<p>These terms are between you and Traction Labs, {TODO("a business based in Kathmandu, Nepal")}. They cover this website, our chat assistant Kat, and the ads we make for you. By using the site or ordering an ad, you agree to them. If something in a written quote we send you is different, the quote wins.</p>

<h2>What we do</h2>
<p>We write and make short video ads, mostly vertical (9:16) for Reels, TikTok and Facebook, in Nepali or English. What's included in your ad (length, number of ads, language, music) is set out in your quote.</p>

<h2>The free script</h2>
<p>The script Kat writes is free, and you don't have to buy anything. You may use them as you like. Kat is an AI and can get things wrong, so check facts, prices and claims in any script before you use it.</p>

<h2>Quotes and payment</h2>
<ul>
<li>Prices are in Nepali rupees. Packages start from Rs. 2,000 (Basic), Rs. 4,000 (Advanced) and Rs. 6,000 (Premium). Your quote gives the exact price, and it doesn\'t change once you agree to it.</li>
<li>We start work after you pay 50% of the price.</li>
<li>The other 50% is due before we send the final file.</li>
<li>A quote is valid for {TODO("14 days")}.</li>
</ul>

<h2>Preview and changes</h2>
<p>You get a watermarked preview before the final file. Two rounds of small changes are included: things like wording, captions, music or timing. New scenes, a new idea, a new script or a different ad after we've started counts as new work, and we'll quote it first.</p>
<p>If you don't love your first preview, we remake it from scratch once, at no extra cost.</p>

<h2>Timing</h2>
<p>Your first preview comes within 48 hours of the 50% advance. Bigger ads can take longer, and we'll tell you before you agree. The clock pauses while we wait for your answers, materials or payment.</p>

<h2>What you give us</h2>
<p>You may send us your logo, photos, product details, music or other material. You confirm you have the right to use it, and you allow us to use it to make your ad. You're responsible for the claims your ad makes about your business, such as prices, offers and results.</p>

<h2>AI-made scenes</h2>
<p>We make most scenes with AI tools, then write, edit and finish the ad ourselves. AI scenes are made up: people, places and objects in them may not be real. We check every ad before sending it, but tell us if anything looks wrong and we'll fix it within your rounds of changes.</p>

<h2>Who owns the ad</h2>
<p>Once you've paid in full, the finished ad is yours to use for your business on any platform, for as long as you like. Until then, the preview and files stay ours. Music and stock parts are licensed for use in your ad, not on their own. We may show your ad in our portfolio and on our social pages; tell us in writing if you'd rather we didn't.</p>

<h2>Using the site fairly</h2>
<p>Don't use Kat or this site to break the law, to write ads that mislead people, to harass anyone, or to overload or attack the service. We may limit or block use that does.</p>

<h2>Cancelling and refunds</h2>
<p>{TODO("If you cancel before we start work, we refund your advance in full. Once work has started, the advance pays for the work done and isn't refunded. If we can't deliver your ad, we refund what you paid.")}</p>

<h2>Limits</h2>
<p>We do our best work, but we can't promise how many views, customers or sales an ad will bring. As far as the law allows, our total responsibility to you for any ad is limited to what you paid us for it.</p>

<h2>Changes to these terms</h2>
<p>We may update these terms. The version on this page on the day you order applies to that order.</p>

<h2>Law and disputes</h2>
<p>These terms follow the laws of Nepal. If we disagree, let's talk first; if we can't settle it, the courts of Kathmandu will decide.</p>

<h2>Contact</h2>
<p>{WA} · {MAIL}</p>
</div>'''

import re as _re
def legal(body):
    eyebrow=_re.search(r'<p class="eyebrow">(.*?)</p>',body).group(1); h1=_re.search(r'<h1>(.*?)</h1>',body).group(1); upd=_re.search(r'<p class="fine">(.*?)</p>',body).group(1)
    text=body.split(f'{upd}</p>',1)[1].rsplit('</div>',1)[0]   # everything after the date line
    slug=lambda t: _re.sub(r'[^a-z0-9]+','-',t.lower()).strip('-')
    toc=''.join(f'<li><a href="#{slug(t)}">{t}</a></li>' for t in _re.findall(r'<h2>(.*?)</h2>',text))
    text=_re.sub(r'<h2>(.*?)</h2>',lambda m:f'<h2 id="{slug(m.group(1))}">{m.group(1)}</h2>',text)
    return hero(eyebrow,h1,upd)+f'<div class="wrap legal"><nav class="toc" aria-label="On this page"><p>On this page</p><ol>{toc}</ol></nav><article class="legal-text">{text}</article></div>'
privacy, terms = legal(privacy), legal(terms)

# Our Work: every ad in site.js ADS (one list, so new ads show up here too), plain <video> cards, no JS
import json as _json
_ads = _json.loads(_re.sub(r'([{,]\s*)(\w+):', r'\1"\2":', _re.search(r'const ADS = (\[.*?\]);', (root/'site.js').read_text(), _re.S).group(1).replace("'", '"')).replace(',\n]', ']'))
assert _ads and all('id' in a for a in _ads), 'ADS list not parsed'
_ads.sort(key=lambda a: a['tag'][0] == 'Client')
_card = lambda a: f'''<li><video controls playsinline preload="none" poster="work/{a['id']}.jpg"><source src="work/{a['id']}-720.mp4" media="(max-width:720px)"><source src="work/{a['id']}.mp4"></video>
<span class="tag{' client' if a['tag'][0]=='Client' else ''}">{a['tag'][0]}</span><b>{a['title'][0]}</b><small>{a['who'][0]} · {a['len']}</small></li>'''
work = hero('Our work', 'Our ads, in one place.', 'Demos we made for made-up shops to show what is possible, then ads for our clients. Tap any ad to watch it with sound.') + \
  '<style>.allads{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(15rem,1fr));gap:1.5rem;padding-block:2.5rem}.allads li{position:relative;display:grid;gap:.35rem}.allads video{width:100%;aspect-ratio:9/16;border-radius:1rem;background:var(--ink)}.allads small{opacity:.7}</style>' + \
  '<section class="wrap"><ul class="allads">' + ''.join(map(_card, _ads)) + '</ul></section>' + END

for slug, title, desc, body in [
    ('about', 'About', 'Traction Labs is a small video ad studio in Kathmandu that writes and makes short ads for Nepali businesses.', about),
    ('contact', 'Contact', 'How to reach Traction Labs: WhatsApp, email and social.', contact),
    ('privacy', 'Privacy policy', 'What Traction Labs collects on tractionlabs.tech, why, and how to have it deleted.', privacy),
    ('work', 'Our work', 'Every video ad Traction Labs has made: client ads and demos for Nepali businesses.', work),
    ('404', 'Page not found', 'This page does not exist.', hero('404', 'This page does not exist.', 'The link may be old or mistyped.') + '<section class="wrap"><p><a class="btn" href="/">Go to the home page</a></p><p>Or message us: ' + WA + '</p></section>'),
    ('terms', 'Terms of service', 'The terms for using tractionlabs.tech and ordering an ad from Traction Labs.', terms)]:
    (root/f'{slug}.html').write_text(page(slug, title, desc, body))
# ---- the global home (index.html) = the Nepal home (np.html) with these swaps; everything else stays the same ----
# USD prices = Nepal rate card at about 1.3x (owner OK 2026-12-16): $29/$59/$89, $269/mo
GLOBAL = [
    ('<html lang="en">', '<html lang="en" data-region="global">'),
    ('<link rel="canonical" href="https://tractionlabs.tech/np">', '<link rel="canonical" href="https://tractionlabs.tech/">'),
    ('<meta property="og:url" content="https://tractionlabs.tech/np">', '<meta property="og:url" content="https://tractionlabs.tech/">'),
    ('Video ads for Nepali businesses', 'AI video ads for small businesses'),
    ('short video ads for Nepali businesses. Tell Kat', 'short video ads for small businesses anywhere. Tell Kat'),
    ('Short video ads for Nepali businesses. Script included, from Rs. 2,000.', 'Short AI video ads for small businesses. Script included, from $29.'),
    ('video ads for Nepali businesses, script included.', 'video ads for small businesses, script included.'),
    ('"areaServed":{"@type":"Country","name":"Nepal"},"knowsLanguage":["ne","en"],"priceRange":"Rs. 2,000+"', '"areaServed":"Worldwide","knowsLanguage":["en"],"priceRange":"$29+"'),
    ('"price":"2000","priceCurrency":"NPR"', '"price":"99","priceCurrency":"USD"'),
    ('"price":"4000","priceCurrency":"NPR"', '"price":"199","priceCurrency":"USD"'),
    ('"price":"6000","priceCurrency":"NPR"', '"price":"299","priceCurrency":"USD"'),
    ('<button type="button" id="lang" lang="ne">', '<button type="button" id="lang" lang="ne" hidden>'),   # English only
    ('<button type="button" class="mlang"></button>', '<button type="button" class="mlang" hidden></button>'),
    ('href="/" class="region" data-region="global" data-t="rGo">Global site', 'href="/np" class="region" data-region="np" data-t="rNp">Nepal site'),
    ('<a class="brand" href="/np"', '<a class="brand" href="/"'),
    ('AI video ads · Kathmandu', 'AI video ads · Worldwide'),
    ('Short video ads for Nepali businesses. We write', 'Short video ads for small businesses, anywhere. We write'),
    ('Nepali or English · Two rounds', 'Ads in English · Two rounds'),
    ('Short video ads for Nepali businesses. Kathmandu, Nepal.', 'Short AI video ads for small businesses. Made in Kathmandu, Nepal.'),
    ('Momo shop in Patan', 'Coffee shop in Melbourne'),
    ('steam rising from a plate of momos.', 'steam rising from a fresh flat white.'),
    ('a folded kurta off the shelf.', 'a folded linen shirt off the shelf.'),
    ('"Made in Kathmandu. Fits like it was made for you."', '"Made here. Fits like it was made for you."'),
    ('Nepali or English captions', 'English captions'),
    ('Voiceover in Nepali or English', 'Voiceover in English'),
    ('Rs. 24,000', '$356'), ('Rs. 18,000/mo', '$269/mo'), ('Save Rs. 6,000', 'Save $87'),
    ('+ Rs. 1,000', '+ $15'), ('worth Rs. 500', 'worth $10'), ('worth Rs. 1,000', 'worth $15'), ('worth Rs. 2,500', 'worth $35'),
    ('Rs. 2,000', '$29'), ('Rs. 4,000', '$59'), ('Rs. 6,000', '$89'),
    ('video ads for Nepali businesses, from', 'AI video ads for small businesses, from'),
]
g = idx
for a, b in GLOBAL:
    assert a in g, a
    g = g.replace(a, b)
g = re.sub(r'<p class="methods">.*?</p>', '<p class="methods" data-t="payG">We send the payment details with your quote.</p>', g, count=1, flags=re.S)
assert 'Rs.' not in g and 'Nepali' not in g.replace('नेपाली', ''), 'Nepal-only text left in the global page'
(root/'index.html').write_text(g)
print('ok')
