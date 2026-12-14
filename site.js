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

// The ads: work/<id>.mp4 (1080p), work/<id>-720.mp4 (phones), clips/<id>.mp4 + .jpg (short silent loop and its still). Made-up shops must say "Demo".
const ADS = [
  {id:'farewell', title:['A two-day goodbye','दुई दिनको बिदाइ'], who:['Demo ad for a made-up car rental','काल्पनिक कार रेन्टलको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:39'},
  {id:'shirt', title:['That shirt again?','फेरि त्यही शर्ट?'], who:['Demo ad for a made-up clothing shop','काल्पनिक कपडा पसलको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:40'},
  {id:'yatra-visit', title:['Flying home to Nepal?','विदेशबाट घर आउँदै?'], who:['Made for Yatra Rental, Lalitpur','यात्रा रेन्टल, ललितपुरका लागि'], tag:['Client','ग्राहक'], len:'0:28'},
  {id:'yatra-ev', title:['Friends, Nagarkot, one car','साथीहरू, नगरकोट, एउटा गाडी'], who:['Made for Yatra Rental, Lalitpur','यात्रा रेन्टल, ललितपुरका लागि'], tag:['Client','ग्राहक'], len:'0:33'},
];
// What we make: each line shows a moment (clips/<clip>.mp4) from one of the ads above
const MAKE = [
  {clip:'story', ad:'farewell', name:['Story ads','कथा भएका विज्ञापन'], text:['A small funny story that ends at your business.','तपाईंको व्यवसायमा आएर टुंगिने सानो रमाइलो कथा।']},
  {clip:'product', ad:'shirt', name:['Product ads','सामानका विज्ञापन'], text:['One shirt, one dish, one offer, shown properly.','एउटा शर्ट, एउटा परिकार, एउटा अफर, राम्ररी देखाइएको।']},
  {clip:'service', ad:'yatra-visit', name:['Service ads','सेवाका विज्ञापन'], text:['Show how it works, from the first message to the keys.','पहिलो म्यासेजदेखि साँचो हातमा पर्दासम्म, कसरी हुन्छ देखाउने।']},
  {clip:'graphics', ad:'yatra-ev', name:['Motion graphics','मोसन ग्राफिक्स'], text:['Chats, captions, prices and logos that move.','चल्ने च्याट, क्याप्सन, मूल्य र लोगो।']},
];

// Nepali text by data-t key; English lives in the HTML.
const NE = {
  skip:'सामग्रीमा जानुहोस्', navWork:'हाम्रो काम', navMake:'के बनाउँछौं', navHow:'प्रक्रिया', navFaq:'प्रश्नहरू', navBook:'कल बुक गर्नुहोस्',
  h1:'नेपाली व्यवसायका लागि छोटा भिडियो विज्ञापन',
  sub:'हामी स्क्रिप्ट लेख्छौं, सबै दृश्य बनाउँछौं र रिल्स, टिकटक र फेसबुकका लागि विज्ञापन तयार गर्छौं। क्यामेरा टिम चाहिँदैन, सुटिङ छैन।',
  book:'कल बुक गर्नुहोस्', waBtn:'ह्वाट्सएपमा लेख्नुहोस्',
  say1:'अहिलेसम्म १०+ ग्राहक।', say2:'तपाईं ह्वाट्सएपमा केही लाइन पठाउनुहोस्। हामी त्यसलाई स्क्रिप्ट बनाउँछौं, अनि सुन्न, पढ्न र सेयर गर्न मिल्ने विज्ञापन।',
  caseBtn:'विज्ञापन हेर्नुहोस्', caseH:'यात्रा रेन्टल फेरि पनि आयो।',
  caseP:'ललितपुरको यो कार रेन्टलले अक्टोबरमा पहिलो विज्ञापन बनायो, त्यसपछि अरू दुइटा। यो विज्ञापन विदेशबाट घर आउने र गाडी चाहिने नेपालीका लागि हो।',
  caseMore:'उहाँहरूको नगरकोट विज्ञापन हेर्नुहोस्',
  makeH:'हामी के बनाउँछौं', also:'हामी च्याटबट, पोस्टिङ अटोमेसन र एक पेजका वेबसाइट पनि बनाउँछौं।',
  factsH:'यतिमा ढुक्क हुनुहोस्', f1:'१०+', f1p:'ग्राहक अहिलेसम्म', f2:'३ दिन', f2p:'३० सेकेन्डको विज्ञापनलाई, काम सुरु भएपछि', f3:'२ पटक', f3p:'साना परिवर्तन समावेश', f4:'तपाईंको विज्ञापन', f4b:'कल बुक गर्नुहोस्',
  howH:'तपाईंको म्यासेजदेखि तयार विज्ञापनसम्म',
  s1:'हामीलाई भन्नुहोस्', s1p:'ह्वाट्सएपमा केही लाइन वा भ्वाइस म्यासेज। आधा आइडिया भए पनि हुन्छ।',
  s2:'स्क्रिप्ट पढ्नुहोस्', s2p:'हामी लेख्छौं, तपाईं पढ्नुहुन्छ, अनि काम सुरु हुनुअघि नै मूल्य मिलाउँछौं।',
  s3:'हामी बनाउँछौं', s3p:'दृश्य, आवाज, क्याप्सन र संगीत। तपाईंको पसल खुलै रहन्छ।',
  s4:'स्वीकृत गर्नुहोस्', s4p:'पहिले प्रिभ्यू हेरेर परिवर्तन भन्नुहोस्। त्यसपछि अन्तिम फाइल पाउनुहुन्छ।',
  revH:'हाम्रा ग्राहक के भन्नुहुन्छ', faqH:'धेरैले सोध्ने प्रश्न', faqBtn:'अरू केही सोध्नुहोस्',
  q1:'विज्ञापनको कति पर्छ?', a1:'लम्बाइ र कथामा भर पर्छ। के चाहिएको हो भन्नुहोस्, काम सुरु हुनुअघि नै एउटै मूल्य मिलाउँछौं।',
  q2:'कति समय लाग्छ?', a2:'काम सुरु भएपछि ३० सेकेन्डको विज्ञापनलाई ३ दिन लाग्छ। लामो विज्ञापनलाई बढी समय लाग्छ, कति लाग्छ पहिल्यै भन्छौं।',
  q3:'मेरो भिडियो खिच्नुपर्छ?', a3:'पर्दैन। कोही क्यामेरा लिएर आउँदैन। पसल, सामान र लोगोको फोटो दिनुभयो भने विज्ञापन तपाईंकै जस्तो देखिन्छ।',
  q4:'एआई प्रयोग गर्नुहुन्छ?', a4:'गर्छौं, दृश्यहरू एआईले बनाउँछौं। स्क्रिप्ट आफैं लेख्छौं, अनि आवाज, क्याप्सन र संगीत आफैं एडिट गर्छौं।',
  q5:'केही मन परेन भने?', a5:'अन्तिम फाइलअघि प्रिभ्यू हेर्नुहुन्छ। दुई पटकसम्म साना परिवर्तन समावेश छ।',
  q6:'नेपाली कि अंग्रेजी?', a6:'दुवै हुन्छ। आवाज र क्याप्सन नेपाली वा अंग्रेजीमा बनाउन सक्छौं।',
  bookH:'तपाईंको व्यवसायबारे भन्नुहोस्', bookP:'१५ मिनेटको भिडियो कल। के बेच्नुहुन्छ र कसले किन्छ, हामीलाई भन्नुहोस्।', calBtn:'क्यालेन्डरमा समय रोज्नुहोस्',
  or:'वा ह्वाट्सएपमा समय पठाउनुहोस्', fName:'व्यवसायको नाम', fDay:'दिन', fTime:'समय, नेपाली', send:'ह्वाट्सएपमा पठाउनुहोस्',
  want:'मलाई पनि यस्तै चाहियो', base:'© २०२६ Traction Labs, काठमाडौं',
};
const UI = {
  needName:['Type your business name so we know who is writing.','व्यवसायको नाम लेख्नुहोस्, ताकि कसले लेखेको थाहा होस्।'], needSlot:['Pick a day and a time.','दिन र समय रोज्नुहोस्।'],
  sample:['Sample','नमुना'], watch:['Watch with sound','आवाजसहित हेर्नुहोस्'], close:['Close','बन्द गर्नुहोस्'], like:['I want an ad like','मलाई यस्तै विज्ञापन चाहियो:'],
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
const phone = matchMedia('(max-width:899px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches || !!navigator.connection?.saveData;
const icon = id => { const s = document.createElementNS('http://www.w3.org/2000/svg','svg'), u = document.createElementNS(s.namespaceURI,'use'); u.setAttribute('href','#i-'+id); s.setAttribute('aria-hidden','true'); s.append(u); return s; };
const loop = clip => { const v = el('video'); v.dataset.loop = clip; v.muted = v.loop = v.playsInline = true; v.preload = 'none'; v.poster = `clips/${clip}.jpg`; v.tabIndex = -1; v.setAttribute('aria-hidden','true'); return v; };
const onScreen = new Set();
// silent loops run only while you can see them, and stop behind the player
function sync() { $$('[data-loop]').forEach(v => { const li = v.closest('#list li'), go = !calm && !$('#player').open && onScreen.has(v) && (!li || phone.matches || li.classList.contains('on'));
  if (go) { if (!v.getAttribute('src')) v.src = `clips/${v.dataset.loop}.mp4`; v.play().catch(() => {}); } else v.pause(); }); }

ADS.forEach(a => { const li = el('li'), b = el('button'), shot = el('span','shot'), pill = el('span','pill'); b.type = 'button'; b.dataset.ad = a.id;
  a.ui = {tag:el('span','tag'), watch:el('span'), title:el('b'), who:el('small')}; pill.append(icon('play'), a.ui.watch); shot.append(loop(a.id), a.ui.tag, pill); b.append(shot, a.ui.title, a.ui.who); li.append(b); $('#work').append(li); });
MAKE.forEach((m, i) => { const li = el('li', i ? '' : 'on'), b = el('button'), shot = el('span','shot'); b.type = 'button'; b.dataset.ad = m.ad;
  m.ui = {name:el('b'), text:el('span','desc')}; shot.append(loop(m.clip)); b.append(m.ui.name, m.ui.text, shot); li.append(b); $('#list').append(li);
  const on = () => { $$('#list li').forEach(x => x.classList.toggle('on', x === li)); sync(); }; b.onpointerenter = b.onfocus = on; });
const watcher = new IntersectionObserver(es => { es.forEach(e => onScreen[e.isIntersecting ? 'add' : 'delete'](e.target)); sync(); }, {threshold:.25});
$$('[data-loop]').forEach(v => watcher.observe(v)); phone.addEventListener('change', sync);

// ---- player ----
const player = $('#player'), film = $('#film');
$$('[data-ad]').forEach(b => b.onclick = () => { const a = ADS.find(x => x.id === b.dataset.ad);
  $('#pTitle').textContent = a.title[L]; $('#pWho').textContent = `${a.who[L]}, ${L ? neNum(a.len) : a.len}`; $('#pWa').href = wa(`${L ? 'नमस्ते' : 'Namaste'} Traction Labs! ${UI.like[L]} "${a.title[L]}"`);
  film.poster = `work/${a.id}.jpg`; film.src = `work/${a.id}${phone.matches ? '-720' : ''}.mp4`; player.showModal(); document.documentElement.classList.add('locked'); sync(); film.play().catch(() => {}); });
$('#close').onclick = () => player.close();
player.onclick = e => { if (e.target === player) player.close(); };
player.onclose = () => { film.pause(); film.removeAttribute('src'); film.load(); document.documentElement.classList.remove('locked'); sync(); };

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
if (CAL_URL) $('#cal').href = CAL_URL; else $('#cal').hidden = true;

// the floating button steps aside while a bigger contact button is on screen
const near = new Set(), io = new IntersectionObserver(es => { es.forEach(e => near[e.isIntersecting ? 'add' : 'delete'](e.target)); $('.float').classList.toggle('away', near.size > 0); });
['.hero .actions', '#work', '#book', 'footer'].forEach(q => io.observe($(q)));

// ---- reviews: the whole section stays hidden until there is a real one ----
const local = ['localhost','127.0.0.1'].includes(location.hostname), shownReviews = REVIEWS.length ? REVIEWS : local ? SAMPLE_REVIEWS : [];
function drawReviews() { $('#reviews').hidden = !shownReviews.length; $('#notices').textContent = '';
  shownReviews.forEach(r => { const li = el('li'); li.append(el('blockquote','',r.text[L]), el('p','',r.who[L] + (REVIEWS.length ? '' : ` (${UI.sample[L]})`))); $('#notices').append(li); }); }

// ---- language ----
const HELLO = {hello:['I want a video ad.','मलाई भिडियो विज्ञापन चाहियो।'], ask:['I have a question.','मलाई एउटा कुरा सोध्नु थियो।']};
function setLang() {
  document.documentElement.lang = L ? 'ne' : 'en'; $('#lang').textContent = L ? 'English' : 'नेपाली'; $('#lang').lang = L ? 'en' : 'ne'; $('#close').setAttribute('aria-label', UI.close[L]);
  $$('[data-t]').forEach(e => e.textContent = (L ? NE : EN)[e.dataset.t]);
  $$('[data-wa]').forEach(a => { a.href = wa((L ? 'नमस्ते Traction Labs! ' : 'Namaste Traction Labs! ') + HELLO[a.dataset.wa][L]); a.target = '_blank'; a.rel = 'noopener'; });
  ADS.forEach(a => { a.ui.tag.textContent = a.tag[L]; a.ui.watch.textContent = UI.watch[L]; a.ui.title.textContent = a.title[L]; a.ui.who.textContent = a.who[L]; });
  MAKE.forEach(m => { m.ui.name.textContent = m.name[L]; m.ui.text.textContent = m.text[L]; });
  drawForm(); drawReviews();
}
$('#lang').onclick = () => { L = 1 - L; store.set('lang', L); setLang(); };

setLang();
