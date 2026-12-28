// The sample data. Every business, address and number here is made up. Dates are counted from today, so it never looks old.
// The types come from the app's own functions: a wrong shape stops the build.
import type { FunctionReturnType } from "convex/server"
import type { api } from "@convex/_generated/api"
import type { Doc, Id } from "@convex/_generated/dataModel"

export type Draft = FunctionReturnType<typeof api.drafts.list>[number]
export type Message = FunctionReturnType<typeof api.chat.list>[number]
export type Asset = FunctionReturnType<typeof api.assets.list>[number]
export type Ref = FunctionReturnType<typeof api.planning.refs>[number]
export type Trend = FunctionReturnType<typeof api.explore.today>[number]

const WS = "demo"
const HOUR = 3_600_000
const now = Date.now()
/** This long ago. */
const ago = (hours: number) => now - hours * HOUR
/** A clock time, this many days from today (local time). */
const at = (days: number, h: number, m = 0) => { const d = new Date(now); d.setDate(d.getDate() + days); return d.setHours(h, m, 0, 0) }
/** The app keeps plan days as UTC midnight. */
export const planDay = (days: number) => { const d = new Date(now); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate() + days) }
const file = (s: string) => s as Id<"_storage">

export const MOMO = "momo-dai" as Id<"brands">
export const HIMALI = "himali-perfume" as Id<"brands">
export const CHIYA = "saathi-chiya" as Id<"brands">
export const FIRST_PAGE = `/b/${MOMO}/posts`

const brand = (b: Pick<Doc<"brands">, "_id" | "name" | "website" | "about" | "audience" | "voice" | "avoid" | "offers" | "look" | "knowledge" | "brief" | "templates">): Doc<"brands"> =>
  ({ _creationTime: at(-12, 10), workspace: WS, repoAccess: "none", releasesFeed: "", updatedBy: "you", updatedAt: at(-4, 11), ...b })

export const brands: Doc<"brands">[] = [
  brand({
    _id: MOMO, name: "Momo Dai", website: "https://momodai.example",
    about: "A small momo shop in Jhamsikhel, Lalitpur. Buff and veg momo, steamed all day. Momo Dai is the mascot and the name of the page; the sign on the shop says Dhuwa Momo.",
    audience: "People who work or study nearby and want something hot, quick and cheap between 12 and 6. Offices that order for a team.",
    offers: "10 momo Rs 150. 20 momo Rs 290. Party plate, 40 momo, Rs 550. Jhol and achar are free.",
    voice: "Friendly, a little cheeky, short lines. Nepali first, English is fine.",
    avoid: "Best in town. Healthy. Jokes about other shops.",
    look: "Warm red and yellow, steam, wooden tables. The mascot is a big white momo with a small smile.",
    knowledge: "Open 11 to 8, closed on Saturday.\nParty plates need two hours.\nThe question people ask most: is it only onion inside? No. Show the cut momo.",
    brief: "WHY PEOPLE BUY: hot, fast, and the jhol is free\nPROOF: the cut momo, the full plate\nLOOK: real shop, real steam, the mascot",
    templates: ["photo-offer", "receipt", "video-offer-drop"],
  }),
  brand({
    _id: HIMALI, name: "Himali Perfume", website: "https://himaliperfume.example",
    about: "One eau de parfum in a heavy glass bottle: citrus and warm wood first, amber and smoke later.",
    audience: "People buying a gift, and people who want one good perfume and not five.",
    offers: "50 ml Rs 2,900. 30 ml travel size Rs 1,900. Free wrapping.",
    voice: "Calm and short. One idea per post.",
    avoid: "Luxury. Exclusive. Names of other perfumes.",
    look: "Black and gold, mountains at sunrise, one light on the bottle.",
    knowledge: "Two sprays are enough.\nKeep it away from the sun.\nA tester goes with every order.",
    brief: "WHY PEOPLE BUY: it is a gift that looks expensive\nLOOK: dark, slow, no people",
    templates: ["magazine", "video-unboxing"],
  }),
  brand({
    _id: CHIYA, name: "Saathi Chiya", website: "https://saathichiya.example",
    about: "Masala tea in a red tin, mixed in small batches. Sold online and poured at Chiya Corner, a small cafe.",
    audience: "People who miss slow tea at home, and offices that drink ten cups a day.",
    offers: "200 g tin Rs 450. Office pack, 1 kg, Rs 2,000.",
    voice: "Warm, dry humour. Tea is serious, we are not.",
    avoid: "Medicine claims. Detox.",
    look: "Terracotta, brass and steam. Morning light.",
    knowledge: "Boil it three times.\nGinger, cardamom and cinnamon are already in the tin.\nNo sugar inside.",
    brief: "WHY PEOPLE BUY: it tastes like home\nPROOF: the pour from high up",
    templates: ["scrapbook", "steps"],
  }),
]
const nameOf = (id: Id<"brands">) => brands.find((b) => b._id === id)?.name ?? ""

// Pictures and clips: the demo ads this website already shows (/work), and the sample slides in ./slides.
const slides = import.meta.glob<string>("./slides/*.jpg", { eager: true, query: "?url", import: "default" })
/** "achar" = every achar slide in order; "jhol-1 achar-4" = just these. */
const set = (names: string) => names.split(" ").flatMap((name) => Object.keys(slides).filter((k) => (/\d$/.test(name) ? k === `./slides/${name}.jpg` : k.startsWith(`./slides/${name}-`))).sort().map((k) => slides[k]))

type Make = { id: string; brand: Id<"brands">; made: number; caption: string; why: string; video?: string; slides?: string; ok?: number; book?: number; posted?: number }
function draft(d: Make): Draft {
  const urls = d.video ? [`/work/${d.video}.jpg`] : set(d.slides!)
  return {
    _id: d.id as Id<"drafts">, _creationTime: d.made, workspace: WS, brandId: d.brand, brandName: nameOf(d.brand),
    kind: d.video ? "video" : "carousel", slides: urls.map(file), slideUrls: urls, videoUrl: d.video ? `/work/${d.video}-720.mp4` : null,
    ...(d.video ? { video: file(d.video), project: file(d.video) } : {}),
    caption: d.caption, firstCaption: d.caption, why: d.why,
    status: d.ok ? "approved" : "review", ...(d.ok ? { decidedBy: "you", decidedAt: d.ok } : {}),
    ...(d.book ? { scheduledAt: d.book } : {}), ...(d.posted ? { scheduledAt: d.posted, postline: { id: d.id, state: "posted", postedAt: d.posted } } : {}),
  }
}

export const drafts: Draft[] = [
  draft({
    id: "momo-150", brand: MOMO, made: ago(2), video: "momo-150",
    caption: "Rs 150 मा के आशा गर्नुहुन्छ?\n10 momo, hot from the steamer. झोलको पैसा लाग्दैन, the jhol is free.\n\n📍 Jhamsikhel, open 11 to 8",
    why: "You asked for a short video that says a plate is still Rs 150.",
  }),
  draft({
    id: "momo-achar", brand: MOMO, made: ago(5), slides: "achar",
    caption: "कुन अचार तपाईंको?\nGolbheda, khursani or jhol. Tell us your number below.\n\n10 momo, Rs 150. Achar is free.",
    why: "Questions people can answer with one number are easy to comment on.",
  }),
  draft({
    id: "momo-wrong-order", brand: MOMO, made: ago(21), video: "galat-order",
    caption: "The wrong order.\nWatch who gets which plate. At Dhuwa Momo everybody gets what they like: जसलाई जे मन पर्छ।\n\nBuff, veg, jhol or fried.",
    why: "People think the shop sells one kind of momo. This story shows all of them.",
  }),
  draft({
    id: "momo-reply", brand: MOMO, made: at(-1, 9, 40), ok: at(-1, 18, 5), book: at(1, 17), video: "momo-reply",
    caption: "प्याज मात्र रे? 🙄\nWe cut one open, so you can check yourself.",
    why: "The question people ask most, answered in 7 seconds.",
  }),
  draft({
    id: "momo-party", brand: MOMO, made: at(-1, 14, 10), ok: at(-1, 18, 8), book: at(3, 12), slides: "party",
    caption: "40 momo. One table. Rs 550.\nOrder by 3, eat by 5. Send us a message with your office name.",
    why: "Offices order in the afternoon, so the price list goes out at noon.",
  }),
  draft({
    id: "momo-5pm", brand: MOMO, made: at(-3, 10, 15), ok: at(-3, 13, 20), posted: at(-2, 17), video: "momo-5pm",
    caption: "POV: बेलुका ५ बज्यो\nYou know where the whole office is going.",
    why: "Your busiest hour is 5 o'clock, so the post goes out at 5 o'clock.",
  }),
  draft({
    id: "momo-inside", brand: MOMO, made: at(-7, 9, 30), ok: at(-7, 12), posted: at(-6, 12), slides: "inside",
    caption: "What is really inside?\nBuff mince, onion, coriander, ginger, garlic, timur. That is the whole list.",
    why: "From your notes: people ask if it is only onion.",
  }),
  draft({
    id: "momo-jhol", brand: MOMO, made: at(-10, 10), ok: at(-10, 13), posted: at(-9, 12), slides: "jhol-1 achar-4",
    caption: "Jhol day. Every day.\nIt costs nothing, so ask for more.",
    why: "The free jhol is the thing people tell each other about.",
  }),
  draft({
    id: "momo-closed", brand: MOMO, made: at(-14, 10), ok: at(-14, 13), posted: at(-13, 18), slides: "closed-1 party-2",
    caption: "Closed on Saturday, back on Sunday at 11.\nPrices stay the same.",
    why: "People came on Saturday and found the door shut.",
  }),
  draft({
    id: "momo-aama", brand: MOMO, made: at(-18, 10), ok: at(-18, 13), posted: at(-17, 13), slides: "aama-1 inside-2",
    caption: "Aama has one rule: finish the jhol.\nWhat is the rule at your table?",
    why: "A face people know, and a question that is easy to answer.",
  }),
  draft({
    id: "momo-table", brand: MOMO, made: at(-23, 10), ok: at(-23, 13), posted: at(-22, 17), slides: "table-1 party-1",
    caption: "Sit anywhere. Share the achar.\nJhamsikhel, open 11 to 8.",
    why: "The room is small, so we say it is meant that way.",
  }),

  draft({
    id: "himali-bottle", brand: HIMALI, made: ago(3), video: "perfume",
    caption: "From the first light to the last.\nHimali, eau de parfum. 50 ml, Rs 2,900.",
    why: "One slow look at the bottle, because most people buy it as a gift.",
  }),
  draft({
    id: "himali-spray", brand: HIMALI, made: at(-1, 11), ok: at(-1, 15), book: at(2, 19), slides: "spray",
    caption: "Three places it stays longest: wrist, neck, scarf.\nTwo sprays. Don't rub it in.",
    why: "A small tip people save, with the price only on the last slide.",
  }),
  draft({
    id: "himali-moods", brand: HIMALI, made: at(-5, 11), ok: at(-5, 16), posted: at(-4, 19), slides: "moods",
    caption: "Morning or evening?\nCitrus and warm wood first. Amber and smoke later.",
    why: "It smells different at night. Two pictures say it faster than a text.",
  }),
  draft({
    id: "himali-cap", brand: HIMALI, made: at(-12, 10), ok: at(-12, 13), posted: at(-11, 19), slides: "cap-1 spray-3",
    caption: "Heavy in the hand, so you put it down gently.\n50 ml, Rs 2,900.",
    why: "The bottle is half of the gift.",
  }),

  draft({
    id: "chiya-news", brand: CHIYA, made: ago(4), video: "tea-news",
    caption: "ब्रेकिङ न्यूज: office worker found with no chiya since morning.\nHe is safe now. Our tea is poured at Chiya Corner Cafe.",
    why: "Everybody knows the news voice, and everybody knows this afternoon feeling.",
  }),
  draft({
    id: "chiya-brew", brand: CHIYA, made: ago(8), slides: "brew",
    caption: "Masala tea, the slow way.\nCrush, boil, wait, pour from high.\n\n200 g tin, Rs 450.",
    why: "People ask how long to boil it. Now there is something to save.",
  }),
  draft({
    id: "chiya-tin", brand: CHIYA, made: at(-1, 8, 30), ok: at(-1, 10), book: at(1, 8), video: "chiya",
    caption: "साथी चिया\nMasala tea, the slow way. 200 g, Rs 450.",
    why: "A calm product film for the morning, when people make tea anyway.",
  }),
  draft({
    id: "chiya-sommelier", brand: CHIYA, made: at(-4, 9), ok: at(-4, 12), posted: at(-3, 16), video: "chiya-sommelier",
    caption: "हामी चियालाई सिरियस लिन्छौं, तपाईं नलिनु।\nOur tea, tasted by the most serious man at Chiya Corner.",
    why: "Your voice is dry humour. A wine expert who only drinks tea fits it.",
  }),
  draft({
    id: "chiya-pour", brand: CHIYA, made: at(-11, 10), ok: at(-11, 13), posted: at(-10, 7), slides: "pour-1 brew-1",
    caption: "You can hear when it is ready.\nSound on.",
    why: "One close-up with its own sound says more than a long explanation.",
  }),
]

type Kind = Doc<"jobs">["kind"]
let n = 0
const job = (brandId: Id<"brands">, kind: Kind, end: number, topic = ""): Doc<"jobs"> =>
  ({ _id: `job-${++n}` as Id<"jobs">, _creationTime: end - 9 * 60_000, workspace: WS, brandId, kind, topic, status: "done", startedAt: end - 8 * 60_000, finishedAt: end })
export const jobs: Doc<"jobs">[] = [
  job(MOMO, "video_ad", ago(2), "A plate is still Rs 150"),
  job(MOMO, "carousel", ago(5), "Three kinds of achar, pick one"),
  job(MOMO, "video_ad", ago(21), "The wrong order"),
  job(MOMO, "outreach", at(-1, 16, 20), "Offices and clubs near the shop"),
  job(MOMO, "news", at(-1, 7, 5)),
  job(MOMO, "revise", at(-1, 14, 40), "Bigger prices on slide 2"),
  job(MOMO, "plan", at(-3, 18)),
  job(MOMO, "draft_kit", at(-12, 10, 10)),
  job(HIMALI, "video_ad", ago(3), "One slow look at the bottle"),
  job(HIMALI, "outreach", at(-1, 12), "Gift boxes"),
  job(HIMALI, "carousel", at(-1, 11), "Where to spray it"),
  job(HIMALI, "plan", at(-4, 18)),
  job(HIMALI, "draft_kit", at(-11, 15)),
  job(CHIYA, "video_ad", ago(4), "Tea news"),
  job(CHIYA, "carousel", ago(8), "How to make it, in four slides"),
  job(CHIYA, "outreach", at(-2, 11), "Offices that drink a lot of tea"),
  job(CHIYA, "plan", at(-4, 18)),
  job(CHIYA, "draft_kit", at(-10, 9)),
]

const slot = (brandId: Id<"brands">, days: number, kind: "carousel" | "video_ad", topic: string, why: string): Doc<"plan"> =>
  ({ _id: `plan-${++n}` as Id<"plan">, _creationTime: at(-3, 18), workspace: WS, brandId, day: planDay(days), kind, topic, why, status: "planned" })
export const plan: Doc<"plan">[] = [
  slot(MOMO, 2, "carousel", "Buff or veg? Half and half plates", "Half and half is on the menu, but no post says it yet."),
  slot(MOMO, 5, "video_ad", "Guess the price in 5 seconds", "Short, easy to answer in the comments, and it ends on Rs 150."),
  slot(MOMO, 6, "carousel", "What a team of ten orders", "The office plate sells best when people see it on a desk."),
  slot(MOMO, 9, "video_ad", "The first steamer of the day", "Your notes say steam is your look. Nobody has seen 10:45 in the kitchen."),
  slot(MOMO, 12, "carousel", "Three ways to hold a hot momo", "A light post between two offers."),
  slot(MOMO, 14, "video_ad", "Momo Dai tries chopsticks", "The mascot gets a small story of his own."),
  slot(HIMALI, 3, "carousel", "What comes in the box", "Free wrapping is an offer nobody sees yet."),
  slot(HIMALI, 6, "video_ad", "One bottle, three light changes", "Shows morning, noon and night without a word."),
  slot(HIMALI, 10, "carousel", "How to choose a perfume as a gift", "Answers the question before they ask it."),
  slot(CHIYA, 3, "carousel", "Ten cups a day: the office pack", "Rs 2,000 for 1 kg, shown as cups and not as grams."),
  slot(CHIYA, 5, "video_ad", "Only the sound of tea", "No talking, just the boil and the pour."),
  slot(CHIYA, 9, "carousel", "Cardamom, ginger, cinnamon: who does what", "People ask what is in the tin."),
]

const item = (brandId: Id<"brands">, source: "product" | "trend", title: string, angle: string): Doc<"news"> =>
  ({ _id: `news-${++n}` as Id<"news">, _creationTime: at(-1, 7), workspace: WS, brandId, source, title, url: "", summary: angle, post: true, angle, used: false })
export const news: Doc<"news">[] = [
  item(MOMO, "product", "Jhol momo is on the menu every day now", "Show the pour from close up, price at the end."),
  item(MOMO, "trend", "Guess the price in 5 seconds", "Put the full plate on the table, count down, then show Rs 150."),
  item(MOMO, "product", "Open until 9 on Fridays", "One card with the new time and a steaming plate behind it."),
  item(HIMALI, "product", "The 30 ml travel size is here", "Bottle next to a phone, so people see how small it is. Rs 1,900 on the last slide."),
  item(HIMALI, "trend", "What is in my bag", "Five things on a table, the bottle is the last one you notice."),
  item(CHIYA, "trend", "Cooking videos with only sound", "The boil, the spoon, the pour. No music, no voice."),
  item(CHIYA, "product", "Office pack, 1 kg for Rs 2,000", "Count it in cups. A tin on a desk and ten empty glasses."),
]

const email = (e: { brand: Id<"brands">; to: string; toName: string; why: string; subject: string; body: string; made: number; sent?: number }): Doc<"outreach"> => ({
  _id: `mail-${++n}` as Id<"outreach">, _creationTime: e.made, workspace: WS, brandId: e.brand, to: `${e.to}@example.com`, toName: e.toName, source: `https://example.com/${e.to}`,
  why: e.why, subject: e.subject, body: e.body, firstBody: e.body, status: e.sent ? "sent" : "review", ...(e.sent ? { decidedBy: "you", decidedAt: e.sent } : {}),
})
export const outreach: Doc<"outreach">[] = [
  email({
    brand: MOMO, to: "ukalo-futsal", toName: "Ukalo Futsal (sample)", made: at(-1, 16, 20), why: "Teams play there until 7 and leave hungry, five minutes from the shop.",
    subject: "40 momo after the last match?",
    body: "Hi,\n\nwe run a small momo shop five minutes from your court. Many of your teams walk past us hungry after 7.\n\nWould a party plate for the winning team be a nice small prize? 40 momo, Rs 550, and we bring it over.\n\nIf you like the idea, I can bring one plate to try.\n\nMomo Dai, Jhamsikhel",
  }),
  email({
    brand: MOMO, to: "thulo-jhyal", toName: "Thulo Jhyal Cowork (sample)", made: at(-1, 16, 20), why: "A shared office with a Friday get-together and no kitchen.",
    subject: "Friday snacks for your members",
    body: "Hi,\n\nI saw that your members meet every Friday afternoon. We are a momo shop around the corner.\n\nIf you tell us by 3, a plate of 40 is on your table at 5. Rs 550, buff or veg, jhol and achar are free.\n\nShall we try it once this Friday?\n\nMomo Dai, Jhamsikhel",
  }),
  email({
    brand: MOMO, to: "kagaj-dunga", toName: "Kagaj Dunga Events (sample)", made: at(-6, 11), sent: at(-5, 10, 30), why: "They plan small birthday parties and list food partners on their page.",
    subject: "Momo for small parties",
    body: "Hi,\n\nwe make party plates of 40 momo for Rs 550 and need two hours. If one of your birthdays needs something hot, we would love to help.\n\nMomo Dai, Jhamsikhel",
  }),
  email({
    brand: HIMALI, to: "phool-pokhari", toName: "Phool Pokhari Gift Boxes (sample)", made: at(-1, 12), why: "They pack gift boxes and have candles and chocolate, but no perfume.",
    subject: "A small bottle for your gift boxes",
    body: "Hi,\n\nyour boxes are lovely. I noticed there is no perfume in any of them.\n\nWe make one, Himali, and it now comes in 30 ml for Rs 1,900. May I send you a tester, so you can see if it fits?\n\nHimali Perfume",
  }),
  email({
    brand: CHIYA, to: "nilo-dhoka", toName: "Nilo Dhoka Studio (sample)", made: at(-2, 11), why: "An office of 25 people that posts about its tea breaks.",
    subject: "Your tea break, but slower",
    body: "Hi,\n\nyour tea break posts made us smile. We mix masala tea in small batches and have an office pack: 1 kg for Rs 2,000.\n\nMay we drop off a small tin for your team to try?\n\nSaathi Chiya",
  }),
]

const tz = -new Date().getTimezoneOffset()
const serie = (s: { brand: Id<"brands">; name: string; kind: "carousel" | "video_ad"; brief: string; time: string; days: number[]; items?: string[]; next?: number; auto?: boolean; active?: boolean; made: number }): Doc<"series"> =>
  ({ _id: `series-${++n}` as Id<"series">, _creationTime: at(-10, 12), workspace: WS, brandId: s.brand, name: s.name, kind: s.kind, brief: s.brief, items: s.items ?? [], next: s.next ?? 0, time: s.time, tz, days: s.days, auto: s.auto ?? false, active: s.active ?? true, made: s.made })
export const series: Doc<"series">[] = [
  serie({ brand: MOMO, name: "Friday office plate", kind: "carousel", brief: "The party plate for offices: one full table, the price, and order by 3.", time: "11:00", days: [5], made: 2 }),
  serie({ brand: MOMO, name: "Achar of the week", kind: "carousel", brief: "One achar per post: what is in it and which momo it goes with.", time: "12:30", days: [1], items: ["Golbheda", "Khursani", "Til", "Timur", "Lapsi"], next: 2, auto: true, made: 2 }),
  serie({ brand: MOMO, name: "Momo Dai at 5", kind: "video_ad", brief: "The mascot does one normal thing after work. 8 seconds, no talking.", time: "17:00", days: [2, 4], active: false, made: 1 }),
  serie({ brand: HIMALI, name: "One tip on Sunday", kind: "carousel", brief: "A short tip about wearing or keeping perfume. Dark, calm, one idea.", time: "19:00", days: [0], made: 1 }),
  serie({ brand: CHIYA, name: "Good morning, chiya", kind: "carousel", brief: "One steaming cup and one dry line about the day ahead.", time: "07:00", days: [1, 2, 3, 4, 5], auto: true, made: 6 }),
  serie({ brand: CHIYA, name: "Tea question of the week", kind: "carousel", brief: "One question people ask about tea, answered in three slides.", time: "16:00", days: [3], items: ["How long to boil it?", "Milk first or last?", "Why pour from high?"], next: 1, made: 1 }),
]

const asset = (brandId: Id<"brands">, kind: "photo" | "video", src: string, name: string, about: string, price = ""): Asset => ({
  _id: `asset-${++n}` as Id<"assets">, _creationTime: at(-11, 12) - n, workspace: WS, brandId, file: file(src), kind, name, about, price,
  url: kind === "video" ? `/work/${src}-720.mp4` : src.startsWith("/") ? src : `/work/${src}.jpg`, thumbUrl: kind === "video" ? `/work/${src}.jpg` : null,
})
export const assets: Asset[] = [
  asset(MOMO, "photo", "galat-order", "Party plate from above", "40 momo on a brass plate, wooden table", "Rs 550"),
  asset(MOMO, "photo", "momo-reply", "Buff momo, cut open", "Shows the filling. Use it when people ask what is inside", "10 for Rs 150"),
  asset(MOMO, "video", "momo-150", "Momo Dai in the shop", "The mascot between the tables, steam in the back"),
  asset(MOMO, "video", "momo-5pm", "5 o'clock", "Office people walking to the shop"),
  asset(HIMALI, "photo", "perfume", "The bottle, 50 ml", "Heavy glass, black stone cap, dark ground", "Rs 2,900"),
  asset(HIMALI, "photo", set("moods")[0], "Bottle at sunrise", "Mountains behind it, warm light"),
  asset(HIMALI, "video", "perfume", "Slow turn", "The bottle in three kinds of light"),
  asset(CHIYA, "photo", "chiya", "The tin, 200 g", "Red tin with a brass lid", "Rs 450"),
  asset(CHIYA, "photo", "chiya-sommelier", "The serious taster", "Our regular at Chiya Corner"),
  asset(CHIYA, "video", "chiya", "The pour", "Tea from high up into a small glass"),
]

const ref = (brandId: Id<"brands">, kind: "image" | "video" | "link", src: string, note: string): Ref => ({
  _id: `ref-${++n}` as Id<"refs">, _creationTime: at(-9, 12) - n, workspace: WS, brandId, kind, url: kind === "link" ? src : "", note, who: "you", fileUrl: kind === "link" ? null : src,
})
export const refs: Ref[] = [
  ref(MOMO, "video", "/work/chiya-sommelier-720.mp4", "The dead serious face. Do this with momo."),
  ref(MOMO, "image", "/work/chiya.jpg", "Warm light and steam, but keep our red"),
  ref(MOMO, "link", "https://example.com/a-reel-you-like", "The first two seconds: price first, plate after"),
  ref(HIMALI, "image", "/work/chiya.jpg", "One object, one light, name at the bottom"),
  ref(HIMALI, "link", "https://example.com/a-slow-product-film", "This pace. No fast cuts"),
  ref(CHIYA, "video", "/work/momo-5pm-720.mp4", "A clock and a feeling everybody knows"),
  ref(CHIYA, "link", "https://example.com/tea-sounds", "Only sound, no music"),
]

const trend = (kind: Trend["kind"], platform: string, title: string, detail: string, fit: string, brandId?: Id<"brands">): Trend =>
  ({ _id: `trend-${++n}` as Id<"explore">, _creationTime: at(-1, 7), workspace: WS, day: planDay(0), kind, platform, title, detail, fit, url: "", ...(brandId ? { brandId } : {}), brandName: brandId ? nameOf(brandId) : null })
export const trends: Trend[] = [
  trend("format", "Reels", "Guess the price in 5 seconds", "The product is on the table, a clock counts down, then the price lands. People comment their guess.", "A full plate, a countdown, then Rs 150.", MOMO),
  trend("format", "TikTok", "Only sound, no talking", "Every step is one close-up with its own sound. No music.", "The boil, the spoon, the pour from high.", CHIYA),
  trend("format", "Shorts", "What is in my bag", "Five things laid out one by one, the interesting one comes last.", "The 30 ml bottle is the fifth thing.", HIMALI),
  trend("topic", "Google", "Quick lunch near the office", "People search for this shortly before noon on workdays.", "Post the plate at 11:30 and say how long it takes.", MOMO),
  trend("topic", "Google", "Gift ideas under Rs 3,000", "People look for this before a birthday or a festival.", "One picture of the wrapped box, one line, the price.", HIMALI),
  trend("sound", "Reels", "Slow drum, the beat drops at 2 seconds", "", "Good for a plate that lands on the table."),
  trend("sound", "TikTok", "Soft guitar without words", "", "Fits a morning tea video."),
  trend("creator", "TikTok", "@sample_street_food", "A made-up creator for this demo.", "Starts every video with the hottest second, not with a hello.", MOMO),
  trend("creator", "Instagram", "@sample_slow_kitchen", "A made-up creator for this demo.", "One pot, one light, no face. People stay for the sound.", CHIYA),
]

export type Chat = { _id: Id<"chats">; _creationTime: number; title: string }
export const chats: Chat[] = [
  { _id: "chat-1" as Id<"chats">, _creationTime: ago(2.4), title: "A plate is still Rs 150" },
  { _id: "chat-2" as Id<"chats">, _creationTime: at(-1, 15, 30), title: "Write to offices near the shop" },
  { _id: "chat-3" as Id<"chats">, _creationTime: at(-3, 17, 40), title: "Plan next week for Momo Dai" },
]
export const message = (chat: Id<"chats">, role: "you" | "intern", t: number, text: string, extra: Partial<Message> = {}): Message =>
  ({ _id: `msg-${++n}` as Id<"messages">, _creationTime: t, workspace: WS, role, text, chatId: chat, status: "done", media: [], voiceUrl: null, draft: null, ...extra })
const [c1, c2, c3] = chats
export const messages: Message[] = [
  message(c1._id, "you", c1._creationTime, "Make a short video that says a plate is still Rs 150."),
  message(c1._id, "intern", c1._creationTime + 14_000, "On it. I'll use the shop, Momo Dai and the price, nothing else. The last line says the jhol is free."),
  message(c1._id, "intern", ago(2), "Here it is, 8 seconds. It waits in Posts and nothing goes out until you approve it.", { draftId: drafts[0]._id, draft: drafts[0], choices: ["Make a carousel too", "What is planned this week?"] }),
  message(c2._id, "you", c2._creationTime, "Find a few places near the shop that could order party plates and write to them."),
  message(c2._id, "intern", c2._creationTime + 50 * 60_000, "I wrote to a futsal court and a shared office. Both emails are under Apps, Emails. Read them, change what you like, then press Send."),
  message(c3._id, "you", c3._creationTime, "Plan next week for Momo Dai"),
  message(c3._id, "intern", c3._creationTime + 20 * 60_000, "Done. Two offers, one question for the comments and one story with the mascot. You can skip any of them in the Calendar."),
]
