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
  <nav class="nav" aria-label="Main"><a href="/services"{' aria-current="page"' if slug=='services' else ''}>Services</a><a href="/#work">Our ads</a><a href="/projects"{' aria-current="page"' if slug=='projects' else ''}>Projects</a><a href="/#prices">Prices</a><a href="/guides"{' aria-current="page"' if slug.startswith('guides') else ''}>Guides</a><a href="/about"{' aria-current="page"' if slug=='about' else ''}>About</a></nav>
  <div class="end"><a class="cta" href="/#kat">Ask Kat<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a><details class="menu"><summary aria-label="Menu"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg></summary><nav aria-label="Menu"><a href="/services">Services</a><a href="/#work">Our ads</a><a href="/projects"{' aria-current="page"' if slug=='projects' else ''}>Projects</a><a href="/#prices">Prices</a><a href="/guides">Guides</a><a href="/about">About</a><a href="/contact">Contact</a></nav></details></div>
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

END = '''<section class="end"><div class="wrap"><h2>Your ad starts with one message.</h2><p>Tell Kat what you sell. You get 3 ad ideas, free.</p><a class="btn lime" href="/">Get 3 free ideas</a></div></section>'''

def split(title, body):
    return f'<section class="split wrap"><h2>{title}</h2><div>{body}</div></section>'

# About = problem -> what we do -> what it changes. The example shops and their numbers are made up and the section intro must keep saying so (cards carry no label, user 2026-12-19);
# real clients get real facts only (no result until the client gives one).
def case(ad, tag, shop, problem, rows):
    dl = ''.join(f'<dt>{k}</dt><dd>{v}</dd>' for k, v in rows)
    label = f'<span class="tag client">{tag}</span>' if tag else ''
    return f'''<li><video controls playsinline preload="none" aria-label="Ad for {shop}" poster="work/{ad}.jpg"><source src="work/{ad}-720.mp4" media="(max-width:720px)"><source src="work/{ad}.mp4"></video>
<div>{label}<p class="shop">{shop}</p><h3>{problem}</h3><dl class="facts">{dl}</dl></div></li>'''

about = hero('What we fix', 'Good shops stay empty because nobody sees them.',
  'You make good momo, cut good hair or rent good cars. But people scroll past, and the shop with the louder ad gets the customer. We fix that part: we find what is stopping people, write an ad about it, and make the whole thing without a shoot.') + \
'<style>.cases{list-style:none;display:grid;gap:1.25rem;padding-block:1.5rem 2.5rem}.cases li{display:grid;grid-template-columns:minmax(0,15rem) minmax(0,1fr);gap:1.5rem 2.5rem;align-items:center;padding:1.5rem;border-radius:1.5rem;background:var(--white);box-shadow:0 0 0 1px #10101112}.cases video{width:100%;aspect-ratio:9/16;border-radius:1rem;background:var(--ink)}.cases .tag{position:static;display:inline-block;box-shadow:inset 0 0 0 1px var(--line)}.cases .tag.client{box-shadow:none}.cases .shop{color:var(--dim);margin-top:.75rem}.cases h3{font-weight:650;font-size:clamp(1.4rem,2.4vw,1.9rem);line-height:1.15;letter-spacing:-.025em;text-wrap:balance;margin:.2rem 0 1.25rem}.cases-h{padding-top:3rem}.cases-h h2{font-weight:650;font-size:clamp(1.9rem,4vw,3rem);line-height:1.08;letter-spacing:-.035em}@media(max-width:699px){.cases li{grid-template-columns:1fr;padding:1.1rem}.cases video{max-width:17rem;margin-inline:auto}}</style>' + \
split('The problems we hear', '''<ol class="cards">
<li><b>"A shoot costs too much."</b><span>So we skip it. Scenes are made with AI, and one ad starts from Rs. 2,000.</span></li>
<li><b>"I don't know what to say."</b><span>We write the script. Kat gives you a first one free.</span></li>
<li><b>"I post, but nobody stops."</b><span>We open with a story or a joke, not a logo and a phone number.</span></li>
<li><b>"I have no time for this."</b><span>You answer a few questions. Your first preview comes within 48 hours of the advance.</span></li>
</ol>''') + \
split('Why we do it', '<p>Big brands have agencies, crews and budgets. The shop on your street has a phone and a busy owner. We think a good shop should not lose just because it can\'t pay for a shoot, so we make that kind of ad at a price a small shop can pay.</p>') + \
split('How we fix it', '''<ol class="cards">
<li><b>Find the real problem</b><span>Who should be buying, and what stops them?</span></li>
<li><b>Turn it into one idea</b><span>One ad, one problem, one thing to do next.</span></li>
<li><b>Make the whole ad</b><span>Scenes, voice, captions, music and the edit.</span></li>
<li><b>Fix it with you</b><span>You see a preview first. Two rounds of small changes are included.</span></li>
</ol>''') + \
'''<section class="wrap cases-h"><h2>Problem in, ad out.</h2><p class="lede">The first four shops are made up, and so are their numbers. They show how we think. The ads are real: we made them, so press play. The last one is a real client.</p></section>
<section class="wrap"><ul class="cases">''' + \
case('galat-order', '', 'Dhuwa Momo, a momo shop', 'People think it only sells one kind of momo.', [
  ('Problem', '7 in 10 customers order the same plain plate. The jhol and kothey barely sell.'),
  ('Our idea', 'A waiter guesses every order by how people look, and gets every one wrong. The tables quietly swap plates.'),
  ('It tells people', 'Whatever you like, we\'ve got it.'),
  ('Goal', 'Jhol and kothey go from 3 in 10 orders to 5 in 10.')]) + \
case('salon', '', 'Kesh Salon, a hair salon', 'Brides think it is too late to book.', [
  ('Problem', 'In wedding season, 4 chairs sit empty every morning.'),
  ('Our idea', 'Open on the finished look, then rewind the day back to 7 am, bed hair and a shouting mother.'),
  ('It tells people', 'Even on the day, we can get you ready.'),
  ('Goal', 'Fill 3 of the 4 empty morning chairs.')]) + \
case('shirt', '', 'Kapda Studio, a clothing shop', 'Men only buy clothes when someone makes them.', [
  ('Problem', '8 in 10 buyers are women. Men walk past.'),
  ('Our idea', 'A mother and an aunt investigate the son like a crime show: one shirt, every wedding.'),
  ('It tells people', 'Something new for every wedding.'),
  ('Goal', 'Men go from 2 in 10 buyers to 4 in 10.')]) + \
case('farewell', '', 'Ghumante Rentals, a car rental', 'Renting a car feels like a big worry.', [
  ('Problem', '20 people ask the price each week. Only 5 book.'),
  ('Our idea', 'A family cries over a two-day Pokhara trip as if it were a wedding farewell. The car just turns up, calm and on time.'),
  ('It tells people', 'Car ready. No need to cry.'),
  ('Goal', 'Go from 5 bookings a week to 8.')]) + \
case('yatra-visit', 'Client', 'Yatra Rental, Lalitpur', 'Flying home to Nepal, and no car waiting.', [
  ('Problem', 'People coming home from abroad need a way to get around.'),
  ('What we made', 'A 28-second ad that speaks straight to them.')]) + \
'''</ul></section>''' + \
split('Not only ads', '<p>An ad brings people in. If they then find no website, or nobody answers, you lose them again. So we also make <a href="/services#websites">websites</a>, <a href="/services#chatbots">chatbots</a> and <a href="/services#automations">AI automations</a>.</p>') + \
split('What we can\'t promise', '<p>No honest studio can promise you a number of sales. What we can promise: a script written for your business, a preview before you pay the rest, and one free remake if you don\'t love that first preview.</p><p class="more">Based in Kathmandu. Ads in Nepali or English. Questions? See the <a href="/contact">contact page</a>.</p>') + \
END.replace('Your ad starts with one message.', 'What is stopping your customers?').replace('Tell Kat what you sell. You get 3 ad ideas, free.', 'Tell Kat. You get 3 free ad ideas back.')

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
<tr><td>A new ad, website, chatbot or automation, prices or a quote</td><td>{WA}, or <a href="/">ask Kat</a></td></tr>
<tr><td>An ad we're making for you</td><td>{WA}</td></tr>
<tr><td>Invoices and payments</td><td>{MAIL}</td></tr>
<tr><td>Your data and privacy</td><td>{MAIL}, subject "Privacy"</td></tr>
<tr><td>Working with us, press</td><td>{MAIL}</td></tr>
</tbody>
</table>''') + \
split('Where we are', '<p>Kathmandu, Nepal. We work online, so there\'s no need to visit: everything happens over WhatsApp and email.</p>') + END

# Services = the four things we make. Websites, chatbots and automations have no price on the site: it is discussed in a meeting (owner, 2026-12-28); Kat reads the same facts from knowledge/services.md
def when(rows):
    return '<dl class="when">' + ''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in rows) + '</dl>'
def service(id, title, small, body):
    return f'<section class="split wrap" id="{id}"><h2>{title}<small>{small}</small></h2><div>{body}</div></section>'

services = hero('What we make', 'Ads, websites, chatbots and automations.',
  'Start with the one you need now and add the next when you are ready. For websites, chatbots and automations we meet first, then give you the price.').replace('</div></section>',
  '<nav class="jump" aria-label="On this page"><a href="#websites">Websites</a><a href="#chatbots">Chatbots</a><a href="#automations">AI automations</a><a href="#video-ads">Video ads</a></nav></div></section>') + \
service('websites', 'Websites', 'A place that answers for you at any hour', """<p>There are three kinds. Most small businesses start with one of the first two. All of them work on a phone, in Nepali, English or both.</p>
<ul class="two">
<li><h3>Simple website</h3><p>Also called static</p><ul class="ticks"><li>Who you are and what you sell</li><li>Prices and photos</li><li>Map, call and WhatsApp buttons</li></ul><p class="chg"><b>To change something:</b> you send us the change.</p><p class="chg"><b>Good for</b> a shop, salon or clinic that wants to be found and called.</p></li>
<li><h3>Website you update yourself</h3><p>Also called dynamic</p><ul class="ticks"><li>Everything a simple one has</li><li>Blog and newsletter</li><li>Products, booking, forms, customer log-in: you pick the parts</li></ul><p class="chg"><b>To change something:</b> you log in and do it.</p><p class="chg"><b>Good for</b> a business with something new to say or sell every week.</p></li>
<li class="wide"><h3>A system for your work</h3><p>Also called backend or software</p><p class="chg"><b>In simple words:</b> the website is what your customers see. The backend is what you and your staff see.</p><ul class="ticks"><li>Orders and bookings in one list, and who has paid</li><li>Stock, customers, staff and reports</li><li>Everyone logs in and sees only their part</li></ul><p class="chg"><b>Good for</b> a shop, hotel, clinic or consultancy that now works with notebooks, Excel and chats.</p></li>
</ul>
<div class="pics"><img src="/media/services/home.jpg" alt="The Traction Labs home page on a phone" width="600" height="1066" loading="lazy"><img src="/media/services/blog.jpg" alt="The Traction Labs guides on a phone" width="600" height="1066" loading="lazy"></div>
<p class="fine">This website is ours: pages, a blog in two languages and a chatbot. For systems with a log-in, <a href="/projects">try two of our own products</a>.</p>
<p class="more"><b>Price:</b> we meet first and talk about what you need. Then we give you the price.</p>
<a class="btn" href="/#kat-web">Ask about a website</a>""") + \
service('chatbots', 'Chatbots', 'For the same questions you answer every day', """<ol class="cards">
<li><b>You send what it should know</b><span>Price list, menu, brochures as PDF, and the questions people always ask.</span></li>
<li><b>We set it up and test it</b><span>With the questions your customers really ask.</span></li>
<li><b>It answers your customers</b><span>From your information, in the language they write in.</span></li>
<li><b>It hands over when it doesn't know</b><span>Then the customer gets your number, not a guess.</span></li>
</ol>
<p class="ex"><b>Example: a consultancy.</b> You send 7 PDFs or more: one for each country, one for fees. A student asks in Nepali or in English, and the answer comes from the right PDF. New intake? Send the new PDF and we swap it.</p>
<ul class="know" aria-hidden="true"><li>australia.pdf</li><li>japan.pdf</li><li>uk.pdf</li><li>canada.pdf</li><li>south-korea.pdf</li><li>usa.pdf</li><li>fees.pdf</li></ul>
<div class="mock" aria-hidden="true"><p class="bub u" lang="ne">जापान जान के के कागजात चाहिन्छ?</p><p class="bub k" lang="ne">पासपोर्ट, प्लस टुको मार्कसिट र जापानी भाषाको प्रमाणपत्र।<small>japan.pdf</small></p><p class="bub u">Do I need IELTS for Australia?</p><p class="bub k">Yes, IELTS or PTE. The score depends on the course.<small>australia.pdf</small></p></div>
<p class="more"><b>Where it can work:</b> on your website, Messenger, Instagram or WhatsApp.</p>
<p><b>Good to know:</b> a chatbot is AI and can make a mistake. Keep the things that must be exact, like prices, short and clear in what you send.</p>
<p>You can try one now: Kat, on this website, is our chatbot.</p>
<p class="more"><b>Price:</b> we meet first and talk about what you need. Then we give you the price.</p>
<a class="btn" href="/#kat-bot">Ask Kat about a chatbot</a>""") + \
service('automations', 'AI automations', 'For work that repeats', '<p>Tell us which small job you do again and again. Some we can make happen by themselves:</p>' + when([
  ('New message', 'Name and number go into your sheet'), ('First question', 'The first reply is sent right away'), ('Booking tomorrow', 'Your customer gets a reminder'), ('Monday morning', "This week's posts go out")]) + \
  '<p class="more">Yours is not here? Tell us what takes your time.</p><p class="more"><b>Price:</b> we meet first and talk about what you need. Then we give you the price.</p><a class="btn" href="/#kat-auto">Ask about an automation</a>') + \
service('video-ads', 'Video ads', 'Where we started', '<p>Short vertical ads for Reels, TikTok and Facebook. We write the script and make the scenes, voice, captions and music. You get 3 free ideas first, then a storyboard with the exact price. From Rs. 2,000.</p><p class="ex"><b>You can be in it yourself.</b></p><ul class="cards you"><li><b>Your voice</b><span>Send a recording. AI clones it, and the ad speaks with your voice.</span></li><li><b>Your face</b><span>Send photos. You are the one talking to your customers.</span></li><li><b>Your shop or office</b><span>Send photos. People see the place they will visit.</span></li></ul><p class="fine">Only with the person\'s own yes, and only for the ads you order.</p><a class="btn" href="/work">Watch our ads</a>') + \
split('How we start', """<ol class="cards">
<li><b>Tell us what you need</b><span>Ask Kat or write on WhatsApp. A voice note is fine too.</span></li>
<li><b>We meet</b><span>We talk about what it should do, and what you already have.</span></li>
<li><b>You get the price</b><span>After the meeting, for exactly what we talked about.</span></li>
<li><b>You say yes, we build</b><span>If you say no, that is fine too.</span></li>
</ol>""") + \
END.replace('Your ad starts with one message.', 'What do you need?').replace('Tell Kat what you sell. You get 3 ad ideas, free.', 'Tell Kat in one sentence, in your own language.').replace('href="/">Get 3 free ideas', 'href="/#kat">Ask Kat')

# shortcut: items the owner hasn't decided are shown with class "todo" (highlighted); remove before going live
TODO = lambda t: f'{t}'
# True = DEEPSEEK_API_KEY is in the worker (owner said so 2026-12-28). Without that key set it to False and run this file: the privacy page must name who reads the chats.
DEEPSEEK = False   # 2026-12-28: `wrangler secret list` has no DEEPSEEK_API_KEY yet
_ds = lambda on, off='': on if DEEPSEEK else off
UPDATED = '28 December 2026'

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
<p>Traction Labs ("we", "us") is a small studio in Kathmandu, Nepal. We make video ads, websites, chatbots and AI automations. This policy covers tractionlabs.tech and our chat assistant, Kat. Questions about it go to {MAIL}.</p>

<h2>What we collect</h2>
<h3>What you tell Kat</h3>
<p>When you chat with Kat, your answers (what you sell, who buys it, what makes you different, what you want people to do, and your language) are sent to our server and to the AI that writes for Kat: {_ds('DeepSeek, ')}Google Gemini, or Claude by Anthropic. More under "AI and your answers".</p>
<h3>Details you send us</h3>
<p>If you fill in the form to hear back from us, we store your business name, your phone number or email, your chat with Kat (including the script), which ads you liked and the time you sent it.</p>
<h3>Your voice and face, if you want them in your ad</h3>
<p>If you ask us to put your own voice or face in an ad, we keep the recording and photos you send, and the AI tools we make the ad with get them. We use them only for the ads you order. Write to us and we delete them.</p>
<h3>A visit counter</h3>
<p>To stop abuse, our server counts how many chat messages and scripts are asked for from one connection each day. It stores a one-way scrambled code made from the date and your IP address, never the IP address itself, and it can't be turned back into it.</p>
<h3>What stays in your browser</h3>
<p>Your browser keeps your chat, your language choice, the ads you tap the heart on and whether you've seen the opening animation, so the page remembers you next time. This is stored only on your device (in "local storage"), and we can't read it. Clearing your browser data, or tapping "New chat", removes the chat.</p>
<h3>Messages</h3>
<p>If you write to us on WhatsApp, Instagram, Facebook or email, we get whatever you send there, under that service's own privacy rules.</p>

<h2>How we use it</h2>
<ul>
<li>To write your ad script.</li>
<li>To reply to you, quote a price and make what you order.</li>
<li>To keep the site working and safe from abuse.</li>
</ul>
<p>We don't use your information for advertising, and we don't sell it or rent it to anyone.</p>

<h2>AI and your answers</h2>
{_ds('<p>Kat\'s replies and scripts are written by DeepSeek, an AI model made by a company in China. What you type to Kat is sent to DeepSeek and stored in China (<a href="https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html" rel="noopener">DeepSeek\'s privacy policy</a>). We take out phone numbers and email addresses before we send it.</p>')}
<p>{_ds("If DeepSeek isn't available, Kat uses Gemini, an AI model made by Google.", "Kat's replies and scripts are written by Gemini, an AI model made by Google.")} We use Google's free service, so Google may use what you type to Kat to improve its products, and people at Google may read it (<a href="https://ai.google.dev/gemini-api/terms" rel="noopener">Google's terms</a>). We take out phone numbers and email addresses before we send it.</p>
<p>If {_ds('neither is available', "Gemini isn't available")}, or you are in the EU, the UK, Switzerland, Norway, Iceland or Liechtenstein, your answers go to Claude, an AI model made by Anthropic, under <a href="https://www.anthropic.com/legal/privacy" rel="noopener">Anthropic's privacy policy</a> and commercial terms. If no AI is available, a simpler writer on our own server makes the script instead. Please don't type passwords, ID numbers or other private details into the chat: Kat doesn't need them.</p>

<h2>Who else handles data</h2>
<ul>
<li><b>Cloudflare</b> hosts this site and stores the details you send us.</li>
<li>{_ds('<b>DeepSeek</b>, ')}<b>Google</b> (Gemini) and <b>Anthropic</b> (Claude) write Kat's replies and scripts.</li>
<li><b>Google Fonts</b> serves our fonts, so Google sees your browser's request for them.</li>
<li><b>Meta</b> (WhatsApp, Instagram, Facebook), only if you message us there.</li>
</ul>
<p>We may share information if the law requires it.</p>

<h2>Cookies</h2>
<p>We don't set cookies for tracking or ads. The only things stored on your device are the chat, language, hearts and animation settings above.</p>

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
<p>These terms are between you and Traction Labs, {TODO("a business based in Kathmandu, Nepal")}. They cover this website, our chat assistant Kat, and the ads, websites, chatbots and automations we make for you. By using the site or ordering from us, you agree to them. If something in a written quote we send you is different, the quote wins.</p>

<h2>What we do</h2>
<p>We write and make short video ads, mostly vertical (9:16) for Reels, TikTok and Facebook, in Nepali or English. What's included in your ad (scenes, number of ads, language, music) is set out in your storyboard and quote.</p>
<p>We also make websites, chatbots and AI automations. What yours includes, its price, how you pay, the time it takes, and who pays for things like the domain, hosting and AI use are set out in your written quote. The parts of these terms about scenes, previews, rounds of changes and the free remake are for video ads.</p>
<p>A chatbot is AI and can get things wrong. You are responsible for the information you give it, and for checking that it is right.</p>

<h2>The free ideas and script</h2>
<p>The ideas and the script Kat writes are free, and you don't have to buy anything. You may use them as you like. Kat is an AI and can get things wrong, so check facts, prices and claims before you use them.</p>

<h2>Quotes and payment</h2>
<ul>
<li>Prices are in Nepali rupees. Packages start from Rs. 2,000 (Basic), Rs. 4,000 (Advanced) and Rs. 6,000 (Premium). The price depends on the scenes in your ad. You see them in a storyboard together with the exact price, and that price doesn\'t change once you agree to it.</li>
<li>We start work after you pay 50% of the price.</li>
<li>The other 50% is due before we send the final file.</li>
<li>A quote is valid for {TODO("14 days")}.</li>
</ul>

<h2>Preview and changes</h2>
<p>You get a watermarked preview before the final file. Two rounds of small changes are included (three with Premium): things like wording, captions, music or timing. New scenes, a new idea, a new script or a different ad after we've started counts as new work, and we'll quote it first.</p>
<p>If you don't love your first preview, we remake it from scratch once, at no extra cost.</p>

<h2>Timing</h2>
<p>Your first preview comes within 48 hours of the 50% advance. Bigger ads can take longer, and we'll tell you before you agree. The clock pauses while we wait for your answers, materials or payment.</p>

<h2>What you give us</h2>
<p>You may send us your logo, photos, product details, music or other material. You confirm you have the right to use it, and you allow us to use it to make your ad. You're responsible for the claims your ad makes about your business, such as prices, offers and results.</p>

<h2>Your voice and your face</h2>
<p>If you want your own voice or face in the ad, we copy them with AI from the recording and photos you send. Send only your own, or those of a person who has agreed to it. We use them only for the ads you order, and delete them when you ask.</p>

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

# ---- projects: our own products as front-end-only demos (built from demos/<name>, served from demo/<name>/) ----
def demo(id, name, h2, text, ticks):
    li = ''.join(f'<li>{t}</li>' for t in ticks)
    return f'''<section class="demo wrap" id="{id}"><div class="demo-head"><div><h2>{h2}</h2><p>{text}</p></div><ul class="ticks">{li}</ul></div>
<div class="win"><div class="win-bar"><i></i><i></i><i></i><span>{name} · demo with sample data</span><a href="/demo/{id}/" target="_blank" rel="noopener">Full screen</a></div>
<div class="win-in"><img src="/media/projects/{id}.jpg" alt="The first screen of {name}" width="1200" height="750"><a class="btn" href="/demo/{id}/" data-demo="{name}">Open the demo</a></div></div></section>'''
projects = hero('Projects', 'Open them and click around.', 'Two of our own products. The screens are real. The information in them is a sample, and nothing is saved, sent or posted.') + \
  demo('tung', 'Tung', 'Tung, an AI marketing intern', 'You tell Tung about your brand. It plans the week, writes the posts and makes the pictures and videos. Nothing goes out before you say yes.',
       ['A private page with log-in', 'A chat that starts the work', 'Posts that wait for your yes', 'A calendar of what comes next']) + \
  demo('dream-crafter', 'Dream Crafter', 'Dream Crafter, AI videos in the browser', 'Write an idea. It becomes a list of shots, then pictures, then clips, then one finished video with a voice and captions.',
       ['Nothing to install', 'Pictures and clips from one line of text', 'Whole videos, step by step', 'A helper you can talk to']) + \
  split('Want one for your business?', '<p>A system for orders, bookings or stock is built the same way: private pages, a log-in and the parts you need. We meet first and talk about it. Then we give you the price.</p><a class="btn" href="/#kat-web">Ask Kat about a system</a>') + \
  """<script>
// wide screen: the demo opens inside the page; on a phone the link opens it full screen
document.querySelectorAll('[data-demo]').forEach(a => a.addEventListener('click', e => { if (innerWidth < 900) return; e.preventDefault(); const f = document.createElement('iframe'); f.src = a.getAttribute('href'); f.title = a.dataset.demo + ' demo'; const box = a.parentNode; box.classList.add('on'); a.remove(); box.append(f); f.focus(); }));
</script>"""

for slug, title, desc, body in [
    ('projects', 'Projects', 'Try two products made by Traction Labs: Tung, an AI marketing intern, and Dream Crafter, AI videos in the browser. Demos with sample data.', projects),
    ('about', 'About', 'The problems small businesses in Nepal have with ads, and how Traction Labs fixes them: example shops, our ideas and the finished ads.', about),
    ('services', 'Websites, chatbots and AI automations', 'What Traction Labs makes besides video ads: simple websites, websites you update yourself, chatbots that answer from your PDFs in any language, and AI automations.', services),
    ('contact', 'Contact', 'How to reach Traction Labs: WhatsApp, email and social.', contact),
    ('privacy', 'Privacy policy', 'What Traction Labs collects on tractionlabs.tech, why, and how to have it deleted.', privacy),
    ('work', 'Our work', 'Every video ad Traction Labs has made: client ads and demos for Nepali businesses.', work),
    ('404', 'Page not found', 'This page does not exist.', hero('404', 'This page does not exist.', 'The link may be old or mistyped.') + '<section class="wrap"><p><a class="btn" href="/">Go to the home page</a></p><p>Or message us: ' + WA + '</p></section>'),
    ('terms', 'Terms of service', 'The terms for using tractionlabs.tech and ordering from Traction Labs.', terms)]:
    (root/f'{slug}.html').write_text(page(slug, title, desc, body))
# ---- guides (the blog): text in guides.py, English and Nepali pages that point at each other ----
from guides import GUIDES
import guide_art
_T = dict(en=dict(all='All guides', eye='Guides', by='By Traction Labs', mins='{} min read', toc='On this page', next='Read next', base='/guides',
                  h1='Sell more with the phone you have.', lede='Short guides for shop owners in Nepal: boosting, replies, prices and scripts. Free, no sign-up.', title='Guides for shop owners'),
          ne=dict(all='सबै गाइड', eye='गाइड', by='Traction Labs', mins='{} मिनेट', toc='यो पेजमा', next='अब यो पढ्नुस्', base='/guides/ne',
                  h1='हातको फोनले नै धेरै बेच्नुस्।', lede='नेपाली पसलेका लागि छोटा गाइड: बुस्टिङ, जवाफ, मूल्य र स्क्रिप्ट। सित्तैमा, साइन अप चाहिँदैन।', title='पसलेका लागि गाइड'))
_NE = [('<html lang="en"', '<html lang="ne"'), ('>Services<', '>सेवाहरू<'), ('>How it works<', '>कसरी काम गर्छ<'), ('>Our ads<', '>हाम्रा विज्ञापन<'), ('>Projects<', '>प्रोजेक्ट<'), ('>Websites<', '>वेबसाइट<'), ('>Chatbots<', '>च्याटबट<'), ('>AI automations<', '>एआई अटोमेसन<'), ('>Prices<', '>मूल्य<'), ('>About<', '>हाम्रोबारे<'), ('>Guides<', '>गाइड<'),
       ('>Contact<', '>सम्पर्क<'), ('>What we make<', '>हामी के बनाउँछौं<'), ('>Video ads<', '>भिडियो विज्ञापन<'), ('>Company<', '>कम्पनी<'), ('>Legal<', '>कानुनी<'), ('>Privacy<', '>गोपनीयता<'), ('>Terms<', '>सर्तहरू<'), ('>Ask Kat<', '>Kat लाई सोध्नुस्<'),
       ('Video ads, websites, chatbots and AI automations for Nepali businesses. Kathmandu, Nepal.', 'नेपाली व्यवसायका लागि भिडियो विज्ञापन, वेबसाइट, च्याटबट र एआई अटोमेसन। काठमाडौं, नेपाल।'),
       ('Your ad starts with one message.', 'तपाईंको विज्ञापन एउटा मेसेजबाट सुरु हुन्छ।'), ('Tell Kat what you sell. You get 3 ad ideas, free.', 'Kat लाई के बेच्नुहुन्छ भन्नुस्। ३ वटा विज्ञापन आइडिया सित्तैमा।'), ('>Get 3 free ideas<', '>सित्तैमा ३ आइडिया लिनुस्<')]
_bn = lambda n: str(n).translate(str.maketrans('0123456789', '०१२३४५६७८९'))

def guide_page(slug, l, title, desc, body, other):
    art = slug.split('/')[-1]
    body = body.replace('</div></section>', guide_art.top('index' if art in ('guides', 'ne') else art, l) + '</div></section>', 1) + guide_art.JS
    en, ne = (slug, other) if l == 'en' else (other, slug)
    sw = ''.join(f'<a href="/{u}" lang="{k}" hreflang="{k}"{" aria-current=page" if k == l else ""}>{n}</a>' for k, u, n in (('en', en, 'English'), ('ne', ne, 'नेपाली')))
    body = body.replace('<div class="wrap">', f'<div class="wrap g-hero"><nav class="langsw" aria-label="Language">{sw}</nav>', 1)
    h = page(slug, title, desc, body + END.replace('href="/"', 'href="/np#kat"'))
    h = re.sub(r'<p class="ne-note".*?</script>\n', '', h, flags=re.S)   # these pages do have a Nepali version
    h = h.replace('<link rel="canonical"', f'<link rel="alternate" hreflang="en" href="https://tractionlabs.tech/{en}">\n<link rel="alternate" hreflang="ne" href="https://tractionlabs.tech/{ne}">\n<link rel="canonical"', 1)
    if l == 'ne':
        for a, b in _NE:
            assert a in h, a
            h = h.replace(a, b)
        h = re.sub(r'<a href="/guides"( aria-current="page")?>गाइड<', r'<a href="/guides/ne"\1>गाइड<', h)   # a Nepali reader stays in Nepali
    (root/f'{slug}.html').write_text(h)

(root/'guides/ne').mkdir(parents=True, exist_ok=True)
for l in ('en', 'ne'):
    t, base = _T[l], _T[l]['base']
    o = 'ne' if l == 'en' else 'en'
    card = lambda g: f'''<li><a href="{base}/{g['slug']}"><img src="/clips/{g['img']}.jpg" alt="" loading="lazy"><span><b>{g[l]['title']}</b><span>{g[l]['short']}</span><small>{t['mins'].format(_bn(g['mins']) if l == 'ne' else g['mins'])}</small></span></a></li>'''
    guide_page(base[1:], l, t['title'], t['lede'], hero(t['eye'], t['h1'], t['lede']) +
               f'<section class="wrap"><ul class="guides">{"".join(map(card, GUIDES))}</ul></section>', _T[o]['base'][1:])
    for i, g in enumerate(GUIDES):
        a, n = g[l], [0]
        def h2(m, n=n): n[0] += 1; return f'<h2 id="s{n[0]}">{m.group(1)}</h2>'
        heads = re.findall(r'<h2>(.*?)</h2>', a['body'])
        text = re.sub(r'<h2>(.*?)</h2>', h2, a['body'])
        toc = ''.join(f'<li><a href="#s{k}">{x}</a></li>' for k, x in enumerate(heads, 1))
        meta = f'{t["by"]} · <time datetime="{g["date"]}">{g["date"]}</time> · {t["mins"].format(_bn(g["mins"]) if l == "ne" else g["mins"])}'
        ld = _json.dumps({'@context': 'https://schema.org', '@type': 'Article', 'headline': a['title'], 'description': a['desc'], 'datePublished': g['date'], 'inLanguage': l,
                          'image': f'https://tractionlabs.tech/work/{g["img"]}.jpg', 'author': {'@type': 'Organization', 'name': 'Traction Labs', 'url': 'https://tractionlabs.tech/'}}, ensure_ascii=False)
        more = ''.join(card(GUIDES[(i + k) % len(GUIDES)]) for k in (1, 2))
        guide_page(f'{base[1:]}/{g["slug"]}', l, a['title'].replace('"', '&quot;'), a['desc'].replace('"', '&quot;'),
                   hero(f'<a href="{base}">{t["all"]}</a>', a['title'].replace('30-second', '30\u2011second'), meta) +
                   f'<div class="wrap legal"><nav class="toc" aria-label="{t["toc"]}"><p>{t["toc"]}</p><ol>{toc}</ol></nav><article class="legal-text guide">{guide_art.dress(g["slug"], l, text)}</article></div>'
                   f'<section class="wrap"><h2 class="next">{t["next"]}</h2><ul class="guides">{more}</ul></section><script type="application/ld+json">{ld}</script>',
                   f'{_T[o]["base"][1:]}/{g["slug"]}')
_urls = ['guides', 'guides/ne'] + [f'guides/{p}{g["slug"]}' for p in ('', 'ne/') for g in GUIDES]
_map = re.sub(r'  <url><loc>https://tractionlabs\.tech/guides.*?</url>\n', '', (root/'sitemap.xml').read_text())
(root/'sitemap.xml').write_text(_map.replace('</urlset>', ''.join(f'  <url><loc>https://tractionlabs.tech/{u}</loc><lastmod>{max(g["date"] for g in GUIDES)}</lastmod></url>\n' for u in _urls) + '</urlset>'))

# ---- the global home (index.html) = the Nepal home (np.html) with these swaps; everything else stays the same ----
# USD prices: $29/$59/$89 (owner OK 2026-12-16), monthly 4 Advanced $199 (new plan 2026-12-26, was 4 x $59 = $236)
GLOBAL = [
    ('<html lang="en">', '<html lang="en" data-region="global">'),
    ('<link rel="canonical" href="https://tractionlabs.tech/np">', '<link rel="canonical" href="https://tractionlabs.tech/">'),
    ('<meta property="og:url" content="https://tractionlabs.tech/np">', '<meta property="og:url" content="https://tractionlabs.tech/">'),
    ('Video ads, websites and chatbots in Nepal', 'AI video ads, websites and chatbots'),
    ('chatbots and AI automations for Nepali businesses. Tell Kat', 'chatbots and AI automations for small businesses. Tell Kat'),
    ('chatbots and AI automations for Nepali businesses.",', 'chatbots and AI automations for small businesses.",'),
    ('"areaServed":{"@type":"Country","name":"Nepal"},"knowsLanguage":["ne","en"],"priceRange":"Rs. 2,000+"', '"areaServed":"Worldwide","knowsLanguage":["en"],"priceRange":"$29+"'),
    ('"price":"2000","priceCurrency":"NPR"', '"price":"29","priceCurrency":"USD"'),
    ('"price":"4000","priceCurrency":"NPR"', '"price":"59","priceCurrency":"USD"'),
    ('"price":"6000","priceCurrency":"NPR"', '"price":"89","priceCurrency":"USD"'),
    ('<button type="button" id="lang" lang="ne">', '<button type="button" id="lang" lang="ne" hidden>'),   # English only
    ('<button type="button" class="mlang"></button>', '<button type="button" class="mlang" hidden></button>'),
    ('href="/" class="region" data-region="global" data-t="rGo">Global site', 'href="/np" class="region" data-region="np" data-t="rNp">Nepal site'),
    ('<a class="brand" href="/np"', '<a class="brand" href="/"'),
    ('AI studio · Kathmandu', 'AI studio · Worldwide'),
    ('repeats. For Nepali businesses.', 'repeats. For small businesses, anywhere.'),
    ('<p class="bub u" lang="ne">जापान जान के के कागजात चाहिन्छ?</p><p class="bub k" lang="ne">पासपोर्ट, प्लस टुको मार्कसिट र जापानी भाषाको प्रमाणपत्र।<small>japan.pdf</small></p>', '<p class="bub u" lang="es">¿Qué papeles necesito para Japón?</p><p class="bub k" lang="es">Pasaporte, notas y certificado de japonés.<small>japan.pdf</small></p>'),
    ('Nepali or English · Two rounds', 'Ads in English · Two rounds'),
    ('chatbots and AI automations for Nepali businesses. Kathmandu, Nepal.', 'chatbots and AI automations for small businesses. Made in Kathmandu, Nepal.'),
    ('Momo shop in Patan', 'Tea shop in Melbourne'),
    ('The tough guy wants it mild. Grandma wants it extra spicy.', 'He tastes his tea like a fine wine. The customer just wants a cup.'),
    ('5 PM. The whole office smells momo and nobody can work.', '3 PM. The whole office smells fresh tea and nobody can work.'),
    ('The owner shows one plate, the price', 'The owner shows one cup, the price'),
    ('media/steps/momo-', 'media/steps/tea-'),
    ('a folded kurta off the shelf.', 'a folded linen shirt off the shelf.'),
    ('"Made in Kathmandu. Fits like it was made for you."', '"Made here. Fits like it was made for you."'),
    ('Nepali or English captions', 'English captions'),
    ('Voice in Nepali or English', 'Voice in English'),
    ('Rs. 16,000', '$236'), ('Rs. 14,000/mo', '$199/mo'), ('Save Rs. 2,000', 'Save $37'),
    ('+ Rs. 1,000', '+ $15'),
    ('Rs. 2,000', '$29'), ('Rs. 4,000', '$59'), ('Rs. 6,000', '$89'),
    ('chatbots and AI automations for Nepali businesses. WhatsApp', 'chatbots and AI automations for small businesses. WhatsApp'),
]
g = idx
for a, b in GLOBAL:
    assert a in g, a
    g = g.replace(a, b)
g = re.sub(r'<p class="methods">.*?</p>', '<p class="methods" data-t="payG">We send the payment details with your quote.</p>', g, count=1, flags=re.S)
assert 'Rs.' not in g and 'Nepali' not in g.replace('नेपाली', ''), 'Nepal-only text left in the global page'
(root/'index.html').write_text(g)
print('ok')
