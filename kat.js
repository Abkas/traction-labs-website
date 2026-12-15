// Kat: the clapperboard who writes a free ad script, then asks for WhatsApp + business name (the lead).
// Uses $, $$, el, L, store, ADS from site.js. Brain: /api/script (Claude) when the worker has a key, else the formulas below.
(() => {
const T = {
  hello:["Namaste! I'm Kat. Tell me about your business: what do you sell, and where?","नमस्ते! म क्याट। तपाईंको व्यवसायबारे भन्नुहोस्: के बेच्नुहुन्छ, कहाँ?"],
  like:a => [`Good pick: "${a.title[0]}". Tell me about your business and I'll write you one like it. What do you sell, and where?`,`राम्रो रोजाइ: "${a.title[1]}"। तपाईंको व्यवसायबारे भन्नुहोस्, म यस्तै एउटा लेखिदिन्छु। के बेच्नुहुन्छ, कहाँ?`],
  monthly:["Monthly plans open soon. Leave your business name and WhatsApp and you get the first slots.","मासिक प्लान छिट्टै खुल्दैछ। व्यवसायको नाम र ह्वाट्सएप नम्बर छोड्नुहोस्, पहिलो पालो तपाईंको।"],
  who:["Nice. Who buys from you most?","राम्रो। तपाईंकहाँ सबैभन्दा धेरै को किन्न आउँछन्?"],
  edge:["Why should they pick you and not the shop next door?","छेउको पसल छाडेर तपाईंकहाँ किन आउने?"],
  act:["Last one: after the ad, what should people do?","अन्तिम प्रश्न: विज्ञापन हेरेपछि मान्छेले के गरून्?"],
  busy:["Writing your script…","तपाईंको स्क्रिप्ट लेख्दैछु…"],
  done:["Here's your script and storyboard. It's yours, free.","यो रह्यो तपाईंको स्क्रिप्ट र स्टोरीबोर्ड। निःशुल्क, तपाईंकै हो।"],
  ask:["Want to see it as a real video? Leave your business name and WhatsApp. The team looks at your business and sends you a demo and a price.","यसलाई साँच्चैको भिडियोमा हेर्न चाहनुहुन्छ? व्यवसायको नाम र ह्वाट्सएप छोड्नुहोस्। टिमले तपाईंको व्यवसाय हेरेर डेमो र मूल्य पठाउँछ।"],
  thanks:["Got it! We'll message you on WhatsApp within a day.","पाएँ! एक दिनभित्र ह्वाट्सएपमा म्यासेज गर्छौं।"],
  oops:["I couldn't send that. Check your connection, or message us on WhatsApp.","पठाउन सकिनँ। इन्टरनेट जाँच्नुहोस्, वा ह्वाट्सएपमा म्यासेज गर्नुहोस्।"],
  badPhone:["That number looks short. Type your WhatsApp number, like 98XXXXXXXX.","नम्बर छोटो देखियो। ह्वाट्सएप नम्बर लेख्नुहोस्, जस्तै ९८XXXXXXXX।"],
  needName:["Type your business name.","व्यवसायको नाम लेख्नुहोस्।"],
  name:["Business name","व्यवसायको नाम"], phone:["WhatsApp number","ह्वाट्सएप नम्बर"], send:["Send me the demo","मलाई डेमो पठाउनुहोस्"], prebook:["Pre-book","प्रि-बुक गर्नुहोस्"],
  type:["Type here…","यहाँ लेख्नुहोस्…"], go:["Send","पठाउनुहोस्"], another:["Another idea","अर्को आइडिया"], copy:["Copy script","स्क्रिप्ट कपी"], copied:["Copied","कपी भयो"],
  prices:["See prices","मूल्य हेर्नुहोस्"], restart:["New script","नयाँ स्क्रिप्ट"], wa:["WhatsApp us","ह्वाट्सएप गर्नुहोस्"],
  frames:["Storyboard","स्टोरीबोर्ड"], idea:["Idea","आइडिया"], close:["Close","बन्द गर्नुहोस्"],
  seeds:[["I sell a product","म सामान बेच्छु"],["I run a shop or café","मेरो पसल वा क्याफे छ"],["I offer a service","म सेवा दिन्छु"],["Surprise me","आफैं रोज्नुहोस्"]],
  seedPh:[["e.g. Handmade pashmina shawls","जस्तै: हातले बनाएको पस्मिना"],["e.g. Momo shop in Patan","जस्तै: पाटनमा मम पसल"],["e.g. Bike repair in Baneshwor","जस्तै: बानेश्वरमा बाइक मर्मत"]],
  samples:[["Momo shop in Patan","पाटनमा मम पसल"],["Gym in Baneshwor","बानेश्वरमा जिम"],["Thrift clothing store","पुराना लुगाको पसल"],["Bakery in Bhaktapur","भक्तपुरमा बेकरी"],["Car rental in Lalitpur","ललितपुरमा कार रेन्टल"],["Tea shop near Ratna Park","रत्नपार्क नजिक चिया पसल"]],
};
// answer chips: [key, en, ne]; the key picks the line the formulas use
const WHO = [['young','Students and young people','विद्यार्थी र युवा'],['family','Families','परिवार'],['office','Office workers','अफिस जाने मान्छे'],['tourist','Tourists and visitors','पर्यटक र पाहुना'],['all','Everyone nearby','वरपरका सबै']];
const EDGE = [['cheap','Cheaper','सस्तो'],['fast','Faster','छिटो'],['good','Better quality','राम्रो गुणस्तर'],['near','Closest','सबैभन्दा नजिक'],['only','Only one like it','यस्तो अरू छैन']];
const ACT = [['visit','Visit us','पसलमा आउन'],['msg','Message us','म्यासेज गर्न'],['call','Call us','फोन गर्न'],['order','Order online','अनलाइन अर्डर गर्न']];
const PERSON = {young:['a college student','कलेज पढ्ने भाइ'],family:['a busy mother','व्यस्त आमा'],office:['an office worker','अफिस जाने दाइ'],tourist:['a tourist','एक पर्यटक'],all:['a regular customer','एक जना ग्राहक']};
const EDGE_LINE = {cheap:['Same thing, less money.','उस्तै कुरा, कम पैसामा।'],fast:['Ready before your tea gets cold.','चिया सेलाउनुअघि नै तयार।'],good:['One try and you can tell.','एक पटकमै फरक थाहा हुन्छ।'],near:['Right around the corner.','यहीँ नजिकै।'],only:['Nobody else does it like this.','यस्तो अरू कसैले गर्दैन।']};
const ACT_LINE = {visit:['Come see us today.','आजै आउनुहोस्।'],msg:['Message us now.','अहिल्यै म्यासेज गर्नुहोस्।'],call:['Call us now.','अहिल्यै फोन गर्नुहोस्।'],order:['Order online today.','आजै अनलाइन अर्डर गर्नुहोस्।']};

// ---- the guided script builder: comic engines from our Tanmay Bhat PLAYBOOK, one locked action per shot ----
const ENGINES = [
 {name:['Small pain, made huge','सानो दुःख, ठूलो बनाएर'], title:x=>[`When ${x} goes wrong`,`${x} बिग्रिँदा`], beats:(x,p,e)=>[
  [`Close-up: ${p[0]} gets a bad ${x} somewhere else. A one-second silent stare.`,`क्लोजअप: ${p[1]}ले अर्कै ठाउँबाट नराम्रो ${x} पाउँछ। एक सेकेन्ड चुपचाप हेराइ।`,'(silence)','(चुपचाप)'],
  [`The bad ${x} follows them everywhere: the bus, the office, the dinner table.`,`त्यो नराम्रो ${x} जताततै पछ्याउँछ: बसमा, अफिसमा, खाना खाँदा।`,'"Every. Single. Day."','"हरेक। दिन।"'],
  [`It turns literal: a small grey cloud now rains on them, and only them.`,`अब साँच्चै देखिन्छ: सानो कालो बादल उसैमाथि मात्र पानी पार्छ।`,'"Why only me?"','"मलाई मात्र किन?"'],
  [`A friend turns the phone around: your business, your ${x}.`,`साथीले फोन घुमाएर देखाउँछ: तपाईंको व्यवसाय, तपाईंको ${x}।`,`"Go here. ${e[0]}"`,`"यहाँ जा। ${e[1]}"`],
  [`Smash cut: the cloud is gone. Same person, smiling, with your ${x}.`,`झट्ट कट: बादल हरायो। उही मान्छे, मुस्कुराउँदै, तपाईंको ${x}सँग।`,'(music swells)','(संगीत चर्किन्छ)']]},
 {name:['A wrong word, a big mess','एउटा गलत शब्द, ठूलो गडबड'], title:x=>[`The wrong ${x}`,`गलत ${x}`], beats:(x,p,e)=>[
  [`${cap(p[0])} calls across the room to a cousin.`,`${p[1]} कोठाबाटै भाइलाई बोलाउँछ।`,`"Get me ${x}!"`,`"${x} ल्याइदे है!"`],
  [`The cousin nods far too confidently. Hold on his face.`,`भाइ अति नै ढुक्क भएर टाउको हल्लाउँछ। अनुहारमा रोक्ने।`,'"Leave it to me."','"म छु नि।"'],
  [`He comes back with the completely wrong thing. Then more of it. Then a whole truck of it. Comedy sting.`,`ऊ पूरै गलत कुरा लिएर फर्किन्छ। फेरि अझ धेरै। अनि पूरै ट्रक भरेर। ढ्याङ!`,'',''],
  [`Rewind effect, back to the first shout.`,`रिवाइन्ड, फेरि पहिलो बोलाइमा।`,'"Okay. I\'ll do it myself."','"ठिक छ। आफैं गर्छु।"'],
  [`One tap on the phone: your business. The right ${x}, right away.`,`फोनमा एक ट्याप: तपाईंको व्यवसाय। सही ${x}, तुरुन्तै।`,`"${e[0]}"`,`"${e[1]}"`]]},
 {name:['Fake breaking news','नक्कली ताजा समाचार'], title:x=>[`Breaking: ${x}`,`ताजा खबर: ${x}`], beats:(x,p,e,w)=>[
  [`A dead-serious TV news open: red graphics, drum sting, anchor in a suit.`,`एकदम गम्भीर टिभी समाचार: रातो ग्राफिक्स, ढोलको आवाज, सुटमा एंकर।`,'"Breaking news."','"ताजा समाचार।"'],
  [`The anchor, not smiling at all.`,`एंकर, अलिकति पनि नहाँसी।`,`"${cap(w[0])} across the valley report... a better ${x}."`,`"उपत्यकाभरका ${w[1]} एउटा राम्रो ${x} भेटिएको खबर गर्दैछन्।"`],
  [`Live from the spot: a reporter outside your business, a crowd behind.`,`घटनास्थलबाट लाइभ: तपाईंको व्यवसाय बाहिर रिपोर्टर, पछाडि भीड।`,`"Witnesses say: ${e[0]}"`,`"प्रत्यक्षदर्शी भन्छन्: ${e[1]}"`],
  [`Witness interview: a happy customer, totally calm.`,`प्रत्यक्षदर्शीसँग कुरा: एक जना खुसी ग्राहक, एकदम शान्त।`,'"Honestly? I come every week."','"साँच्चै भन्दा? म हरेक हप्ता आउँछु।"'],
  [`The ticker runs your offer. The anchor breaks character and smiles.`,`तल टिकरमा तपाईंको अफर। एंकर गम्भीरता छाडेर मुस्कुराउँछ।`,'"...I want one too."','"...मलाई पनि चाहियो।"']]},
 {name:['The wrong expert','गलत ठाउँको विज्ञ'], title:x=>[`The ${x} expert`,`${x}की विज्ञ`], beats:(x,p,e)=>[
  [`Morning market. A tarkari didi holds up your ${x} like a jeweller holds a diamond.`,`बिहानको बजार। तरकारी दिदीले तपाईंको ${x} हीरा जाँचेझैं उचाल्नुहुन्छ।`,'(silence)','(चुपचाप)'],
  [`She explains it to a stunned customer with total seriousness.`,`छक्क परेका ग्राहकलाई एकदम गम्भीर भएर बुझाउनुहुन्छ।`,`"Look at it. This is serious ${x}."`,`"हेर्नुस् त। यो साधारण ${x} होइन।"`],
  [`Silent reaction from the customer. Long hold.`,`ग्राहकको चुपचाप प्रतिक्रिया। लामो होल्ड।`,'"...Didi, I came for onions."','"...दिदी, म त प्याज किन्न आएको।"'],
  [`Didi does not stop.`,`दिदी रोकिनुहुन्न।`,`"${e[0]} Onions can wait."`,`"${e[1]} प्याज पछि।"`],
  [`Cut: the customer at your business, convinced. Didi nods from the back.`,`कट: ग्राहक तपाईंको व्यवसायमा, पूरै मनाइएको। पछाडिबाट दिदी टाउको हल्लाउनुहुन्छ।`,'(music swells)','(संगीत चर्किन्छ)']]},
 {name:['Against type','स्वभावविपरीत'], title:x=>[`Even he smiled`,`उसले पनि हाँस्यो`], beats:(x,p,e)=>[
  [`A Loksewa topper who hasn't smiled in four years. Books, glasses, a grey room.`,`चार वर्षदेखि नहाँसेको लोकसेवा टपर। किताब, चस्मा, खैरो कोठा।`,'(clock ticking)','(घडीको टिकटिक)'],
  [`Friends try everything: jokes, memes, a dancing uncle. Nothing.`,`साथीहरूले सबै गरे: जोक, मिम, नाच्ने अंकल। केही भएन।`,'"Nothing works on him."','"यसलाई केही लाग्दैन।"'],
  [`Someone puts your ${x} in front of him. Everyone freezes.`,`कसैले उसको अगाडि तपाईंको ${x} राख्छ। सबै रोकिन्छन्।`,'(music cuts out)','(संगीत रोकिन्छ)'],
  [`The smallest smile. Then a big one. The friends gasp.`,`सानो मुस्कान। अनि ठूलो हाँसो। साथीहरू छक्क।`,'"Is he... smiling?"','"यो... हाँसेको हो?"'],
  [`Close-up on your ${x}, and the reason why.`,`तपाईंको ${x}को क्लोजअप, र कारण।`,`"${e[0]}"`,`"${e[1]}"`]]},
];
const cap = s => s[0].toUpperCase() + s.slice(1);
const pick = (list, v) => list.find(c => c[0] === v);
const pair = (map, v) => map[v] || [v, v];   // typed answers are used as written
const clock = s => `0:${String(s).padStart(2,'0')}`;
// "Momo shop in Patan" -> "momo shop": the thing, without the place
const thing = s => { s = s.replace(/\s+(in|at|near|from)\s+.*$/i,'').replace(/^(a|an|the|my|our|i sell|we sell)\s+/i,'').trim() || s; return /^[A-Z]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1); };
function build(st, n, lang) {
  const g = ENGINES[n % ENGINES.length], x = thing(st.sell), p = PERSON[st.who] || ['a customer','एक जना ग्राहक'], w = (pick(WHO, st.who) || [0, st.who, st.who]).slice(1);
  const e = pair(EDGE_LINE, st.edge), a = pair(ACT_LINE, st.act), lens = [2,6,6,6,6], beats = []; let t = 0;
  g.beats(x, p, e, w.map(s => s.toLowerCase())).forEach((b, i) => { beats.push({t:clock(t), shot:b[lang], line:b[2+lang]}); t += lens[i]; });
  beats.push({t:clock(t), shot:lang ? `अन्तिम कार्ड: तपाईंको लोगो, अफर र "${a[1]}"` : `End card: your logo, your offer and "${a[0]}"`, line:`"${a[lang]}"`});
  return {title:g.title(x)[lang], engine:g.name[lang], beats, len:clock(t + 4)};
}
// quick self-check (localhost only): every engine fills every slot in both languages
if (['localhost','127.0.0.1'].includes(location.hostname)) ENGINES.forEach((_, i) => [0,1].forEach(lg => { const s = JSON.stringify(build({sell:'Momo shop in Patan', who:'young', edge:'cheap', act:'visit'}, i, lg)); console.assert(!/undefined|\$\{/.test(s), 'kat engine', i, lg, s); }));

// ---- Kat himself ----
const stripes = y => [30,50,70,90].map(x => `<path d="M${x} ${y}h9l-7 12h-9z"/>`).join('');
const SVG = `<svg viewBox="0 0 120 150" aria-hidden="true"><g class="k-all">
<g class="k-limb"><path d="M45 124v16M75 124v16M21 88 8 104"/><path class="k-arm" d="M99 86l14-16"/></g>
<rect class="k-body" x="18" y="44" width="84" height="82" rx="14"/>
<g class="k-eyes"><ellipse cx="45" cy="78" rx="10" ry="12"/><ellipse cx="75" cy="78" rx="10" ry="12"/><g class="k-pupils"><circle cx="46" cy="80" r="5"/><circle cx="76" cy="80" r="5"/></g></g>
<path class="k-mouth" d="M50 100Q60 114 70 100Z"/>
<g class="k-bar"><rect x="18" y="34" width="84" height="12" rx="3"/><g>${stripes(34)}</g></g>
<g class="k-bar k-top"><rect x="17" y="21" width="86" height="12" rx="3"/><g>${stripes(21)}</g></g>
<g class="k-dots"><circle cx="106" cy="18" r="3"/><circle cx="113" cy="9" r="4"/></g></g></svg>`;
$$('.kat').forEach(k => k.innerHTML = SVG);
const mood = (k, m) => { if (k) { k.dataset.mood = ''; void k.offsetWidth; k.dataset.mood = m; } };
const heroKat = $('#heroKat'), chatKat = $('#chatKat');

// shutter intro: first visit only (index.html adds .intro), tap skips, Kat waves when it lifts
const root = document.documentElement, shutter = $('#shutter');
if (root.classList.contains('intro')) { heroKat.dataset.mood = 'idle';
  const end = () => { root.classList.remove('intro'); store.set('tl_intro', '1'); mood(heroKat, 'wave'); };
  shutter.addEventListener('animationend', end, {once:true}); shutter.onclick = () => shutter.classList.add('fast'); }
// the hero Kat's eyes follow the pointer
const pupils = heroKat.querySelector('.k-pupils'); let raf = 0;
addEventListener('pointermove', e => { if (raf || calm) return; raf = requestAnimationFrame(() => { raf = 0; const r = heroKat.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width/2), dy = e.clientY - (r.top + r.height*.5), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d/300) * 3.2;
  pupils.style.transform = `translate(${dx/d*k}px,${dy/d*k}px)`; }); }, {passive:true});

// ---- chat ----
const chat = $('#chat'), log = $('#log'), reply = $('#reply');
let S = {}; try { S = JSON.parse(store.get('tl_kat')) || {}; } catch {}
S.log ??= [];
const save = () => store.set('tl_kat', JSON.stringify(S));
const tx = k => T[k][L];
const scroll = () => log.lastElementChild?.scrollIntoView({block:'end', behavior: calm ? 'auto' : 'smooth'});

function scriptCard(sc) {
  const card = el('div','script'), fr = el('ol','frames'), ol = el('ol','beats'), n = sc.beats.length, picks = [0, Math.floor(n/2), Math.max(0, n-2)];
  card.append(el('span','eng', `${tx('idea')}: ${sc.engine}`), el('b','', sc.title));
  sc.beats.forEach(b => { const li = el('li'); li.append(el('span','t', b.t), el('p','', b.shot), el('q','', b.line.replace(/^"|"$/g,''))); ol.append(li); });
  picks.forEach((i, k) => { const li = el('li'); li.append(el('span','n', k+1), el('span','t', sc.beats[i].t), el('p','', sc.beats[i].shot)); fr.append(li); });
  card.append(ol, el('small','fh', tx('frames')), fr); return card;
}
function draw(m) { const li = el('li', m.k);
  if (m.k === 'script') li.append(scriptCard(m.sc)); else li.textContent = m.text; log.append(li); }
function add(m) { S.log.push(m); save(); draw(m); scroll(); }
// Kat "types" for a moment with his clapper talking, then the line appears
const say = (text, ms = 650) => new Promise(r => { const dots = el('li','bot typing'); dots.append(el('i'), el('i'), el('i')); log.append(dots); scroll(); mood(chatKat, 'talk');
  setTimeout(() => { dots.remove(); add({k:'bot', text}); mood(chatKat, 'idle'); r(); }, calm ? 0 : ms); });
const me = text => add({k:'me', text});

function chips(list, onPick, typed = true) { reply.textContent = ''; const box = el('div','chips');
  list.forEach(c => { const b = el('button','chip', c[1+L]); b.type = 'button'; b.onclick = () => onPick(c[0], c[1+L]); box.append(b); }); reply.append(box);
  if (typed) { const f = el('form','line'), i = el('input'), b = el('button','btn small', tx('go')); i.maxLength = 80; i.placeholder = tx('type'); i.setAttribute('aria-label', tx('type')); b.type = 'submit';
    f.onsubmit = e => { e.preventDefault(); const v = i.value.trim(); if (v) onPick(v, v); }; f.append(i, b); reply.append(f); if (!phone.matches) i.focus(); } }

function step() { reply.textContent = '';
  ({sell:() => chips([], v => answer('sell', v)), who:() => chips(WHO, (k, t) => answer('who', k, t)), edge:() => chips(EDGE, (k, t) => answer('edge', k, t)),
    act:() => chips(ACT, (k, t) => answer('act', k, t), false), lead:leadForm, done:doneBtns, busy:() => {}})[S.step || 'sell']?.(); }
const NEXT = {sell:'who', who:'edge', edge:'act'};
async function answer(key, v, shown = v) { me(shown); S[key] = v; reply.textContent = '';
  if (NEXT[key]) { S.step = NEXT[key]; save(); await say(tx(S.step)); step(); } else write(); }

async function write(again) { S.step = 'busy'; save(); reply.textContent = ''; mood(chatKat, 'think');
  const thinking = el('li','bot typing'); thinking.append(el('i'), el('i'), el('i'), el('span','', ' ' + tx('busy'))); log.append(thinking); scroll();
  S.n = again ? (S.n ?? 0) + 1 : Math.floor(Math.random() * ENGINES.length);
  let sc = null; try { const r = await fetch('/api/script', {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({sell:S.sell, who:S.who, edge:S.edge, act:S.act, lang:L, n:S.n, like:S.like})});
    const j = r.ok ? await r.json() : null; if (j?.beats?.length) sc = j; } catch {}
  await new Promise(r => setTimeout(r, sc || calm ? 0 : 900));   // the formulas are instant; a short think reads better
  thinking.remove(); sc ??= build(S, S.n, L); S.sc = sc; add({k:'script', sc}); mood(chatKat, 'yay');
  if (!S.phone) { await say(tx(again ? 'ask' : 'done'), 400); if (!again) await say(tx('ask')); S.step = 'lead'; } else S.step = 'done';
  save(); step(); }

const text = sc => `${sc.title} (${sc.engine})\n\n` + sc.beats.map(b => `${b.t}  ${b.shot}\n      ${b.line}`).join('\n') + '\n\nTraction Labs · tractionlabs.tech';
function leadForm() { reply.textContent = ''; const f = el('form','lead'), err = el('p','err'), n = el('input'), p = el('input'), b = el('button','btn', S.kind === 'monthly' ? tx('prebook') : tx('send'));
  n.maxLength = 60; n.autocomplete = 'organization'; n.placeholder = n.ariaLabel = tx('name'); n.value = S.name || '';
  p.type = 'tel'; p.inputMode = 'tel'; p.maxLength = 20; p.autocomplete = 'tel'; p.placeholder = p.ariaLabel = tx('phone'); b.type = 'submit'; err.setAttribute('role','alert');
  f.onsubmit = async e => { e.preventDefault(); const name = n.value.trim(); let d = p.value.replace(/\D/g,'');
    if (!name) { err.textContent = tx('needName'); n.focus(); return; }
    if (d.length === 10 && d[0] === '9') d = '977' + d;   // Nepali mobile typed without the country code
    if (d.length < 9 || d.length > 15) { err.textContent = tx('badPhone'); p.focus(); return; }
    b.disabled = true; err.textContent = '';
    const ok = await fetch('/api/lead', {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({name, phone:d, sell:S.sell, who:S.who, edge:S.edge, act:S.act, lang:L, kind:S.kind || 'script', like:S.like, script:S.sc ? text(S.sc).slice(0, 3500) : ''})}).then(r => r.ok, () => false);
    b.disabled = false;
    if (!ok) { err.textContent = tx('oops'); const a = el('a','text', tx('wa')); a.href = wa(`Namaste Traction Labs! ${name}, ${S.sell || ''}`); a.target = '_blank'; a.rel = 'noopener'; err.append(' ', a); return; }
    S.name = name; S.phone = d; me(`${name} · +${d}`); mood(chatKat, 'yay'); mood(heroKat, 'yay'); await say(tx('thanks')); S.step = 'done'; save(); step(); };
  f.append(n, p, b, err); reply.append(f); }
function doneBtns() { reply.textContent = ''; const box = el('div','chips');
  const btn = (k, fn, cls = 'chip') => { const b = el('button', cls, tx(k)); b.type = 'button'; b.onclick = fn; box.append(b); return b; };
  if (S.sc) { btn('another', () => write(true)); const c = btn('copy', () => navigator.clipboard?.writeText(text(S.sc)).then(() => c.textContent = tx('copied'))); }
  btn('prices', () => { chat.close(); $('#prices').scrollIntoView(); });
  btn('restart', () => { const keep = {name:S.name, phone:S.phone}; S = {log:[], ...keep}; log.textContent = ''; save(); start(); });
  reply.append(box); }

async function start(intent) {
  if (intent === 'monthly') { S.kind = 'monthly'; await say(tx('monthly')); S.step = S.phone ? 'done' : 'lead'; }
  else { const a = ADS.find(x => x.id === intent); S.kind = a ? 'like' : 'script'; S.like = a?.id; await say(a ? T.like(a)[L] : tx('hello')); S.step = 'sell'; }
  save(); step(); }
function openChat(intent, sell) {
  if ($('#player').open) $('#player').close();
  chat.showModal(); root.classList.add('locked'); $('#chatX').ariaLabel = tx('close'); mood(chatKat, 'wave');
  if (!log.children.length) S.log.forEach(draw);
  const fresh = !S.log.length || intent === 'monthly' || ADS.some(a => a.id === intent) || (sell && S.step !== 'busy');
  if (fresh) { if (S.log.length) { const keep = {name:S.name, phone:S.phone}; S = {log:[], ...keep}; log.textContent = ''; }
    if (sell) { S.kind = 'script'; add({k:'bot', text:tx('hello')}); answer('sell', sell); } else start(intent); }
  else { if (S.step === 'busy') S.step = S.sc ? 'done' : 'act'; step(); scroll(); }
}
chat.onclose = () => root.classList.remove('locked');
chat.onclick = e => { if (e.target === chat) chat.close(); };
$('#chatX').onclick = () => chat.close();
$$('[data-kat]').forEach(b => b.addEventListener('click', () => openChat(b.dataset.like || b.dataset.kat)));

// hero ask box + seed chips
const ask = $('#askIn');
$('#ask').onsubmit = e => { e.preventDefault(); const v = ask.value.trim(); if (!v) { ask.focus(); mood(heroKat, 'talk'); setTimeout(() => mood(heroKat, 'idle'), 900); return; } ask.value = ''; openChat(null, v); };
ask.addEventListener('focus', () => mood(heroKat, 'think')); ask.addEventListener('blur', () => mood(heroKat, 'idle'));
function seeds() { const box = $('#seeds'); box.textContent = '';
  T.seeds.forEach((s, i) => { const b = el('button','chip', s[L]); b.type = 'button';
    b.onclick = () => { if (i === 3) { const x = T.samples[Math.floor(Math.random() * T.samples.length)][L]; openChat(null, x); return; } ask.placeholder = T.seedPh[i][L]; ask.focus(); };
    box.append(b); }); }
seeds(); document.addEventListener('lang', seeds);
})();
