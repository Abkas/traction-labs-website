// ---- things the team edits ----
const PHONE = '9779714806425';

// The ads: work/<id>.mp4 (1080p), work/<id>-720.mp4 (phones), clips/<id>.mp4 + .jpg (short silent loop and its still).
// kind: story | product. Made-up shops must say "Demo".
// g:1 = an ad for the global site (tractionlabs.tech); the rest show on the Nepal site (/np).
const ADS = [
  {id:'tea-news', kind:'story', title:['Chiya Samachar, the tea news','चिया समाचार'], who:['Demo ad for a made-up tea brand','काल्पनिक चिया ब्रान्डको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:44'},
  {id:'salon', kind:'story', title:['Wedding today','बिहे आज'], who:['Demo ad for a made-up salon','काल्पनिक सैलुनको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:28'},
  {id:'perfume', kind:'product', title:['Himali perfume','हिमाली अत्तर'], who:['Demo product ad for a made-up perfume','काल्पनिक अत्तरको नमुना प्रडक्ट विज्ञापन'], tag:['Demo','नमुना'], len:'0:17'},
  {id:'shirt', kind:'story', title:['That shirt again?','फेरि त्यही शर्ट?'], who:['Demo ad for a made-up clothing shop','काल्पनिक कपडा पसलको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:40'},
  {id:'farewell', kind:'story', title:['A two-day goodbye','दुई दिनको बिदाइ'], who:['Demo ad for a made-up car rental','काल्पनिक कार रेन्टलको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:39'},
  {id:'chiya', kind:'product', title:['Saathi Chiya, masala tea','साथी चिया, मसला चिया'], who:['Demo product ad for a made-up tea brand','काल्पनिक चिया ब्रान्डको नमुना प्रडक्ट विज्ञापन'], tag:['Demo','नमुना'], len:'0:18'},
  {id:'galat-order', kind:'story', title:['The wrong order','गलत अर्डर'], who:['Demo ad for a made-up momo shop','काल्पनिक मम पसलको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:35'},
  {id:'momo-150', kind:'story', title:['Momo Dai: Rs. 150','मम दाइ: रु. १५०'], who:['Short demo ad for a made-up momo shop','काल्पनिक मम पसलको छोटो नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:08'},
  {id:'momo-reply', kind:'story', title:['Momo Dai: the comment reply','मम दाइ: कमेन्टको जवाफ'], who:['Short demo ad for a made-up momo shop','काल्पनिक मम पसलको छोटो नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:07'},
  {id:'momo-5pm', kind:'story', title:['Momo Dai: 5 PM','मम दाइ: साँझ ५ बजे'], who:['Short demo ad for a made-up momo shop','काल्पनिक मम पसलको छोटो नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:08'},
  {id:'chiya-sommelier', kind:'story', title:['Chiya Sommelier','चिया सोमेलियर'], who:['Demo ad for a made-up tea shop','काल्पनिक चिया पसलको नमुना विज्ञापन'], tag:['Demo','नमुना'], len:'0:26'},
  {id:'yatra-visit', kind:'story', title:['Flying home to Nepal?','विदेशबाट घर आउँदै?'], who:['Made for Yatra Rental, Lalitpur','यात्रा रेन्टल, ललितपुरका लागि'], tag:['Client','ग्राहक'], len:'0:28'},
  {id:'yatra-ev', kind:'story', title:['Friends, Nagarkot, one car','साथीहरू, नगरकोट, एउटा गाडी'], who:['Made for Yatra Rental, Lalitpur','यात्रा रेन्टल, ललितपुरका लागि'], tag:['Client','ग्राहक'], len:'0:33'},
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
  nProj:'प्रोजेक्ट', pjE:'प्रोजेक्ट', pjH:'हाम्रै दुई प्रडक्ट। खोलेर चलाउनुहोस्।', pjP:'स्क्रिनहरू साँचो हुन्। भित्रको जानकारी नमुना हो, केही सेभ हुँदैन, केही पठाइँदैन।', pjB:'डेमो चलाउनुहोस्',
  pj1:'Tung, एआई मार्केटिङ इन्टर्न', pj1p:'हप्ताको योजना बनाउँछ, पोस्ट तयार गर्छ, तपाईंको "हुन्छ" पर्खन्छ।', pj2:'Dream Crafter, ब्राउजरमै एआई भिडियो', pj2p:'आइडियाबाट सट, क्लिप र एउटा तयार भिडियो।',
  nServ:'सेवाहरू', nVid:'भिडियो विज्ञापन', svE:'हामी के बनाउँछौं', svH:'विज्ञापनले मान्छे ल्याउँछ। त्यसपछिको काम पनि हामी गर्छौं।',
  svP:'हामीले भिडियो विज्ञापनबाट सुरु गर्‍यौं। अब ग्राहक आउने वेबसाइट, उनीहरूलाई जवाफ दिने च्याटबट र दोहोरिने काम आफैं गर्ने अटोमेसन पनि बनाउँछौं।',
  sv1:'भिडियो विज्ञापन', sv1p:'स्क्रिप्टदेखि तयार फाइलसम्म, सुटिङ बिना। रु. २,००० देखि।', sv1b:'विज्ञापन हेर्नुहोस्', svY:'विज्ञापनमा तपाईं आफैं पनि: तपाईंकै आवाज (एआईले क्लोन गरेको), तपाईंको अनुहार, तपाईंको पसल वा अफिस।',
  nt4:'आफ्नै विज्ञापनमा आफैं देखिन चाहनुहुन्छ?', nt4p:'तपाईंको आवाज (एआईले क्लोन गरेको), अनुहार र पसल वा अफिस राख्न सक्छौं। आवाजको रेकर्ड र फोटो पठाउनुहोस्।',
  q10:'विज्ञापनमा मेरै आवाज र अनुहार राख्न मिल्छ?', a10:'मिल्छ। आवाजको रेकर्ड र तपाईंको अनि पसल वा अफिसको फोटो पठाउनुहोस्। एआईले तपाईंको आवाज क्लोन गरेर तपाईंलाई विज्ञापनमा राख्छौं। त्यो मान्छे आफैंले हुन्छ भनेपछि मात्र।',
  sv2:'वेबसाइट', sv2p:'तीन किसिमका। सबै फोनमा चल्छन्।',
  w3:'तपाईंको कामका लागि सिस्टम', w3s:'ब्याकएन्ड', w3p:'अर्डर, बुकिङ, स्टक, ग्राहक र स्टाफ, सबै एउटै निजी पेजमा। कापी र च्याटमा खोजिरहनु पर्दैन।', sv2b:'वेबसाइटबारे सोध्नुहोस्', sv2m:'मलाई कुन चाहिन्छ?', sv2c:'यो वेबसाइट हाम्रै हो: पेज र ब्लग।',
  w1:'साधारण वेबसाइट', w1s:'स्ट्याटिक', w1p:'तपाईं को हो, के बेच्नुहुन्छ, मूल्य, फोटो, नक्सा र ह्वाट्सएप बटन। धेरै नबदलिने जानकारीका लागि।',
  w2:'आफैं बदल्न मिल्ने वेबसाइट', w2s:'डाइनामिक', w2p:'लग इन गरेर जहिले पनि बदल्नुहोस्। ब्लग, न्युजलेटर, सामान, बुकिङ वा तपाईंलाई चाहिने कुरा थप्न मिल्छ।',
  sv3:'च्याटबट', sv3p:'मूल्य सूची, मेनु वा PDF पठाउनुहोस्। त्यसैबाट जवाफ दिन्छ, ग्राहकले जुन भाषामा लेख्छन् त्यही भाषामा।', sv3b:'च्याटबटबारे सोध्नुहोस्', sv3m:'कसरी काम गर्छ', svEx:'उदाहरण: ७ वटा PDF भएको कन्सल्टेन्सी, हरेक देशको एउटा र शुल्कको एउटा। विद्यार्थीले सोध्छन्, जवाफ सही PDF बाट आउँछ।',
  sv4:'एआई अटोमेसन', sv4p:'हरेक दिन दोहोरिने साना काम, आफैं हुने।', sv4b:'अटोमेसनबारे सोध्नुहोस्', sv4m:'अरू उदाहरण',
  auEx:'उदाहरण: विद्यार्थीले राति कन्सल्टेन्सीमा लेख्छन्। जानकारी सिटमा जान्छ, अनि काउन्सेलरलाई म्यासेज आउँछ।',
  au1:'नयाँ म्यासेज आयो', au1p:'नाम र नम्बर तपाईंको सिटमा जान्छ', au4:'पहिलो प्रश्न आयो', au4p:'पहिलो जवाफ तुरुन्तै जान्छ', au2:'भोलि बुकिङ छ', au2p:'ग्राहकलाई सम्झाउने म्यासेज जान्छ', au3:'सोमबार बिहान', au3p:'यो हप्ताका पोस्ट आफैं जान्छन्',
  svN:'वेबसाइट, च्याटबट र अटोमेसनको मूल्य: पहिले मिटिङमा तपाईंलाई के चाहिन्छ कुरा गर्छौं। अनि मूल्य भन्छौं।',
  nt3:'वेबसाइट, च्याटबट वा अटोमेसन चाहियो?', nt3p:'मिटिङमा तपाईंलाई के चाहिन्छ कुरा गर्छौं, अनि मूल्य भन्छौं। हामी के बनाउँछौं हेर्नुहोस्।',
  q8:'वेबसाइट वा च्याटबटको कति पर्छ?', a8:'मूल्य मिटिङपछि तय हुन्छ। क्याटलाई भन्नुहोस् वा हामीलाई म्यासेज गर्नुहोस्। मिटिङमा तपाईंलाई के चाहिन्छ कुरा गर्छौं, अनि मूल्य भन्छौं।',
  q9:'च्याटबटलाई के थाहा हुन्छ?', a9:'तपाईंले दिएको कुरा: मूल्य सूची, मेनु, PDF र ग्राहकले सधैं सोध्ने प्रश्न। यो एआई हो, गल्ती हुन सक्छ। त्यसैले थाहा नभएको कुरामा अन्दाज नगरी तपाईंको नम्बर दिन्छ।',
  rGo:'ग्लोबल साइट', toTop:'माथि जानुहोस्', 
  s1a:'के बेच्नुहुन्छ, कहाँ?', s1b:'पाटनमा मःम पसल', s1c:'राम्रो। तपाईंकहाँ सबैभन्दा धेरै को किन्न आउँछन्?', s4a:'पहिलो सुधार', s4b:'दोस्रो सुधार', s4c:'पोस्ट गर्न तयार',
  fN:'नेपाली वा अंग्रेजी · दुई पटक परिवर्तन · खिच्नुपर्दैन',
  gSc:'नमुना स्क्रिप्ट · कपडा पसल',
  gCta:'तपाईंको व्यवसायका लागि पनि चाहियो?', gCtaP:'क्याटले पहिले ३ आइडिया दिन्छ। निःशुल्क।', gCtaB:'३ निःशुल्क आइडिया लिनुहोस्',
  inclE:'भुक्तानी', faqMore:'अरू केही? क्याटलाई सोध्नुहोस्',
  skip:'च्याटमा जानुहोस्', h1:'विज्ञापन, वेबसाइट र च्याटबट, तपाईंकै लागि।',
  hiA:'नमस्ते, म', hiK:'क्याट', sub:'के बेच्नुहुन्छ भन्नुहोस्। म ३ वटा विज्ञापन आइडिया निःशुल्क दिन्छु।',
  nHow:'कसरी काम गर्छ', nWork:'हाम्रा विज्ञापन', nPrices:'मूल्य', nGuides:'गाइड', nAbout:'हाम्रोबारे', nContact:'सम्पर्क', nPrivacy:'गोपनीयता', nTerms:'सर्तहरू',
  howE:'विज्ञापन कसरी बन्छ', howH:'एउटा म्यासेजदेखि तयार विज्ञापनसम्म।',
  s1:'के बेच्नुहुन्छ, क्याटलाई भन्नुहोस्।', s1p:'तीन छोटा प्रश्न: को किन्छ, तपाईंकहाँ नै किन, अनि ग्राहकले के गर्ने।',
  s2:'३ निःशुल्क आइडियाबाट एउटा रोज्नुहोस्।', s2p:'रमाइलो कथा, वा सिधै बुझाउने प्रस्तुतकर्ता।',
  s3:'स्टोरीबोर्ड र ठ्याक्कै मूल्य हेर्नुहोस्।', s3p:'पैसा तिर्नुअघि नै हरेक दृश्यको तस्बिर। हुन्छ भनेपछि मूल्य बदलिँदैन।',
  s4:'हामी बनाउँछौं, तपाईं हेर्नुहोस्।', s4p:'आधा तिर्नुहोस्, ४८ घण्टामा प्रिभ्यू। दुई पटक परिवर्तन, अनि अन्तिम फाइल।',
  workE:'हाम्रा विज्ञापन', workH:'साँच्चैका विज्ञापन, टेम्प्लेट होइन।', workP:'हरेक विज्ञापन त्यही एउटा व्यवसायका लागि मात्र लेखिएको स्क्रिप्टबाट सुरु हुन्छ। आवाजसहित हेर्न जुनसुकै थिच्नुहोस्।', workAll:'हाम्रा सबै विज्ञापन',
  b5a:'हट्टाकट्टा दाइलाई पिरो नभएको चाहिन्छ। हजुरआमालाई झन् पिरो।', b5b:'साँझ ५ बजे। अफिसभरि मःमको बास्ना, कसैको काममा मन छैन।', b5c:'साहुजी आफैं एक प्लेट, मूल्य र पसल आउने बाटो देखाउँछन्।', b6a:'नजिकबाट: र्‍याकबाट पट्याइएको कुर्ता झिकिँदै।', b6b:'"काठमाडौंमै बनेको, तपाईंकै नापमा बनेजस्तो।"', b6c:'पसलको ऐनाअगाडि घुम्दै ऊ मुस्कुराउँछे।',
  inclH:'आधा तिरेर सुरु। बाँकी, मन परेपछि।',
  pay1:'३ आइडियाबाट एउटा रोज्नुहोस्', pay1p:'क्याटसँग कुरा गर्नुहोस् वा भ्वाइस नोट पठाउनुहोस्। अनि A, B वा C भन्नुहोस्।', 
  p1l1:'तस्बिर, टेक्स्ट र संगीत', p1l2:'नेपाली वा अंग्रेजी क्याप्सन', p1l3:'करिब ६ दृश्य', pTag:'हाम्रो सिफारिस', p2l1:'नेपाली वा अंग्रेजीमा आवाज', p2l2:'पात्र, क्याप्सन र तपाईंको लोगो', p2l3:'पैसा तिर्नुअघि स्टोरीबोर्ड', p2l4:'करिब १२ दृश्य', p3l1:'एडभान्स्डमा भएका सबै', p3l2:'बढी ठाउँ र बढी पात्र', p3l3:'थप १५ सेकेन्डको छोटो भिडियो', p3l4:'१८ वा बढी दृश्य', mE:'मासिक प्लान', mH:'हरेक महिना ४ एडभान्स्ड विज्ञापन', mP:'हरेक हप्ता नयाँ विज्ञापन। हरेक महिना नयाँ आइडिया, तपाईंले रोज्ने। जहिले पनि रोक्न मिल्छ।', mWas:'रु. १६,०००', mNow:'रु. १४,०००/महिना', mSave:'रु. २,००० बचत', rushB:'छिटो चाहियो?', rushP:'२४ घण्टामा प्रिभ्यू, + रु. १,००० (बेसिक र एडभान्स्ड)।', nt1:'आफ्नै क्लिप वा सामानको फोटो छ?', nt1p:'मोसन ग्राफिक्स रु. २,००० देखि।', nt2:'महिनामा ८ वा बढी विज्ञापन, वा एउटा सिजनको प्याक चाहियो?', nt2p:'ह्वाट्सएपमा कुरा गरौं।', s3a:'यो विज्ञापन', s3b:'रु. ४,०००',
  q7:'मूल्य स्टोरीबोर्ड हेरेर किन?', a7:'धेरै दृश्य भए काम पनि धेरै हुन्छ। स्टोरीबोर्डमा हरेक दृश्य देखिन्छ, त्यसैले केको पैसा तिर्दै हुनुहुन्छ थाहा हुन्छ। अनि एउटै ठ्याक्कै मूल्य, जुन बदलिँदैन।', mB:'मासिकबारे सोध्नुहोस्', k1:'२ पटक परिवर्तन', k1p:'टेक्स्ट वा टाइमिङ जस्ता साना सुधार निःशुल्क। प्रिमियममा ३ पटक।', k2:'वाटरमार्कसहितको प्रिभ्यू', k2p:'बाँकी तिर्नुअघि पूरा भिडियो हेर्नुहोस्।', k3:'ठाडो ९:१६, HD', k3p:'रिल्स, टिकटक र स्टोरीजका लागि तयार।', k4:'तपाईंकै हुन्छ', k4p:'पूरा तिरेपछि जुनसुकै पेजमा चलाउनुहोस्।', prE:'हाम्रो वाचा', prH:'मन परेन भने फेरि बनाउँछौं, निःशुल्क।', prP:'पहिलो प्रिभ्यू मन परेन? एक पटक सुरुदेखि फेरि बनाउँछौं, कुनै थप शुल्क बिना। बाँकी रकम खुसी भएपछि मात्र।', pay4:'मन पर्‍यो? बाँकी तिर्नुहोस्', pay4p:'अन्तिम फाइल तपाईंको। मन परेन भने एक पटक निःशुल्क फेरि बनाउँछौं।', pay2:'स्टोरीबोर्ड र ठ्याक्कै मूल्य', pay2p:'हरेक दृश्यको तस्बिर। हुन्छ भनेपछि मूल्य बदलिँदैन।',
  pay3:'५०% अग्रिम, ४८ घण्टामा प्रिभ्यू', pay3p:'वाटरमार्कसहितको पूरा विज्ञापन हेर्नुहोस्।', payBy:'तिर्ने माध्यम', payBank:'बैंक ट्रान्सफर वा QR',
  reelSnd:'आवाजका लागि थिच्नुहोस्', reelOn:'आवाज खुला', reelWant:'मलाई पनि यस्तै चाहियो',
  priceE:'भिडियो विज्ञापनको मूल्य', priceH:'आइडिया रोज्नुहोस्। स्टोरीबोर्ड हेर्नुहोस्। अनि ठ्याक्कै मूल्य।',
  p1:'बेसिक', p1a:'रु. २,००० देखि', p1p:'एउटा अफरका लागि साधारण विज्ञापन', p1b:'३ निःशुल्क आइडिया लिनुहोस्',
  p2:'एडभान्स्ड', p2a:'रु. ४,००० देखि', p2p:'पूरा विज्ञापन: रमाइलो कथा वा प्रस्तुतकर्ता', 
  p3:'प्रिमियम', p3a:'रु. ६,००० देखि', p3p:'नयाँ सुरुवातका लागि ठूलो कथा', 
  faqH:'प्रश्नहरू',
  q1:'मेरो भिडियो खिच्नुपर्छ?', a1:'पर्दैन। कोही क्यामेरा लिएर आउँदैन। पसल, सामान र लोगोको फोटो दिनुभयो भने विज्ञापन तपाईंकै जस्तो देखिन्छ।',
  q2:'एआई प्रयोग गर्नुहुन्छ?', a2:'हो, दृश्यहरू एआईबाट बनाउँछौं। स्क्रिप्ट आफैं लेख्छौं, अनि आवाज, क्याप्सन र संगीत आफैं मिलाउँछौं।',
  q3:'कति दिन लाग्छ?', a3:'५०% अग्रिम तिरेको ४८ घण्टाभित्र पहिलो प्रिभ्यू आउँछ। ठूला विज्ञापनलाई अलि बढी लाग्न सक्छ, तपाईंले हुन्छ भन्नुअघि नै जानकारी दिन्छौं।',
  q4:'आइडिया साँच्चै निःशुल्क हो?', a4:'हो। ३ आइडिया र मन परेको आइडियाको स्क्रिप्ट पाउनुहुन्छ। विज्ञापन अर्डर नगरे पनि ती तपाईंकै हुन्।',
  q5:'परिवर्तन माग्न मिल्छ?', a5:'अन्तिम फाइलअघि वाटरमार्कसहितको प्रिभ्यू हेर्नुहुन्छ। टेक्स्ट वा टाइमिङ जस्ता साना सुधार दुई पटकसम्म निःशुल्क (प्रिमियममा तीन पटक)। नयाँ दृश्यको थप शुल्क लाग्छ।',
  q6:'तयार विज्ञापन कसको हुन्छ?', a6:'पैसा तिरेपछि तपाईंकै। जुनसुकै पेज वा एकाउन्टमा चलाउनुहोस्।',
  fE:'अंकमा', fH:'सानो स्टुडियो, सिधा जवाफ।', fa1:'१०+', fa1l:'व्यवसायका लागि विज्ञापन बनाइसक्यौं',
  fa2:'४८ घण्टा', fa2l:'अग्रिमपछि पहिलो प्रिभ्यूसम्म',
  fa3:'रु. २,०००', fa3l:'देखि एउटा विज्ञापन सुरु हुन्छ',
  fa4:'निःशुल्क', fa4l:'३ आइडिया र स्क्रिप्ट, विज्ञापन अर्डर नगरे पनि',
  endH:'के बेच्नुहुन्छ?', endP:'यहाँ लेख्नुहोस्। क्याटले ३ वटा विज्ञापन आइडिया निःशुल्क दिन्छ।',
  fAbout:'नेपाली व्यवसायका लागि भिडियो विज्ञापन, वेबसाइट, च्याटबट र एआई अटोमेसन। काठमाडौं, नेपाल।', f1:'हामी के बनाउँछौं', f2:'कम्पनी', f3:'कानुनी', base2:'© २०२६ Traction Labs, काठमाडौं',
  askL:'क्याटलाई सोध्नुहोस्', send:'पठाउनुहोस्', want:'मलाई पनि यस्तै चाहियो', base:'© २०२६ Traction Labs, काठमाडौं', newChat:'नयाँ कुरा', nCta:'क्याटसँग कुरा',
  hE:'एआई स्टुडियो · काठमाडौं', hSub:'छोटा भिडियो विज्ञापन, वेबसाइट, ग्राहककै भाषामा जवाफ दिने च्याटबट, र दोहोरिने काम आफैं गर्ने अटोमेसन। नेपाली व्यवसायका लागि।',
  hB1:'विज्ञापनका ३ निःशुल्क आइडिया', hB2:'ह्वाट्सएपमा कुरा गर्नुहोस्', hProof:'विज्ञापन रु. २,००० देखि · ४८ घण्टामा पहिलो प्रिभ्यू · १०+ व्यवसाय',
  kbSub:'३ वटा विज्ञापन आइडिया, निःशुल्क', tease:'विज्ञापन चाहियो? म ३ आइडिया निःशुल्क दिन्छु।',
};
const UI = { close:['Close','बन्द गर्नुहोस्'], snd:['Tap for sound', NE.reelSnd], on:['Sound on', NE.reelOn], want:['I want one like this', NE.reelWant], prev:['Previous ad','अघिल्लो'], next:['Next ad','अर्को'], like:['Like this ad','यो विज्ञापन मन पर्‍यो'] };

// ---- helpers ----
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const EN = {}; $$('[data-t]').forEach(e => EN[e.dataset.t] = e.textContent);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
const GLOBAL = document.documentElement.dataset.region === 'global';   // index.html = global (English only), np.html = Nepal
let L = GLOBAL ? 0 : (store.get('lang') ?? (navigator.language.startsWith('ne') ? '1' : '0')) === '1' ? 1 : 0;
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const neNum = n => String(n).replace(/\d/g, c => '०१२३४५६७८९'[c]);
const phone = matchMedia('(max-width:899px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches || !!navigator.connection?.saveData;
const icon = id => { const s = document.createElementNS('http://www.w3.org/2000/svg','svg'), u = document.createElementNS(s.namespaceURI,'use'); u.setAttribute('href','#i-'+id); s.setAttribute('aria-hidden','true'); s.append(u); return s; };
const root = document.documentElement;
const clamp = (v, m) => Math.max(-m, Math.min(m, v)), EASE = 'cubic-bezier(.16,1,.3,1)';
// toggle squash: a switch gives like rubber when it flips
const squash = n => calm || n.animate({scale:['1 1','1.1 .84','.95 1.07','1 1']}, {duration:340, easing:'ease-out'});
// liquid heart: fills like a bucket, splashes when full. Likes stay in this browser only.
let likes = []; try { likes = JSON.parse(store.get('tl_likes')) || []; } catch {}
function heart() { const b = el('button','heart'); let id; b.type = 'button';
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><g clip-path="url(#heartClip)"><path class="liq" d="M-24 0q6-3 12 0t12 0 12 0 12 0V30H-24Z"/></g><use href="#i-heart"/></svg>';
  const show = () => { b.setAttribute('aria-pressed', likes.includes(id)); b.ariaLabel = UI.like[L]; };
  b.onpointerdown = b.onpointerup = e => e.stopPropagation();
  b.onclick = e => { e.stopPropagation(); const on = !likes.includes(id); likes = on ? [...likes, id] : likes.filter(x => x !== id); store.set('tl_likes', JSON.stringify(likes)); document.dispatchEvent(new Event('like')); squash(b);
    if (on && !calm) for (let k = 0; k < 7; k++) { const d = el('i','drop'), r = Math.PI * (1.1 + k * .8 / 6); b.append(d);
      d.animate([{transform:'none', opacity:1}, {transform:`translate(${Math.cos(r) * 34}px,${Math.sin(r) * 34}px) scale(.3)`, opacity:0}], {duration:520, delay:420, easing:'ease-out', fill:'backwards'}).onfinish = () => d.remove(); } };
  ['like','lang'].forEach(t => document.addEventListener(t, show));
  return {b, set(x) { id = x; show(); }}; }

// ---- Kat's body: ?kat=2 soft, ?kat=3 3D, else flat. Calls made before it loads are dropped (he starts idle). ----
const KAT = {mood(){}, look(){}, scene(){}};
{ const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  load('kat/vendor/bot.js?v=a9967d9f').then(() => load('kat/kat-bot.js?v=9435aa1e')).then(() => { Object.assign(KAT, window.makeKat($('#kat'))); document.dispatchEvent(new Event('kat')); }).catch(() => {}); }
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
// Kat's "Show motion graphics": the live pieces, each a small page; native lazy-loading keeps off-screen ones idle
function motionCard(m) { const li = el('div','mo'), fr = el('span','frame'), f = el('iframe'), a = el('a','', m.name[L]);
  f.loading = 'lazy'; f.title = m.name[0]; f.tabIndex = -1; f.src = `motion/${m.slug}/live.html`;
  a.href = `motion/${m.slug}/out.mp4`; a.target = '_blank'; a.rel = 'noopener'; fr.append(f); li.append(fr, a); return li; }
function adCard(a) { const b = el('button','ad'), shot = el('span','shot'), pill = el('span','pill'); b.type = 'button';
  pill.append(icon('play')); shot.append(loop(a.id), el('span','tag' + (a.tag[0] === 'Client' ? ' client' : ''), a.tag[L]), pill); b.append(shot, el('b','', a.title[L]), el('small','', `${a.who[L]} · ${L ? neNum(a.len) : a.len}`));
  b.onclick = () => play(a.id, shot); watcher.observe(shot.firstChild); return b; }
// ---- player ----
// shared expand: the tapped card itself grows into the player, and goes back to its place on close
const player = $('#player'), film = $('#film'), pHeart = heart(); $('#pWho').after(pHeart.b);
let from = null;
const fromCard = () => { const a = from.getBoundingClientRect(), b = film.getBoundingClientRect(); return {transformOrigin:'0 0', transform:`translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`}; };
const flat = {transformOrigin:'0 0', transform:'none'};
function shutPlayer() { if (player.classList.contains('closing')) return;
  const r = from?.isConnected && from.getBoundingClientRect(); if (calm || !r || !r.width || r.bottom < 0 || r.top > innerHeight) return player.close();
  player.classList.add('closing'); film.animate([flat, fromCard()], {duration:280, easing:'cubic-bezier(.4,0,.2,1)', fill:'forwards'}).onfinish = () => player.close(); }
function play(id, card) { const a = ADS.find(x => x.id === id); if (!a) return;
  $('#pTitle').textContent = a.title[L]; $('#pWho').textContent = `${a.who[L]}, ${L ? neNum(a.len) : a.len}`; $('#pWa').dataset.like = a.id;
  pHeart.set(a.id); from = calm ? null : card; player.classList.toggle('shared', !!from);
  film.poster = from ? `clips/${a.id}.jpg` : `work/${a.id}.jpg`; film.src = `work/${a.id}${phone.matches ? '-720' : ''}.mp4`; player.showModal(); if (from) { film.animate([fromCard(), flat], {duration:460, easing:EASE}); from.style.visibility = 'hidden'; } root.classList.add('locked'); sync(); film.play().catch(() => {}); }
$('#close').onclick = shutPlayer;
player.onclick = e => { if (e.target === player) shutPlayer(); };
player.oncancel = e => { if (e.target === player) { e.preventDefault(); shutPlayer(); } };
player.onclose = () => { player.classList.remove('closing'); film.getAnimations().forEach(a => a.cancel()); if (from) from.style.visibility = ''; from = null; film.pause(); film.removeAttribute('src'); film.load(); root.classList.remove('locked'); sync(); };
phone.addEventListener('change', sync);

// ---- shutter intro: first visit only (index.html adds .intro), tap skips, Kat waves when it lifts ----
const shutter = $('#shutter');
if (root.classList.contains('intro')) { shutter.addEventListener('animationend', () => { root.classList.remove('intro'); store.set('tl_intro', '1'); KAT.mood('wave'); }, {once:true}); shutter.onclick = () => shutter.classList.add('fast'); }
else document.addEventListener('kat', () => KAT.mood('wave'), {once:true});

// ---- language ----
function setLang() {
  root.lang = L ? 'ne' : 'en'; $('#lang').textContent = L ? 'English' : 'नेपाली'; $('#lang').lang = L ? 'en' : 'ne'; $('#close').setAttribute('aria-label', UI.close[L]); $$('button.go[type=submit]').forEach(b => b.ariaLabel = L ? NE.send : 'Send');
  $$('[data-t]').forEach(e => e.textContent = (L ? NE : EN)[e.dataset.t]);
  if ($('#wa')) $('#wa').href = wa(L ? 'नमस्ते Traction Labs! मलाई यो चाहियो: ' : 'Namaste Traction Labs! I need: ');
  document.dispatchEvent(new Event('lang'));
}
$('#lang').onclick = () => { L = 1 - L; store.set('lang', L); setLang(); squash($('#lang')); };

// ---- below the chat: the ads reel (our demos first, client ads after, then motion graphics), the sample script and the end box ----
const ORDER = ADS.filter(a => GLOBAL || !a.g)   // global site shows every ad; global-only (g:1) ads stay off the Nepal site
.sort((a, b) => (a.tag[0] === 'Client') - (b.tag[0] === 'Client')).concat(MOTION.map(m => ({id:m.slug, kind:'motion', title:m.name,
  who:['Motion graphics, made in code','कोडमा बनेको मोसन ग्राफिक्स'], tag:['Demo','नमुना'], len:'0:05', src:`motion/${m.slug}/out.mp4`, poster:`motion/${m.slug}/poster.jpg`})));
const CATS = [['all',['All','सबै']], ['client',['Client work','ग्राहकको काम']], ['story',['Story ads','कथा विज्ञापन']], ['product',['Product ads','प्रडक्ट विज्ञापन']], ['motion',['Motion graphics','मोसन ग्राफिक्स']]];
const inCat = (a, c) => c === 'all' || (c === 'client' ? a.tag[0] === 'Client' : a.kind === c);
$$('#gallery>*').forEach((n, i) => n.style.setProperty('--i', i));
// ---- the reel: one big phone that plays the ads like a feed; tap = sound, swipe or arrows = next ----
{
  const box = el('div','reel'), ph = el('div','phone'), v = el('video'), snd = el('button','snd'), cap = el('div','reel-cap'), list = el('ol','reel-list'), nav = el('div','reel-nav');
  const prev = el('button','go'), next = el('button','go'); prev.append(icon('right')); next.append(icon('right')); prev.className = 'go back';
  v.muted = v.playsInline = true; v.preload = 'none'; snd.type = prev.type = next.type = 'button'; snd.append(icon('sound'), el('span'));
  let i = 0, seen = false, cat = 'all', pool = ORDER;
  const chips = el('div','filters'), glide = el('i','glide'), like = heart(); chips.role = 'group';
  const label = () => { snd.lastChild.textContent = UI[v.muted ? 'snd' : 'on'][L]; prev.ariaLabel = UI.prev[L]; next.ariaLabel = UI.next[L]; };
  const go = n => { i = (n + pool.length) % pool.length; like.set(pool[i].id); const a = pool[i], want = el('button','btn small', UI.want[L]);
    v.poster = a.poster || `work/${a.id}.jpg`; v.src = a.src || `work/${a.id}${phone.matches ? '-720' : ''}.mp4`; if (seen && !calm) v.play().catch(() => {});
    want.type = 'button'; want.onclick = () => { if (a.src) return window.katAsk?.('script'); $('#pWa').dataset.like = a.id; $('#pWa').click(); scrollTo({top:0, behavior: calm ? 'auto' : 'smooth'}); };
    cap.replaceChildren(el('span','tag' + (a.tag[0] === 'Client' ? ' client' : ''), a.tag[L]), el('b','', a.title[L]), el('small','', `${a.who[L]} · ${L ? neNum(a.len) : a.len}`), want);
    [...list.children].forEach((li, k) => li.firstChild.setAttribute('aria-current', k === i)); };
  const fill = () => { pool = ORDER.filter(a => inCat(a, cat));
    const was = glide.isConnected && glide.getBoundingClientRect(), sl = chips.scrollLeft;
    chips.ariaLabel = L ? 'विज्ञापन छान्नुहोस्' : 'Filter ads';
    chips.replaceChildren(...CATS.filter(([k]) => ORDER.some(a => inCat(a, k))).map(([k, t]) => { const b = el('button', '', `${t[L]} ${L ? neNum(ORDER.filter(a => inCat(a, k)).length) : ORDER.filter(a => inCat(a, k)).length}`);
      b.type = 'button'; b.setAttribute('aria-pressed', k === cat); b.onclick = () => { const cur = pool[i]; cat = k; const next = ORDER.filter(x => inCat(x, k)); i = next.length > 1 && next[0] === cur ? 1 : 0; fill();   /* a new filter never opens on the ad already playing */ chips.querySelector('[aria-pressed=true]').focus(); }; return b; }));
    chips.scrollLeft = sl; chips.querySelector('[aria-pressed=true]').append(glide);   // tab glide: the dark pill slides from the old tab to the new one
    if (was && !calm) { const now = glide.getBoundingClientRect(); glide.animate([{transformOrigin:'0 0', transform:`translate(${was.left - now.left}px,${was.top - now.top}px) scale(${was.width / now.width},${was.height / now.height})`}, flat], {duration:380, easing:EASE}); }
    list.replaceChildren(...pool.map((a, k) => { const li = el('li'), b = el('button'), im = el('img');
    b.type = 'button'; im.src = (a.poster || `work/${a.id}.jpg`).replace('.jpg', '-t.jpg'); im.alt = ''; im.loading = 'lazy'; b.append(im, el('b','', a.title[L]), el('small','', a.tag[L]));
    b.onclick = () => go(k); li.append(b); return li; })); label(); go(i); };
  // velocity tilt: the phone follows the swipe and leans more the faster you go
  let x0 = null, lastX = 0, lastT = 0, vel = 0, dragX = 0, x = 0, tilt = 0, moving = 0;
  const lean = () => { x += (dragX - x) * .22; tilt += (clamp(vel * 7, 8) - tilt) * .18; vel *= .88;
    if (x0 === null && Math.abs(x) + Math.abs(tilt) < .1) { moving = x = tilt = 0; ph.style.transform = ''; return; }
    ph.style.transform = `translateX(${x}px) rotate(${tilt}deg)`; moving = requestAnimationFrame(lean); };
  ph.onpointerdown = e => { if (e.target.closest('button')) return; x0 = lastX = e.clientX; lastT = e.timeStamp; ph.setPointerCapture(e.pointerId); };
  ph.onpointermove = e => { if (x0 === null || calm) return; vel = vel * .6 + (e.clientX - lastX) / Math.max(8, e.timeStamp - lastT) * .4; lastX = e.clientX; lastT = e.timeStamp; dragX = clamp((e.clientX - x0) * .4, 70); moving ||= requestAnimationFrame(lean); };
  ph.onpointercancel = () => { x0 = null; dragX = 0; };
  ph.onpointerup = e => { const dx = e.clientX - (x0 ?? e.clientX); x0 = null; dragX = 0; if (Math.abs(dx) > 40) return go(i + (dx < 0 ? 1 : -1)); if (v.paused) { v.muted = false; v.play().catch(() => {}); } else if (v.muted) v.muted = false; else v.pause(); label(); };
  snd.onclick = e => { e.stopPropagation(); v.muted = !v.muted; label(); squash(snd); };
  snd.onpointerdown = snd.onpointerup = e => e.stopPropagation();
  prev.onclick = () => go(i - 1); next.onclick = () => go(i + 1); v.onended = () => calm || go(i + 1);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen && !calm ? v.play().catch(() => {}) : v.pause(); }, {threshold:.4}).observe(ph);
  ph.append(v, snd, like.b); nav.append(prev, next); box.append(ph, el('div','reel-side'), list); box.children[1].append(cap, nav);
  $('#gallery').before(chips, box); fill(); document.addEventListener('lang', fill); }
// ---- scroll motion: blocks rise in as they reach the screen, numbers count up, the 4 steps play in turn ----
{ const DEV = '०१२३४५६७८९', toA = t => t.replace(/[०-९]/g, d => DEV.indexOf(d));
  const count = node => { const fin = node.textContent, ne = /[०-९]/.test(fin), m = toA(fin).match(/\d[\d,]*/); if (!m) return;
    const n = +m[0].replace(/,/g, ''), t0 = performance.now(); let last = null;
    const tick = now => { if (last !== null && node.textContent !== last) return; // language switched mid-count: leave the new text
      const k = Math.min(1, (now - t0) / 1400), v = Math.round(n * (1 - (1 - k) ** 3)).toLocaleString('en-IN');
      last = node.textContent = k < 1 ? fin.replace(/[\d०-९][\d०-९,]*/, ne ? v.replace(/\d/g, d => DEV[d]) : v) : fin; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); };
  const steps = ['t1','t2','t3','t4'].map(c => $('.how-bento .' + c)); let si = -1, timer;
  const play = () => { steps.forEach(s => s.classList.remove('on')); si = (si + 1) % 4; void steps[si].offsetWidth; steps[si].classList.add('on'); };
  const rv = new IntersectionObserver(es => es.forEach(e => { const n = e.target;
    if (n.classList.contains('how-bento')) { clearInterval(timer); if (e.isIntersecting) { n.classList.add('in'); if (si < 0) play(); timer = setInterval(play, 3200); } return; }
    if (!e.isIntersecting) return; n.classList.add('in'); rv.unobserve(n); n.querySelectorAll('[data-count]').forEach(count); }), {rootMargin:'0px 0px -20% 0px'});   // not a threshold: a section taller than 5 phone screens never gets 20% visible
  if (!calm) $$('.below h2, .below .lede, .sv, .strip, .strip-note, .how-bento, .gallery, .incl-wrap, .plans, .faq-grid, .end .wrap').forEach(n => { n.classList.add('rv'); rv.observe(n); });
  $$('.strip dt, .r-total b').forEach(n => n.dataset.count = ''); }
$$('[data-clip]').forEach(b => { const v = loop(b.dataset.clip); b.append(v); watcher.observe(v); });
const bar = $('.top'), onScroll = () => bar.classList.toggle('scrolled', scrollY > 8); addEventListener('scroll', onScroll, {passive:true}); onScroll();
// ---- Kat lives in a bubble at the bottom right: a panel on wide screens, full screen on phones ----
{ const box = $('#stage'), fab = $('#katFab'), tease = $('#katTease');
  const open = () => { if (box.classList.contains('open')) return; box.classList.add('open'); box.inert = false; fab.ariaExpanded = 'true'; tease.hidden = true; store.set('tl_tease', '1');
    if (phone.matches) root.classList.add('locked'); const log = $('#log'); log.scrollTop = log.scrollHeight; if (!phone.matches) $('#askIn').focus({preventScroll:true}); };
  const shut = () => { box.classList.remove('open'); box.inert = true; fab.ariaExpanded = 'false'; root.classList.remove('locked'); fab.focus({preventScroll:true}); };
  window.katOpen = open;
  fab.onclick = e => { if (e.isTrusted) box.classList.contains('open') ? shut() : open(); }; /* Kat's hop animation fires a synthetic click on his canvas; only real taps count */ $('#katClose').onclick = shut; tease.onclick = open;
  box.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
  $$('[data-focus]').forEach(b => b.onclick = open);
  if (location.hash === '#kat') open();   // subpages' "Ask Kat" links to /#kat
  if (!store.get('tl_tease')) setTimeout(() => { if (!box.classList.contains('open')) tease.hidden = false; }, 5000); }
// ---- magnetic button: the two main buttons lean towards a mouse that comes close (never on touch) ----
if (!calm && matchMedia('(hover:hover) and (pointer:fine)').matches) { const mags = $$('.lh-btns .btn:first-child, .monthly .btn').map(b => ({b, x:0, y:0})); let f = 0;
  mags.forEach(m => m.b.classList.add('mag'));
  addEventListener('pointermove', e => { f ||= requestAnimationFrame(() => { f = 0; mags.forEach(m => { const r = m.b.getBoundingClientRect(), dx = e.clientX - (r.left - m.x + r.width / 2), dy = e.clientY - (r.top - m.y + r.height / 2);
    const near = Math.abs(dx) < r.width / 2 + 50 && Math.abs(dy) < r.height / 2 + 50, x = near ? clamp(dx * .22, 14) : 0, y = near ? clamp(dy * .3, 10) : 0;
    if (x !== m.x || y !== m.y) { m.x = x; m.y = y; m.b.style.translate = `${x}px ${y}px`; } }); }); }, {passive:true}); }
// ---- back to top: shows once you reach the last screen of the page ----
{ const up = $('#toTop'), end = () => { up.hidden = scrollY + innerHeight < document.documentElement.scrollHeight - innerHeight * .8 || scrollY < innerHeight; };
  up.onclick = () => { scrollTo({top:0, behavior: calm ? 'auto' : 'smooth'}); $('.top a').focus({preventScroll:true}); }; addEventListener('scroll', end, {passive:true}); end(); }
// ---- the first screen: our own demo ads; client work stays in the reel below ----
// shortcut: same hero ads on both sites, switch the global one to English ads once they are made
['shirt','farewell'].forEach(id => $('#heroReels').append(adCard(ADS.find(a => a.id === id))));
// third card: a website we made, this one
{ const a = el('a','ad'), shot = el('span','shot web'), im = el('img'), pill = el('span','pill'), tag = el('span','tag'), b = el('b'), sm = el('small'); a.href = '/services#websites';
  im.src = 'media/services/blog.jpg'; im.alt = ''; pill.append(icon('right')); shot.append(im, tag, pill); a.append(shot, b, sm); $('#heroReels').append(a);
  const say = () => { tag.textContent = L ? 'वेबसाइट' : 'Website'; b.textContent = L ? 'यो वेबसाइट' : 'This website'; sm.textContent = L ? 'हामीले बनाएको: पेज, ब्लग र च्याटबट' : 'Made by us: pages, a blog and a chatbot'; };
  say(); document.addEventListener('lang', say); }
document.addEventListener('kat', () => { window.makeKat($('#endKat')).mood('wave'); window.makeKat($('#kbKat')); }, {once:true});
// buttons below that hand over to Kat
$$('.menu a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false));
{ const ml = $('.mlang'), m = $('.menu');   // phones: the language switch lives in the menu
  m.addEventListener('toggle', () => { ml.textContent = $('#lang').textContent; ml.lang = $('#lang').lang; });
  ml.onclick = () => { $('#lang').click(); m.open = false; }; }
$$('.region').forEach(a => a.onclick = () => document.cookie = `region=${a.dataset.region};path=/;max-age=31536000;samesite=lax`);   // the worker reads it: no auto-redirect after a choice
$$('[data-kat]').forEach(b => b.onclick = () => window.katAsk?.(b.dataset.kat, b.dataset.plan)); // katAsk scrolls to the chat box itself
