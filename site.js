// ---- things the team edits ----
const PHONE = '9779849515552';
const CAL_URL = 'https://cal.com/tractionlabs/15min'; // empty hides the calendar button
const REVIEWS = [];            // real ones only: {text:['English','नेपाली'], who:['Name, Shop','नाम, पसल']}
const SAMPLE_REVIEWS = [       // layout samples: only ever shown on localhost, stamped "Sample"
  {text:['They understood my shop from three lines on WhatsApp. The ad sounds like us.','ह्वाट्सएपमा तीन लाइन लेखेकै भरमा मेरो पसल बुझ्नुभयो। विज्ञापन हाम्रै जस्तो लाग्छ।'],who:['Cafe owner','क्याफे सञ्चालक']},
  {text:['I saw the preview first, asked for two changes, then paid the rest. No surprises.','पहिले प्रिभ्यू हेरें, दुई ठाउँ मिलाउन भनें, अनि मात्र बाँकी तिरें।'],who:['Gym owner','जिम सञ्चालक']},
  {text:['Customers ask who made our video.','ग्राहकले भिडियो कसले बनाएको भनेर सोध्छन्।'],who:['Clothing shop owner','कपडा पसल सञ्चालक']},
];
const TIMES = ['11:00','13:00','15:00','17:00','19:00'];


// Each sample: name, picture media/<id>.jpg, and script lines. Kinds: s scene heading, a action, c who speaks, d what they say. {shop} becomes the typed name.
const SCRIPTS = [
  {id:'momo', name:['Momo shop','मोमो पसल'], lines:[
    ['s','INT. {shop} - BEFORE OPENING','भित्र। {shop} - बिहान सबेरै'],
    ['a','Steam. Somewhere inside it, DIDI is on her two-hundredth momo.','बाफै बाफ। त्यसभित्र कतै दिदी दुई सयौं मोमो बनाउँदै।'],
    ['c','DIDI','दिदी'],['d','Everyone asks for my secret.','सबैले मेरो सिक्रेट सोध्छन्।'],
    ['a','She lifts the lid. The whole street turns to look.','दिदी ढकनी उठाउँछिन्। पूरै गल्ली फर्केर हेर्छ।'],
    ['c','DIDI','दिदी'],['d','I get up at four.','म चार बजे उठ्छु।']]},
  {id:'tailor', name:['Tailor','टेलर'], lines:[
    ['s','INT. {shop} - NIGHT','भित्र। {shop} - राति'],
    ['a','Red wedding cloth under the needle. The TAILOR does not look up.','सियोमुनि रातो बिहेको कपडा। टेलर दाइ आँखा उठाउँदैनन्।'],
    ['c','TAILOR','टेलर'],['d','I made her mother\'s blouse too.','यिनकी आमाको चोलो पनि मैले नै सिएको हुँ।'],
    ['a','He bites off the thread and smiles.','दाँतले धागो चुँडाल्छन्, मुस्कुराउँछन्।'],
    ['c','TAILOR','टेलर'],['d','She also needed it by tomorrow.','उहाँलाई पनि भोलि नै चाहिएको थियो।']]},
  {id:'barber', name:['Barber','सैलुन'], lines:[
    ['s','INT. {shop} - DUSK','भित्र। {shop} - साँझ'],
    ['a','A nervous customer holds up a photo of a film star.','डराएका ग्राहक हिरोको फोटो देखाउँछन्।'],
    ['a','The BARBER looks at the photo. At the customer. At the photo.','नाइ दाइ फोटो हेर्छन्। ग्राहक हेर्छन्। फेरि फोटो।'],
    ['c','BARBER','नाइ दाइ'],['d','The hair, I can do.','कपाल चाहिँ मिलाइदिन्छु।']]},
];

// Nepali text by data-t key; English lives in the HTML.
const NE = {
  skip: 'सामग्रीमा जानुहोस्',
  navVision: 'भिजन', navScript: 'स्क्रिप्ट', navHow: 'कसरी बन्छ', navBook: 'भेट्ने समय',
  h1a: 'तपाईंको आइडिया।', h1b: 'हाम्रो भिजन।', lift: 'सटर खोल्नुहोस्',
  sub: 'नेपाली व्यवसायका लागि भिडियो विज्ञापन: लेख्ने, निर्देशन गर्ने र बनाउने काम हाम्रो।',
  book: 'भेट्ने समय रोज्नुहोस्',
  visH: 'नेपालका राम्रा कथा साना पसलमै भेटिन्छन्। हामी तिनलाई हेर्न लायक विज्ञापन बनाउँछौं।',
  visP: 'ग्राहक, टोल र आफ्नो पसलको विशेषता तपाईंलाई थाहा छ। ३० सेकेन्डमा त्यो कसरी भन्ने, हामीलाई थाहा छ।',
  scrH: 'स्क्रिप्ट हामी लेख्छौं।', scrL: 'पसलको नाम लेख्नुहोस्, स्क्रिप्ट बदलिएको हेर्नुहोस्',
  scrN: 'यी नमुना स्क्रिप्ट र दृश्य यही पेजका लागि हामीले बनाएका हौं। तपाईंको विज्ञापन तपाईंकै कथाबाट सुरु हुन्छ।',
  want: 'मेरो पसलको पनि बनाउनुहोस्',
  howH: 'आइडिया तपाईंको। बाँकी काम हाम्रो।',
  s1: 'हामीलाई भन्नुहोस्', s1p: 'ह्वाट्सएपमा केही लाइन वा भ्वाइस म्यासेज। आधा आइडिया भए पनि हुन्छ।',
  s2: 'हामी लेख्छौं', s2p: 'काम सुरु हुनुअघि नै तपाईं स्क्रिप्ट पढ्नुहुन्छ र मूल्य मिलाउँछौं।',
  s3: 'हामी बनाउँछौं', s3p: 'क्यामेरा टिम चाहिँदैन, सुटिङ छैन, पसल बन्द गर्नु पर्दैन। दृश्य एआईले बनाउँछौं, अनि आवाज, क्याप्सन र संगीतसहित एडिट गर्छौं।',
  s4: 'तपाईं स्वीकृत गर्नुहुन्छ', s4p: 'पहिले प्रिभ्यू हेर्नुहुन्छ। दुई पटकसम्म साना परिवर्तन समावेश छ।',
  p1: 'अहिलेसम्म १०+ ग्राहक।', p2: 'काम सुरु भएपछि ३० सेकेन्डको विज्ञापन ३ दिनमा।', ig: 'हाम्रो काम इन्स्टाग्राममा हेर्नुहोस्',
  bookH: 'अब तपाईंको सटर खोलौं।',
  calBtn: '१५ मिनेटको भिडियो कल बुक गर्नुहोस्', calP: 'अनलाइन क्यालेन्डरमा खाली समय रोज्नुहोस्',
  or: 'वा ह्वाट्सएपमा समय पठाउनुहोस्', fName: 'व्यवसायको नाम', fDay: 'दिन', fTime: 'समय, नेपाली', send: 'ह्वाट्सएपमा पठाउनुहोस्',
  base: '© २०२६ Traction Labs, काठमाडौं',
};
const UI = {
  needName:['Type your business name so we know who is writing.','व्यवसायको नाम लेख्नुहोस्, ताकि कसले लेखेको थाहा होस्।'],needSlot:['Pick a day and a time.','दिन र समय रोज्नुहोस्।'],
  sample:['Sample','नमुना'], yours:['YOUR SHOP','तपाईंको पसल'], eg:['e.g. Asha Tailors','जस्तै: आशा टेलर्स'],
};

// ---- helpers ----
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const EN = {}; $$('[data-t]').forEach(e => EN[e.dataset.t] = e.textContent);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
let L = (store.get('lang') ?? (navigator.language.startsWith('ne') ? '1' : '0')) === '1' ? 1 : 0;
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const ktm = opts => new Intl.DateTimeFormat('en-GB', { timeZone:'Asia/Kathmandu', ...opts });

// ---- the shutter: scrolling the first screen rolls it up ----
const hero = $('#top'), stage = $('#stage');
function roll() { const run = hero.offsetHeight - stage.offsetHeight, p = run > 0 ? Math.min(1, Math.max(0, scrollY / run / .8)) : 1;
  stage.style.setProperty('--p', p); stage.classList.toggle('up', p > .5); }
addEventListener('scroll', roll, {passive:true}); addEventListener('resize', roll); roll();
$('#lift').onclick = () => scrollTo({top: hero.offsetHeight - stage.offsetHeight, behavior:'smooth'});

// ---- scripts ----
let now = 0;
const shopName = () => $('#shop').value.trim();
SCRIPTS.forEach((s, i) => {
  const im = s.img = el('img'); im.src = `media/${s.id}.jpg`; im.alt = ''; im.width = 1920; im.height = 1072; im.loading = 'lazy'; $('#shots').append(im);
  const b = s.tab = el('button'); b.type = 'button'; b.onclick = () => choose(i); $('#tabs').append(b);
});
function choose(i) { const was = now; now = i;
  SCRIPTS.forEach((s, k) => { s.img.className = k === i ? 'on' : k === was ? 'was' : ''; s.tab.setAttribute('aria-pressed', k === i); });
  drawScript(); if (was !== i) { const r = SCRIPTS[i].tab; r.parentNode.scrollTo({left: r.offsetLeft - 20, behavior:'smooth'}); } }
function drawScript() { const s = SCRIPTS[now], page = $('#page'), name = shopName(); page.textContent = '';
  s.lines.forEach(l => { const p = el('p', l[0]); l[1 + L].split('{shop}').forEach((t, k) => { if (k) p.append(el('mark', '', name || UI.yours[L])); p.append(t); }); page.append(p); });
  $('#want').href = wa(L ? `नमस्ते Traction Labs! ${name ? `मेरो पसल: ${name}। ` : ''}वेबसाइटको "${s.name[1]}" स्क्रिप्ट हेरें। मेरो पसलको पनि विज्ञापन बनाउनु थियो।`
    : `Namaste Traction Labs! ${name ? `My shop is ${name}. ` : ''}I read the "${s.name[0]}" script on your site and want an ad for my shop.`); }
$('#shop').addEventListener('input', () => { drawScript(); $('#name').value = $('#shop').value; });

// ---- booking ----
const pick = {day:null, time:null};
const today = ktm({year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).reduce((o,p) => (o[p.type] = +p.value, o), {});
const DAYS = [...Array(7)].map((_, i) => new Date(Date.UTC(today.year, today.month - 1, today.day + i)));
const nowMin = () => { const [h, m] = ktm({hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).split(':'); return h*60 + +m; };
const late = t => pick.day === 0 && +t.split(':')[0]*60 < nowMin() + 60;
// Chrome ships no Nepali dates, so the words live here
const NE_DAYS = ['आइत','सोम','मंगल','बुध','बिही','शुक्र','शनि'], NE_MONTHS = ['जनवरी','फेब्रुअरी','मार्च','अप्रिल','मे','जुन','जुलाई','अगस्ट','सेप्टेम्बर','अक्टोबर','नोभेम्बर','डिसेम्बर'],
  NE_SHORT = ['जन','फेब','मार्च','अप्रिल','मे','जुन','जुलाई','अगस्ट','सेप','अक्टो','नोभे','डिसे'];
const neNum = n => String(n).replace(/\d/g, c => '०१२३४५६७८९'[c]);
const dayTxt = (d, o) => !L ? new Intl.DateTimeFormat('en-GB', {timeZone:'UTC', ...o}).format(d)
  : [o.weekday && NE_DAYS[d.getUTCDay()] + (o.weekday === 'long' ? 'बार' : ''), o.day && `${neNum(d.getUTCDate())} ${(o.month === 'short' ? NE_SHORT : NE_MONTHS)[d.getUTCMonth()]}`].filter(Boolean).join(', ');
const timeTxt = t => { const h = +t.split(':')[0]; return L ? `${h < 12 ? 'बिहान' : h < 16 ? 'दिउँसो' : 'साँझ'} ${neNum(h > 12 ? h-12 : h)} बजे` : `${h > 12 ? h-12 : h} ${h < 12 ? 'AM' : 'PM'}`; };
function radios(box, name, items, key, off) { const had = box.contains(document.activeElement); box.textContent = '';
  items.forEach((txt, i) => { const l = el('label'), r = el('input'); r.type = 'radio'; r.name = name; r.value = i; r.checked = pick[key] === i; r.disabled = !!off?.(i);
    r.onchange = () => { pick[key] = i; $('#err').textContent = ''; drawForm(); }; const s = el('span'); Array.isArray(txt) ? s.append(el('small','',txt[0]), el('b','',txt[1])) : s.textContent = txt; l.append(r, s); box.append(l); if (had && r.checked) r.focus({preventScroll:true}); }); }
function drawForm() {
  if (pick.time != null && late(TIMES[pick.time])) pick.time = null;
  radios($('#days'), 'day', DAYS.map(d => [dayTxt(d,{weekday:'short'}), dayTxt(d,{day:'numeric',month:'short'})]), 'day', i => i === 0 && +TIMES.at(-1).split(':')[0]*60 < nowMin() + 60);
  radios($('#times'), 'time', TIMES.map(timeTxt), 'time', i => late(TIMES[i]));
}
$('#name').addEventListener('input', () => { $('#err').textContent = ''; $('#name').removeAttribute('aria-invalid'); });
$('#form').addEventListener('submit', e => { e.preventDefault(); const name = $('#name').value.trim(), err = $('#err');
  if (!name) { err.textContent = UI.needName[L]; $('#name').setAttribute('aria-invalid','true'); $('#name').focus(); return; }
  if (pick.day == null || pick.time == null || late(TIMES[pick.time])) { pick.time != null && late(TIMES[pick.time]) && drawForm(); err.textContent = UI.needSlot[L]; $(pick.day == null ? '#days input:not(:disabled)' : '#times input:not(:disabled)')?.focus(); return; }
  const d = dayTxt(DAYS[pick.day], {weekday:'long',day:'numeric',month:'long'}), t = timeTxt(TIMES[pick.time]);
  const url = wa(L ? `नमस्ते Traction Labs! मेरो व्यवसाय: ${name}।\nभेट्ने समय: ${d}, ${t} (नेपाली समय)` : `Namaste Traction Labs! My business is ${name}.\nMeeting: ${d}, ${t} (Nepal time)`);
  if (!open(url, '_blank')) location.href = url; });
if (CAL_URL) $('#cal').href = CAL_URL; else $('#cal').hidden = $('.or').hidden = true;

// the floating button steps aside while a bigger contact button is on screen
const near = new Set(), io = new IntersectionObserver(es => { es.forEach(e => near[e.isIntersecting ? 'add' : 'delete'](e.target)); $('.float').classList.toggle('away', near.size > 0); });
['.bar .actions', '#want', '#book', 'footer'].forEach(q => io.observe($(q)));

// ---- reviews ----
const local = ['localhost','127.0.0.1'].includes(location.hostname), shownReviews = REVIEWS.length ? REVIEWS : local ? SAMPLE_REVIEWS : [];
function drawReviews() { $('#notices').hidden = !shownReviews.length; $('#notices').textContent = '';
  shownReviews.forEach(r => { const li = el('li'); li.append(el('blockquote','',r.text[L]), el('p','',r.who[L] + (REVIEWS.length ? '' : ` (${UI.sample[L]})`))); $('#notices').append(li); }); }

// ---- language ----
const HELLO = {hello:['I want a video ad.','मलाई भिडियो विज्ञापन चाहियो।']};
function setLang() {
  document.documentElement.lang = L ? 'ne' : 'en'; $('#lang').textContent = L ? 'English' : 'नेपाली'; $('#lang').lang = L ? 'en' : 'ne';
  $$('[data-t]').forEach(e => e.textContent = (L ? NE : EN)[e.dataset.t]);
  SCRIPTS.forEach(s => s.tab.textContent = s.name[L]); $('#shop').placeholder = UI.eg[L];
  $$('[data-wa]').forEach(a => { a.href = wa((L ? 'नमस्ते Traction Labs! ' : 'Namaste Traction Labs! ') + HELLO[a.dataset.wa][L]); a.target = '_blank'; a.rel = 'noopener'; });
  drawScript(); drawForm(); drawReviews();
}
$('#lang').onclick = () => { L = 1 - L; store.set('lang', L); setLang(); };

setLang(); choose(0);
