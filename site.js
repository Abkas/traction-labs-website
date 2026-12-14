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

// The ads on the first screen: work/<id>.mp4 (1080p), work/<id>-720.mp4 (phones), work/<id>.jpg (still). Made-up shops must say "Demo ad".
const ADS = [
  {id:'farewell', title:['A two-day goodbye','दुई दिनको बिदाइ'], who:['Demo ad for a made-up car rental','नमुना विज्ञापन, काल्पनिक कार रेन्टल'], tag:['Demo: car rental','नमुना: कार रेन्टल'], len:'0:39'},
  {id:'yatra-visit', title:['Flying home to Nepal?','विदेशबाट घर आउँदै?'], who:['Made for our client Yatra Rental, Lalitpur','हाम्रो ग्राहक यात्रा रेन्टल, ललितपुरका लागि'], tag:['Client: Yatra Rental','ग्राहक: यात्रा रेन्टल'], len:'0:28'},
  {id:'shirt', title:['That shirt again?','फेरि त्यही शर्ट?'], who:['Demo ad for a made-up clothing shop','नमुना विज्ञापन, काल्पनिक कपडा पसल'], tag:['Demo: clothing shop','नमुना: कपडा पसल'], len:'0:40'},
  {id:'yatra-ev', title:['Friends, Nagarkot, one car','साथीहरू, नगरकोट, एउटा गाडी'], who:['Made for our client Yatra Rental, Lalitpur','हाम्रो ग्राहक यात्रा रेन्टल, ललितपुरका लागि'], tag:['Client: Yatra Rental','ग्राहक: यात्रा रेन्टल'], len:'0:33'},
];

// The real script of work/farewell.mp4. at: second in the ad, a: what we see, c: who speaks, d: the line as spoken, m: its meaning
const SCRIPT = [
  {at:0, a:['Morning, at the family gate. MOTHER cries as if he is leaving forever.','बिहान, घरको ढोकामा। सधैंका लागि जान लागेझैं आमा रुँदै।'], c:['MOTHER','आमा'], d:'बिर्सिन कहाँ सक्छु र…', m:'How could I ever forget…'},
  {at:6, a:['She hands him a huge sack of food. A whole pumpkin sits on top.','खानेकुराको ठूलो बोरा दिन्छिन्। माथि सिंगै फर्सी।'], c:['MOTHER','आमा'], d:'बाटोमा भोक लाग्यो भने…', m:'In case you get hungry on the way…'},
  {at:8.1, c:['FATHER','बुबा'], d:'बाबु, आफ्नो ख्याल राख्नु।', m:'Son, take care of yourself.'},
  {at:12.6, a:['His SISTER is bored and filming everything.','बहिनी दिक्क मान्दै सबै खिच्दैछिन्।'], c:['SISTER','बहिनी'], d:'दाइ, कति दिनको लागि?', m:'How many days are you going for?'},
  {at:14.35, c:['AAYUSH','आयुष'], d:'दुई दिन।', m:'Two days.'},
  {at:16.35, a:['The whole family stares. The band stops playing.','पूरै परिवार हेरेको हेर्यै। बाजा रोकिन्छ।']},
  {at:21.35, a:['The rental car is here, right on time.','भाडाको गाडी ठ्याक्कै समयमा आइपुग्छ।'], c:['DRIVER','ड्राइभर'], d:'पोखरा नै हो नि?', m:"It's only Pokhara, right?"},
  {at:29.55, a:['Pokhara. His mother is already on a video call.','पोखरा। आमाको भिडियो कल आइसक्यो।'], c:['MOTHER','आमा'], d:'खाना खायौ?', m:'Have you eaten?'},
  {at:35.45, a:['Two days later he comes home to garlands, tears and the band.','दुई दिनपछि घर फर्किंदा माला, आँसु र बाजा।'], c:['SISTER','बहिनी'], d:'आमा, दुई दिन मात्र भयो नि।', m:"Mum, it's only been two days."},
];

// Nepali text by data-t key; English lives in the HTML.
const NE = {
  skip: 'सामग्रीमा जानुहोस्',
  navWork: 'हाम्रो काम', navClients: 'ग्राहक', navHow: 'कसरी बन्छ', navBook: 'भेट्ने समय',
  h1: 'नेपालीले मन लगाएर हेर्ने विज्ञापन।',
  sub: 'हामी नेपाली व्यवसायका लागि छोटा भिडियो विज्ञापन लेख्छौं र बनाउँछौं। क्यामेरा टिम चाहिँदैन, सुटिङ छैन।',
  book: 'भेट्ने समय रोज्नुहोस्',
  proofH: 'अहिलेसम्म १०+ ग्राहक। कोही त फेरि पनि आउनुभएको छ।',
  proofP: 'ललितपुरको यात्रा रेन्टलले अक्टोबरमा पहिलो विज्ञापन बनाउनुभयो, त्यसपछि अरू दुइटा। काम सुरु भएपछि ३० सेकेन्डको विज्ञापन ३ दिनमा तयार हुन्छ।',
  ig: 'हाम्रो काम इन्स्टाग्राममा हेर्नुहोस्',
  scrH: 'हरेक विज्ञापन स्क्रिप्टबाट सुरु हुन्छ। यो एउटा साँचो स्क्रिप्ट हो।',
  scrP: 'यो हामीले कार रेन्टलको नमुना विज्ञापनका लागि लेखेका हौं। लाइन थिच्नुहोस्, विज्ञापन त्यही ठाउँमा पुग्छ। तपाईंको विज्ञापनमा पनि पहिले स्क्रिप्ट पढेर स्वीकृति दिनुहुन्छ।',
  howH: 'आइडिया तपाईंको। बाँकी काम हाम्रो।',
  s1: 'हामीलाई भन्नुहोस्', s1p: 'ह्वाट्सएपमा केही लाइन वा भ्वाइस म्यासेज। आधा आइडिया भए पनि हुन्छ।',
  s2: 'हामी लेख्छौं', s2p: 'काम सुरु हुनुअघि नै तपाईं स्क्रिप्ट पढ्नुहुन्छ र मूल्य मिलाउँछौं।',
  s3: 'हामी बनाउँछौं', s3p: 'क्यामेरा टिम चाहिँदैन, सुटिङ छैन, पसल बन्द गर्नु पर्दैन। दृश्य एआईले बनाउँछौं, अनि आवाज, क्याप्सन र संगीतसहित एडिट गर्छौं।',
  s4: 'तपाईं स्वीकृत गर्नुहुन्छ', s4p: 'पहिले प्रिभ्यू हेर्नुहुन्छ। दुई पटकसम्म साना परिवर्तन समावेश छ।',
  bookH: 'अब तपाईंको विज्ञापन बनाऔं।',
  calBtn: '१५ मिनेटको भिडियो कल बुक गर्नुहोस्', calP: 'अनलाइन क्यालेन्डरमा खाली समय रोज्नुहोस्',
  or: 'वा ह्वाट्सएपमा समय पठाउनुहोस्', fName: 'व्यवसायको नाम', fDay: 'दिन', fTime: 'समय, नेपाली', send: 'ह्वाट्सएपमा पठाउनुहोस्',
  base: '© २०२६ Traction Labs, काठमाडौं',
};
const UI = {
  needName:['Type your business name so we know who is writing.','व्यवसायको नाम लेख्नुहोस्, ताकि कसले लेखेको थाहा होस्।'],needSlot:['Pick a day and a time.','दिन र समय रोज्नुहोस्।'],
  sample:['Sample','नमुना'], watch:['Watch with sound','आवाजसहित हेर्नुहोस्'], on:['Turn sound on','आवाज खोल्नुहोस्'], off:['Turn sound off','आवाज बन्द गर्नुहोस्'],
};

// ---- helpers ----
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const EN = {}; $$('[data-t]').forEach(e => EN[e.dataset.t] = e.textContent);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
let L = (store.get('lang') ?? (navigator.language.startsWith('ne') ? '1' : '0')) === '1' ? 1 : 0;
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const ktm = opts => new Intl.DateTimeFormat('en-GB', { timeZone:'Asia/Kathmandu', ...opts });

// ---- ads ----
const phone = matchMedia('(max-width:999px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches || !!navigator.connection?.saveData;
const icon = id => { const s = document.createElementNS('http://www.w3.org/2000/svg','svg'), u = document.createElementNS(s.namespaceURI,'use'); u.setAttribute('href','#i-'+id); s.setAttribute('aria-hidden','true'); s.append(u); return s; };
const file = id => `work/${id}${phone.matches ? '-720' : ''}.mp4`;
const play = v => { if (!v.getAttribute('src')) v.src = file(v.dataset.id); v.play().catch(() => {}); };
let cur = 0, heroSeen = true; const live = () => ADS.find(a => a.li.classList.contains('live'));
ADS.forEach((a, i) => {
  const li = a.li = el('li'), v = a.v = el('video'), b = a.b = el('button'), cap = el('span','cap');
  v.poster = `work/${a.id}.jpg`; v.dataset.id = a.id; v.preload = 'none'; v.playsInline = v.muted = v.loop = true;
  a.out = {tag: el('span','tag'), title: el('b'), who: el('span'), go: el('span','go')};
  cap.append(a.out.title, a.out.who, a.out.go); b.type = 'button'; b.append(a.out.tag, cap); li.append(v, b); $('#reel').append(li);
  li.onpointerenter = e => { if (e.pointerType === 'mouse' && !phone.matches && !live()) show(i); };
  b.onfocus = () => { if (!phone.matches && !live() && b.matches(':focus-visible')) show(i); };
  b.onclick = () => { quiet(); show(i); li.classList.add('live'); v.controls = true; v.loop = v.muted = false; v.currentTime = 0; play(v); v.focus({preventScroll:true}); if (phone.matches) li.scrollIntoView({inline:'center', block:'nearest', behavior:'smooth'}); };
  v.onended = () => { const had = document.activeElement === v; quiet(); if (had) b.focus({preventScroll:true}); show(i); };
});
// back to silent previews
function quiet() { const a = live(); if (a) { a.li.classList.remove('live'); a.v.controls = false; a.v.pause(); a.v.loop = a.v.muted = true; } film.muted = true; drawSound(); }
function show(i) { cur = i; ADS.forEach((a, k) => { a.li.classList.toggle('on', k === i); if (k !== i) a.v.pause(); }); if (!calm && heroSeen && !live()) play(ADS[i].v); }
// on phones the ad in the middle of the row is the one that plays
const mid = new IntersectionObserver(es => es.forEach(e => { if (!phone.matches || !e.isIntersecting) return; const i = ADS.findIndex(a => a.li === e.target); if (i === cur) return; quiet(); show(i); }), {root:$('#reel'), threshold:.7});
ADS.forEach(a => mid.observe(a.li));
new IntersectionObserver(([e]) => { heroSeen = e.isIntersecting; if (!heroSeen) ADS.forEach(a => a.v.pause()); else if (!live()) show(cur); }, {threshold:.15}).observe($('#reel'));

// ---- the script next to its ad ----
const film = $('#film'); film.dataset.id = 'farewell';
SCRIPT.forEach(s => { const li = el('li'), b = s.b = el('button'); b.type = 'button'; li.append(b); $('#page').append(li);
  b.onclick = () => { const go = () => { film.currentTime = s.at + .05; mark(s); }; if (film.readyState) go(); else film.addEventListener('loadedmetadata', go, {once:true}); play(film); }; });
function mark(s) { SCRIPT.forEach(x => x.b.setAttribute('aria-current', x === s)); }
film.ontimeupdate = () => { if (!film.seeking) mark(SCRIPT.findLast(s => s.at <= film.currentTime)); };
function drawSound() { const on = !film.muted; $('#sound').setAttribute('aria-pressed', on); $('#sound span').textContent = UI[on ? 'off' : 'on'][L]; }
$('#sound').onclick = () => { const on = film.muted; quiet(); film.muted = !on; if (on) play(film); drawSound(); };
new IntersectionObserver(([e]) => { if (!e.isIntersecting) film.pause(); else if (!calm) play(film); }, {threshold:.3}).observe($('.film'));
function drawAds() {
  ADS.forEach(a => { a.out.tag.textContent = a.tag[L]; a.out.title.textContent = a.title[L]; a.out.who.textContent = a.who[L];
    a.out.go.replaceChildren(icon('play'), `${UI.watch[L]}, ${L ? neNum(a.len) : a.len}`); a.b.setAttribute('aria-label', `${a.title[L]}. ${a.who[L]}. ${UI.watch[L]}`); });
  SCRIPT.forEach(s => { s.b.textContent = ''; if (s.a) s.b.append(el('span','a',s.a[L])); if (s.c) { s.b.append(el('span','c',s.c[L])); const d = el('span','d',s.d); d.lang = 'ne'; s.b.append(d); if (!L) s.b.append(el('span','m',s.m)); } });
  drawSound();
}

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
['#reel', '.lead .actions', '#book', 'footer'].forEach(q => io.observe($(q)));

// ---- reviews ----
const local = ['localhost','127.0.0.1'].includes(location.hostname), shownReviews = REVIEWS.length ? REVIEWS : local ? SAMPLE_REVIEWS : [];
function drawReviews() { $('#notices').hidden = !shownReviews.length; $('#notices').textContent = '';
  shownReviews.forEach(r => { const li = el('li'); li.append(el('blockquote','',r.text[L]), el('p','',r.who[L] + (REVIEWS.length ? '' : ` (${UI.sample[L]})`))); $('#notices').append(li); }); }

// ---- language ----
const HELLO = {hello:['I want a video ad.','मलाई भिडियो विज्ञापन चाहियो।']};
function setLang() {
  document.documentElement.lang = L ? 'ne' : 'en'; $('#lang').textContent = L ? 'English' : 'नेपाली'; $('#lang').lang = L ? 'en' : 'ne';
  $$('[data-t]').forEach(e => e.textContent = (L ? NE : EN)[e.dataset.t]);
  $$('[data-wa]').forEach(a => { a.href = wa((L ? 'नमस्ते Traction Labs! ' : 'Namaste Traction Labs! ') + HELLO[a.dataset.wa][L]); a.target = '_blank'; a.rel = 'noopener'; });
  drawAds(); drawForm(); drawReviews();
}
$('#lang').onclick = () => { L = 1 - L; store.set('lang', L); setLang(); };

setLang(); show(0);
