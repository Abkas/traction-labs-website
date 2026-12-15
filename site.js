// ---- things the team edits ----
const PHONE = '9779714806425';
const REVIEWS = [];            // real ones only: {text:['English','नेपाली'], who:['Name, Shop','नाम, पसल']}
const SAMPLE_REVIEWS = [       // layout samples: only ever shown on localhost, stamped "Sample"
  {text:['They understood my shop from three lines on WhatsApp. The ad sounds like us.','ह्वाट्सएपमा तीन लाइन लेखेकै भरमा मेरो पसल बुझ्नुभयो। विज्ञापन हाम्रै जस्तो लाग्छ।'],who:['Cafe owner','क्याफे सञ्चालक']},
  {text:['I saw the preview first, asked for two changes, then paid the rest. No surprises.','पहिले प्रिभ्यू हेरें, दुई ठाउँ मिलाउन भनें, अनि मात्र बाँकी तिरें।'],who:['Gym owner','जिम सञ्चालक']},
  {text:['Customers ask who made our video.','ग्राहकले भिडियो कसले बनाएको भनेर सोध्छन्।'],who:['Clothing shop owner','कपडा पसल सञ्चालक']},
];

// The ads: work/<id>.mp4 (1080p), work/<id>-720.mp4 (phones), clips/<id>.mp4 + .jpg (short silent loop and its still). Made-up shops must say "Demo".
const ADS = [
  {id:'farewell', title:['A two-day goodbye','दुई दिनको बिदाइ'], who:['Demo ad for a made-up car rental','काल्पनिक कार रेन्टलको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:39'},
  {id:'shirt', title:['That shirt again?','फेरि त्यही शर्ट?'], who:['Demo ad for a made-up clothing shop','काल्पनिक कपडा पसलको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:40'},
  {id:'yatra-visit', title:['Flying home to Nepal?','विदेशबाट घर आउँदै?'], who:['Made for Yatra Rental, Lalitpur','यात्रा रेन्टल, ललितपुरका लागि'], tag:['Client','ग्राहक'], len:'0:28'},
  {id:'yatra-ev', title:['Friends, Nagarkot, one car','साथीहरू, नगरकोट, एउटा गाडी'], who:['Made for Yatra Rental, Lalitpur','यात्रा रेन्टल, ललितपुरका लागि'], tag:['Client','ग्राहक'], len:'0:33'},
];
// Product showcase ads: work/<id>.mp4 + .jpg, all made-up shops, so all "Demo"
const PRODS = [
  {id:'perfume', title:['Himali, eau de parfum','हिमाली अत्तर'], who:['Demo product ad for a made-up perfume','काल्पनिक अत्तरको नमुना प्रडक्ट विज्ञापन'], tag:['Demo','नमुना'], len:'0:17'},
  {id:'chiya', title:['Saathi Chiya, masala tea','साथी चिया, मसला चिया'], who:['Demo product ad for a made-up tea brand','काल्पनिक चिया ब्रान्डको नमुना प्रडक्ट विज्ञापन'], tag:['Demo','नमुना'], len:'0:18'},
];
// Live motion graphics: motion/<slug>/live.html (runs in the page), out.mp4 (the same piece as video)
const MOTION = [
  {slug:'01-word-roll', name:['Word roll','शब्द घुम्ने'], text:['A café opening line that spins to land on “us”.','क्याफेको लाइन, घुमेर “हामी” मा अडिन्छ।']},
  {slug:'02-price-slam', name:['Price slam','मूल्य झट्का'], text:['Old price struck out, new price rolls in, sale sticker.','पुरानो मूल्य काटियो, नयाँ मूल्य घुमेर आउँछ।']},
  {slug:'03-chat-order', name:['Chat to order','च्याटबाट अर्डर'], text:['A customer chat that ends in a confirmed order.','ग्राहकको च्याट, अर्डर पक्का भएर सकिन्छ।']},
  {slug:'04-shutter-reveal', name:['Shutter reveal','सटर खुल्ने'], text:['A shop shutter rolls up on your opening day.','पसलको सटर खुल्छ, तपाईंको उद्घाटन।']},
  {slug:'05-card-flip', name:['Card flip','कार्ड पल्टिने'], text:['Product cards deal out and flip to show prices.','सामानका कार्ड पल्टिँदै मूल्य देखाउँछन्।']},
  {slug:'06-proof-sting', name:['Proof + logo sting','प्रमाण + लोगो'], text:['Star rating and a count-up, then your logo.','स्टार रेटिङ र गन्ती, अनि तपाईंको लोगो।']},
];

// Nepali text by data-t key; English lives in the HTML.
const NE = {
  skip:'सामग्रीमा जानुहोस्', navWork:'हाम्रो काम', navMake:'के बनाउँछौं', navPrice:'मूल्य', navFaq:'प्रश्नहरू', navBook:'निःशुल्क स्क्रिप्ट',
  h1:'बिक्री बढाउने भिडियो विज्ञापन, नेपाली व्यवसायका लागि',
  hi:'नमस्ते, म क्याट। तपाईंको व्यवसायबारे भन्नुहोस्, म विज्ञापनको स्क्रिप्ट लेखिदिन्छु। निःशुल्क।',
  askL:'तपाईं के बेच्नुहुन्छ?', askPh:'जस्तै: पाटनमा मम पसल', askBtn:'मेरो निःशुल्क स्क्रिप्ट', chatSub:'Traction Labs को विज्ञापन लेखक',
  sub:'हामी तपाईंको व्यवसाय बुझ्छौं, बेच्ने स्क्रिप्ट लेख्छौं र रिल्स, टिकटक र फेसबुकका लागि तयार विज्ञापन बनाउँछौं। क्यामेरा टिम चाहिँदैन, सुटिङ छैन।',
  say1:'अहिलेसम्म १०+ ग्राहक।', say2:'तपाईं ह्वाट्सएपमा केही लाइन पठाउनुहोस्। हामी त्यसलाई स्क्रिप्ट बनाउँछौं, अनि सुन्न, पढ्न र सेयर गर्न मिल्ने विज्ञापन।',
  caseBtn:'विज्ञापन हेर्नुहोस्', caseH:'यात्रा रेन्टल फेरि पनि आयो।',
  caseP:'ललितपुरको यो कार रेन्टलले अक्टोबरमा पहिलो विज्ञापन बनायो, त्यसपछि अरू दुइटा। यो विज्ञापन विदेशबाट घर आउने र गाडी चाहिने नेपालीका लागि हो।',
  caseMore:'उहाँहरूको नगरकोट विज्ञापन हेर्नुहोस्',
  makeH:'हामी के बनाउँछौं', k1:'कथा भएका विज्ञापन', k1p:'तपाईंको व्यवसायमा आएर टुंगिने सानो रमाइलो कथा। माथिका चारवटै कथा भएका विज्ञापन हुन्।',
  k2:'सामानका विज्ञापन', k2p:'एउटा सामान, यति राम्ररी देखाइएको कि मान्छेलाई छुन मन लागोस्।', k3:'मोसन ग्राफिक्स', k3p:'चल्ने मूल्य, च्याट, अफर र लोगो। कोडमा बनाइएको, त्यसैले हरेक अक्षर सफा।',
  motionH:'मोसन ग्राफिक्स, लाइभ', motionP:'यी यहीँ तपाईंको ब्राउजरमा चलिरहेका छन्। यस्तै चाल तपाईंको विज्ञापनमा राख्छौं।',
  factsH:'यतिमा ढुक्क हुनुहोस्', f1:'१०+', f1p:'ग्राहक अहिलेसम्म', f2:'३ दिन', f2p:'३० सेकेन्डको विज्ञापनलाई, काम सुरु भएपछि', f3:'२ पटक', f3p:'साना परिवर्तन समावेश', f4:'तपाईंको विज्ञापन', f4b:'मेरो निःशुल्क स्क्रिप्ट',
  howH:'तपाईंको म्यासेजदेखि तयार विज्ञापनसम्म',
  s1:'क्याटलाई भन्नुहोस्', s1p:'तीनवटा छोटा प्रश्नको उत्तर दिनुहोस्। क्याटले स्क्रिप्ट र स्टोरीबोर्ड निःशुल्क लेखिदिन्छ।',
  s2:'डेमो पाउनुहोस्', s2p:'आफ्नो ह्वाट्सएप नम्बर छोड्नुहोस्। हामी तपाईंको व्यवसाय हेर्छौं र काम सुरु हुनुअघि नै एउटै मूल्य मिलाउँछौं।',
  s3:'हामी बनाउँछौं', s3p:'दृश्य, आवाज, क्याप्सन र संगीत। तपाईंको पसल खुलै रहन्छ।',
  s4:'स्वीकृत गर्नुहोस्', s4p:'पहिले प्रिभ्यू हेरेर परिवर्तन भन्नुहोस्। त्यसपछि अन्तिम फाइल पाउनुहुन्छ।',
  priceH:'सजिलो मूल्य। स्क्रिप्ट सधैं समावेश।', from:'देखि', p1:'एउटा विज्ञापन', p1a:'रु. २,०००', p1p:'४० सेकेन्डसम्मको एउटा विज्ञापन: स्क्रिप्ट, दृश्य, आवाज, क्याप्सन र संगीत। दुई पटक परिवर्तन।', p1b:'पहिले निःशुल्क स्क्रिप्ट',
  p2:'लन्च प्याक', p2a:'३ विज्ञापन', p2p:'एउटै आइडियाबाट तीनवटा विज्ञापन, एक महिनाभर पोस्ट गर्न। एउटा-एउटा किन्नुभन्दा प्रति विज्ञापन सस्तो।', p2b:'निःशुल्क स्क्रिप्टबाट सुरु गर्नुहोस्',
  p3:'मासिक', p3a:'छिट्टै आउँदै', p3p:'हरेक महिना तपाईंको पेजका लागि नयाँ विज्ञापन। अहिले नै प्रि-बुक गर्नुभयो भने पहिलो पालो तपाईंको।', p3b:'प्रि-बुक गर्नुहोस्',
  revH:'हाम्रा ग्राहक के भन्नुहुन्छ', faqH:'धेरैले सोध्ने प्रश्न', faqBtn:'अरू केही सोध्नुहोस्',
  q1:'विज्ञापनको कति पर्छ?', a1:'एउटा विज्ञापन रु. २,००० देखि, स्क्रिप्टसहित। धेरै दृश्य भएका लामा विज्ञापनको बढी पर्छ। काम सुरु हुनुअघि नै एउटै पक्का मूल्य पाउनुहुन्छ।',
  q7:'क्याटको स्क्रिप्ट साँच्चै निःशुल्क हो?', a7:'हो। क्याटले तपाईंका उत्तरबाट लेख्छ, स्क्रिप्ट तपाईंकै हो। हामीले बनाइदिऊँ भन्नुभयो भने ह्वाट्सएपमा छोटो डेमो र मूल्य पठाउँछौं।',
  q2:'कति समय लाग्छ?', a2:'काम सुरु भएपछि ३० सेकेन्डको विज्ञापनलाई ३ दिन लाग्छ। लामो विज्ञापनलाई बढी समय लाग्छ, कति लाग्छ पहिल्यै भन्छौं।',
  q3:'मेरो भिडियो खिच्नुपर्छ?', a3:'पर्दैन। कोही क्यामेरा लिएर आउँदैन। पसल, सामान र लोगोको फोटो दिनुभयो भने विज्ञापन तपाईंकै जस्तो देखिन्छ।',
  q4:'एआई प्रयोग गर्नुहुन्छ?', a4:'गर्छौं, दृश्यहरू एआईले बनाउँछौं। स्क्रिप्ट आफैं लेख्छौं, अनि आवाज, क्याप्सन र संगीत आफैं एडिट गर्छौं।',
  q5:'केही मन परेन भने?', a5:'अन्तिम फाइलअघि प्रिभ्यू हेर्नुहुन्छ। दुई पटकसम्म साना परिवर्तन समावेश छ।',
  q6:'नेपाली कि अंग्रेजी?', a6:'दुवै हुन्छ। आवाज र क्याप्सन नेपाली वा अंग्रेजीमा बनाउन सक्छौं।',
  want:'मलाई पनि यस्तै चाहियो', base:'© २०२६ Traction Labs, काठमाडौं',
};
const UI = {
  floatL:['Talk to Kat','क्याटसँग कुरा गर्नुहोस्'], sample:['Sample','नमुना'], watch:['Watch with sound','आवाजसहित हेर्नुहोस्'], close:['Close','बन्द गर्नुहोस्'], like:['I want an ad like','मलाई यस्तै विज्ञापन चाहियो:'], mp4:['Watch it as a video','भिडियोमा हेर्नुहोस्'],
};

// ---- helpers ----
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const EN = {}; $$('[data-t]').forEach(e => EN[e.dataset.t] = e.textContent);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
let L = (store.get('lang') ?? (navigator.language.startsWith('ne') ? '1' : '0')) === '1' ? 1 : 0;
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

// ---- ads ----
const phone = matchMedia('(max-width:899px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches || !!navigator.connection?.saveData;
const icon = id => { const s = document.createElementNS('http://www.w3.org/2000/svg','svg'), u = document.createElementNS(s.namespaceURI,'use'); u.setAttribute('href','#i-'+id); s.setAttribute('aria-hidden','true'); s.append(u); return s; };
const loop = clip => { const v = el('video'); v.dataset.loop = clip; v.muted = v.loop = v.playsInline = true; v.preload = 'none'; v.poster = `clips/${clip}.jpg`; v.tabIndex = -1; v.setAttribute('aria-hidden','true'); return v; };
const onScreen = new Set();
// silent loops run only while you can see them, and stop behind the player
function sync() { $$('[data-loop]').forEach(v => { const go = !calm && !$('#player').open && onScreen.has(v);
  if (go) { if (!v.getAttribute('src')) v.src = `clips/${v.dataset.loop}.mp4`; v.play().catch(() => {}); } else v.pause(); }); }

ADS.forEach(a => { const li = el('li'), b = el('button'), shot = el('span','shot'), pill = el('span','pill'); b.type = 'button'; b.dataset.ad = a.id;
  a.ui = {tag:el('span','tag'), watch:el('span'), title:el('b'), who:el('small')}; pill.append(icon('play'), a.ui.watch); shot.append(loop(a.id), a.ui.tag, pill); b.append(shot, a.ui.title, a.ui.who); li.append(b); $('#work').append(li); });
const watcher = new IntersectionObserver(es => { es.forEach(e => onScreen[e.isIntersecting ? 'add' : 'delete'](e.target)); sync(); }, {threshold:.25});
// product demos and live motion pieces
PRODS.forEach(a => { ADS.push(a); const li = el('li'), b = el('button'), shot = el('span','shot'), pill = el('span','pill'); b.type = 'button'; b.dataset.ad = a.id;
  a.ui = {tag:el('span','tag'), watch:el('span'), title:el('b'), who:el('small')}; pill.append(icon('play'), a.ui.watch); shot.append(loop(a.id), a.ui.tag, pill); b.append(shot, a.ui.title, a.ui.who); li.append(b); $('#prods').append(li); });
$('#prods').hidden = !PRODS.length;
MOTION.forEach(m => { const li = el('li'), f = el('iframe'), a = el('a','text'); f.loading = 'lazy'; f.title = m.name[0]; f.tabIndex = -1; f.dataset.src = `motion/${m.slug}/live.html`;
  m.ui = {name:el('b'), text:el('small'), link:a}; a.href = `motion/${m.slug}/out.mp4`; a.target = '_blank'; a.rel = 'noopener';
  li.append(el('span','frame'), m.ui.name, m.ui.text, a); li.firstChild.append(f); $('#motion').append(li); });
$('#motion').hidden = !MOTION.length;
// motion pages load (and loop) only near the screen, and unload when far, so phones stay cool
const near2 = new IntersectionObserver(es => es.forEach(e => { const f = e.target.querySelector('iframe'); if (e.isIntersecting) { if (!f.src) f.src = f.dataset.src; } else if (f.src) f.removeAttribute('src'); }), {rootMargin:'200px'});
$$('#motion li').forEach(li => near2.observe(li));
$$('[data-loop]').forEach(v => watcher.observe(v)); phone.addEventListener('change', sync);

// ---- player ----
const player = $('#player'), film = $('#film');
$$('[data-ad]').forEach(b => b.onclick = () => { const a = ADS.find(x => x.id === b.dataset.ad);
  $('#pTitle').textContent = a.title[L]; $('#pWho').textContent = `${a.who[L]}, ${L ? neNum(a.len) : a.len}`; $('#pWa').dataset.like = a.id;
  film.poster = `work/${a.id}.jpg`; film.src = `work/${a.id}${phone.matches ? '-720' : ''}.mp4`; player.showModal(); document.documentElement.classList.add('locked'); sync(); film.play().catch(() => {}); });
$('#close').onclick = () => player.close();
player.onclick = e => { if (e.target === player) player.close(); };
player.onclose = () => { film.pause(); film.removeAttribute('src'); film.load(); document.documentElement.classList.remove('locked'); sync(); };

const neNum = n => String(n).replace(/\d/g, c => '०१२३४५६७८९'[c]);

// the floating button steps aside while a bigger contact button is on screen
const near = new Set(), io = new IntersectionObserver(es => { es.forEach(e => near[e.isIntersecting ? 'add' : 'delete'](e.target)); $('.float').classList.toggle('away', near.size > 0); });
['#ask', 'footer'].forEach(q => io.observe($(q)));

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
  MOTION.forEach(m => { m.ui.name.textContent = m.name[L]; m.ui.text.textContent = m.text[L]; m.ui.link.textContent = UI.mp4[L]; });
  $$('[data-ph]').forEach(e => { e.dataset.en ??= e.placeholder; e.placeholder = L ? NE[e.dataset.ph] : e.dataset.en; }); $('.float').setAttribute('aria-label', UI.floatL[L]);
  drawReviews(); document.dispatchEvent(new Event('lang'));
}
$('#lang').onclick = () => { L = 1 - L; store.set('lang', L); setLang(); };

setLang();
