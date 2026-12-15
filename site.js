// ---- things the team edits ----
const PHONE = '9779714806425';

// The ads: work/<id>.mp4 (1080p), work/<id>-720.mp4 (phones), clips/<id>.mp4 + .jpg (short silent loop and its still).
// kind: story | product. Made-up shops must say "Demo".
const ADS = [
  {id:'farewell', kind:'story', title:['A two-day goodbye','दुई दिनको बिदाइ'], who:['Demo ad for a made-up car rental','काल्पनिक कार रेन्टलको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:39'},
  {id:'shirt', kind:'story', title:['That shirt again?','फेरि त्यही शर्ट?'], who:['Demo ad for a made-up clothing shop','काल्पनिक कपडा पसलको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:40'},
  {id:'yatra-visit', kind:'story', title:['Flying home to Nepal?','विदेशबाट घर आउँदै?'], who:['Made for Yatra Rental, Lalitpur','यात्रा रेन्टल, ललितपुरका लागि'], tag:['Client','ग्राहक'], len:'0:28'},
  {id:'yatra-ev', kind:'story', title:['Friends, Nagarkot, one car','साथीहरू, नगरकोट, एउटा गाडी'], who:['Made for Yatra Rental, Lalitpur','यात्रा रेन्टल, ललितपुरका लागि'], tag:['Client','ग्राहक'], len:'0:33'},
  {id:'chiya', kind:'product', title:['Saathi Chiya, masala tea','साथी चिया, मसला चिया'], who:['Demo product ad for a made-up tea brand','काल्पनिक चिया ब्रान्डको नमुना प्रडक्ट विज्ञापन'], tag:['Demo','नमुना'], len:'0:18'},
];
// Live motion graphics: motion/<slug>/live.html (runs in the page), out.mp4 (the same piece as video)
const MOTION = [
  {slug:'01-word-roll', name:['Word roll','शब्द घुम्ने']},
  {slug:'02-price-slam', name:['Price slam','मूल्य झट्का']},
  {slug:'03-chat-order', name:['Chat to order','च्याटबाट अर्डर']},
  {slug:'04-shutter-reveal', name:['Shutter reveal','सटर खुल्ने']},
  {slug:'05-card-flip', name:['Card flip','कार्ड पल्टिने']},
  {slug:'06-proof-sting', name:['Proof + logo sting','प्रमाण + लोगो']},
];

// Nepali text by data-t key; English lives in the HTML.
const NE = {
  skip:'च्याटमा जानुहोस्', h1:'बिक्री बढाउने विज्ञापन, तपाईंका लागि लेखेर र बनाएर।',
  sub:'नमस्ते, म क्याट। जे पनि सोध्नुहोस्: हाम्रा विज्ञापन हेर्नुहोस्, मूल्य बुझ्नुहोस्, वा आफ्नो व्यवसायको निःशुल्क स्क्रिप्ट लिनुहोस्।',
  nHow:'कसरी काम गर्छ', nWork:'हाम्रा विज्ञापन', nPrices:'मूल्य', nAbout:'हाम्रोबारे', nContact:'सम्पर्क', nPrivacy:'गोपनीयता', nTerms:'सर्तहरू',
  howE:'कसरी काम गर्छ', howH:'एउटा म्यासेजदेखि तयार विज्ञापनसम्म।',
  s1:'क्याटलाई भेट्नुहोस्। उसले विज्ञापन लेख्छ।', s1p:'हाम्रा विज्ञापन, मूल्य वा काम कसरी हुन्छ, जे पनि सोध्नुहोस्।',
  s2:'के बेच्नुहुन्छ भन्नुहोस्।', s2p:'तीन छोटा प्रश्न: को किन्छ, तपाईं किन, अनि के गर्ने।',
  s3:'निःशुल्क स्क्रिप्ट लिनुहोस्।', s3p:'पूरा विज्ञापन स्क्रिप्ट र ३ फ्रेमको स्टोरीबोर्ड। तपाईंकै हो।',
  s4:'हामी साँच्चैको विज्ञापन बनाउँछौं।', s4p:'एआई दृश्य, आवाज, क्याप्सन र संगीत। खिच्नु पर्दैन, सुटिङ दिन पर्दैन।',
  s5:'पहिले प्रिभ्यू, अनि अन्तिम फाइल।', s5p:'अन्तिम हुनुअघि प्रिभ्यू हेरेर परिवर्तन माग्न सक्नुहुन्छ।',
  workE:'हाम्रा विज्ञापन', workH:'साँच्चैका विज्ञापन, टेम्प्लेट होइन।', workP:'हरेक विज्ञापन एउटै व्यवसायका लागि लेखिएको स्क्रिप्टबाट सुरु हुन्छ। आवाजसहित हेर्न जुनसुकै थिच्नुहोस्।',
  b1:'फिल्मजस्तै लाग्ने कथा विज्ञापन।', b1p:'सानो, साँचो पल, एआईले बनाएको, छोटो फिल्मजस्तै काटिएको।',
  b2:'साँच्चैका ग्राहकका लागि।', b2p:'यात्रा रेन्टल, ललितपुर।',
  b3:'सामान, नजिकबाट।', b3p:'सामान आफैं, किन्न मन लाग्ने गरी।',
  b4:'कोडमा बनेका मोसन ग्राफिक्स।', b4p:'चल्ने मूल्य, अफर र लोगो। यो यहीँ लाइभ चलिरहेको छ।',
  b5:'हरेक विज्ञापनसँग स्क्रिप्ट।', b5p:'बनाउनुअघि विज्ञापनले के भन्छ, हामी लेख्छौं।',
  b5a:'नजिकबाट: ममको प्लेटबाट उठ्दो बाफ।', b5b:'"२००९ देखि उही स्वाद।"', b5c:'पसलको साइनबोर्ड, बाहिर पर्खिरहेका मान्छे।',
  inclH:'विज्ञापनलाई चाहिने सबै, हामी गर्छौं।',
  i1:'स्क्रिप्ट, तपाईंका लागि लेखिएको', i1p:'तपाईंको व्यवसाय बुझेर विज्ञापनले के भन्ने, हामी लेख्छौं।',
  i2:'खिच्नु पर्दैन', i2p:'कोही क्यामेरा लिएर आउँदैन। पसल र सामानको फोटोले मद्दत गर्छ।',
  i3:'नेपाली वा अंग्रेजी', i3p:'ग्राहकले बोल्ने भाषामा आवाज र क्याप्सन।',
  i4:'फोनका लागि बनेको', i4p:'रिल्स, टिकटक र फेसबुकका लागि ठाडो ९:१६।',
  i5:'३० सेकेन्डको विज्ञापन ३ दिनमा', i5p:'काम सुरु भएदेखि गनिन्छ। लामो विज्ञापनलाई बढी समय, पहिल्यै भन्छौं।',
  i6:'दुई पटक परिवर्तन', i6p:'अन्तिम फाइलअघि प्रिभ्यू हेर्नुहुन्छ।',
  priceE:'मूल्य', priceH:'सजिलो मूल्य। स्क्रिप्ट सधैं समावेश।',
  p1:'एउटा विज्ञापन', p1a:'रु. २,००० देखि', p1p:'४० सेकेन्डसम्मको एउटा विज्ञापन: स्क्रिप्ट, दृश्य, आवाज, क्याप्सन र संगीत। दुई पटक परिवर्तन।', p1b:'निःशुल्क स्क्रिप्टबाट सुरु',
  p2:'लन्च प्याक', p2a:'३ विज्ञापन', p2p:'एउटै आइडियाबाट तीनवटा विज्ञापन। मूल्यका लागि टिमलाई सोध्नुहोस्।', p2b:'टिमलाई सोध्नुहोस्',
  p3:'मासिक', p3a:'छिट्टै आउँदै', p3p:'हरेक महिना नयाँ विज्ञापन। पहिलो पालोका लागि अहिले नै प्रि-बुक।', p3b:'प्रि-बुक गर्नुहोस्',
  priceF:'सुरुमा ५०%, बाँकी अन्तिम फाइलअघि। मूल्य नेपाली रुपैयाँमा।',
  faqH:'प्रश्नहरू',
  q1:'मलाई खिच्नुपर्छ?', a1:'पर्दैन। कोही क्यामेरा लिएर आउँदैन। पसल, सामान र लोगोको फोटो दिनुभयो भने विज्ञापन तपाईंकै जस्तो देखिन्छ।',
  q2:'एआई प्रयोग गर्नुहुन्छ?', a2:'गर्छौं, दृश्यहरू एआईले बनाउँछौं। स्क्रिप्ट आफैं लेख्छौं, अनि आवाज, क्याप्सन र संगीत आफैं एडिट गर्छौं।',
  q3:'कति दिन लाग्छ?', a3:'काम सुरु भएपछि ३० सेकेन्डको विज्ञापनलाई ३ दिन लाग्छ। लामो विज्ञापनलाई बढी समय लाग्छ, कति लाग्छ पहिल्यै भन्छौं।',
  q4:'स्क्रिप्ट साँच्चै निःशुल्क हो?', a4:'हो। क्याटले लेख्छ र त्यो तपाईंकै हो, विज्ञापन अर्डर नगरे पनि।',
  q5:'परिवर्तन माग्न मिल्छ?', a5:'अन्तिम फाइलअघि प्रिभ्यू हेर्नुहुन्छ। दुई पटकसम्म साना परिवर्तन समावेश छ।',
  q6:'तयार विज्ञापन कसको हुन्छ?', a6:'पैसा तिरेपछि तपाईंकै। जुनसुकै पेज वा एकाउन्टमा चलाउनुहोस्।',
  endH:'तपाईंको विज्ञापन एउटा म्यासेजबाट सुरु हुन्छ।', endP:'के बेच्नुहुन्छ, क्याटलाई भन्नुहोस्। स्क्रिप्ट निःशुल्क।', endB:'मेरो निःशुल्क स्क्रिप्ट',
  fAbout:'नेपाली व्यवसायका लागि छोटा भिडियो विज्ञापन। काठमाडौं, नेपाल।', f1:'विज्ञापन', f2:'कम्पनी', f3:'कानुनी', base2:'© २०२६ Traction Labs, काठमाडौं',
  askL:'क्याटलाई सोध्नुहोस्', send:'पठाउनुहोस्', want:'मलाई पनि यस्तै चाहियो', base:'© २०२६ Traction Labs, काठमाडौं', newChat:'नयाँ कुरा',
};
const UI = { close:['Close','बन्द गर्नुहोस्'] };

// ---- helpers ----
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const EN = {}; $$('[data-t]').forEach(e => EN[e.dataset.t] = e.textContent);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
let L = (store.get('lang') ?? (navigator.language.startsWith('ne') ? '1' : '0')) === '1' ? 1 : 0;
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const neNum = n => String(n).replace(/\d/g, c => '०१२३४५६७८९'[c]);
const phone = matchMedia('(max-width:899px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches || !!navigator.connection?.saveData;
const icon = id => { const s = document.createElementNS('http://www.w3.org/2000/svg','svg'), u = document.createElementNS(s.namespaceURI,'use'); u.setAttribute('href','#i-'+id); s.setAttribute('aria-hidden','true'); s.append(u); return s; };
const root = document.documentElement;

// ---- Kat's body: ?kat=2 soft, ?kat=3 3D, else flat. Calls made before it loads are dropped (he starts idle). ----
const KAT = {mood(){}, look(){}, scene(){}};
{ const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  load('kat/vendor/bot.js?v=7ef5cff4').then(() => load('kat/kat-bot.js?v=a77de9f7')).then(() => { Object.assign(KAT, window.makeKat($('#kat'))); document.dispatchEvent(new Event('kat')); }).catch(() => {}); }
// his eyes follow the pointer
let raf = 0;
addEventListener('pointermove', e => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const r = $('#kat').getBoundingClientRect();
  const k = v => Math.max(-1, Math.min(1, v / 400)); KAT.look(k(e.clientX - r.left - r.width/2), k(e.clientY - r.top - r.height/2)); }); }, {passive:true});

// ---- silent loops: play only while on screen and while the player is shut ----
const loop = clip => { const v = el('video'); v.dataset.loop = clip; v.muted = v.loop = v.playsInline = true; v.preload = 'none'; v.poster = `clips/${clip}.jpg`; v.tabIndex = -1; v.setAttribute('aria-hidden','true'); return v; };
const onScreen = new Set();
function sync() { $$('[data-loop]').forEach(v => { const go = !calm && !$('#player').open && onScreen.has(v) && v.isConnected;
  if (go) { if (!v.getAttribute('src')) v.src = `clips/${v.dataset.loop}.mp4`; v.play().catch(() => {}); } else v.pause(); }); }
const watcher = new IntersectionObserver(es => { es.forEach(e => onScreen[e.isIntersecting ? 'add' : 'delete'](e.target)); sync(); }, {threshold:.25});

// one ad card for chat answers
function adCard(a) { const b = el('button','ad'), shot = el('span','shot'), pill = el('span','pill'); b.type = 'button';
  pill.append(icon('play')); shot.append(loop(a.id), el('span','tag', a.tag[L]), pill); b.append(shot, el('b','', a.title[L]), el('small','', `${a.who[L]} · ${L ? neNum(a.len) : a.len}`));
  b.onclick = () => play(a.id); watcher.observe(shot.firstChild); return b; }
// motion pieces load only near the screen and unload when far, so phones stay cool
const near = new IntersectionObserver(es => es.forEach(e => { const f = e.target; if (e.isIntersecting) { if (!f.src) f.src = f.dataset.src; } else if (f.src) f.removeAttribute('src'); }), {rootMargin:'150px'});
function motionCard(m) { const li = el('div','mo'), fr = el('span','frame'), f = el('iframe'), a = el('a','', m.name[L]);
  f.loading = 'lazy'; f.title = m.name[0]; f.tabIndex = -1; f.dataset.src = `motion/${m.slug}/live.html`; near.observe(f);
  a.href = `motion/${m.slug}/out.mp4`; a.target = '_blank'; a.rel = 'noopener'; fr.append(f); li.append(fr, a); return li; }

// ---- floating ads around Kat (decor, but tap to watch) ----
ADS.forEach((a, i) => { const b = el('button','fl'), v = loop(a.id); b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-hidden','true'); b.style.setProperty('--i', i);
  b.append(v); b.onclick = () => play(a.id); $('#floats').append(b); watcher.observe(v); });

// ---- player ----
const player = $('#player'), film = $('#film');
function play(id) { const a = ADS.find(x => x.id === id); if (!a) return;
  $('#pTitle').textContent = a.title[L]; $('#pWho').textContent = `${a.who[L]}, ${L ? neNum(a.len) : a.len}`; $('#pWa').dataset.like = a.id;
  film.poster = `work/${a.id}.jpg`; film.src = `work/${a.id}${phone.matches ? '-720' : ''}.mp4`; player.showModal(); root.classList.add('locked'); sync(); film.play().catch(() => {}); }
$('#close').onclick = () => player.close();
player.onclick = e => { if (e.target === player) player.close(); };
player.onclose = () => { film.pause(); film.removeAttribute('src'); film.load(); root.classList.remove('locked'); sync(); };
phone.addEventListener('change', sync);

// ---- shutter intro: first visit only (index.html adds .intro), tap skips, Kat waves when it lifts ----
const shutter = $('#shutter');
if (root.classList.contains('intro')) { shutter.addEventListener('animationend', () => { root.classList.remove('intro'); store.set('tl_intro', '1'); KAT.mood('wave'); }, {once:true}); shutter.onclick = () => shutter.classList.add('fast'); }
else document.addEventListener('kat', () => KAT.mood('wave'), {once:true});

// ---- language ----
function setLang() {
  root.lang = L ? 'ne' : 'en'; $('#lang').textContent = L ? 'English' : 'नेपाली'; $('#lang').lang = L ? 'en' : 'ne'; $('#close').setAttribute('aria-label', UI.close[L]);
  $$('[data-t]').forEach(e => e.textContent = (L ? NE : EN)[e.dataset.t]);
  $('#wa').href = wa(L ? 'नमस्ते Traction Labs! मलाई भिडियो विज्ञापन चाहियो।' : 'Namaste Traction Labs! I want a video ad.');
  document.dispatchEvent(new Event('lang'));
}
$('#lang').onclick = () => { L = 1 - L; store.set('lang', L); setLang(); };

// ---- below the chat: how it works (tabs walk on by themselves), the ads bento ----
// each step: what Kat does in the demo card, and the bubbles [who, en, ne]
const HOW = [
  {mood:'wave', say:[['k',"Hi, I'm Kat.",'नमस्ते, म क्याट।'],['k','I write video ads for Nepali businesses. What would you like to see?','म नेपाली व्यवसायका लागि भिडियो विज्ञापन लेख्छु। के हेर्न चाहनुहुन्छ?']]},
  {mood:'thinking', say:[['u','Momo shop in Patan','पाटनमा मम पसल'],['k','Nice. Who buys from you most?','राम्रो। तपाईंकहाँ सबैभन्दा धेरै को किन्न आउँछन्?']]},
  {mood:'happy', scene:'think', say:[['k',"Here's your script and storyboard. It's yours, free.",'यो रह्यो तपाईंको स्क्रिप्ट र स्टोरीबोर्ड। निःशुल्क, तपाईंकै हो।'],['s','0:00  Steam rising from a plate of momos','०:००  ममको प्लेटबाट उठ्दो बाफ']]},
  {mood:'locked', scene:'film', say:[['k','On it. A 30-second ad takes 3 days once work starts.','काममा लागेँ। काम सुरु भएपछि ३० सेकेन्डको विज्ञापनलाई ३ दिन।']]},
  {mood:'love', say:[['k','Your preview is ready. Want any changes?','तपाईंको प्रिभ्यू तयार छ। केही परिवर्तन चाहियो?'],['u','Perfect, send the final!','एकदम राम्रो, अन्तिम पठाउनुहोस्!']]},
];
{ const tabs = $$('.steps [role=tab]'), box = $('#bubbles'); let howKat = null, cur = 0;
  const show = i => { cur = i; tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
    box.textContent = ''; HOW[i].say.forEach(([w, en, ne], k) => { const b = el('p', 'bub ' + w, L ? ne : en); b.style.animationDelay = k * .5 + 's'; box.append(b); });
    if (howKat) { howKat.mood('idle'); howKat.scene(HOW[i].scene || '', 60000); howKat.mood(HOW[i].mood); } };
  tabs.forEach((t, i) => { t.onclick = () => show(i);
    t.onkeydown = e => { const d = {ArrowDown:1, ArrowRight:1, ArrowUp:-1, ArrowLeft:-1}[e.key]; if (d) { e.preventDefault(); const n = (i + d + tabs.length) % tabs.length; show(n); tabs[n].focus(); } };
    t.querySelector('i').addEventListener('animationend', () => show((i + 1) % tabs.length)); }); // the bar under the open step fills, then the next one opens
  document.addEventListener('kat', () => { howKat = window.makeKat($('#howKat')); show(cur); }, {once:true});
  document.addEventListener('lang', () => show(cur));
  show(0); }
$$('[data-ads]').forEach(box => box.dataset.ads.split(' ').forEach(id => { const a = ADS.find(x => x.id === id); if (a) box.append(adCard(a)); }));
$$('[data-motion]').forEach(box => box.append(motionCard(MOTION.find(m => m.slug === box.dataset.motion))));
// buttons below that hand over to Kat: back up to the chat, he takes it from there
$$('[data-kat]').forEach(b => b.onclick = () => { scrollTo({top:0, behavior: calm ? 'auto' : 'smooth'}); window.katAsk?.(b.dataset.kat); });

// "handled" list: one item open at a time, moves on every 4.5 s; tap or hover picks one
{ const L = [...document.querySelectorAll('.incl-list li')], G = [...document.querySelectorAll('.incl-grid i')];
  let n = 0, t; const pick = k => { n = k; L.forEach((li, i) => li.classList.toggle('on', i === k)); G.forEach((g, i) => g.classList.toggle('on', i === k));
    clearTimeout(t); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) t = setTimeout(() => pick((n + 1) % L.length), 4500); };
  L.forEach((li, i) => { li.addEventListener('click', () => pick(i)); li.addEventListener('mouseenter', () => pick(i)); });
  if (L.length) pick(0); }
