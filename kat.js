// Kat: the chat in the middle of the page. He answers questions, pulls up our ads, prices and contacts,
// and writes a free ad script, then asks for WhatsApp + business name (the lead).
// Uses $, $$, el, L, store, ADS, MOTION, KAT, wa, play, adCard, motionCard, phone, calm, icon from site.js.
// Brain: a local keyword router (EN, नेपाली, romanized). Scripts come from /api/script (Claude) when the worker has a key, else the formulas below.
(() => {
const T = {
  hi:["Hi! We make video ads, websites, chatbots and AI automations. Ask me anything, or tell me what you sell and I'll give you 3 free ad ideas.","नमस्ते! हामी भिडियो विज्ञापन, वेबसाइट, च्याटबट र एआई अटोमेसन बनाउँछौं। जे पनि सोध्नुहोस्, वा के बेच्नुहुन्छ भन्नुहोस्, म ३ वटा विज्ञापन आइडिया निःशुल्क दिन्छु।"],
  services:["Four things: video ads, websites, chatbots and AI automations. Which one do you need?","चार कुरा: भिडियो विज्ञापन, वेबसाइट, च्याटबट र एआई अटोमेसन। तपाईंलाई कुन चाहिन्छ?"],
  // website, chatbot, automation: one question, then the contact form. The price comes from the team.
  web:["Sure. A simple website has your details, prices, photos, map and a WhatsApp button. Or you get one you log in to and change yourself, with a blog, newsletter, products or booking. We also make the system behind it: a private page where you and your staff see orders, bookings, stock and customers. What is your business, and what should it do?","हुन्छ। साधारण वेबसाइटमा तपाईंको जानकारी, मूल्य, फोटो, नक्सा र ह्वाट्सएप बटन हुन्छ। वा लग इन गरेर आफैं बदल्न मिल्ने बनाउँछौं: ब्लग, न्युजलेटर, सामान वा बुकिङसहित। त्यसको पछाडिको सिस्टम पनि बनाउँछौं: तपाईं र स्टाफले अर्डर, बुकिङ, स्टक र ग्राहक हेर्ने निजी पेज। तपाईंको व्यवसाय के हो, अनि वेबसाइटले के गर्नुपर्छ?"],
  bot:["Sure. You send your price list, menu or PDFs, and the chatbot answers your customers from them, in the language they write in. What is your business, and where should it answer?","हुन्छ। तपाईं मूल्य सूची, मेनु वा PDF पठाउनुहुन्छ, च्याटबटले त्यसैबाट ग्राहककै भाषामा जवाफ दिन्छ। तपाईंको व्यवसाय के हो, अनि च्याटबट कहाँ चाहिन्छ?"],
  auto:["Sure. We make small repeating jobs run by themselves, like saving new messages in a sheet or sending reminders. What is your business, and which job takes your time?","हुन्छ। दोहोरिने साना काम आफैं हुने बनाउँछौं, जस्तै नयाँ म्यासेज सिटमा राख्ने वा सम्झाउने म्यासेज पठाउने। तपाईंको व्यवसाय के हो, अनि कुन कामले समय खान्छ?"],
  needAsk:["Got it. The price is discussed in a meeting, once we know what you need. Leave your WhatsApp number or email and the team will set up a time.","बुझेँ। मूल्य मिटिङमा कुरा हुन्छ, तपाईंलाई के चाहिन्छ थाहा पाएपछि। ह्वाट्सएप नम्बर वा इमेल छोड्नुहोस्, टिमले समय मिलाउँछ।"],
  quote:["For websites, systems, chatbots and automations we meet first, talk about what you need, and then give you the price. What is your business, and what should it do?","वेबसाइट, सिस्टम, च्याटबट र अटोमेसनका लागि पहिले मिटिङमा तपाईंलाई के चाहिन्छ कुरा गर्छौं, अनि मूल्य भन्छौं। तपाईंको व्यवसाय के हो, अनि के गर्नुपर्ने हो?"],
  needPh:["e.g. Hotel in Pokhara, rooms and booking","जस्तै: पोखरामा होटल, कोठा र बुकिङ"], needSend:["Set up a meeting","मिटिङ मिलाउनुहोस्"],
  projects:["Here are two of our own products. Open one and click around. It is a demo with sample data.","यी हाम्रै दुई प्रडक्ट। एउटा खोलेर चलाउनुहोस्। नमुना जानकारी राखिएको डेमो हो।"],
  work:["Here are our ads. Tap one to watch it with sound.","यी हाम्रा विज्ञापन। आवाजसहित हेर्न एउटा थिच्नुहोस्।"],
  story:["Our story ads: a small real moment, that looks like a film, made with AI. Tap one to watch.","हाम्रा कथा विज्ञापन: सानो साँचो पल, फिल्मजस्तै, एआईले बनाएको। हेर्न थिच्नुहोस्।"],
  product:["Product ads show the thing itself, up close and good enough to want. Here's one.","प्रडक्ट विज्ञापनले सामान आफैं नजिकबाट देखाउँछ, किन्न मन लाग्ने गरी। यो रह्यो एउटा।"],
  motion:["Motion graphics, built in code. These are running live, right here.","कोडमा बनेका मोसन ग्राफिक्स। यी यहीँ लाइभ चलिरहेका छन्।"],
  price:["Three packages, from Rs. 2,000. You pick an idea and see the storyboard, then you get one exact price. It doesn't change after you say yes. For a website, chatbot or automation we meet first, then give you the price.","तीन प्याकेज, रु. २,००० देखि। पहिले आइडिया रोज्नुहुन्छ, स्टोरीबोर्ड हेर्नुहुन्छ, अनि ठ्याक्कै मूल्य पाउनुहुन्छ। हुन्छ भनेपछि त्यो बदलिँदैन। वेबसाइट, च्याटबट वा अटोमेसनको मूल्य भने मिटिङपछि भन्छौं।"],
  time:["Your first preview comes within 48 hours of the 50% advance. Need it sooner? Rush gets you a preview in 24 hours for Rs. 1,000 more (Basic and Advanced). Bigger ads can take a little longer, and we tell you before you say yes.","५०% अग्रिम तिरेको ४८ घण्टाभित्र पहिलो प्रिभ्यू आउँछ। छिटो चाहिए रु. १,००० थपेर २४ घण्टामै प्रिभ्यू (बेसिक र एडभान्स्ड)। ठूला विज्ञापनलाई अलि बढी लाग्न सक्छ, तपाईंले हुन्छ भन्नुअघि नै जानकारी दिन्छौं।"],
  ai:["Yes, the scenes are made with AI. We write the script ourselves and edit the voice, captions and music around it.","हो, दृश्यहरू एआईबाट बनाउँछौं। स्क्रिप्ट आफैं लेख्छौं, अनि आवाज, क्याप्सन र संगीत आफैं मिलाउँछौं।"],
  film:["No filming needed. Nobody comes with a camera. Photos of your shop, your products and your logo help us make it look like yours. You can be in it too: send a voice recording and photos, and we use your own voice (cloned with AI), your face and your shop or office.","भिडियो खिच्नु पर्दैन। कोही क्यामेरा लिएर आउँदैन। पसल, सामान र लोगोको फोटो दिनुभयो भने विज्ञापन तपाईंकै जस्तो देखिन्छ। तपाईं आफैं पनि देखिन सक्नुहुन्छ: आवाजको रेकर्ड र फोटो पठाउनुहोस्, तपाईंकै आवाज (एआईले क्लोन गरेको), अनुहार र पसल वा अफिस राख्छौं।"],
  change:["You see a preview before the final file. Two rounds of small changes are included, three with Premium.","अन्तिम फाइलअघि प्रिभ्यू हेर्नुहुन्छ। दुई पटकसम्म साना परिवर्तन समावेश छ, प्रिमियममा तीन पटक।"],
  lang:["Either one. We do the voice and the captions in Nepali or in English.","दुवै हुन्छ। आवाज र क्याप्सन नेपाली वा अंग्रेजीमा बनाउन सक्छौं।"],
  about:["We're Traction Labs, a small studio in Kathmandu. We make short video ads, websites, chatbots and AI automations for Nepali businesses.","हामी Traction Labs, काठमाडौंको सानो स्टुडियो। नेपाली व्यवसायका लागि छोटा भिडियो विज्ञापन, वेबसाइट, च्याटबट र एआई अटोमेसन बनाउँछौं।"],
  contact:["Talk to the team any time:","टिमसँग जुनसुकै बेला कुरा गर्नुहोस्:"],
  free:["Yes. The ideas and the script are free and yours to keep. If you want us to make the ad, the team sends you the storyboard and the exact price on WhatsApp.","हो, आइडिया र स्क्रिप्ट निःशुल्क, तपाईंकै हुन्। हामीले बनाइदिऊँ भन्नुभयो भने टिमले ह्वाट्सएपमा स्टोरीबोर्ड र ठ्याक्कै मूल्य पठाउँछ।"],
  lost:["I'm not sure about that one yet. I can show our ads, tell you about websites and chatbots, or give you 3 free ad ideas. Or ask the team on WhatsApp.","यो कुरा मलाई थाहा भएन। म विज्ञापन देखाउन, वेबसाइट र च्याटबटबारे बताउन, वा ३ वटा आइडिया निःशुल्क दिन सक्छु। वा टिमलाई ह्वाट्सएपमा सोध्नुहोस्।"],
  sell:["Let's find your ad. What do you sell, and where?","तपाईंको विज्ञापन सोचौं। के बेच्नुहुन्छ, कहाँ?"],
  like:a => [`Good pick: "${a.title[0]}". Tell me about your business and I'll give you ideas like it. What do you sell, and where?`,`राम्रो रोजाइ: "${a.title[1]}"। तपाईंको व्यवसायबारे भन्नुहोस्, म यस्तै आइडिया दिन्छु। के बेच्नुहुन्छ, कहाँ?`],
  monthly:["Yes: 4 Advanced ads every month for Rs. 14,000 instead of Rs. 16,000. A new ad every week, new ideas every month, and you can stop any time. Leave your business name and WhatsApp and the team sets it up.","छ: हरेक महिना ४ एडभान्स्ड विज्ञापन, रु. १६,००० को सट्टा रु. १४,०००। हरेक हप्ता नयाँ विज्ञापन, हरेक महिना नयाँ आइडिया, जहिले पनि रोक्न मिल्छ। व्यवसायको नाम र ह्वाट्सएप छोड्नुहोस्, टिमले मिलाइदिन्छ।"],
  who:["Nice. Who buys from you most?","राम्रो। तपाईंकहाँ सबैभन्दा धेरै को किन्न आउँछन्?"],
  edge:["Why should they pick you and not the shop next door?","छेउको पसल छाडेर तपाईंकहाँ किन आउने?"],
  act:["Last one: after the ad, what should people do?","अन्तिम प्रश्न: विज्ञापन हेरेपछि मान्छेले के गरून्?"],
  back:["Back to your ad:","फेरि तपाईंको विज्ञापनमा:"],
  ideas:["Here are 3 ideas for you. Tap the one you like and I'll write the script.","यी ३ आइडिया तपाईंका लागि। मन परेको थिच्नुहोस्, म स्क्रिप्ट लेखिदिन्छु।"],
  done:["Here's your script. It's yours, free.","यो रह्यो तपाईंको स्क्रिप्ट। निःशुल्क, तपाईंकै हो।"],
  ask:["Want it as a real ad? Leave your WhatsApp number (and business name, if you like). The team sends you the storyboard, every scene as a picture, with the exact price.","यसलाई साँच्चैको विज्ञापन बनाऔं? ह्वाट्सएप नम्बर छोड्नुहोस् (चाहे व्यवसायको नाम पनि)। टिमले स्टोरीबोर्ड पठाउँछ: हरेक दृश्यको तस्बिर र ठ्याक्कै मूल्य।"],
  thanks:["Got it! The team will message you within a day.","पाएँ! टिमले एक दिनभित्र सम्पर्क गर्छ।"],
  oops:["I couldn't send that. Check your connection, or message us on WhatsApp.","पठाउन सकिनँ। इन्टरनेट जाँच्नुहोस्, वा ह्वाट्सएपमा म्यासेज गर्नुहोस्।"],
  badPhone:["Type a WhatsApp number (like 98XXXXXXXX) or an email.","ह्वाट्सएप नम्बर (जस्तै ९८XXXXXXXX) वा इमेल लेख्नुहोस्।"],
  name:["Business name (optional)","व्यवसायको नाम (ऐच्छिक)"], phone:["WhatsApp number or email","ह्वाट्सएप नम्बर वा इमेल"], send:["Send my storyboard","स्टोरीबोर्ड पठाउनुहोस्"], prebook:["Set up monthly","मासिक सुरु गर्नुहोस्"],
  wa:["WhatsApp us","ह्वाट्सएप गर्नुहोस्"],  copied:["Copied","कपी भयो"],
  idea:["Idea","आइडिया"],
  // what the input box suggests, one after another
  ph:[["What do you sell? e.g. momo shop in Patan","के बेच्नुहुन्छ? जस्तै: पाटनमा मःम पसल"],["I run a café in Jhamsikhel","म झम्सिखेलमा क्याफे चलाउँछु"],["I have a clothing shop in Durbarmarg","मेरो दरबारमार्गमा कपडा पसल छ"],["Or ask: how much is one ad?","वा सोध्नुहोस्: एउटा विज्ञापनको कति पर्छ?"]],
  sellPh:["e.g. Momo shop in Patan","जस्तै: पाटनमा मःम पसल"], wherePh:["e.g. Himalaya Momo, Patan","जस्तै: हिमालय मःम, पाटन"],
  where:["Nice. What's it called, and where is it?","राम्रो। नाम के हो, अनि कहाँ छ?"], bizH:["What's your business?","तपाईंको व्यवसाय के हो?"], orAsk:["Or ask Kat","वा क्याटलाई सोध्नुहोस्"], endPh:["e.g. Bakery in Bhaktapur","जस्तै: भक्तपुरमा बेकरी"], pickPh:["A, B or C?","A, B कि C?"], answerPh:["Or type your own answer…","वा आफ्नै उत्तर लेख्नुहोस्…"],
};
// business types: the first thing a visitor can tap, since the free ideas are the point of the page
const BIZ = [["Restaurant","रेस्टुरेन्ट"],["Clothing shop","कपडा पसल"],["Car rental","गाडी भाडा"],["Gym or salon","जिम वा सैलुन"],["Hotel","होटल"],["Product brand","प्रडक्ट ब्रान्ड"]];
// the global site (index.html): dollar prices and no Kathmandu examples; keep in step with pages.py GLOBAL and worker.js WORLD
let gx = t => t;
if (document.documentElement.dataset.region === 'global') {
  const W = [['Rs. 14,000/mo','$199/mo'],['Rs. 14,000','$199'],['Rs. 16,000','$236'],['Rs. 1,000','$15'],['Rs. 2,000','$29'],['Rs. 4,000','$59'],['Rs. 6,000','$89'],
    ['a small studio in Kathmandu','a small AI ad studio'],['for Nepali businesses','for small businesses'],['in Nepali or in English','in English'],
    ['momo shop in Patan','coffee shop in Austin'],['Momo shop in Patan','Coffee shop in Austin'],['Himalaya Momo, Patan','Corner Bean, Austin'],
    ['Hotel in Pokhara','Hotel in Lisbon'],['café in Jhamsikhel','bakery in Brooklyn'],['clothing shop in Durbarmarg','clothing store in Manchester'],['Bakery in Bhaktapur','Barbershop in Toronto']];
  gx = t => W.reduce((x, [a, b]) => x.split(a).join(b), t);
  for (const k in T) if (Array.isArray(T[k])) T[k] = Array.isArray(T[k][0]) ? T[k].map(q => [gx(q[0]), q[1]]) : [gx(T[k][0]), T[k][1]];
}
// chips: [intent, en, ne]
const MENU = [['script'],['work'],['price'],['services']];
const WANT = {web:'website', bot:'chatbot', auto:'automation'};   // also the lead's kind
const MORE = {work:['story','product','motion','script'], story:['product','motion','price','script'], product:['story','motion','price','script'], motion:['work','price','script'],
  price:['script','monthly','time','contact'], time:['price','script','contact'], ai:['work','film','price'], film:['ai','work','script'], change:['price','time','script'],
  lang:['work','price','script'], about:['work','services','contact'], contact:['work','price','script'], free:['script','price'], lost:['work','services','script','contact'],
  hi:['work','services','price','script'], projects:['web','bot','auto','contact'], services:['projects','web','bot','auto'], sent:['work','story','contact']};
const LABEL = {projects:['Show me something you built','तपाईंहरूले बनाएको देखाउनुहोस्'], work:['Show me your ads','तपाईंका विज्ञापन देखाउनुहोस्'], story:['Show the film-style ads','फिल्मजस्ता विज्ञापन देखाउनुहोस्'], product:['Show a product ad','प्रडक्ट विज्ञापन देखाउनुहोस्'], motion:['Show motion graphics','मोसन ग्राफिक्स देखाउनुहोस्'],
  price:['What does one ad cost?','एउटा विज्ञापनको कति पर्छ?'], script:['Give me 3 free ad ideas','मलाई ३ निःशुल्क आइडिया दिनुहोस्'], monthly:['Do you have monthly plans?','मासिक प्लान छ?'], services:['What else do you make?','अरू के बनाउनुहुन्छ?'], web:['I want a website','मलाई वेबसाइट चाहियो'], bot:['I want a chatbot','मलाई च्याटबट चाहियो'], auto:['I want an automation','मलाई अटोमेसन चाहियो'], time:['How fast is it ready?','कति दिनमा तयार हुन्छ?'],
  contact:['Talk to a person','मान्छेसँग कुरा गर्छु'], film:['Do I need to be filmed?','मलाई खिच्नुपर्छ?'], ai:['Is it made with AI?','एआईले बनाउनुहुन्छ?'], another:['Show me 3 other ideas','अरू ३ आइडिया देखाउनुहोस्'], copy:['Copy script','स्क्रिप्ट कपी']};
const CHIP_ICON = {projects:'right', script:'pen', work:'play', story:'play', product:'play', motion:'play', price:'tag', monthly:'tag', services:'chat', web:'right', bot:'chat', auto:'clock', time:'clock', contact:'chat', film:'chat', ai:'chat'};
const KIND = {story:['Funny story','रमाइलो कथा'], presenter:['Presenter','प्रस्तुतकर्ता']};   // the two sorts of ad, both at the Advanced price
const WHO = [['young','Students and young people','विद्यार्थी र युवा'],['family','Families','परिवार'],['office','Office workers','अफिस जाने मान्छे'],['tourist','Tourists and visitors','पर्यटक र पाहुना'],['all','Everyone nearby','वरपरका सबै']];
const EDGE = [['cheap','Cheaper','सस्तो'],['fast','Faster','छिटो'],['good','Better quality','राम्रो गुणस्तर'],['near','Closest','सबैभन्दा नजिक'],['only','Only one like it','यस्तो अरू छैन']];
const ACT = [['visit','Visit us','पसलमा आउन'],['msg','Message us','म्यासेज गर्न'],['call','Call us','फोन गर्न'],['order','Order online','अनलाइन अर्डर गर्न']];
const PERSON = {young:['a college student','कलेज पढ्ने भाइ'],family:['a busy mother','व्यस्त आमा'],office:['an office worker','अफिस जाने दाइ'],tourist:['a tourist','एक पर्यटक'],all:['a regular customer','एक जना ग्राहक']};
const EDGE_LINE = {cheap:['Same thing, less money.','उस्तै कुरा, कम पैसामा।'],fast:['Ready before your tea gets cold.','चिया सेलाउनुअघि नै तयार।'],good:['One try and you can tell.','एक पटकमै फरक थाहा हुन्छ।'],near:['Right around the corner.','यहीँ नजिकै।'],only:['Nobody else does it like this.','यस्तो अरू कसैले गर्दैन।']};
const ACT_LINE = {visit:['Come see us today.','आजै आउनुहोस्।'],msg:['Message us now.','अहिल्यै म्यासेज गर्नुहोस्।'],call:['Call us now.','अहिल्यै फोन गर्नुहोस्।'],order:['Order online today.','आजै अनलाइन अर्डर गर्नुहोस्।']};

// ---- the guided script builder: comic engines from our Tanmay Bhat PLAYBOOK, one locked action per shot ----
const cap = s => s[0].toUpperCase() + s.slice(1);
const ENGINES = [
 {name:['Small pain, made huge','सानो दुःख, ठूलो बनाएर'], title:x=>[`When ${x} goes wrong`,`${x} बिग्रिँदा`], beats:(x,p,e)=>[
  [`Close-up: ${p[0]} gets a bad ${x} somewhere else. A one-second silent stare.`,`क्लोजअप: ${p[1]}ले अर्कै ठाउँबाट नराम्रो ${x} पाउँछ। एक सेकेन्ड चुपचाप हेराइ।`,'(silence)','(चुपचाप)'],
  [`The bad ${x} follows them everywhere: the bus, the office, the dinner table.`,`त्यो नराम्रो ${x} जताततै पछ्याउँछ: बसमा, अफिसमा, खाना खाँदा।`,'"Every. Single. Day."','"हरेक। दिन।"'],
  [`It turns literal: a small grey cloud now rains on them, and only them.`,`अब साँच्चै देखिन्छ: सानो कालो बादल उसैमाथि मात्र पानी पार्छ।`,'"Why only me?"','"मलाई मात्र किन?"'],
  [`A friend turns the phone around: your business, your ${x}.`,`साथीले फोन घुमाएर देखाउँछ: तपाईंको व्यवसाय, तपाईंको ${x}।`,`"Go here. ${e[0]}"`,`"यहाँ जा। ${e[1]}"`],
  [`Smash cut: the cloud is gone. Same person, smiling, with your ${x}.`,`झट्ट कट: बादल हरायो। उही मान्छे, मुस्कुराउँदै, तपाईंको ${x}सँग।`,'(music swells)','(संगीत ठूलो हुँदै जान्छ)']]},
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
  [`Cut: the customer at your business, convinced. Didi nods from the back.`,`कट: ग्राहक तपाईंको व्यवसायमा, पूरै मनाइएको। पछाडिबाट दिदी टाउको हल्लाउनुहुन्छ।`,'(music swells)','(संगीत ठूलो हुँदै जान्छ)']]},
 {name:['Against type','स्वभावविपरीत'], title:x=>[`Even he smiled`,`उसले पनि हाँस्यो`], beats:(x,p,e)=>[
  [`A Loksewa topper who hasn't smiled in four years. Books, glasses, a grey room.`,`चार वर्षदेखि नहाँसेको लोकसेवा टपर। किताब, चस्मा, फुस्रो कोठा।`,'(clock ticking)','(घडीको टिकटिक)'],
  [`Friends try everything: jokes, memes, a dancing uncle. Nothing.`,`साथीहरूले सबै गरे: जोक, मिम, नाच्ने अंकल। केही भएन।`,'"Nothing works on him."','"यसलाई केही लाग्दैन।"'],
  [`Someone puts your ${x} in front of him. Everyone freezes.`,`कसैले उसको अगाडि तपाईंको ${x} राख्छ। सबै रोकिन्छन्।`,'(music cuts out)','(संगीत रोकिन्छ)'],
  [`The smallest smile. Then a big one. The friends gasp.`,`सानो मुस्कान। अनि ठूलो हाँसो। साथीहरू छक्क।`,'"Is he... smiling?"','"यो... हाँसेको हो?"'],
  [`Close-up on your ${x}, and the reason why.`,`तपाईंको ${x}को क्लोजअप, र कारण।`,`"${e[0]}"`,`"${e[1]}"`]]},
 {name:KIND.presenter, title:x=>[`Come, I'll show you`,`आउनुस्, देखाउँछु`], beats:(x,p,e)=>[
  [`A friendly presenter walks in and looks straight at the camera.`,`एक जना हँसिला प्रस्तुतकर्ता भित्र आउँछन्, सिधै क्यामेरामा हेर्छन्।`,`"${cap(x)}? Come, I'll show you."`,`"${x}? आउनुस्, म देखाउँछु।"`],
  [`Your ${x} up close, the best part first.`,`तपाईंको ${x} नजिकबाट, सबैभन्दा राम्रो कुरा पहिले।`,`"${e[0]}"`,`"${e[1]}"`],
  [`${cap(p[0])} asks the question everybody asks.`,`${p[1]}ले सबैले सोध्ने प्रश्न सोध्छ।`,'"Is it really like this every day?"','"साँच्चै सधैं यस्तै हो?"'],
  [`The presenter smiles and shows it once more.`,`प्रस्तुतकर्ता मुस्कुराउँदै फेरि देखाउँछन्।`,'"Every day. Come and see."','"सधैं। आफैं आएर हेर्नुस्।"'],
  [`Your place from outside, with the name and the address as text.`,`बाहिरबाट तपाईंको ठाउँ, नाम र ठेगाना टेक्स्टमा।`,'(music swells)','(संगीत ठूलो हुँदै जान्छ)']]},
];
const PRESENTER = ENGINES.length - 1;
const pick = (list, v) => list.find(c => c[0] === v);
const pair = (map, v) => map[v] || [v, v];   // typed answers are used as written
const clock = s => `0:${String(s).padStart(2,'0')}`;
// "Momo shop in Patan" -> "momo shop": the thing, without the place
const thing = s => { s = s.replace(/\s+(in|at|near|from)\s+.*$/i,'').replace(/^(a|an|the|my|our|i sell|we sell)\s+/i,'').trim() || s; return /^[A-Z]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1); };
function build(st, n, lang) {
  const g = ENGINES[n], x = thing(st.sell), p = PERSON[st.who] || ['a customer','एक जना ग्राहक'], w = (pick(WHO, st.who) || [0, st.who, st.who]).slice(1);
  const e = pair(EDGE_LINE, st.edge), a = pair(ACT_LINE, st.act), lens = [2,6,6,6,6], beats = []; let t = 0;
  g.beats(x, p, e, w.map(s => s.toLowerCase())).forEach((b, i) => { beats.push({t:clock(t), shot:b[lang], line:b[2+lang]}); t += lens[i]; });
  beats.push({t:clock(t), shot:lang ? `अन्तिम कार्ड: तपाईंको लोगो, अफर र "${a[1]}"` : `End card: your logo, your offer and "${a[0]}"`, line:`"${a[lang]}"`});
  return {title:g.title(x)[lang], engine:g.name[lang], beats, len:clock(t + 4)};
}
// quick self-check (localhost only): every engine fills every slot in both languages
if (['localhost','127.0.0.1'].includes(location.hostname)) ENGINES.forEach((_, i) => [0,1].forEach(lg => { const s = JSON.stringify(build({sell:'Momo shop in Patan', who:'young', edge:'cheap', act:'visit'}, i, lg)); console.assert(!/undefined|\$\{/.test(s), 'kat engine', i, lg, s); }));

// ---- the router: first match wins, so the specific questions sit above the broad ones ----
const ROUTES = [
  ['film', /\b(my|own|clone|cloning)\b.{0,20}\b(voice|face)\b(?! ?(cream|wash|pack|mask|serum|care|product))|voice.?clon|(मेरै|मेरो|आफ्नै).{0,12}(आवाज|अनुहार)/],
  ['projects', /\btung\b|dream ?crafter|(your|past|previous|other|old) (projects?|websites?|sites?|products?|apps?)\b|(websites?|sites?|apps?|systems?|something|what) (that )?you('ve| have)? (made|built)|प्रोजेक्ट/],
  ['bot', /chat\s?-?bots?\b|auto.?reply|\bbots?\b|च्याटबट|च्याट बट/],
  ['web', /\bback-?end\b|admin panel|(booking|order|stock|inventory|billing|management|hotel|school|clinic|pos|crm|erp) (system|software)|(do you (make|build)|can you (make|build)|(i|we) (need|want)|(make|build) me) (a |an |some )?(system|software|app)\b|सिस्टम|सफ्टवेयर|ब्याकएन्ड/],
  ['web', /web\s?-?(site|page|app)|landing page|\bblog|newsletter|online store|वेबसाइट|वेब साइट|ब्लग|न्युजलेटर/],
  ['auto', /automat|अटोमेसन|अटोमेशन|स्वचालित/],
  ['services', /\bservices?\b|what (else )?(do|can) you (do|make|offer|build)|what else|सेवा|के के (गर्|बनाउ)|अरू के/],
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
const PRICE = ROUTES.find(r => r[0] === 'price')[1];
const route = s => { s = s.toLowerCase().trim(); return ROUTES.find(([, re]) => re.test(s))?.[0] || 'lost'; };
// self-check (localhost only): a few real questions land where they should
if (['localhost','127.0.0.1'].includes(location.hostname)) [['show me your cinematic stuff','story'],['How much is one ad?','price'],['I sell momos in Patan','sell'],['कति पर्छ?','price'],
  ['do i need to be filmed','film'],['kati din lagcha','time'],['your whatsapp number?','contact'],['show me your works','work'],['namaste','hi'],['asdf','lost'],['motion graphics','motion'],['monthly plan?','monthly'],['I want a website for my shop','web'],['च्याटबट कति पर्छ?','bot'],['can you automate my replies','auto'],['what do you make?','services'],['can you use my own voice and face','film']]
  .forEach(([q, want]) => console.assert(route(q) === want, 'kat route', q, route(q), want));

// ---- state: the whole chat lives in localStorage, so a reload keeps it ----
const log = $('#log'), chipsBox = $('#chips'), input = $('#askIn');
let S = {}; try { S = JSON.parse(store.get('tl_kat2')) || {}; } catch {}
S.log ??= [];
const save = () => store.set('tl_kat2', JSON.stringify(S));
const tx = k => T[k][L];
const FLOW = ['sell','who','edge','act'];
const chatting = () => $('#stage').classList.toggle('chatting', S.log.length > 0);
// the chat is one screen tall and its thread scrolls inside it; bring the chat into view, then the thread to its end
const stick = () => { if (log.scrollHeight - log.scrollTop - log.clientHeight < 160) log.scrollTop = log.scrollHeight; };
const scroll = () => requestAnimationFrame(() => { log.scrollTo({top: log.scrollHeight, behavior: calm ? 'auto' : 'smooth'}); });

// ---- while Kat thinks: a thinking orb (thinking-orbs, libraries.dev) and Claude-style words; then his reply types out word by word ----
const VERBS = [['Discombobulating','Articulating','Brainstorming','Scheming','Percolating','Storyboarding','Chiya-brewing','Momo-folding','Plot-twisting','Punchlining','Clapperboarding','Daydreaming','Noodling','Riffing'],
  ['सोच्दैछु','दिमाग खियाउँदै','कथा बुन्दै','चिया पकाउँदै','मःम बेर्दै','ट्विस्ट खोज्दै','जोक मिलाउँदै','स्टोरीबोर्ड कोर्दै','मसला मिलाउँदै','आइडिया पकाउँदै']];
let orbJs; const orbReady = () => orbJs ??= new Promise((ok, no) => { const s = el('script'); s.src = 'kat/vendor/orb.js?v=85ee75b0'; s.onload = ok; s.onerror = no; document.head.append(s); }).catch(() => {});
function thinker() { const li = el('li','typing thinking'), orb = el('span','orb'), w = el('span','verb'), vs = VERBS[L]; let i = Math.floor(Math.random() * vs.length);
  const show = () => { w.textContent = vs[i] + '…'; w.style.animation = 'none'; void w.offsetWidth; w.style.animation = ''; }; show();
  li.append(orb, w); log.append(li); chatting(); scroll();
  orbReady().then(() => li.isConnected && window.mountOrb?.(orb, {state:'composing', size:20, theme:'light', color:'#1E9BD7', paused:calm}));
  const t = setInterval(() => { i = (i + 1) % vs.length; show(); }, 2200);
  return () => { clearInterval(t); window.mountOrb?.(orb, null); li.remove(); }; }
// one line of a reply: **bold**, and script beats "0-2s | shot | line" as a row
const fmtLine = t => { if (/^\s*\d+\s*[-–]\s*\d+\s*s\s*\|/.test(t)) { const p = el('p','ln beat'); t.split('|').slice(0, 3).forEach((x, i) => p.append(el('span', ['bt','bs','bq'][i], x.trim()))); return p; }
  const p = el('p','ln'); t.split(/\*\*(.+?)\*\*/).forEach((x, i) => p.append(i % 2 ? el('b','', x) : x)); return p; };
const fmt = (box, text) => { box.replaceChildren(...text.split('\n').map(l => l.trim() ? fmtLine(l) : el('i','gap'))); return box; };
// types text into box a word at a time (faster when far behind); each finished line gets its formatting
function typeOut(box) { let q = '', line = null, cur = '', ended = false, busy = false, done;
  const end = new Promise(r => done = r);
  const close = () => { if (line) line.replaceWith(fmtLine(cur)); else if (cur === '' && box.lastChild && box.lastChild.className !== 'gap') box.append(el('i','gap')); line = null; cur = ''; };
  const tick = () => { const m = q.match(/^(\n|[^\S\n]*[^\s]+[^\S\n]*)/);
    if (!m) { busy = false; if (ended) { if (line) close(); done(); } return; }
    q = q.slice(m[0].length); busy = true;
    if (m[0] === '\n') close(); else { if (!line) { line = el('p','ln'); box.append(line); } cur += m[0]; line.append(el('span','w', m[0])); stick(); }
    setTimeout(tick, calm ? 0 : q.length > 240 ? 6 : 26); };
  return {push(t) { q += t; if (!busy) tick(); }, end() { ended = true; if (!busy) tick(); return end; }}; }

// ---- cards Kat can pull into the chat; drawn from data, so they survive a reload ----
const CARDS = {
  work:() => grid(ADS.map(adCard)), story:() => grid(ADS.filter(a => a.kind === 'story').map(adCard)), product:() => grid(ADS.filter(a => a.kind === 'product').map(adCard), 'one'),
  motion:() => { const g = el('div','motions'); MOTION.forEach(m => g.append(motionCard(m))); return g; },
  price:() => { const ul = el('ul','prices');
    [[['Basic','बेसिक'],['from Rs. 2,000','रु. २,००० देखि'],['A simple ad for one offer: pictures, text and music. About 6 scenes.','एउटा अफरका लागि साधारण विज्ञापन: तस्बिर, टेक्स्ट र संगीत। करिब ६ दृश्य।']],
     [['Advanced','एडभान्स्ड'],['from Rs. 4,000','रु. ४,००० देखि'],['A full ad, a funny story or a presenter, with voice, people, captions and your logo. About 12 scenes.','पूरा विज्ञापन, रमाइलो कथा वा प्रस्तुतकर्ता: आवाज, पात्र, क्याप्सन र तपाईंको लोगो। करिब १२ दृश्य।'],1],
     [['Premium','प्रिमियम'],['from Rs. 6,000','रु. ६,००० देखि'],['A bigger story with more places and people, plus a 15-second short version. 18 scenes or more.','बढी ठाउँ र पात्र भएको ठूलो कथा, साथमा १५ सेकेन्डको छोटो भिडियो। १८ वा बढी दृश्य।']],
     [['Monthly','मासिक'],['Rs. 14,000/mo','रु. १४,०००/महिना'],['4 Advanced ads every month, a new one every week. Stop any time.','हरेक महिना ४ एडभान्स्ड विज्ञापन, हरेक हप्ता एउटा नयाँ। जहिले पनि रोक्न मिल्छ।']]]
     .forEach(([n, a, p, best]) => { const li = el('li', best ? 'best' : ''); li.append(el('b','', n[L]), el('strong','', gx(a[L])), el('p','', p[L])); ul.append(li); });
    return ul; },
  projects:() => { const ul = el('ul','contacts');
    [['tung','Tung', L ? 'एआई मार्केटिङ इन्टर्न' : 'AI marketing intern'], ['dream-crafter','Dream Crafter', L ? 'ब्राउजरमै एआई भिडियो' : 'AI videos in the browser']]
     .forEach(([id, name, sub]) => { const li = el('li'), a = el('a'); a.href = `/demo/${id}/`; a.target = '_blank'; a.rel = 'noopener'; a.append(el('b','', name), el('small','', sub)); li.append(a); ul.append(li); });
    return ul; },
  contact:() => { const ul = el('ul','contacts');
    [['wa', wa(L ? 'नमस्ते Traction Labs!' : 'Namaste Traction Labs!'), 'WhatsApp', '+977 971-4806425'], ['phone','tel:+9779714806425', L ? 'फोन' : 'Call', '+977 971-4806425'],
     ['wa','https://wa.me/9779717904580','WhatsApp 2','+977 971-7904580'], ['phone','tel:+9779717904580', L ? 'फोन २' : 'Call 2', '+977 971-7904580'],
     ['mail','mailto:tractionlabs123@gmail.com','Email','tractionlabs123@gmail.com'], ['ig','https://www.instagram.com/tractionlabs.studio/','Instagram','@tractionlabs.studio'],
     ['fb','https://www.facebook.com/profile.php?id=61597248477298','Facebook','Traction Labs']]
     .forEach(([k, href, name, sub]) => { const li = el('li'), a = el('a'); a.href = href; if (!href.startsWith('tel') && !href.startsWith('mailto')) { a.target = '_blank'; a.rel = 'noopener'; }
       a.append(el('b','', name), el('small','', sub)); li.append(a); ul.append(li); });
    return ul; },
};
function grid(items, cls = '') { const g = el('div','ads ' + cls); g.append(...items); return g; }

function scriptCard(sc) {
  const card = el('div','script'), ol = el('ol','beats');
  card.append(el('span','eng', `${tx('idea')}: ${sc.engine}`), el('b','', sc.title));
  sc.beats.forEach(b => { const li = el('li'); li.append(el('span','t', b.t), el('p','', b.shot), el('q','', b.line.replace(/^"|"$/g,''))); ol.append(li); });
  card.append(ol); return card;
}
// three ideas, A B C: tap one and Kat writes its script; tapping another one later writes that one
function ideaList(m) { const box = el('div','idea-list');
  m.list.forEach((x, i) => { const b = el('button'); b.type = 'button'; b.ariaPressed = String(m.pick === i);
    b.append(el('i','','ABC'[i]), el('small','', KIND[x.kind]?.[L]), el('b','', x.title), el('p','', x.idea)); b.onclick = () => choose(m, i, box); box.append(b); });
  return box; }
function draw(m) { const li = el('li', m.k === 'ai' ? 'bot ai' : m.k);
  if (m.k === 'script') li.append(scriptCard(m.sc)); else if (m.k === 'ideas') li.append(ideaList(m)); else if (m.k === 'card') li.append(CARDS[m.card]()); else if (m.k === 'ai') li.append(fmt(el('div','msg'), m.text)); else li.textContent = m.text;
  log.append(li); }
function add(m) { S.log.push(m); save(); draw(m); chatting(); scroll(); }
// Kat "types" for a moment with his clapper talking, then the line appears
const heard = t => { $('#said').textContent = t; };   // screen readers hear each finished reply once, not every typed word
const say = (text, ms = 550) => new Promise(r => { const stop = thinker(); KAT.mood('talk');
  setTimeout(async () => { stop(); const li = el('li','bot'); log.append(li); const t = typeOut(li); t.push(text); await t.end();
    S.log.push({k:'bot', text}); save(); heard(text); KAT.mood('idle'); r(); }, calm ? 0 : ms); });
const card = name => add({k:'card', card:name});
const me = text => { chips([]); add({k:'me', text}); };   // a tapped or typed message clears the old follow-ups

// ---- chips under the thread + what the input box means right now ----
const follow = el('li','follow');
function chips(list) { const had = chipsBox.contains(document.activeElement) && document.activeElement.matches(":focus-visible"); /* keyboard only: a tap must not pop the phone keyboard */ chipsBox.textContent = '';
  list.forEach(([label, fn, cls, ic], n) => { if (!fn) { const h = el('span','hd' + (cls ? ' ' + cls : '')); h.append(el('i','', label)); h.style.setProperty('--i', n); return chipsBox.append(h); }
    const b = el('button','chip' + (cls ? ' ' + cls : ''), label); b.style.setProperty('--i', n); b.type = 'button'; b.onclick = fn; if (ic) b.prepend(icon(ic)); chipsBox.append(b); });
  if (!S.log.length) { follow.remove(); $('#ask').after(chipsBox); }
  else if (list.length) { follow.append(chipsBox); log.append(follow); } else follow.remove();
  if (had) (chipsBox.querySelector('button') || $('#askIn')).focus({preventScroll:true}); }   // keyboard users keep their place
const bizChips = () => [[tx('bizH')], ...BIZ.map(b => [b[L], () => noAI ? (me(b[L]), startScript(null, null, b[L])) : FLOW.includes(S.step) ? local(b[L]) : talk(b[L]), 'biz'])];   // mid-script a tap answers the question, like typing
const ask = key => [LABEL[key][L], () => { me(LABEL[key][L]); answer(key); }, key === 'script' ? 'main' : '', CHIP_ICON[key]];
const menu = (keys = MENU.map(m => m[0])) => { input.placeholder = T.ph[0][L];
  chips(S.log.length ? keys.map(ask) : [...bizChips(), ['', null, 'br'], [tx('orAsk'), null, 'inl'], ...['services','work','price'].map(k => { const a = ask(k); a[2] = 'link'; a[3] = null; return a; })]); };
function step() {   // show the chips the current step needs
  input.placeholder = S.step === 'lead' ? tx('phone') : S.step === 'sell' ? tx(S.biz ? 'wherePh' : 'sellPh') : FLOW.includes(S.step) ? tx('answerPh') : S.step === 'pick' ? tx('pickPh') : T.ph[0][L];
  const opt = list => chips(list.map(c => [c[1+L], () => reply(c[0], c[1+L])]));
  if (S.step === 'sell') chips(S.biz ? [] : bizChips().slice(1));
  else if (S.step === 'who') opt(WHO); else if (S.step === 'edge') opt(EDGE); else if (S.step === 'act') opt(ACT);
  else if (S.step === 'need') { chips([]); input.placeholder = tx('needPh'); }
  else if (S.step === 'pick') chips([[LABEL.another[L], () => ideas(true)]]);
  else if (S.step === 'lead') { chips([]); if (!$('#log .lead')) leadForm(); }
  else if (S.step === 'done') doneChips();
  else menu(MORE[S.last] || undefined);
}

// ---- answers ----
async function answer(key, text) {
  S.last = key; save();
  if (key === 'sell') return startScript(text);
  if (key === 'script') return startScript();
  if (WANT[key]) { S.want = key; S.kind = WANT[key]; S.need = null; await say(tx(key)); S.step = 'need'; save(); if (!phone.matches) input.focus(); return step(); }
  if (key === 'monthly') { S.kind = 'monthly'; await say(tx('monthly')); S.step = S.phone || S.email ? null : 'lead'; save(); return step(); }
  const shows = key === 'story' || key === 'work' || key === 'product';
  KAT.mood(key === 'lost' ? 'confused' : key === 'hi' ? 'wave' : shows ? 'walking' : 'talk'); // he walks off to fetch the work
  await say(tx(key));
  if (CARDS[key]) card(key);
  if (shows) setTimeout(() => KAT.mood('yay'), 1600);
  if (key === 'story') KAT.scene('film'); if (key === 'price' || key === 'monthly') KAT.scene('price');
  if (FLOW.includes(S.step)) { await say(`${tx('back')} ${tx(S.step)}`, 300); } // a side question mid-script, then back on track
  step();
}
// what they need (website, chatbot, automation), without AI: keep the sentence, then ask for a number. A known number gets the lead right away.
async function needed(v) { me(v); S.need = v; S.want = null; save();
  if (S.phone || S.email) { const ok = await sendLead(S.name || '', {phone:S.phone, email:S.email}); await say(tx(ok ? 'thanks' : 'oops')); S.step = null; S.last = 'sent'; } else { await say(tx('needAsk')); S.step = 'lead'; }
  save(); step(); }
// typed or tapped answer while writing a script
async function reply(v, shown = v) { me(shown); const k = S.step; S[k] = k === 'sell' && S.biz ? `${S.biz}: ${v}` : v; save();
  const next = FLOW[FLOW.indexOf(k) + 1];
  if (next) { S.step = next; save(); await say(tx(next)); step(); } else ideas(); }

async function startScript(sell, like, biz) {
  const keep = {name:S.name, phone:S.phone, email:S.email}; Object.assign(S, {sell:null, who:null, edge:null, act:null, sc:null, idea:null, want:null, need:null, like, biz, kind: like ? 'like' : 'script'}, keep);
  S.step = 'sell'; save();
  if (sell) { S.sell = sell; S.step = 'who'; save(); await say(tx('who')); }
  else await say(like ? T.like(ADS.find(a => a.id === like))[L] : tx(biz ? 'where' : 'sell'));
  step(); if (!phone.matches) input.focus();
}

const post = (path, more) => fetch(path, {method:'POST', signal:AbortSignal.timeout(25000), headers:{'content-type':'application/json'}, body:JSON.stringify({sell:S.sell, who:S.who, edge:S.edge, act:S.act, lang:L, region:document.documentElement.dataset.region || 'np', n:S.n, like:S.like, ...more})}).then(r => r.ok ? r.json() : null).catch(() => null);
const thinks = () => { S.step = 'busy'; save(); chips([]); KAT.mood('think'); KAT.scene('think', 8000); return thinker(); };
const pause = got => new Promise(r => setTimeout(r, got || calm ? 0 : 900));   // the formulas are instant; a short think reads better

// 1. three ideas to pick from: two funny stories and a presenter
async function ideas(again) { const stop = thinks();
  S.n = again ? (S.n ?? 0) + 2 : Math.floor(Math.random() * PRESENTER);
  let list = (await post('/api/ideas'))?.ideas; if (list?.length !== 3) list = null; await pause(list); stop();
  list ??= [S.n % PRESENTER, (S.n + 1) % PRESENTER, PRESENTER].map(e => { const sc = build(S, e, L); return {title:sc.title, kind:e === PRESENTER ? 'presenter' : 'story', idea:`${sc.beats[0].shot} ${sc.beats[1].shot}`, e}; });
  await say(tx('ideas'), 0); add({k:'ideas', list}); S.step = 'pick'; save(); KAT.mood('yay'); step(); }
function choose(m, i, box) { if (S.step === 'busy') return; m.pick = i; [...box.children].forEach((b, k) => b.ariaPressed = String(k === i));
  $('#log .lead')?.closest('li').remove(); S.idea = m.list[i]; me(`${'ABC'[i]}: ${S.idea.title}`); write(); }

// 2. the script for the idea they picked
async function write() { const again = !!S.sc;
  const stop = thinks();
  // skeleton handoff: the empty script card waits in place, then the real one fades in exactly there
  const ghost = el('li','bot bonewait'), bones = el('div','script bones'); bones.ariaHidden = 'true'; for (let k = 0; k < 11; k++) bones.append(el('i')); ghost.append(bones); log.append(ghost);
  let sc = await post('/api/script', {idea:S.idea}); if (!sc?.beats?.length) sc = null; await pause(sc);
  stop(); ghost.remove(); sc ??= build(S, S.idea.e ?? (S.idea.kind === 'presenter' ? PRESENTER : S.n % PRESENTER), L); S.sc = sc; add({k:'script', sc});
  if (!calm) { const li = log.lastChild; li.classList.add('handoff'); li.firstChild.append(bones); setTimeout(() => bones.remove(), 450); } KAT.mood('yay');
  if (!S.phone && !S.email) { await say(tx(again ? 'ask' : 'done'), 400); if (!again) await say(tx('ask')); S.step = 'lead'; } else S.step = 'done';
  save(); step(); }

const text = sc => `${sc.title} (${sc.engine})\n\n` + sc.beats.map(b => `${b.t}  ${b.shot}\n      ${b.line}`).join('\n') + '\n\nTraction Labs · tractionlabs.tech';
function leadForm() { const li = el('li','bot'), f = el('form','lead'), err = el('p','err'), n = el('input'), p = el('input'), b = el('button','btn', S.kind === 'monthly' ? tx('prebook') : tx(Object.values(WANT).includes(S.kind) ? 'needSend' : 'send'));
  n.maxLength = 60; n.autocomplete = 'organization'; n.placeholder = 'Himal Momo'; n.value = S.name || '';
  p.maxLength = 120; p.autocomplete = 'tel'; p.inputMode = 'tel'; p.placeholder = '98XXXXXXXX'; p.type = 'tel'; b.type = 'submit'; err.setAttribute('role','alert');
  f.onsubmit = async e => { e.preventDefault(); const name = n.value.trim(), c = contactIn(p.value);
    if (!c) { err.textContent = tx('badPhone'); p.focus(); return; }
    // button to progress: the button shrinks to a ring while it sends, then shows a tick (or turns back on an error)
    b.disabled = true; b.ariaBusy = 'true'; err.textContent = ''; b.style.width = b.offsetWidth + 'px'; void b.offsetWidth; b.classList.add('prog');
    const ok = await sendLead(name, c);
    if (ok) { b.classList.add('ok'); await new Promise(r => setTimeout(r, calm ? 0 : 750)); } else { b.classList.remove('prog'); setTimeout(() => b.style.width = '', 350); }
    b.disabled = false; b.ariaBusy = 'false';
    if (!ok) { err.textContent = tx('oops'); const a = el('a','text', tx('wa')); a.href = wa(`Namaste Traction Labs! ${[name, sellOf()].filter(Boolean).join(', ')}`); a.target = '_blank'; a.rel = 'noopener'; err.append(' ', a); return; }
    S.name = name; li.remove(); me([name, c.phone ? '+' + c.phone : c.email].filter(Boolean).join(' · ')); KAT.mood('love'); KAT.scene('party', 30000); await say(tx('thanks')); S.step = 'done'; S.last = 'sent'; save(); step(); };
  const ln = el('label', '', tx('name')), lp = el('label', '', tx('phone')); ln.append(n); lp.append(p); f.append(ln, lp, b, err); /* visible labels, not just placeholders */ li.append(f); log.append(li); scroll(); }
// a WhatsApp number or an email, from the form or typed anywhere in the chat
const DEV = '०१२३४५६७८९';
function contactIn(v) { v = v.replace(/[०-९]/g, d => DEV.indexOf(d));
  const email = v.match(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i)?.[0]; if (email) return {email};
  const m = v.match(/\+?\d[\d\s-]{8,18}\d/g) || [];
  for (const raw of m) { let d = raw.replace(/\D/g, '');
    if (/^9[678]\d{8}$/.test(d)) d = '977' + d;   // Nepali mobile typed without the country code
    if (/^9779[678]\d{8}$/.test(d) || (raw[0] === '+' && !d.startsWith('977') && d.length >= 10 && d.length <= 15 && !/^(\d)\1+$/.test(d))) return {phone:d}; }
  return null; }
const hist = () => S.log.flatMap(m => m.k === 'me' ? [{role:'user', text:m.text}] : m.k === 'bot' || m.k === 'ai' ? [{role:'assistant', text:m.text}]
  : m.k === 'ideas' ? [{role:'assistant', text:m.list.map((x, i) => `${'ABC'[i]}. ${x.title} (${KIND[x.kind]?.[0]}): ${x.idea}`).join('\n')}] : m.k === 'script' ? [{role:'assistant', text:text(m.sc)}] : m.k === 'card' ? [{role:'assistant', text:`(showed the ${m.card} cards)`}] : []);
const sellOf = () => S.need || S.sell || S.log.find(m => m.k === 'me')?.text || '';
const sendLead = (name, c) => fetch('/api/lead', {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({name, ...c, sell:sellOf(), who:S.who, edge:S.edge, act:S.act, lang:L, region:document.documentElement.dataset.region || 'np',
  kind:S.kind === 'monthly' || Object.values(WANT).includes(S.kind) ? S.kind : S.sc || noAI ? S.kind || 'script' : 'chat', like:S.like, plan:S.plan, script:hist().map(m => (m.role === 'user' ? 'Visitor: ' : 'Kat: ') + m.text).join('\n\n').slice(-3500)})})
  .then(r => { if (r.ok) { S.phone = c.phone || S.phone; S.email = c.email || S.email; S.told = S.kind; save(); } return r.ok; }, () => false);

// ---- Kat with Claude: /api/chat streams his reply; [[...]] tags at the end are things to show ----
let noAI = false;   // no API key or daily cap: scripted Kat for the rest of this visit
const TAG = /\[\[(\w+)(?::([^\]]*))?\]\]/g;
async function talk(v) {
  me(v); const c = !S.phone && !S.email && contactIn(v); if (c) sendLead(S.name || '', c);   // a number typed into the chat is a lead too
  S.step = 'busy'; save(); KAT.mood('think'); document.body.classList.add('kat-busy');
  const stop = thinker(); let full = '', shown = 0, li = null, out = null, res;
  try { res = await fetch('/api/chat', {method:'POST', signal:AbortSignal.timeout(30000), headers:{'content-type':'application/json'}, body:JSON.stringify({msgs:hist(), lang:L, region:document.documentElement.dataset.region || 'np'})}); } catch {}
  if (res?.ok && res.headers.get('content-type')?.startsWith('text/plain')) { const rd = res.body.getReader(), dec = new TextDecoder();
    for (;;) { let r; try { r = await rd.read(); } catch { break; } if (r.done) break;
      full += dec.decode(r.value, {stream:true});
      let vis = full.split('[[')[0]; if (vis.endsWith('[')) vis = vis.slice(0, -1);
      if (!li && vis.trim()) { stop(); li = el('li','bot ai'); const box = el('div','msg'); li.append(box); log.append(li); out = typeOut(box); KAT.mood('talk'); }
      if (out && vis.length > shown) { out.push(vis.slice(shown)); shown = vis.length; } } }
  else if (res?.ok) { const j = await res.json().catch(() => null); if (j?.fallback) noAI = true; }
  stop(); document.body.classList.remove('kat-busy');
  const said = full.replace(TAG, '').trim(), tags = [...full.matchAll(TAG)].map(t => [t[1], t[2] || '']);
  if (!said || tags.some(t => t[0] === 'error')) {   // no Claude, or cut off mid-reply (no key, daily cap or an error): Kat's own router answers instead
    li?.remove(); S.log.pop(); [...log.querySelectorAll('.me')].pop()?.remove(); S.step = null; save(); return local(v); }
  if (out) await out.end(); fmt(li.firstChild, said);
  S.log.push({k:'ai', text:said}); heard(said); S.step = S.want = S.last = null; save(); KAT.mood('yay'); setTimeout(() => KAT.mood('idle'), 1500);
  let next = [];
  for (const [k, a] of tags) {
    if (k === 'show' && CARDS[a]) { card(a); if (a === 'price') KAT.scene('price'); }
    else if (k === 'form') { if (Object.values(WANT).includes(a)) S.kind = a; if (!S.phone && !S.email) S.step = 'lead'; else if (S.kind === a && S.told !== a) sendLead(S.name || '', {phone:S.phone, email:S.email}); save(); }   // number already known: the team still hears about the new wish, once
    else if (k === 'chips') next = a.split('|').map(x => x.trim()).filter(Boolean).slice(0, 3); }
  if (S.step === 'lead') return step();
  chips(next.length ? next.map(x => [x, () => talk(x)]) : ['work','price'].map(ask));
}

function doneChips() { const list = [];
  if (S.sc) { list.push([LABEL.another[L], () => ideas(true)]); const c = [LABEL.copy[L], e => navigator.clipboard?.writeText(text(S.sc)).then(() => e.target.textContent = tx('copied'))]; list.push(c); }
  S.step = null; save(); chips([...list, ...(MORE.sent).map(ask)]); }

// ---- the input box ----
$('#ask').onsubmit = e => { e.preventDefault(); const v = input.value.trim();
  if (!v) { input.focus(); KAT.mood('talk'); setTimeout(() => KAT.mood('idle'), 700); return; }
  if (S.step === 'busy') return; input.value = '';
  if (S.step === 'pick' && /^[abc]$/i.test(v)) return $$('#log .idea-list').pop().children['abc'.indexOf(v.toLowerCase())].click();
  if (noAI || FLOW.includes(S.step)) local(v); else talk(v);   // talk() falls back to local() by itself
};
function local(v) {   // Kat's own keyword router, used when Claude is off
  let key = route(v);
  // "how much is a website?": the price comes after a meeting, never the ad packages
  if ((WANT[key] || S.want) && PRICE.test(v.toLowerCase()) && /\?|how much|kati|कति/i.test(v)) { if (WANT[key]) { S.want = key; S.kind = WANT[key]; } me(v); say(tx('quote')).then(() => { S.step = 'need'; save(); step(); }); return; }
  if (S.want && !(v.includes('?') && ['price','time','contact','work','services'].includes(key))) return needed(v);
  if (key === 'lost' && !S.log.length && !v.includes('?')) key = 'sell';   // the first thing typed is most likely the business
  // mid-script, typed text is the answer unless it is clearly a question for Kat
  if (FLOW.includes(S.step) && (S.step === 'sell' || !['price','work','story','product','motion','contact','time','film','ai','monthly','web','bot','auto','services'].includes(key) || !/\?|show|kati|कति/.test(v.toLowerCase()))) return reply(v);
  me(v); answer(key, v);
}
input.addEventListener('focus', () => KAT.mood('think')); input.addEventListener('blur', () => KAT.mood('idle'));
// the placeholder walks through a few example questions while the box is empty and idle
let phI = 0; if (!calm) setInterval(() => { if (document.activeElement !== input && !input.value && !S.step) { phI = (phI + 1) % T.ph.length; input.placeholder = T.ph[phI][L]; } }, 3200);

// "I want one like this" in the player starts a script that copies that ad
$('#pWa').onclick = () => { const id = $('#pWa').dataset.like; $('#player').close(); me(L ? 'मलाई पनि यस्तै चाहियो' : 'I want one like this'); startScript(null, id); };
// the box at the end of the page: what you sell, straight into a script
$('#endAsk').onsubmit = e => { e.preventDefault(); const f = $('#endIn'), v = f.value.trim(); if (!v || S.step === 'busy') return f.focus(); f.value = ''; window.katOpen?.(); if (noAI) { me(v); startScript(v); } else talk(v); };
// hold to confirm: New chat deletes the conversation, so it takes a 0.9 s hold (mouse, touch, Enter or Space).
// Screen readers send a plain click: the first one explains, a second one clears.
{ const b = $('#newChat'), lbl = b.querySelector('span'); let hold = 0, back, armed = false;
  const name = on => lbl.textContent = on ? (L ? 'मेटाउन थिचिराख्नुहोस्' : 'Hold to clear') : (L ? NE : EN).newChat;
  const up = () => { if (!hold) return false; clearTimeout(hold); hold = 0; b.classList.remove('holding'); armed = true; clearTimeout(back); back = setTimeout(() => { armed = false; name(0); }, 2000); return true; };
  const wipe = () => { clearTimeout(back); armed = false; name(0); newChat(); if (!phone.matches) input.focus(); };
  const down = () => { if (hold || S.step === 'busy') return; clearTimeout(back); name(1); b.classList.add('holding'); hold = setTimeout(() => { up(); wipe(); }, 900); };
  b.onpointerdown = e => { if (e.button === 0) down(); }; b.onpointerup = b.onpointerleave = b.onpointercancel = b.onblur = up; b.oncontextmenu = e => e.preventDefault();
  b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) down(); } }; b.onkeyup = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); up(); } };
  b.onclick = e => { if (e.detail || S.step === 'busy') return; if (armed) wipe(); else { name(1); heard(L ? 'मेटाउन फेरि थिच्नुहोस्' : 'This clears the chat. Press again to confirm.'); hold = 1; up(); } }; }
const newChat = () => { if (S.step === 'busy') return; const keep = {name:S.name, phone:S.phone, email:S.email}; S = {log:[], ...keep}; save(); log.textContent = ''; chatting(); start(); };

window.katAsk = (key, plan) => { window.katOpen?.(); if (S.step === 'busy') return; if (plan) { S.plan = plan; save(); } ask(key)[1](); }; // buttons on the page below start the same answers as the chips
function start() { if (S.log.length) { S.log = S.log.filter(m => { try { draw(m); return true; } catch { return false; } }); chatting(); if (S.step === 'busy') S.step = noAI ? (S.sc ? 'done' : 'act') : null; step(); scroll(); } else menu(); }
document.addEventListener('lang', () => { $('#endIn').placeholder = tx('endPh'); if (!S.step) menu(MORE[S.last]); else step(); });
setLang(); start();
{ const k = location.hash.match(/^#kat-(web|bot|auto)$/)?.[1]; if (k) { history.replaceState(null, '', location.pathname); window.katAsk(k); } }   // the buttons on /services
})();
