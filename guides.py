# The guides (blog): 4 articles, each in English and Nepali. pages.py imports this and writes
# guides.html, guides/<slug>.html, guides/ne.html and guides/ne/<slug>.html. Add one: a new dict in GUIDES, then python3 pages.py
# Rules: plain words, every example shop is made up and says so, prices only from PRODUCT.md or a public page we read (with the month).
GUIDES = [
dict(slug='boosted-post-no-sales', date='2026-12-20', img='momo-5pm', mins=4,
 en=dict(
  title='You boosted a post and got no sales. Here is why',
  short='Likes came, buyers didn\'t. Five things to check before you pay again.',
  desc='Boosted a Facebook post in Nepal and got likes but no customers? Five checks to do before you spend again, with a small test you can run.',
  body='''<p>You put money on a post. The reach number went up, people liked it, a few asked the price. Then nothing. The boost did its job: it showed the post to people. The problem is usually one of the five things below.</p>
<h2>1. The post was never an ad</h2>
<p>"Happy Dashain from our team" is a nice post. But nobody buys because of it. Before you boost, ask: does this post say what you sell, who it is for, and what to do next? If one is missing, fix the post first.</p>
<h2>2. You asked for likes</h2>
<p>When you boost, Facebook asks you for a goal. Pick engagement and it looks for people who like things. Pick messages and it looks for people who tend to write. If you sell through chat, choose messages.</p>
<h2>3. You showed it to everybody</h2>
<p>A momo shop in Patan doesn't need people in Dhangadhi. Choose the area your customers really come from. If you deliver across Nepal, start with the cities you already send most orders to.</p>
<h2>4. The first two seconds say nothing</h2>
<p>A logo, a greeting or a slow pan over the shop makes people scroll on. Start with the customer's problem, or with something odd enough to stop for.</p>
<h2>5. The chat was too slow</h2>
<p>People asked, and the answer came in the evening. By then they had bought somewhere else. Keep a ready reply for the questions you always get. <a href="/guides/reply-to-price-please">Here are some you can copy.</a></p>
<h2>A small test to try</h2>
<ul class="ticks">
<li>Make two videos about the same product. Change only the first three seconds.</li>
<li>Give both the same area, the same goal and the same small budget, for the same days.</li>
<li>Count the messages from real buyers, not the likes.</li>
<li>Stop the weaker one. Put the rest of the money on the better one.</li>
</ul>
<h2>How do you pay for it in Nepal?</h2>
<p>Meta charges in dollars, so you pay with a card that works for online payments abroad. Ask your bank which of its cards does, and what this year's limit is. Some agencies pay Meta for you and take rupees: one in Kathmandu lists weekly packages from Rs. 2,500 plus VAT, with the ad money inside (their page, November 2026). If you use an agency, ask how much of your money goes to Meta and how much is their fee.</p>'''),
 ne=dict(
  title='बुस्ट गर्‍यो, तर बिक्री भएन। किन?',
  short='लाइक आयो, ग्राहक आएन। फेरि पैसा हाल्नुअघि यी पाँच कुरा हेर्नुस्।',
  desc='फेसबुक पोस्ट बुस्ट गर्दा लाइक आयो तर बिक्री भएन? फेरि पैसा हाल्नुअघि हेर्नुपर्ने पाँच कुरा र एउटा सानो टेस्ट।',
  body='''<p>पोस्टमा पैसा हाल्नुभयो। धेरैले देखे, लाइक गरे, केहीले मूल्य पनि सोधे। त्यसपछि केही भएन। बुस्टले आफ्नो काम गरेकै हो, मान्छेलाई पोस्ट देखाइदियो। गडबड प्राय: यी पाँचमध्ये एउटा कुरामा हुन्छ।</p>
<h2>१. त्यो पोस्ट विज्ञापन नै थिएन</h2>
<p>"सबैलाई दसैंको शुभकामना" राम्रो पोस्ट हो। तर त्यो हेरेर कसैले किन्दैन। बुस्ट गर्नुअघि हेर्नुस्: के बेच्ने, कसका लागि, अनि अब के गर्ने, तीनवटै कुरा पोस्टमा छ? एउटा पनि छैन भने पहिला पोस्ट मिलाउनुस्।</p>
<h2>२. तपाईंले लाइक नै माग्नुभयो</h2>
<p>बुस्ट गर्दा फेसबुकले तपाईंलाई के चाहियो भनेर सोध्छ। इन्गेजमेन्ट रोज्नुभयो भने लाइक गर्ने मान्छे खोज्छ। मेसेज रोज्नुभयो भने मेसेज गर्ने मान्छे खोज्छ। च्याटबाट सामान बेच्नुहुन्छ भने मेसेज रोज्नुस्।</p>
<h2>३. सबैलाई देखाउनुभयो</h2>
<p>पाटनको मोमो पसललाई धनगढीको मान्छे चाहिँदैन। ग्राहक साँच्चै जहाँबाट आउँछन्, त्यही ठाउँ रोज्नुस्। नेपालभर डेलिभरी गर्नुहुन्छ भने सबैभन्दा धेरै अर्डर जाने सहरबाट सुरु गर्नुस्।</p>
<h2>४. सुरुका दुई सेकेन्डमा केही छैन</h2>
<p>लोगो, नमस्कार, पसलको बिस्तारै घुम्ने भिडियो, यस्तो देखेपछि मान्छे तल सारिहाल्छन्। ग्राहकको समस्याबाट सुरु गर्नुस्, कि त रोकिएर हेर्नैपर्ने केहीबाट।</p>
<h2>५. जवाफ ढिलो गयो</h2>
<p>दिउँसो सोधे, जवाफ बेलुका गयो। त्यतिन्जेल अर्कैबाट किनिसके। सधैं आउने प्रश्नको जवाफ तयार राख्नुस्। <a href="/guides/ne/reply-to-price-please">कपी गर्न मिल्ने जवाफ यहाँ छन्।</a></p>
<h2>एउटा सानो टेस्ट गर्नुस्</h2>
<ul class="ticks">
<li>एउटै सामानको दुईवटा भिडियो बनाउनुस्। सुरुका तीन सेकेन्ड मात्र फरक राख्नुस्।</li>
<li>दुवैलाई उही ठाउँ, उही लक्ष्य, उही सानो बजेट र उही दिन दिनुस्।</li>
<li>लाइक होइन, किन्ने मान्छेको मेसेज गन्नुस्।</li>
<li>कमजोर चाहिँ बन्द गर्नुस्। बाँकी पैसा राम्रो चल्नेमा हाल्नुस्।</li>
</ul>
<h2>नेपालबाट पैसा कसरी तिर्ने?</h2>
<p>मेटाले डलरमा पैसा लिन्छ। त्यसैले विदेशमा अनलाइन तिर्न मिल्ने कार्ड चाहिन्छ। कुन कार्ड चल्छ र यो वर्षको सीमा कति हो, आफ्नो बैंकमा सोध्नुस्। कतिपय एजेन्सीले रुपैयाँ लिएर मेटालाई आफैं तिरिदिन्छन्: काठमाडौंको एउटाले हप्ताको रु. २,५०० बाट सुरु हुने प्याकेज राखेको छ, भ्याट छुट्टै, विज्ञापनको पैसा त्यसैभित्र (उनीहरूको पेज, नोभेम्बर २०२६)। एजेन्सीलाई दिनुहुन्छ भने सोध्नुस्: मेरो पैसामध्ये मेटालाई कति जान्छ, तपाईंको फी कति हो?</p>''')),
dict(slug='reply-to-price-please', date='2026-12-20', img='momo-reply', mins=3,
 en=dict(
  title='"Price please?" What to reply so they buy',
  short='Seven ready replies in Nepali. Copy them, change the name and price.',
  desc='Ready Nepali replies for "Price please?", "Last kati ho?" and people who go quiet. Copy, change the product and price, send.',
  body='''<p>Someone writes "Price please?". You send a number. They see it and disappear. The number wasn't always too high. You gave them nothing else to answer.</p>
<p>A good reply has three parts: the price, one good reason, and an easy question. The examples use a made-up shop, so change the product and the price to yours.</p>
<h2>When they ask the price</h2>
<blockquote lang="ne">नमस्ते! यो कुर्ता रु. १,८०० हो, भित्र अस्तर हालेको। तपाईंलाई कुन साइज चाहियो?</blockquote>
<p>The price comes first. Never answer "check inbox" or "DM for price": people don't come back for it.</p>
<h2>When they say it costs too much</h2>
<blockquote lang="ne">बुझें। यसको कपडा धोएपछि रङ जाँदैन, त्यही भएर अलि महँगो हो। रु. १,२०० मा सादा पनि छ, फोटो पठाऊँ?</blockquote>
<p>Give the reason once, then offer something they can afford. Only say what is true about your product.</p>
<h2>When they ask for the last price</h2>
<blockquote lang="ne">एउटाको मूल्य यही हो। दुईवटा लिनुभयो भने डेलिभरी फ्री गरिदिन्छु। दुईवटै पठाऊँ?</blockquote>
<p>Don't cut the price straight away. Give something back for buying more.</p>
<h2>When they saw it and went quiet</h2>
<blockquote lang="ne">नमस्ते! हिजो सोध्नुभएको कुर्ताको M साइज अझै छ। राखिदिऊँ?</blockquote>
<p>Send it once, the next day. Write that it's still there only if it is. If they don't answer, leave it.</p>
<h2>When you are busy</h2>
<blockquote lang="ne">नमस्ते! अहिले पसलमा भीड छ। १ घण्टाभित्र जवाफ दिन्छु। कुन सामान हेर्नुभएको, फोटो पठाइदिनुस् न।</blockquote>
<h2>When they want to order</h2>
<blockquote lang="ne">हुन्छ! नाम, ठेगाना र फोन नम्बर पठाउनुस्। भोलि बेलुकासम्म आइपुग्छ, पैसा सामान पाएपछि।</blockquote>
<h2>When they got it</h2>
<blockquote lang="ne">कुर्ता कस्तो लाग्यो? लगाएको फोटो पठाउनुभयो भने हाम्रो पेजमा राख्छौं, तपाईंलाई ठीक लाग्छ भने मात्र।</blockquote>
<p>A real photo from a customer is worth more than your own ad. Always ask before you post it.</p>
<h2>Save them once</h2>
<p>In WhatsApp Business these are called quick replies. Save each one with a short word, then type <b>/</b> and that word in any chat.</p>'''),
 ne=dict(
  title='"Price please?" लाई के जवाफ दिने?',
  short='सातवटा तयार जवाफ। कपी गर्नुस्, नाम र मूल्य फेर्नुस्।',
  desc='"Price please?", "Last कति हो?" र हेरेर चुप लाग्नेलाई पठाउने तयार जवाफ। कपी गर्नुस्, मूल्य फेर्नुस्, पठाउनुस्।',
  body='''<p>कसैले "Price please?" लेख्छ। तपाईं मूल्य पठाउनुहुन्छ। हेर्छ, अनि हराउँछ। मूल्य सधैं महँगो भएर होइन। जवाफ फर्काउने कुरै थिएन।</p>
<p>राम्रो जवाफमा तीन कुरा हुन्छ: मूल्य, एउटा राम्रो कारण, अनि एउटा सजिलो प्रश्न। तलका उदाहरण काल्पनिक पसलका हुन्, सामान र मूल्य आफ्नो राख्नुस्।</p>
<h2>मूल्य सोध्दा</h2>
<blockquote>नमस्ते! यो कुर्ता रु. १,८०० हो, भित्र अस्तर हालेको। तपाईंलाई कुन साइज चाहियो?</blockquote>
<p>मूल्य पहिला भन्नुस्। "इनबक्स हेर्नुस्" वा "DM for price" नभन्नुस्, मान्छे फर्केर आउँदैनन्।</p>
<h2>महँगो भयो भन्दा</h2>
<blockquote>बुझें। यसको कपडा धोएपछि रङ जाँदैन, त्यही भएर अलि महँगो हो। रु. १,२०० मा सादा पनि छ, फोटो पठाऊँ?</blockquote>
<p>कारण एकपटक भन्नुस्, अनि उसले किन्न सक्ने अर्को देखाउनुस्। सामानबारे साँचो कुरा मात्र भन्नुस्।</p>
<h2>"लास्ट कति हो?" भन्दा</h2>
<blockquote>एउटाको मूल्य यही हो। दुईवटा लिनुभयो भने डेलिभरी फ्री गरिदिन्छु। दुईवटै पठाऊँ?</blockquote>
<p>मूल्य तुरुन्तै नघटाउनुस्। धेरै किन्दा केही थपिदिनुस्।</p>
<h2>हेरेर चुप लाग्दा</h2>
<blockquote>नमस्ते! हिजो सोध्नुभएको कुर्ताको M साइज अझै छ। राखिदिऊँ?</blockquote>
<p>भोलिपल्ट एकपटक मात्र पठाउनुस्। साँच्चै बाँकी छ भने मात्र "अझै छ" लेख्नुस्। जवाफ आएन भने छोडिदिनुस्।</p>
<h2>तपाईं व्यस्त हुँदा</h2>
<blockquote>नमस्ते! अहिले पसलमा भीड छ। १ घण्टाभित्र जवाफ दिन्छु। कुन सामान हेर्नुभएको, फोटो पठाइदिनुस् न।</blockquote>
<h2>अर्डर गर्न खोज्दा</h2>
<blockquote>हुन्छ! नाम, ठेगाना र फोन नम्बर पठाउनुस्। भोलि बेलुकासम्म आइपुग्छ, पैसा सामान पाएपछि।</blockquote>
<h2>सामान पुगेपछि</h2>
<blockquote>कुर्ता कस्तो लाग्यो? लगाएको फोटो पठाउनुभयो भने हाम्रो पेजमा राख्छौं, तपाईंलाई ठीक लाग्छ भने मात्र।</blockquote>
<p>ग्राहकले पठाएको साँचो फोटो आफ्नै विज्ञापनभन्दा बलियो हुन्छ। राख्नुअघि सधैं सोध्नुस्।</p>
<h2>एकपटक सेभ गर्नुस्</h2>
<p>WhatsApp Business मा यसलाई quick replies भन्छ। हरेक जवाफ एउटा छोटो शब्दमा सेभ गर्नुस्। अनि जुनसुकै च्याटमा <b>/</b> र त्यो शब्द लेखे पुग्छ।</p>''')),
dict(slug='video-ad-cost-nepal', date='2026-12-20', img='galat-order', mins=3,
 en=dict(
  title='What does a video ad cost in Nepal?',
  short='Real prices from public pages, ours too, and what changes the number.',
  desc='What a video ad costs in Nepal in December 2026: reel editing, AI video ads, monthly plans and running the ads. With our own prices.',
  body='''<p>Most agencies write "contact us for price". So we read the public pages of Nepali studios in December 2026 and wrote down what they show. Our own prices are in here too.</p>
<h2>The prices we found</h2>
<table class="routes"><thead><tr><th scope="col">What you buy</th><th scope="col">Price shown</th></tr></thead><tbody>
<tr><td>Editing a reel you filmed</td><td>Rs. 1,500 to 2,500 a reel</td></tr>
<tr><td>One AI video ad</td><td>Rs. 2,000 to 8,000</td></tr>
<tr><td>Monthly video packages</td><td>Rs. 14,000 to 60,000 a month</td></tr>
<tr><td>Someone to run your Facebook ads</td><td>About Rs. 25,000 a month</td></tr>
</tbody></table>
<p>The packages are not equal: the number of videos, the length and the voice all differ. We found no fixed public price for a full shoot with a crew, so ask for a written quote. The money you give Facebook to show the ad is usually extra.</p>
<h2>What we charge</h2>
<table class="routes"><thead><tr><th scope="col">Our package</th><th scope="col">Price</th></tr></thead><tbody>
<tr><td>Basic, a simple ad for one offer: pictures, text and music</td><td>From Rs. 2,000</td></tr>
<tr><td>Advanced, a full ad with people and a voice: a funny story or a presenter</td><td>From Rs. 4,000</td></tr>
<tr><td>Premium, a bigger story with more places and people</td><td>From Rs. 6,000</td></tr>
<tr><td>Four Advanced ads a month</td><td>Rs. 14,000 a month</td></tr>
</tbody></table>
<p>We count scenes, not seconds. You pick one of three free ideas, then you get a storyboard with every scene as a picture and one exact price.</p>
<h2>What makes a video cost more</h2>
<ul class="ticks"><li>More scenes</li><li>A voice and people who speak</li><li>Your real product inside the scenes</li><li>Extra sizes and versions</li><li>Needing it tomorrow</li></ul>
<h2>When you should film it yourself</h2>
<p>If people buy because of you, your hands or your shop, take out your phone and film that. A short real clip by a window can beat a polished ad. An AI ad fits better when you have a story to show but no crew, no actors and no time.</p>
<h2>Ask these before you pay anyone</h2>
<ul class="ticks"><li>What exactly do I get, and how many changes?</li><li>Do I see it before I pay the rest?</li><li>Is the Facebook money inside this price?</li><li>Can I use the video anywhere, for as long as I want?</li></ul>'''),
 ne=dict(
  title='नेपालमा भिडियो विज्ञापनको कति पर्छ?',
  short='सार्वजनिक पेजमा देखिएका साँचो मूल्य, हाम्रो पनि, र मूल्य केले बढ्छ।',
  desc='डिसेम्बर २०२६ मा नेपालमा भिडियो विज्ञापनको मूल्य: रिल एडिटिङ, AI विज्ञापन, मासिक प्याकेज र विज्ञापन चलाउने खर्च।',
  body='''<p>धेरै एजेन्सीले "मूल्यका लागि सम्पर्क गर्नुस्" लेख्छन्। त्यसैले हामीले डिसेम्बर २०२६ मा नेपाली स्टुडियोका सार्वजनिक पेज हेर्‍यौं र देखिएको मूल्य टिप्यौं। हाम्रो मूल्य पनि यहीं छ।</p>
<h2>हामीले भेटेका मूल्य</h2>
<table class="routes"><thead><tr><th scope="col">के किन्ने</th><th scope="col">देखाइएको मूल्य</th></tr></thead><tbody>
<tr><td>आफैंले खिचेको रिलको एडिटिङ</td><td>एउटाको रु. १,५०० देखि २,५००</td></tr>
<tr><td>एउटा AI भिडियो विज्ञापन</td><td>रु. २,००० देखि ८,०००</td></tr>
<tr><td>महिनाको भिडियो प्याकेज</td><td>महिनाको रु. १४,००० देखि ६०,०००</td></tr>
<tr><td>फेसबुक विज्ञापन चलाइदिने मान्छे</td><td>महिनाको रु. २५,००० जति</td></tr>
</tbody></table>
<p>सबै प्याकेज एउटै होइनन्: भिडियो कतिवटा, कति लामो, आवाज छ कि छैन, सबै फरक हुन्छ। टिमसहित सुटिङ गर्ने तोकिएको सार्वजनिक मूल्य भेटिएन, त्यसैले लिखित कोटेसन माग्नुस्। विज्ञापन देखाउन फेसबुकलाई तिर्ने पैसा प्राय: छुट्टै हुन्छ।</p>
<h2>हाम्रो मूल्य</h2>
<table class="routes"><thead><tr><th scope="col">प्याकेज</th><th scope="col">मूल्य</th></tr></thead><tbody>
<tr><td>Basic, एउटा अफरको साधारण विज्ञापन: तस्बिर, टेक्स्ट र म्युजिक</td><td>रु. २,००० बाट</td></tr>
<tr><td>Advanced, पात्र र आवाजसहितको पूरा विज्ञापन: रमाइलो कथा वा प्रस्तुतकर्ता</td><td>रु. ४,००० बाट</td></tr>
<tr><td>Premium, धेरै ठाउँ र पात्र भएको ठूलो कथा</td><td>रु. ६,००० बाट</td></tr>
<tr><td>महिनाको चारवटा Advanced विज्ञापन</td><td>महिनाको रु. १४,०००</td></tr>
</tbody></table>
<p>हामी सेकेन्ड होइन, दृश्य गन्छौं। सित्तैका तीन आइडियाबाट एउटा रोज्नुस्, अनि हरेक दृश्यको तस्बिर भएको स्टोरीबोर्ड र एउटै ठ्याक्कै मूल्य पाउनुहुन्छ।</p>
<h2>मूल्य केले बढ्छ?</h2>
<ul class="ticks"><li>धेरै दृश्य</li><li>आवाज र बोल्ने पात्र</li><li>दृश्यभित्र तपाईंको साँचो सामान</li><li>थप साइज र थप भर्सन</li><li>भोलि नै चाहियो भने</li></ul>
<h2>आफैं खिच्नु कहिले राम्रो?</h2>
<p>मान्छे तपाईंलाई, तपाईंको हातको कामलाई वा पसललाई हेरेर किन्छन् भने फोन निकाल्नुस् र त्यही खिच्नुस्। झ्यालको उज्यालोमा खिचेको छोटो साँचो भिडियोले महँगो विज्ञापनलाई पनि जित्न सक्छ। देखाउने कथा छ तर टिम, कलाकार र समय छैन भने AI विज्ञापन ठीक हुन्छ।</p>
<h2>कसैलाई पैसा दिनुअघि सोध्नुस्</h2>
<ul class="ticks"><li>मैले के के पाउँछु, कतिपटक फेर्न मिल्छ?</li><li>बाँकी पैसा तिर्नुअघि भिडियो हेर्न पाउँछु?</li><li>फेसबुकलाई तिर्ने पैसा यसैभित्र हो?</li><li>भिडियो जहाँ र जहिलेसम्म पनि चलाउन पाउँछु?</li></ul>''')),
dict(slug='write-a-30-second-ad', date='2026-12-20', img='perfume', mins=4,
 en=dict(
  title='Write a 30-second ad yourself, in five lines',
  short='One problem, one turn, one thing to do. With a full example.',
  desc='A simple way to write a 30-second video ad script for your shop, with a full example in Nepali and English and a checklist.',
  body='''<p>You don't need to be a writer. You know your customers, and that is the hard part. Fill in five lines, read them aloud, and you have an ad.</p>
<h2>The five lines</h2>
<ol><li><b>Stop them (0 to 3 seconds).</b> Say the problem the way your customer says it.</li>
<li><b>Make it worse (3 to 10).</b> Show what happens if nothing changes.</li>
<li><b>The turn (10 to 18).</b> Your product comes in and something changes.</li>
<li><b>The proof (18 to 25).</b> One fact: a price, a time, how it is made.</li>
<li><b>What to do (25 to 30).</b> One action only. Message, call or come.</li></ol>
<h2>An example</h2>
<p>A made-up tailor in Lalitpur. The problem: people come too late before a wedding.</p>
<blockquote lang="ne">१. "भोलि बिहे हो, ब्लाउज अझै सिलाएको छैन!"<br>२. तीनवटा टेलर घुमिसकिन्। सबैले भने, "अर्को हप्ता।"<br>३. चौथोले नाप लियो। अनि घडी हेर्‍यो।<br>४. "बेलुका छ बजे लिन आउनुस्। रु. ९००।"<br>५. हतार छ? नाप बोकेर आउनुस्, वा मेसेज गर्नुस्।</blockquote>
<blockquote>1. "The wedding is tomorrow and my blouse isn't even stitched!"<br>2. She has been to three tailors. They all said, "Next week."<br>3. The fourth took her measurements. Then looked at the clock.<br>4. "Come at six this evening. Rs. 900."<br>5. In a hurry? Bring your measurements, or message us.</blockquote>
<p>Nobody says "best quality" or "affordable price". The ad shows it: six this evening, Rs. 900.</p>
<h2>Check it before you film</h2>
<ul class="ticks"><li>Read it aloud with a timer. Over 30 seconds? Cut line two first.</li><li>Is your shop's name in the first line? Take it out.</li><li>Count the things you ask people to do. It should be one.</li><li>Could another shop use the same script? Then add one thing only you can say.</li><li>Is everything true? If you can't do it by six, don't say six.</li></ul>
<h2>Stuck on the first line?</h2>
<p>Open your chats and read the last ten questions from customers. One of them is your first line. Or <a href="/np#kat">tell Kat what you sell</a> and he writes a first script for you, free.</p>'''),
 ne=dict(
  title='३० सेकेन्डको विज्ञापन आफैं लेख्नुस्, पाँच लाइनमा',
  short='एउटा समस्या, एउटा मोड, एउटा काम। पूरा उदाहरणसहित।',
  desc='आफ्नो पसलका लागि ३० सेकेन्डको भिडियो विज्ञापन लेख्ने सजिलो तरिका, पूरा उदाहरण र जाँच्ने सूचीसहित।',
  body='''<p>लेखक हुनुपर्दैन। आफ्नो ग्राहकलाई तपाईं चिन्नुहुन्छ, गाह्रो काम त्यही हो। पाँच लाइन भर्नुस्, ठूलो स्वरले पढ्नुस्, विज्ञापन तयार।</p>
<h2>पाँच लाइन</h2>
<ol><li><b>रोक्ने (० देखि ३ सेकेन्ड)।</b> ग्राहकले जसरी भन्छ, समस्या त्यसरी नै भन्नुस्।</li>
<li><b>गाह्रो बनाउने (३ देखि १०)।</b> केही गरिएन भने के हुन्छ, देखाउनुस्।</li>
<li><b>मोड (१० देखि १८)।</b> तपाईंको सामान आउँछ र कुरा फेरिन्छ।</li>
<li><b>प्रमाण (१८ देखि २५)।</b> एउटा तथ्य: मूल्य, समय, वा कसरी बन्छ।</li>
<li><b>अब के गर्ने (२५ देखि ३०)।</b> एउटा मात्र काम। मेसेज, फोन, वा आउने।</li></ol>
<h2>एउटा उदाहरण</h2>
<p>ललितपुरको काल्पनिक टेलर। समस्या: मान्छे बिहेको मुखमा मात्र आउँछन्।</p>
<blockquote>१. "भोलि बिहे हो, ब्लाउज अझै सिलाएको छैन!"<br>२. तीनवटा टेलर घुमिसकिन्। सबैले भने, "अर्को हप्ता।"<br>३. चौथोले नाप लियो। अनि घडी हेर्‍यो।<br>४. "बेलुका छ बजे लिन आउनुस्। रु. ९००।"<br>५. हतार छ? नाप बोकेर आउनुस्, वा मेसेज गर्नुस्।</blockquote>
<p>यहाँ कसैले "उत्कृष्ट गुणस्तर" वा "सुलभ मूल्य" भनेको छैन। विज्ञापनले देखाइदियो: बेलुका छ बजे, रु. ९००।</p>
<h2>खिच्नुअघि जाँच्नुस्</h2>
<ul class="ticks"><li>घडी हेरेर ठूलो स्वरले पढ्नुस्। ३० सेकेन्ड नाघ्यो? पहिला दोस्रो लाइन काट्नुस्।</li><li>पहिलो लाइनमै पसलको नाम छ? हटाउनुस्।</li><li>मान्छेलाई कतिवटा काम गर्न भन्नुभयो, गन्नुस्। एउटा मात्र हुनुपर्छ।</li><li>अर्को पसलले पनि यही स्क्रिप्ट चलाउन मिल्छ? भने तपाईंले मात्र भन्न मिल्ने एउटा कुरा थप्नुस्।</li><li>सबै साँचो हो? छ बजे दिन सक्नुहुन्न भने छ बजे नभन्नुस्।</li></ul>
<h2>पहिलो लाइन आएन?</h2>
<p>आफ्नो च्याट खोल्नुस् र ग्राहकका पछिल्ला दस प्रश्न पढ्नुस्। पहिलो लाइन त्यहीं हुन्छ। कि त <a href="/np#kat">Kat लाई के बेच्नुहुन्छ भन्नुस्</a>, पहिलो स्क्रिप्ट उसले सित्तैमा लेखिदिन्छ।</p>''')),
]
