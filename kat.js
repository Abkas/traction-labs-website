// Kat: the chat in the middle of the page. He answers questions, pulls up our ads, prices and contacts,
// and writes a free ad script, then asks for WhatsApp + business name (the lead).
// Uses $, $$, el, L, store, ADS, MOTION, KAT, wa, play, adCard, motionCard, phone, calm, icon from site.js.
// Brain: a local keyword router (EN, नेपाली, romanized). Scripts come from /api/script (Claude) when the worker has a key, else the formulas below.
(() => {
const T = {
  hello:["Namaste! I'm Kat from Traction Labs. We make short video ads for Nepali businesses. What would you like to see?","नमस्ते! म Traction Labs को क्याट। हामी नेपाली व्यवसायका लागि छोटा भिडियो विज्ञापन बनाउँछौं। के हेर्न चाहनुहुन्छ?"],
  hi:["Hi! Ask me about our ads, prices, or tell me what you sell and I'll write you a free ad script.","नमस्ते! विज्ञापन, मूल्य बारे सोध्नुहोस्, वा के बेच्नुहुन्छ भन्नुहोस्, म निःशुल्क विज्ञापन स्क्रिप्ट लेखिदिन्छु।"],
  work:["Here are our ads. Tap one to watch it with sound.","यी हाम्रा विज्ञापन। आवाजसहित हेर्न एउटा थिच्नुहोस्।"],
  story:["Our story ads: a small real moment, shot like a film, made with AI. Tap one to watch.","हाम्रा कथा विज्ञापन: सानो साँचो पल, फिल्मजस्तै, एआईले बनाएको। हेर्न थिच्नुहोस्।"],
  product:["Product ads show the thing itself, up close and good enough to want. Here's one.","प्रडक्ट विज्ञापनले सामान आफैं नजिकबाट देखाउँछ, किन्न मन लाग्ने गरी। यो रह्यो एउटा।"],
  motion:["Motion graphics, built in code. These are running live, right here.","कोडमा बनेका मोसन ग्राफिक्स। यी यहीँ लाइभ चलिरहेका छन्।"],
  price:["Simple prices, and the script is always included.","सजिलो मूल्य, स्क्रिप्ट सधैं समावेश।"],
  time:["A 30-second ad takes 3 days once work starts. Longer ads take more time, and we tell you how much before you say yes.","काम सुरु भएपछि ३० सेकेन्डको विज्ञापनलाई ३ दिन लाग्छ। लामो विज्ञापनलाई बढी समय लाग्छ, कति लाग्छ पहिल्यै भन्छौं।"],
  ai:["Yes, the scenes are made with AI. We write the script ourselves and edit the voice, captions and music around it.","गर्छौं, दृश्यहरू एआईले बनाउँछौं। स्क्रिप्ट आफैं लेख्छौं, अनि आवाज, क्याप्सन र संगीत आफैं एडिट गर्छौं।"],
  film:["No filming needed. Nobody comes with a camera. Photos of your shop, your products and your logo help us make it look like yours.","भिडियो खिच्नु पर्दैन। कोही क्यामेरा लिएर आउँदैन। पसल, सामान र लोगोको फोटो दिनुभयो भने विज्ञापन तपाईंकै जस्तो देखिन्छ।"],
  change:["You see a preview before the final file. Two rounds of small changes are included.","अन्तिम फाइलअघि प्रिभ्यू हेर्नुहुन्छ। दुई पटकसम्म साना परिवर्तन समावेश छ।"],
  lang:["Either one. We do the voice and the captions in Nepali or in English.","दुवै हुन्छ। आवाज र क्याप्सन नेपाली वा अंग्रेजीमा बनाउन सक्छौं।"],
  about:["We're Traction Labs, a small studio in Kathmandu. We write and make short video ads for Nepali businesses, from the script to the final cut.","हामी Traction Labs, काठमाडौंको सानो स्टुडियो। नेपाली व्यवसायका लागि स्क्रिप्टदेखि अन्तिम भिडियोसम्म छोटा विज्ञापन लेख्छौं र बनाउँछौं।"],
  contact:["Talk to the team any time:","टिमसँग जुनसुकै बेला कुरा गर्नुहोस्:"],
  free:["Yes, the script is free and yours to keep. If you want us to make it, we send a short demo and a price on WhatsApp.","हो, स्क्रिप्ट निःशुल्क, तपाईंकै हो। हामीले बनाइदिऊँ भन्नुभयो भने ह्वाट्सएपमा छोटो डेमो र मूल्य पठाउँछौं।"],
  lost:["I'm not sure about that one yet. I can show our ads, tell you prices, or write a free script. Or ask the team on WhatsApp.","यो कुरा मलाई थाहा भएन। म विज्ञापन देखाउन, मूल्य बताउन, वा निःशुल्क स्क्रिप्ट लेख्न सक्छु। वा टिमलाई ह्वाट्सएपमा सोध्नुहोस्।"],
  sell:["Let's write your ad. What do you sell, and where?","तपाईंको विज्ञापन लेखौं। के बेच्नुहुन्छ, कहाँ?"],
  like:a => [`Good pick: "${a.title[0]}". Tell me about your business and I'll write you one like it. What do you sell, and where?`,`राम्रो रोजाइ: "${a.title[1]}"। तपाईंको व्यवसायबारे भन्नुहोस्, म यस्तै एउटा लेखिदिन्छु। के बेच्नुहुन्छ, कहाँ?`],
  monthly:["Monthly plans open soon. Leave your business name and WhatsApp and you get the first slots.","मासिक प्लान छिट्टै खुल्दैछ। व्यवसायको नाम र ह्वाट्सएप नम्बर छोड्नुहोस्, पहिलो पालो तपाईंको।"],
  who:["Nice. Who buys from you most?","राम्रो। तपाईंकहाँ सबैभन्दा धेरै को किन्न आउँछन्?"],
  edge:["Why should they pick you and not the shop next door?","छेउको पसल छाडेर तपाईंकहाँ किन आउने?"],
  act:["Last one: after the ad, what should people do?","अन्तिम प्रश्न: विज्ञापन हेरेपछि मान्छेले के गरून्?"],
  back:["Back to your script:","फेरि तपाईंको स्क्रिप्टमा:"],
  busy:["Writing your script…","तपाईंको स्क्रिप्ट लेख्दैछु…"],
  done:["Here's your script and storyboard. It's yours, free.","यो रह्यो तपाईंको स्क्रिप्ट र स्टोरीबोर्ड। निःशुल्क, तपाईंकै हो।"],
  ask:["Want to see it as a real video? Leave your business name and WhatsApp. The team looks at your business and sends you a demo and a price.","यसलाई साँच्चैको भिडियोमा हेर्न चाहनुहुन्छ? व्यवसायको नाम र ह्वाट्सएप छोड्नुहोस्। टिमले तपाईंको व्यवसाय हेरेर डेमो र मूल्य पठाउँछ।"],
  thanks:["Got it! We'll message you on WhatsApp within a day.","पाएँ! एक दिनभित्र ह्वाट्सएपमा म्यासेज गर्छौं।"],
  oops:["I couldn't send that. Check your connection, or message us on WhatsApp.","पठाउन सकिनँ। इन्टरनेट जाँच्नुहोस्, वा ह्वाट्सएपमा म्यासेज गर्नुहोस्।"],
  badPhone:["That number looks short. Type your WhatsApp number, like 98XXXXXXXX.","नम्बर छोटो देखियो। ह्वाट्सएप नम्बर लेख्नुहोस्, जस्तै ९८XXXXXXXX।"],
  needName:["Type your business name.","व्यवसायको नाम लेख्नुहोस्।"],
  name:["Business name","व्यवसायको नाम"], phone:["WhatsApp number","ह्वाट्सएप नम्बर"], send:["Send me the demo","मलाई डेमो पठाउनुहोस्"], prebook:["Pre-book","प्रि-बुक गर्नुहोस्"],
  wa:["WhatsApp us","ह्वाट्सएप गर्नुहोस्"], copy:["Copy script","स्क्रिप्ट कपी"], copied:["Copied","कपी भयो"],
  frames:["Storyboard","स्टोरीबोर्ड"], idea:["Idea","आइडिया"], go:["Send","पठाउनुहोस्"],
  // what the input box suggests, one after another
  ph:[["Ask Kat anything…","क्याटलाई जे पनि सोध्नुहोस्…"],["Show me your cinematic ads","सिनेमाटिक विज्ञापन देखाउनुहोस्"],["How much is one ad?","एउटा विज्ञापनको कति?"],["I sell momos in Patan","म पाटनमा मम बेच्छु"]],
  sellPh:["e.g. Momo shop in Patan","जस्तै: पाटनमा मम पसल"], answerPh:["Or type your own answer…","वा आफ्नै उत्तर लेख्नुहोस्…"],
  samples:[["Momo shop in Patan","पाटनमा मम पसल"],["Gym in Baneshwor","बानेश्वरमा जिम"],["Thrift clothing store","पुराना लुगाको पसल"],["Bakery in Bhaktapur","भक्तपुरमा बेकरी"],["Car rental in Lalitpur","ललितपुरमा कार रेन्टल"],["Tea shop near Ratna Park","रत्नपार्क नजिक चिया पसल"]],
};
// chips: [intent, en, ne]
const MENU = [['work','Show your work','काम देखाउनुहोस्'],['story','Cinematic ads','सिनेमाटिक विज्ञापन'],['price','Prices','मूल्य'],['script','Free ad script','निःशुल्क स्क्रिप्ट']];
const MORE = {work:['story','product','motion','script'], story:['product','motion','price','script'], product:['story','motion','price','script'], motion:['work','price','script'],
  price:['script','monthly','time','contact'], time:['price','script','contact'], ai:['work','film','price'], film:['ai','work','script'], change:['price','time','script'],
  lang:['work','price','script'], about:['work','price','contact'], contact:['work','price','script'], free:['script','price'], lost:['work','price','script','contact'],
  hi:['work','story','price','script'], sent:['work','story','contact']};
const LABEL = {work:['All ads','सबै विज्ञापन'], story:['Cinematic ads','सिनेमाटिक विज्ञापन'], product:['Product ads','प्रडक्ट विज्ञापन'], motion:['Motion graphics','मोसन ग्राफिक्स'],
  price:['Prices','मूल्य'], script:['Free ad script','निःशुल्क स्क्रिप्ट'], monthly:['Monthly plan','मासिक प्लान'], time:['How long does it take?','कति दिन लाग्छ?'],
  contact:['Talk to the team','टिमसँग कुरा'], film:['Do I need to be filmed?','भिडियो खिच्नुपर्छ?'], ai:['Do you use AI?','एआई प्रयोग गर्नुहुन्छ?'], another:['Another idea','अर्को आइडिया'], copy:['Copy script','स्क्रिप्ट कपी']};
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

// ---- the router: first match wins, so the specific questions sit above the broad ones ----
const ROUTES = [
  ['sell', /^(i|we)\s+(sell|run|have|own|make|do|offer)\b|\bmy\s+(shop|store|business|brand|cafe|café|restaurant|company|hotel|gym|salon)\b|^mero\s|म .*बेच्छु|हामी .*बेच्छौं|मेरो .*(पसल|व्यवसाय|क्याफे|होटल)/],
  ['free', /\bfree\b.*\?|is .*free|निःशुल्क .*हो|sitai|फ्री हो/],
  ['film', /film(ed|ing)? me|be filmed|camera|shoot|cameraman|क्यामेरा|खिच्नु|khichnu/],
  ['contact', /contact|whats\s?app|phone|call|number|email|mail|insta|facebook|reach|human|talk to|सम्पर्क|फोन|ह्वाट्सएप|नम्बर|kura garna/],
  ['monthly', /month|subscri|retainer|मासिक|महिना|mahina/],
  ['price', /price|pric|cost|how much|rate|charge|budget|\brs\b|rupee|package|मूल्य|कति पर्छ|पैसा|दाम|शुल्क|kati par|paisa|\bdam\b|mulya/],
  ['time', /how long|how many days|days?\b|time|fast|quick|deliver|deadline|कति दिन|समय|kati din|samaya|chito/],
  ['ai', /\bai\b|artificial|एआई|kasari bana|how do you make/],
  ['change', /change|revision|don'?t like|edit|redo|परिवर्तन|मन परेन|man parena/],
  ['lang', /nepali|english|language|भाषा|नेपाली|अंग्रेजी/],
  ['script', /script|idea|write|concept|स्क्रिप्ट|आइडिया|लेख/],
  ['motion', /motion|graphic|animat|logo|मोसन|ग्राफिक|एनिमेसन/],
  ['product', /product|tea|chiya|close.?up|प्रडक्ट|सामान|चिया/],
  ['story', /cinem|film|story|movie|drama|emotional|सिनेम|कथा|फिल्म|katha/],
  ['work', /work|ads?\b|example|portfolio|sample|show|video|reel|client|काम|विज्ञापन|नमुना|भिडियो|dekhau|hera|bigyapan|kaam/],
  ['about', /who are you|about|traction|team|company|studio|where are you|तपाईं को|हामी को|कहाँ हुनुहुन्छ/],
  ['hi', /^(hi|hello|hey|yo|namaste|namaskar|hii+|नमस्ते|नमस्कार|हाई|हेलो)\b/],
];
const route = s => { s = s.toLowerCase().trim(); return ROUTES.find(([, re]) => re.test(s))?.[0] || 'lost'; };
// self-check (localhost only): a few real questions land where they should
if (['localhost','127.0.0.1'].includes(location.hostname)) [['show me your cinematic stuff','story'],['How much is one ad?','price'],['I sell momos in Patan','sell'],['कति पर्छ?','price'],
  ['do i need to be filmed','film'],['kati din lagcha','time'],['your whatsapp number?','contact'],['show me your works','work'],['namaste','hi'],['asdf','lost'],['motion graphics','motion'],['monthly plan?','monthly']]
  .forEach(([q, want]) => console.assert(route(q) === want, 'kat route', q, route(q), want));

// ---- state: the whole chat lives in localStorage, so a reload keeps it ----
const log = $('#log'), chipsBox = $('#chips'), input = $('#askIn');
let S = {}; try { S = JSON.parse(store.get('tl_kat2')) || {}; } catch {}
S.log ??= [];
const save = () => store.set('tl_kat2', JSON.stringify(S));
const tx = k => T[k][L];
const FLOW = ['sell','who','edge','act'];
const chatting = () => document.body.classList.toggle('chatting', S.log.length > 0);
const scroll = () => requestAnimationFrame(() => scrollTo({top:document.body.scrollHeight, behavior: calm ? 'auto' : 'smooth'}));

// ---- cards Kat can pull into the chat; drawn from data, so they survive a reload ----
const CARDS = {
  work:() => grid(ADS.map(adCard)), story:() => grid(ADS.filter(a => a.kind === 'story').map(adCard)), product:() => grid(ADS.filter(a => a.kind === 'product').map(adCard), 'one'),
  motion:() => { const g = el('div','motions'); MOTION.forEach(m => g.append(motionCard(m))); return g; },
  price:() => { const ul = el('ul','prices');
    [[['Single ad','एउटा विज्ञापन'],['from Rs. 2,000','रु. २,००० देखि'],['One ad up to 40 seconds: script, scenes, voice, captions and music. Two rounds of changes.','४० सेकेन्डसम्मको एउटा विज्ञापन: स्क्रिप्ट, दृश्य, आवाज, क्याप्सन र संगीत। दुई पटक परिवर्तन।']],
     [['Launch pack','लन्च प्याक'],['3 ads','३ विज्ञापन'],['Three ads from one idea, made to post over a month. A better price per ad.','एउटै आइडियाबाट तीनवटा विज्ञापन, एक महिनाभर पोस्ट गर्न। प्रति विज्ञापन सस्तो।'],1],
     [['Monthly','मासिक'],['Coming soon','छिट्टै आउँदै'],['Fresh ads every month. Pre-book now for the first slots.','हरेक महिना नयाँ विज्ञापन। पहिलो पालोका लागि अहिले नै प्रि-बुक।']]]
     .forEach(([n, a, p, best]) => { const li = el('li', best ? 'best' : ''); li.append(el('b','', n[L]), el('strong','', a[L]), el('p','', p[L])); ul.append(li); });
    return ul; },
  contact:() => { const ul = el('ul','contacts');
    [['wa', wa(L ? 'नमस्ते Traction Labs!' : 'Namaste Traction Labs!'), 'WhatsApp', '+977 971-4806425'], ['phone','tel:+9779714806425', L ? 'फोन' : 'Call', '+977 971-4806425'],
     ['mail','mailto:tractionlabs123@gmail.com','Email','tractionlabs123@gmail.com'], ['ig','https://www.instagram.com/tractionlabs.studio/','Instagram','@tractionlabs.studio'],
     ['fb','https://www.facebook.com/profile.php?id=61597248477298','Facebook','Traction Labs']]
     .forEach(([k, href, name, sub]) => { const li = el('li'), a = el('a'); a.href = href; if (!href.startsWith('tel') && !href.startsWith('mailto')) { a.target = '_blank'; a.rel = 'noopener'; }
       a.append(el('b','', name), el('small','', sub)); li.append(a); ul.append(li); });
    return ul; },
};
function grid(items, cls = '') { const g = el('div','ads ' + cls); g.append(...items); return g; }

function scriptCard(sc) {
  const card = el('div','script'), fr = el('ol','frames'), ol = el('ol','beats'), n = sc.beats.length, picks = [0, Math.floor(n/2), Math.max(0, n-2)];
  card.append(el('span','eng', `${tx('idea')}: ${sc.engine}`), el('b','', sc.title));
  sc.beats.forEach(b => { const li = el('li'); li.append(el('span','t', b.t), el('p','', b.shot), el('q','', b.line.replace(/^"|"$/g,''))); ol.append(li); });
  picks.forEach((i, k) => { const li = el('li'); li.append(el('span','n', k+1), el('span','t', sc.beats[i].t), el('p','', sc.beats[i].shot)); fr.append(li); });
  card.append(ol, el('small','fh', tx('frames')), fr); return card;
}
function draw(m) { const li = el('li', m.k);
  if (m.k === 'script') li.append(scriptCard(m.sc)); else if (m.k === 'card') li.append(CARDS[m.card]()); else li.textContent = m.text;
  log.append(li); }
function add(m) { S.log.push(m); save(); draw(m); chatting(); scroll(); }
// Kat "types" for a moment with his clapper talking, then the line appears
const say = (text, ms = 550) => new Promise(r => { const dots = el('li','bot typing'); dots.append(el('i'), el('i'), el('i')); log.append(dots); chatting(); scroll(); KAT.mood('talk');
  setTimeout(() => { dots.remove(); add({k:'bot', text}); KAT.mood('idle'); r(); }, calm ? 0 : ms); });
const card = name => add({k:'card', card:name});
const me = text => add({k:'me', text});

// ---- chips under the thread + what the input box means right now ----
function chips(list) { chipsBox.textContent = '';
  list.forEach(([label, fn, cls]) => { const b = el('button','chip' + (cls ? ' ' + cls : ''), label); b.type = 'button'; b.onclick = fn; chipsBox.append(b); }); }
const ask = key => [LABEL[key][L], () => { me(LABEL[key][L]); answer(key); }];
const menu = (keys = MENU.map(m => m[0])) => { chips(keys.map(ask)); input.placeholder = T.ph[0][L]; };
function step() {   // show the chips the current step needs
  input.placeholder = S.step === 'sell' ? tx('sellPh') : FLOW.includes(S.step) ? tx('answerPh') : T.ph[0][L];
  const opt = list => chips(list.map(c => [c[1+L], () => reply(c[0], c[1+L])]));
  if (S.step === 'sell') chips(T.samples.slice(0, 3).map(s => [s[L], () => reply(s[L])]));
  else if (S.step === 'who') opt(WHO); else if (S.step === 'edge') opt(EDGE); else if (S.step === 'act') opt(ACT);
  else if (S.step === 'lead') { chips([]); if (!$('#log .lead')) leadForm(); }
  else if (S.step === 'done') doneChips();
  else menu(MORE[S.last] || undefined);
}

// ---- answers ----
async function answer(key, text) {
  S.last = key; save();
  if (key === 'sell') return startScript(text);
  if (key === 'script') return startScript();
  if (key === 'monthly') { S.kind = 'monthly'; await say(tx('monthly')); S.step = S.phone ? null : 'lead'; save(); return step(); }
  const shows = key === 'story' || key === 'work' || key === 'product';
  KAT.mood(key === 'lost' ? 'confused' : key === 'hi' ? 'wave' : shows ? 'walking' : 'talk'); // he walks off to fetch the work
  await say(tx(key));
  if (CARDS[key]) card(key);
  if (shows) setTimeout(() => KAT.mood('yay'), 1600);
  if (key === 'story') KAT.scene('film'); if (key === 'price' || key === 'monthly') KAT.scene('price');
  if (FLOW.includes(S.step)) { await say(`${tx('back')} ${tx(S.step)}`, 300); } // a side question mid-script, then back on track
  step();
}
// typed or tapped answer while writing a script
async function reply(v, shown = v) { me(shown); const k = S.step; S[k] = v; save();
  const next = FLOW[FLOW.indexOf(k) + 1];
  if (next) { S.step = next; save(); await say(tx(next)); step(); } else write(); }

async function startScript(sell, like) {
  const keep = {name:S.name, phone:S.phone}; Object.assign(S, {sell:null, who:null, edge:null, act:null, sc:null, like, kind: like ? 'like' : 'script'}, keep);
  S.step = 'sell'; save();
  if (sell) { S.sell = sell; S.step = 'who'; save(); await say(tx('who')); }
  else await say(like ? T.like(ADS.find(a => a.id === like))[L] : tx('sell'));
  step(); if (!phone.matches) input.focus();
}

async function write(again) { S.step = 'busy'; save(); chips([]); KAT.mood('think'); KAT.scene('think', 8000);
  const thinking = el('li','bot typing'); thinking.append(el('i'), el('i'), el('i'), el('span','', ' ' + tx('busy'))); log.append(thinking); scroll();
  S.n = again ? (S.n ?? 0) + 1 : Math.floor(Math.random() * ENGINES.length);
  let sc = null; try { const r = await fetch('/api/script', {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({sell:S.sell, who:S.who, edge:S.edge, act:S.act, lang:L, n:S.n, like:S.like})});
    const j = r.ok ? await r.json() : null; if (j?.beats?.length) sc = j; } catch {}
  await new Promise(r => setTimeout(r, sc || calm ? 0 : 900));   // the formulas are instant; a short think reads better
  thinking.remove(); sc ??= build(S, S.n, L); S.sc = sc; add({k:'script', sc}); KAT.mood('yay');
  if (!S.phone) { await say(tx(again ? 'ask' : 'done'), 400); if (!again) await say(tx('ask')); S.step = 'lead'; } else S.step = 'done';
  save(); step(); }

const text = sc => `${sc.title} (${sc.engine})\n\n` + sc.beats.map(b => `${b.t}  ${b.shot}\n      ${b.line}`).join('\n') + '\n\nTraction Labs · tractionlabs.tech';
function leadForm() { const li = el('li','bot'), f = el('form','lead'), err = el('p','err'), n = el('input'), p = el('input'), b = el('button','btn', S.kind === 'monthly' ? tx('prebook') : tx('send'));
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
    S.name = name; S.phone = d; li.remove(); me(`${name} · +${d}`); KAT.mood('love'); KAT.scene('party', 30000); await say(tx('thanks')); S.step = 'done'; S.last = 'sent'; save(); step(); };
  f.append(n, p, b, err); li.append(f); log.append(li); scroll(); }
function doneChips() { const list = [];
  if (S.sc) { list.push([LABEL.another[L], () => write(true)]); const c = [LABEL.copy[L], e => navigator.clipboard?.writeText(text(S.sc)).then(() => e.target.textContent = tx('copied'))]; list.push(c); }
  S.step = null; save(); chips([...list, ...(MORE.sent).map(ask)]); }

// ---- the input box ----
$('#ask').onsubmit = e => { e.preventDefault(); const v = input.value.trim();
  if (!v) { input.focus(); KAT.mood('talk'); setTimeout(() => KAT.mood('idle'), 700); return; }
  input.value = ''; if (S.step === 'busy') return;
  const key = route(v);
  // mid-script, typed text is the answer unless it is clearly a question for Kat
  if (FLOW.includes(S.step) && (S.step === 'sell' || !['price','work','story','product','motion','contact','time','film','ai','monthly'].includes(key) || !/\?|show|kati|कति/.test(v.toLowerCase()))) return reply(v);
  me(v); answer(key, v);
};
input.addEventListener('focus', () => KAT.mood('think')); input.addEventListener('blur', () => KAT.mood('idle'));
// the placeholder walks through a few example questions while the box is empty and idle
let phI = 0; if (!calm) setInterval(() => { if (document.activeElement !== input && !input.value && !S.step) { phI = (phI + 1) % T.ph.length; input.placeholder = T.ph[phI][L]; } }, 3200);

// "I want one like this" in the player starts a script that copies that ad
$('#pWa').onclick = () => { const id = $('#pWa').dataset.like; $('#player').close(); me(L ? 'मलाई पनि यस्तै चाहियो' : 'I want one like this'); startScript(null, id); };
$('#newChat').onclick = () => { const keep = {name:S.name, phone:S.phone}; S = {log:[], ...keep}; save(); log.textContent = ''; chatting(); start(); };

window.katAsk = key => ask(key)[1](); // buttons on the page below start the same answers as the chips
function start() { if (S.log.length) { S.log.forEach(draw); chatting(); if (S.step === 'busy') S.step = S.sc ? 'done' : 'act'; step(); scroll(); } else menu(); }
document.addEventListener('lang', () => { if (!S.step) menu(MORE[S.last]); else step(); });
setLang(); start();
})();
