# Pictures, chats and cards for the guides. guides.py keeps the words; this puts something to look at next to them.
# pages.py calls top(slug, l) for the right side of the first card and dress(slug, l, body) for the article. All clips and stills are from our own demo ads.
import re
P = lambda l, en, ne: en if l == 'en' else ne
IMG = lambda n, alt='': f'<img src="/media/guides/{n}.jpg" alt="{alt}" loading="lazy" width="600" height="1066">'
CLIP = lambda n: f'<video src="/clips/{n}.mp4" poster="/clips/{n}.webp" autoplay muted loop playsinline preload="metadata" aria-hidden="true" tabindex="-1"></video>'
demo = lambda l: P(l, 'Clip: our demo ad', 'क्लिप: हाम्रो डेमो विज्ञापन')

def top(slug, l):
    if slug == 'index':
        return f'<div class="g-top fan">{CLIP("momo-150")}{CLIP("chiya-sommelier")}{CLIP("salon")}<small>{P(l, "Clips: our demo ads", "क्लिप: हाम्रा डेमो विज्ञापन")}</small></div>'
    clip, card = {
        'boosted-post-no-sales': ('momo-5pm', P(l, '<span>Likes <b>412</b></span><span class="bad">Messages <b>0</b></span>', '<span>लाइक <b>४१२</b></span><span class="bad">मेसेज <b>०</b></span>')),
        'reply-to-price-please': ('momo-reply', P(l, '<span>"Price please?"</span><span class="bad">Seen. No answer.</span>', '<span>"Price please?"</span><span class="bad">हेर्‍यो। जवाफ छैन।</span>')),
        'video-ad-cost-nepal': ('galat-order', P(l, '<span>One AI video ad</span><span><b>Rs. 2,000 to 8,000</b></span>', '<span>एउटा AI विज्ञापन</span><span><b>रु. २,०००–८,०००</b></span>')),
        'write-a-30-second-ad': ('salon', P(l, '<span>Five lines</span><span><b>30 seconds</b></span>', '<span>पाँच लाइन</span><span><b>३० सेकेन्ड</b></span>')),
    }[slug]
    return f'<div class="g-top one">{CLIP(clip)}<div class="g-stat">{card}</div><small>{demo(l)}</small></div>'

def _boost(l, s):
    s[1] += f'''<div class="g-two"><figure><div class="g-post">{IMG("momo-steam")}<p>{P(l, "Happy Dashain from our team!", "सबैलाई दसैंको शुभकामना!")}</p></div><figcaption><b class="g-no">{P(l, "A nice post", "राम्रो पोस्ट")}</b>{P(l, "People like it and scroll on.", "लाइक गर्छन्, अनि तल सर्छन्।")}</figcaption></figure>
<figure><div class="g-post">{IMG("momo-plate")}<p>{P(l, "Hungry at 5? A plate of momo, Rs. 150. Message us, we pack it.", "५ बजे भोक लाग्यो? एक प्लेट मोमो, रु. १५०। मेसेज गर्नुस्, प्याक गरिदिन्छौं।")}</p></div><figcaption><b class="g-yes">{P(l, "An ad", "विज्ञापन")}</b>{P(l, "What, how much, what to do. (Made-up shop.)", "के, कति, अनि के गर्ने। (काल्पनिक पसल।)")}</figcaption></figure></div>'''
    s[2] += f'''<div class="g-two goal"><div><span>{P(l, "You pick", "तपाईंले रोज्नुभयो")}</span><b>{P(l, "Engagement", "इन्गेजमेन्ट")}</b><p>{P(l, "Facebook looks for people who like things.", "फेसबुकले लाइक गर्ने मान्छे खोज्छ।")}</p></div><div class="on"><span>{P(l, "You pick", "तपाईंले रोज्नुभयो")}</span><b>{P(l, "Messages", "मेसेज")}</b><p>{P(l, "Facebook looks for people who write to shops.", "फेसबुकले पसललाई लेख्ने मान्छे खोज्छ।")}</p></div></div>'''
    s[4] += f'''<div class="g-strip">{"".join(f"<figure>{IMG(i)}<figcaption>{c}</figcaption></figure>" for i, c in (("line2", P(l, "A problem", "समस्या")), ("gym", P(l, "A secret", "रहस्य")), ("momo-aunty", P(l, "A look", "एउटा हेराइ"))))}</div><p class="g-note">{P(l, "Three first frames from our demo ads. Each one makes you ask what happened.", "हाम्रा डेमो विज्ञापनका सुरुका तीन दृश्य। तीनवटैले के भयो भनेर सोध्न मन लगाउँछ।")}</p>'''

def _reply(l, s):
    asks = ['Price please?', 'अलि महँगो भयो।', 'लास्ट कति हो?', None, 'यो पाइन्छ?', 'यो कुर्ता चाहियो।', 'सामान पाएँ, धन्यवाद!']
    for k, ask in enumerate(asks, 1):
        said = f'<p class="in" lang="ne">{ask}</p>' if ask else f'<p class="seen">{P(l, "Seen yesterday, no answer", "हिजो हेर्‍यो, जवाफ छैन")}</p>'
        s[k], n = re.subn(r'<blockquote(?: lang="ne")?>(.*?)</blockquote>', lambda m: f'<div class="g-chat">{said}<p class="out" lang="ne">{m.group(1)}</p><button type="button" data-copy data-ok="{P(l, "Copied", "कपी भयो")}">{P(l, "Copy the reply", "जवाफ कपी गर्नुस्")}</button></div>', s[k], flags=re.S)
        assert n == 1, (l, k)
    parts = P(l, (('The price', 'Rs. 1,800'), ('One good reason', 'It is lined inside'), ('An easy question', 'Which size?')), (('मूल्य', 'रु. १,८००'), ('एउटा कारण', 'भित्र अस्तर छ'), ('सजिलो प्रश्न', 'कुन साइज?')))
    s[0] += '<ol class="g-parts">' + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in parts) + '</ol>'

def _cost(l, s):
    def cards(pics):
        def f(m):
            rows = re.findall(r'<tr><td>(.*?)</td><td>(.*?)</td></tr>', m.group(0)); assert len(rows) == len(pics)
            return '<ul class="g-price">' + ''.join(f'<li>{IMG(p)}<div><b>{v}</b><span>{n}</span></div></li>' for p, (n, v) in zip(pics, rows)) + '</ul>'
        return f
    for k, pics in ((1, ('chiya-pour', 'momo-plate', 'momo-steam', 'case')), (2, ('momo-aunty', 'line3', 'line5', 'gym'))):
        s[k], n = re.subn(r'<table.*?</table>', cards(pics), s[k], flags=re.S); assert n == 1

def _script(l, s):
    secs, names = (3, 7, 8, 7, 5), [f'line{i}' for i in range(1, 6)]
    items = re.findall(r'<li>(.*?)</li>', s[1], flags=re.S); assert len(items) == 5
    bar = '<div class="g-bar" aria-hidden="true">' + ''.join(f'<i style="flex:{n}">{P(l, str(n), str(n).translate(str.maketrans("0123456789", "०१२३४५६७८९")))}</i>' for n in secs) + '</div>'
    s[1] = re.sub(r'<ol>.*?</ol>', lambda m: bar + '<ol class="g-lines">' + ''.join(f'<li>{IMG(i)}<p>{t}</p></li>' for i, t in zip(names, items)) + f'</ol><p class="g-note">{P(l, "Pictures: our salon demo ad, one for each line.", "तस्बिर: हाम्रो सैलुन डेमो विज्ञापन, हरेक लाइनको एउटा।")}</p>', s[1], flags=re.S)

def dress(slug, l, body):
    s = re.split(r'(?=<h2)', body)   # s[0] = intro, s[n] = the section under heading n
    {'boosted-post-no-sales': _boost, 'reply-to-price-please': _reply, 'video-ad-cost-nepal': _cost, 'write-a-30-second-ad': _script}[slug](l, s)
    return ''.join(s)

# copy buttons; clips stand still for people who turned motion off
JS = '''<script>addEventListener("click",e=>{const b=e.target.closest("[data-copy]");if(!b)return;navigator.clipboard.writeText(b.previousElementSibling.textContent).then(()=>{const t=b.textContent;b.textContent=b.dataset.ok;b.disabled=true;setTimeout(()=>{b.textContent=t;b.disabled=false},1500)}).catch(()=>getSelection().selectAllChildren(b.previousElementSibling))});
if(matchMedia("(prefers-reduced-motion:reduce)").matches)document.querySelectorAll(".g-top video").forEach(v=>{v.autoplay=false;v.pause()})</script>'''
