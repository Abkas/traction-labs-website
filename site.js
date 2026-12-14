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

const CLIENT = ['Client ad','ग्राहकको विज्ञापन'], DEMO = ['Demo ad','डेमो विज्ञापन'];
const SHOPS = [
  {id:'yatra-visit', sign:['Yatra Rental','यात्रा रेन्टल'], kind:['Car rental','गाडी भाडा'], tag:CLIENT,
   title:['Book a car before you land','आउनुअघि नै गाडी बुक'], text:['For Nepalis flying home for holidays and weddings. Street scenes, a WhatsApp chat and a family road trip in 28 seconds.','विदेशबाट घर आउने नेपालीका लागि। सडकका दृश्य, ह्वाट्सएप च्याट र परिवारसँगको यात्रा, २८ सेकेन्डमा।']},
  {id:'cafe', sign:['Chiya Corner','चिया कर्नर'], kind:['Cafe','क्याफे'], tag:DEMO,
   title:['The 4 PM slump','दिउँसो ४ बजेको थकान'], text:['A cold office, then a warm cafe with chiya and momo. Chiya Corner is a made-up shop we used for this demo.','चिसो अफिस, अनि चिया र मोमोसहितको न्यानो क्याफे। चिया कर्नर डेमोका लागि बनाइएको काल्पनिक पसल हो।']},
  {id:'yatra-ev', sign:['Yatra Rental','यात्रा रेन्टल'], kind:['Electric cars','विद्युतीय गाडी'], tag:CLIENT,
   title:['The Nagarkot plan','नगरकोट जाने योजना'], text:['Friends plan a trip, the car falls through, and one WhatsApp message fixes it. Animated chats and Nepali captions.','साथीहरूको घुम्ने योजना, गाडीको समस्या, अनि एउटा ह्वाट्सएप म्यासेजले समाधान। एनिमेटेड च्याट र नेपाली क्याप्सन।']},
  {id:'gym', sign:['Summit Strength','समिट स्ट्रेन्थ'], kind:['Gym','जिम'], tag:DEMO,
   title:['Five Mondays ago','पाँच सोमबार अघि'], text:['For everyone who starts "from Monday". Summit Strength is a made-up gym we used for this demo.','"सोमबारदेखि" भन्ने सबैका लागि। समिट स्ट्रेन्थ डेमोका लागि बनाइएको काल्पनिक जिम हो।']},
  {id:'rental-demo', sign:['Ghumante Rentals','घुमन्ते रेन्टल्स'], kind:['Car rental','गाडी भाडा'], tag:DEMO,
   title:['A two-day goodbye','दुई दिनको बिदाइ'], text:['The whole village says farewell, for a two-day trip to Pokhara. A comedy ad for a made-up rental shop.','दुई दिनको पोखरा यात्राका लागि गाउँभरिको बिदाइ। काल्पनिक पसलका लागि बनाइएको हाँसोको विज्ञापन।']},
  {id:'yatra-self-drive', sign:['Yatra Rental','यात्रा रेन्टल'], kind:['Self drive','आफैं चलाउने'], tag:CLIENT,
   title:['No need to buy a car','गाडी किन्नै पर्दैन'], text:['Taxi fares and crowded buses, then the keys to your own ride. A quick 18-second promo.','ट्याक्सीको भाडा र भीडको बस, अनि आफ्नै हातमा चाबी। १८ सेकेन्डको छोटो प्रोमो।']},
];
// name, name, picture behind the booking preview (work/<name>.jpg, or null for plain black)
const TYPES = [['Car rental','गाडी भाडा','yatra-ev'],['Cafe or food','क्याफे वा खाना','cafe'],['Gym','जिम','gym'],['Clothing','कपडा','type-clothing'],['Hotel or travel','होटल वा ट्राभल','type-travel'],['Clinic','क्लिनिक',null],['Something else','अन्य',null]];

// Nepali text by data-t key; English lives in the HTML.
const NE = {
  skip: 'सामग्रीमा जानुहोस्',
  navWork: 'काम',
  navHow: 'कसरी बन्छ',
  navPrices: 'मूल्य',
  navBook: 'भेट्ने समय',
  menu: 'मेनु',
  close: 'बन्द',
  h1: 'नेपाली व्यवसायका लागि भिडियो विज्ञापन',
  sub: 'तपाईं आइडिया पठाउनुहोस्, पूरा विज्ञापन हामी बनाउँछौं। रु.\u00a0२,००० देखि।',
  book: 'भेट्ने समय रोज्नुहोस्',
  f1: 'अहिलेसम्म १०+ ग्राहक।',
  f2: 'एड्भान्सपछि ३ दिनमा ३० सेकेन्डको विज्ञापन।',
  f3: 'दुई पटक साना परिवर्तन निःशुल्क।',
  s1: 'आइडिया पठाउनुहोस्',
  s1p: 'ह्वाट्सएपमा केही लाइन भए पुग्छ। लेख्न हामी सघाउँछौं।',
  s2: 'ठ्याक्कै मूल्य पाउनुहोस्',
  s2p: 'सहमति भएपछि मूल्य बदलिँदैन। सुरु गर्न ५०% तिर्नुहोस्।',
  s3: 'प्रिभ्यू हेर्नुहोस्',
  s3p: 'वाटरमार्कसहित पठाउँछौं। के बदल्ने, भन्नुहोस्।',
  s4: 'भिडियो लिनुहोस्',
  s4p: 'बाँकी तिर्नुहोस् र सफा एचडी फाइल पाउनुहोस्, पोस्ट गर्न तयार।',
  basic: 'बेसिक',
  from: 'सुरु',
  c1: 'रु. २,०००',
  r1: 'तपाईंको कथाका लागि एआई दृश्य',
  r2: 'पूरा एडिट, ३० सेकेन्डसम्म',
  r3: 'नेपाली वा अंग्रेजी क्याप्सन',
  r4: 'संगीत र साउन्ड',
  pickB: 'बेसिकबारे सोध्नुहोस्',
  adv: 'एड्भान्स',
  c2: 'रु. ४,०००',
  plus: 'बेसिकमा भएका सबै',
  r5: 'एनिमेटेड फोन र ह्वाट्सएप च्याट',
  r6: 'आवाजसँगै चल्ने क्याप्सन',
  r7: 'लोगो र नम्बरसहितको अन्तिम कार्ड',
  pickA: 'एड्भान्सबारे सोध्नुहोस्',
  note1: 'थप दृश्य, लामो भिडियो, भ्वाइसओभर वा स्क्रिप्ट लेखनले मूल्य फरक पार्छ। काम सुरु हुनुअघि नै मूल्य थाहा हुन्छ। हामी च्याटबट, पोस्टिङ अटोमेसन र साना वेबसाइट पनि बनाउँछौं।',
  revH: 'ग्राहक',
  bookH: 'अब तपाईंको पालो।',
  calBtn: '१५ मिनेटको भिडियो कल बुक गर्नुहोस्',
  calP: 'अनलाइन क्यालेन्डरमा खाली समय रोज्नुहोस्',
  or: 'वा ह्वाट्सएपमा समय पठाउनुहोस्',
  fName: 'व्यवसायको नाम',
  fType: 'व्यवसायको प्रकार',
  fDay: 'दिन',
  fTime: 'समय, नेपाली',
  send: 'ह्वाट्सएपमा पठाउनुहोस्',
  base: '© २०२६ Traction Labs, काठमाडौं',
  likeThis: 'मलाई यस्तै चाहियो',
};
const UI = {
 watch:['Watch with sound','आवाजसहित हेर्नुहोस्'],
 needName:['Type your business name so we know who is writing.','व्यवसायको नाम लेख्नुहोस्, ताकि कसले लेखेको थाहा होस्।'],needSlot:['Pick a day and a time.','दिन र समय रोज्नुहोस्।'],
 sample:['Sample','नमुना'],yours:['Your business','तपाईंको व्यवसाय'],pause:['Pause','रोक्नुहोस्'],play:['Play','चलाउनुहोस्'],
 prev:['Previous ad','अघिल्लो विज्ञापन'],next:['Next ad','अर्को विज्ञापन'],close:['Close','बन्द गर्नुहोस्']
};

// ---- helpers ----
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const EN = {}; $$('[data-t]').forEach(e => EN[e.dataset.t] = e.textContent);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
const narrow = matchMedia('(max-width: 899px)');
let L = (store.get('lang') ?? (navigator.language.startsWith('ne') ? '1' : '0')) === '1' ? 1 : 0;
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const ktm = opts => new Intl.DateTimeFormat('en-GB', { timeZone:'Asia/Kathmandu', ...opts });
const media = s => `<img src="work/${s.id}.jpg" alt="" width="720" height="1280" draggable="false"><video muted playsinline preload="none" src="work/${s.id}-loop.mp4" aria-hidden="true"></video>`;

// ---- opening film: plays the ads one after another ----
// The same buttons are a list of names on wide screens and story bars on phones.
const film = $('#film'), hold = $('#hold'); let active = 0, inView = true, held = !!still;
SHOPS.forEach((s, i) => {
  const f = s.film = el('div', 'shot'); f.innerHTML = media(s); $('#reel').append(f);
  const li = el('li'), b = s.row = el('button'); b.type = 'button'; b.append(el('b'), el('small'), el('i')); li.append(b); $('#index').append(li);
  b.onpointerenter = e => e.pointerType === 'mouse' && activate(i);
  b.onclick = () => i === active && !narrow.matches ? openShow(i) : activate(i);
  const v = s.vid = f.querySelector('video');
  v.onplaying = () => v.classList.add('on');
  v.ontimeupdate = () => i === active && b.style.setProperty('--p', v.currentTime / v.duration || 0);
  v.onended = () => activate((i + 1) % SHOPS.length);
});
function activate(i, force) {
  if (i === active && !force) return;
  const was = SHOPS[active], now = SHOPS[i]; was.vid.pause(); active = i;
  SHOPS.forEach(s => { s.film.className = 'shot' + (s === now ? ' on' : s === was ? ' was' : ''); s.row.setAttribute('aria-current', s === now); s.row.style.setProperty('--p', 0); });
  now.vid.currentTime = 0; drawWatch(); run();
}
function run() { const v = SHOPS[active].vid; inView && !held && !$('#show').open ? v.play().catch(() => {}) : v.pause(); }
function drawHold() { hold.setAttribute('aria-label', UI[held ? 'play' : 'pause'][L]); hold.querySelector('use').setAttribute('href', held ? '#i-play' : '#i-pause'); }
function drawWatch() { $('#watch span').textContent = UI.watch[L]; $('#watch').setAttribute('aria-label', `${UI.watch[L]}: ${SHOPS[active].title[L]}`); }
hold.onclick = () => { held = !held; drawHold(); run(); };
new IntersectionObserver(([e]) => { inView = e.isIntersecting; run(); }, {threshold:.2}).observe(film);
let sx = null, swiped = false;
film.addEventListener('pointerdown', e => { sx = e.clientX; swiped = false; });
film.addEventListener('pointerup', e => { const d = e.clientX - (sx ?? e.clientX); sx = null; if (Math.abs(d) > 40) { swiped = true; activate((active + (d < 0 ? 1 : -1) + SHOPS.length) % SHOPS.length); } });
$('#watch').onclick = () => { if (!swiped) openShow(active); swiped = false; };

// ---- all the work: plays under the mouse, or at mid-screen on touch ----
const touch = matchMedia('(hover: none)').matches;
const mid = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector('video'); e.isIntersecting && !still ? v.play().catch(() => {}) : v.pause(); }), {rootMargin:'-49% 0px -49% 0px'});
SHOPS.forEach((s, i) => { const li = el('li'), b = s.tile = el('button'); b.type = 'button';
  b.innerHTML = `<span class="frame">${media(s)}</span><b></b><small></small>`; const v = b.querySelector('video'); v.loop = true; v.onplaying = () => v.classList.add('on');
  b.onclick = () => openShow(i);
  if (touch) mid.observe(b); else if (!still) { b.onpointerenter = () => v.play().catch(() => {}); b.onpointerleave = () => { v.pause(); v.classList.remove('on'); }; }
  li.append(b); $('#grid').append(li); });

// ---- video window ----
const show = $('#show'), showV = $('#show-v'); let cur = 0;
function fillShow() { const s = SHOPS[cur]; $('#show-t').textContent = s.title[L]; $('#show-p').textContent = s.text[L]; $('#show-tag').textContent = `${s.sign[L]}, ${s.tag[L]}`;
  $('#show-wa').href = wa(L ? `नमस्ते Traction Labs! मैले "${s.title[1]}" विज्ञापन हेरें। मलाई यस्तै चाहियो।` : `Namaste Traction Labs! I saw the "${s.title[0]}" ad. I want one like this.`); }
function load() { const s = SHOPS[cur]; fillShow(); showV.poster = `work/${s.id}.jpg`; showV.src = `work/${s.id}.mp4`; showV.play().catch(() => {}); }
function openShow(i) { cur = i; show.showModal(); run(); load(); }
const turn = d => { cur = (cur + d + SHOPS.length) % SHOPS.length; load(); };
$('#show-prev').onclick = () => turn(-1); $('#show-next').onclick = () => turn(1); $('#show-x').onclick = () => show.close();
show.addEventListener('click', e => e.target === show && show.close());
show.addEventListener('keydown', e => { if (e.target === showV) return; if (e.key === 'ArrowLeft') turn(-1); if (e.key === 'ArrowRight') turn(1); });
show.addEventListener('close', () => { showV.pause(); showV.removeAttribute('src'); showV.load(); run(); });
$$('#menu a').forEach(a => a.addEventListener('click', () => $('#menu').hidePopover()));

// ---- booking ----
const pick = {type:0, day:null, time:null};
const today = ktm({year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).reduce((o,p) => (o[p.type] = +p.value, o), {});
const DAYS = [...Array(8)].map((_, i) => new Date(Date.UTC(today.year, today.month - 1, today.day + i)));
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
  radios($('#types'), 'type', TYPES.map(t => t[L]), 'type');
  radios($('#days'), 'day', DAYS.map(d => [dayTxt(d,{weekday:'short'}), dayTxt(d,{day:'numeric',month:'short'})]), 'day', i => i === 0 && +TIMES.at(-1).split(':')[0]*60 < nowMin() + 60);
  radios($('#times'), 'time', TIMES.map(timeTxt), 'time', i => late(TIMES[i])); drawMock();
}
function drawMock() { const t = TYPES[pick.type], img = $('#mock-img'); $('#mock-name').textContent = $('#name').value.trim() || UI.yours[L];
  img.hidden = !t[2]; if (t[2]) img.src = `work/${t[2]}.jpg`;
  $('#mock-when').textContent = pick.day == null ? t[L] : dayTxt(DAYS[pick.day],{weekday:'long',day:'numeric',month:'long'}) + (pick.time != null ? `, ${timeTxt(TIMES[pick.time])}` : ''); }
$('#name').addEventListener('input', () => { $('#err').textContent = ''; $('#name').removeAttribute('aria-invalid'); drawMock(); });
$('#form').addEventListener('submit', e => { e.preventDefault(); const name = $('#name').value.trim(), err = $('#err');
  if (!name) { err.textContent = UI.needName[L]; $('#name').setAttribute('aria-invalid','true'); $('#name').focus(); return; }
  if (pick.day == null || pick.time == null || late(TIMES[pick.time])) { pick.time != null && late(TIMES[pick.time]) && drawForm(); err.textContent = UI.needSlot[L]; $(pick.day == null ? '#days input:not(:disabled)' : '#times input:not(:disabled)')?.focus(); return; }
  const d = dayTxt(DAYS[pick.day], {weekday:'long',day:'numeric',month:'long'}), t = timeTxt(TIMES[pick.time]);
  const url = wa(L ? `नमस्ते Traction Labs! मेरो व्यवसाय: ${name} (${TYPES[pick.type][1]})।\nभेट्ने समय: ${d}, ${t} (नेपाली समय)` : `Namaste Traction Labs! My business is ${name} (${TYPES[pick.type][0]}).\nMeeting: ${d}, ${t} (Nepal time)`);
  if (!open(url, '_blank')) location.href = url; });
if (CAL_URL) $('#cal').href = CAL_URL; else $('#cal').hidden = $('.or').hidden = true;

// the floating button steps aside while a bigger contact button is on screen
const near = new Set(), io = new IntersectionObserver(es => { es.forEach(e => near[e.isIntersecting ? 'add' : 'delete'](e.target)); $('.float').classList.toggle('away', near.size > 0); });
['.pitch .actions', '.plans', '#book', 'footer'].forEach(q => io.observe($(q)));

// ---- reviews ----
const local = ['localhost','127.0.0.1'].includes(location.hostname), shownReviews = REVIEWS.length ? REVIEWS : local ? SAMPLE_REVIEWS : [];
function drawReviews() { $('#reviews').hidden = !shownReviews.length; $('#notices').textContent = '';
  shownReviews.forEach(r => { const li = el('li'); li.append(el('blockquote','',r.text[L]), el('p','',r.who[L] + (REVIEWS.length ? '' : ` (${UI.sample[L]})`))); $('#notices').append(li); }); }

// ---- language ----
const HELLO = {hello:['I want a video ad.','मलाई भिडियो विज्ञापन चाहियो।'], basic:['I want to ask about a Basic ad.','बेसिक विज्ञापनबारे सोध्नु थियो।'], advanced:['I want to ask about an Advanced ad.','एड्भान्स विज्ञापनबारे सोध्नु थियो।']};
function setLang() {
  document.documentElement.lang = L ? 'ne' : 'en'; $('#lang').textContent = L ? 'English' : 'नेपाली'; $('#lang').lang = L ? 'en' : 'ne';
  $$('[data-t]').forEach(e => e.textContent = (L ? NE : EN)[e.dataset.t]);
  SHOPS.forEach(s => [s.row, s.tile].forEach(b => { b.querySelector('b').textContent = s.title[L]; b.querySelector('small').textContent = `${s.sign[L]}, ${s.tag[L]}`; }));
  $$('[data-wa]').forEach(a => { a.href = wa((L ? 'नमस्ते Traction Labs! ' : 'Namaste Traction Labs! ') + HELLO[a.dataset.wa][L]); a.target = '_blank'; a.rel = 'noopener'; });
  [['show-prev','prev'],['show-next','next'],['show-x','close']].forEach(([id, k]) => $('#' + id).setAttribute('aria-label', UI[k][L]));
  if (show.open) fillShow(); drawWatch(); drawHold(); drawForm(); drawReviews();
}
$('#lang').onclick = () => { L = 1 - L; store.set('lang', L); setLang(); };

setLang(); activate(0, true);
