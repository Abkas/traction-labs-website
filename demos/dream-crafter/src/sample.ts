// Everything made up for the demo: who is "signed in", the stories, the pictures and clips, and what is there at the start.
import apple from "@/assets/ideas/apple.webp"
import cats from "@/assets/ideas/cats.webp"
import forest from "@/assets/ideas/forest.webp"
import lake from "@/assets/ideas/lake.webp"
import lighthouse from "@/assets/ideas/lighthouse.webp"
import pancakes from "@/assets/ideas/pancakes.webp"
import planet from "@/assets/ideas/planet.webp"
import rain from "@/assets/ideas/rain.webp"
import shark from "@/assets/ideas/shark.webp"
import temple from "@/assets/ideas/temple.webp"
import planetWide from "@/assets/hero/1.webp"
import rainWide from "@/assets/hero/2.webp"
import templeWide from "@/assets/hero/3.webp"
import crewWide from "@/assets/hero/4.webp"
import lighthouseWide from "@/assets/hero/5.webp"
import type { Buddy, Cell, Gen, Me, Ratio, Voice } from "#types"

const M = "/demo/dream-crafter/media/", WORK = "/work/"
const still = (name: string) => `${M}${name}.webp`
/** A part of a film, in seconds. main.tsx keeps the player inside it. */
const part = (film: string, from: number, to: number) => `${film}#t=${from},${to}`
/** Our own films have shots of 4 seconds. */
const shotOf = (film: string, i: number) => part(`${M}${film}.mp4`, i * 4, i * 4 + 4)
const TEA = `${WORK}chiya-720.mp4`, MOMO = `${WORK}galat-order-720.mp4`, SCENT = `${WORK}perfume-720.mp4`, MOMO_AD = `${WORK}momo-150-720.mp4`

// ---- what they can choose from
const VOICE_LIST = "Leo m informative,Ravi m gravelly,Milo m smooth,Kiran m clear,Theo m breathy,Arun m informative,Felix m even,Sam m friendly,Bram m firm,Nabin m firm,Otto m easy-going,Finn m upbeat,Jax m excitable,Hugo m knowledgeable,Rio m lively,Dev m casual,Asha f warm,Mira f gentle,Lina f soft,Vera f mature,Nora f firm,Luna f breezy,Rosa f easy-going,Maya f smooth,Clara f clear,Ivy f youthful,Zoe f bright,Anya f bright,Tara f upbeat,Bella f forward"
const voices = VOICE_LIST.split(",").map((v): Voice => { const [name, gender, feel] = v.split(" "); return { name, gender: gender as Voice["gender"], feel } })
const clip = (seconds: number) => ({ id: `s${seconds}`, label: `Unlimited, ${seconds} s`, seconds })
const you: Omit<Me, "admin" | "workerAlive" | "keys"> = {
  id: "you", email: "you@example.com", access: true, clips: [clip(4), clip(6), clip(8)], voices,
  looks: ["Photorealistic, cinematic", "3D animated film", "Anime", "Claymation", "Watercolor illustration", "Black and white pencil sketch"], imageModels: ["Standard", "Pro", "Quick"], shapes: ["9:16", "3:4", "1:1", "4:3", "16:9"],
}
/** The screens only count the keys: one = everything is switched on. */
export const me = { ...you, keys: [{}] } as unknown as Me

// ---- stories: what a storyboard is filled with
export type Made = { picture: string; clip: string }
export type Story = { title: string; words: RegExp; ratio: Ratio; style: string; characters: string; film: { file: string; seconds: number; size: string; whole: boolean }; shots: (Made & { text: string; motion: string })[] }
/** Made by us: `name`.mp4 and its shots `name`-1.webp and on (or the pictures given here). */
const story = (name: string, title: string, words: RegExp, ratio: Ratio, style: string, characters: string, lines: [text: string, motion: string][], pictures?: string[]): Story => ({
  title, words, ratio, style, characters, film: { file: `${M}${name}.mp4`, seconds: lines.length * 4, size: ratio === "9:16" ? "360x640" : "640x360", whole: false },
  shots: lines.map(([text, motion], i) => ({ text, motion, picture: pictures?.[i] ?? still(`${name}-${i + 1}`), clip: shotOf(name, i) })),
})
const filmed = (file: string, name: string, title: string, words: RegExp, style: string, characters: string, seconds: number, shots: [text: string, motion: string, from: number, to: number][]): Story => ({
  title, words, ratio: "9:16", style, characters, film: { file, seconds, size: "720x1280", whole: true },
  shots: shots.map(([text, motion, from, to], i) => ({ text, motion, picture: still(`${name}-${i + 1}`), clip: part(file, from, to) })),
})
const REAL = "Photorealistic, cinematic, warm soft light"
export const STORIES = {
  tea: filmed(TEA, "tea", "Saathi Chiya, the slow cup", /\b(tea|chiya|chai|masala|kettle|cup)\b/gi, `${REAL}, old wooden kitchen`, "The tin: a round terracotta red tea tin with a gold lid and gold lines", 18, [
    ["The red tin stands open on an old table. Steam comes up behind it.", "Slow push in on the tin, steam moves softly.", 0, 2.4],
    ["The tea boils in a brass pot over a blue flame.", "The tea bubbles, thick steam curls up into the light.", 2.5, 4.9],
    ["Hot tea is poured from high up into a small glass.", "The kettle tilts, the tea falls in one long line.", 5, 8.3],
    ["The full glass stands next to the tin and steams.", "Still camera, only the steam moves.", 8.5, 10.4],
    ["A hand comes in and takes the glass away.", "One hand reaches in from the right and lifts the glass.", 10.5, 13],
  ]),
  momo: filmed(MOMO, "momo", "The wrong plate", /\b(momos?|dumplings?|restaurant|waiter|food|steam|plates?|shop|cafe)\b/gi, `${REAL}, small old momo shop with yellow bulbs`, "The waiter: a young man in a black T-shirt and a wine red apron. The grandmother: grey hair, red shawl", 35, [
    ["A grandmother tastes the hot momos with sauce and stops in surprise.", "She takes one bite, looks up, chews slowly.", 0, 2],
    ["The waiter walks through the full shop with two plates.", "He walks towards the camera, guests move behind him.", 2.2, 4.4],
    ["He puts the plates down on the wrong sides of the table.", "He sets down one plate, then the other, and leaves.", 4.6, 6.8],
    ["The big man in leather looks at his plain momos.", "He looks down at the plate, then at the camera.", 7, 8.6],
    ["Seen from above: two plates change places.", "Two pairs of hands push the plates across the table.", 10.6, 12.9],
    ["A schoolgirl laughs over the small plate she got.", "She takes a bite and smiles, the man behind her eats too.", 17.2, 19],
    ["A couple shares one big plate and forgets the mistake.", "They eat and look at each other.", 23.2, 25.4],
    ["The lid comes off the big steamer and hides the kitchen.", "The lid goes up, a cloud of steam fills the picture.", 25.6, 27.8],
  ]),
  trip: story("trip", "One day above the clouds", /\b(mountains?|temple|monastery|clouds?|himalayas?|trek|trip|hike|travel)\b/gi, "16:9", "Photorealistic, cinematic, golden morning light, wide mountain views", "", [
    ["First light on the monastery above the clouds.", "Slow push in, the clouds drift."],
    ["The snow peaks turn gold, one after the other.", "Slow move to the right along the peaks."],
    ["Red windows on the cliff. Somebody lights the first lamp.", "Slow push in on one window."],
    ["Prayer flags move in the morning wind.", "The flags swing, the camera moves to the left."],
    ["The clouds fill the valley below. Nobody wants to go home.", "The camera moves back slowly."],
  ]),
  bigfoot: story("bigfoot", "Bigfoot's camping vlog", /\b(bigfoot|camp(s|ing)?|tent|forest|vlog|monkey)\b/gi, "9:16", "Photorealistic, foggy green forest, phone camera look", "Bigfoot: tall, dark brown fur, friendly face, holds a selfie stick", [
    ["Bigfoot holds up the selfie stick and says hello from his camp.", "He waves and smiles, the picture shakes a little."],
    ["He shows his blue tent, very proud.", "The camera turns to the tent."],
    ["Close on his face. A twig snaps behind him.", "His smile stops, his eyes move to the side."],
    ["His phone lies on the log, still filming.", "Slow push in on the phone."],
    ["Only the stream and the trees are left. He is gone.", "The water runs, the camera moves up to the trees."],
  ]),
  cats: story("cats", "Cat family drama", /\b(cats?|kittens?|married|wife|husband|sofa)\b/gi, "9:16", "Photorealistic, warm evening light in a living room", "Her: an orange cat in a pink knitted cardigan. Him: a grey cat in a blue shirt", [
    ["Evening on the sofa. She moves closer and looks at his blue shirt.", "Slow push in, she leans towards him."],
    ["Close on her. One strange hair, and her eyes get narrow.", "She narrows her eyes."],
    ["He looks away and gets nervous.", "He looks to the side and swallows."],
    ["The camera finds their old photos on the shelf.", "Slow move up along the shelf."],
    ["She puts a paw on his shoulder. It was only her birthday present.", "She pats his shoulder, he breathes out."],
  ]),
  shark: story("shark", "How to cook a megalodon", /\b(sharks?|megalodon|caveman|cook(s|ing)?|fish)\b/gi, "9:16", "3D animation, bright blue studio background, cooking show light", "The caveman: tiny, brown fur clothes. The megalodon: huge, grey, open mouth", [
    ["A tiny caveman and one giant megalodon on a bright blue stage.", "Slow push in, the caveman does not move."],
    ["Close on the teeth. So many teeth.", "Slow push in on the open mouth."],
    ["The caveman holds his head. Where do you even start?", "He shakes his head slowly."],
    ["The eye of the shark follows him.", "The eye turns a little."],
    ["He looks up at the whole thing and takes out a very small knife.", "The camera moves up to the fin."],
  ]),
  lake: story("lake", "One morning with dad", /\b(lake|father|dad|son|fishing|boat|river|dock)\b/gi, "9:16", "Painted storybook look, golden mist, quiet morning", "The father: cap, checked shirt, fishing vest. The son: green hat, orange life vest", [
    ["Sunrise on a misty lake. A father and his son sit on the dock.", "Slow push in, the mist drifts."],
    ["They look at the water and wait.", "The boy looks up at his father, then back."],
    ["Two lines in the water. Nothing bites.", "The lines move a little in the wind."],
    ["Their boots hang over the edge, small rings on the water.", "The boy swings his feet."],
    ["The mist goes up over the trees. Years later, the same dock.", "The camera moves up slowly."],
  ]),
  planet: story("planet", "Alone on a far planet", /\b(planet|astronaut|space|moon|saturn|stars?|robot)\b/gi, "16:9", "Photorealistic, cold blue evening light, thin fog", "The astronaut: worn grey suit, small lamp on the shoulder", [
    ["The last astronaut stands alone on a silent planet.", "Slow push in on the small figure."],
    ["A giant with rings hangs over the horizon.", "The camera moves back slowly."],
    ["He sees a small light, far away in the fog.", "He lifts his head."],
    ["Fog moves over the black rocks. The light is still there.", "Slow move to the right."],
    ["He starts to walk.", "He takes the first steps."],
  ]),
} satisfies Record<string, Story>
/** For an idea of their own: no story fits it, so the sample shots say only what each one is for. */
const PLAIN: [string, string][] = [
  ["The opening: a wide, quiet look at the place where it starts.", "Slow push in, soft morning sound."], ["We meet the main character and follow them into the story.", "The camera follows slowly from behind."],
  ["Trouble: something goes wrong and it gets loud.", "Strong wind and waves, slow push in."], ["A calm moment after it. Nobody says a word.", "The camera moves back slowly."], ["The end: the small, good thing it was all for.", "Slow push in."],
]
export const MIX: Record<Ratio, Story> = {
  "9:16": story("mix-tall", "", /^$/g, "9:16", "Photorealistic, cinematic", "", PLAIN, [temple, rain, lighthouse, lake, pancakes]),
  "16:9": story("mix-wide", "", /^$/g, "16:9", "Photorealistic, cinematic", "", PLAIN, [templeWide, rainWide, lighthouseWide, crewWide, planetWide]),
}

// ---- samples: what appears when a single picture or clip is "made"
export type Sample = { words: RegExp; tall: string[]; wide?: string[]; clips: Made[]; wideClips?: Made[] }
const ofStory = (s: Story, more: string[] = []): Sample => ({ words: s.words, tall: [...more, ...s.shots.map((x) => x.picture)], clips: s.shots })
const mix = (i: number) => MIX["9:16"].shots[i], wideMix = (i: number) => [MIX["16:9"].shots[i]]
export const SAMPLES: Sample[] = [
  { words: /\b(temple|mountains?|monastery|clouds?|himalayas?|flags?|drone|trek|trip|snow)\b/gi, tall: [temple], wide: [templeWide, ...STORIES.trip.shots.slice(1).map((s) => s.picture)], clips: [mix(0)], wideClips: STORIES.trip.shots },
  { words: /\b(rain|umbrella|street|city|neon|night)\b/gi, tall: [rain], wide: [rainWide], clips: [mix(1)], wideClips: wideMix(1) },
  { words: /\b(pancakes?|honey|breakfast|butter|cake|syrup|morning kitchen)\b/gi, tall: [pancakes], clips: [mix(4)] },
  { ...ofStory(STORIES.tea), words: STORIES.tea.words },
  { words: /\b(lighthouse|storm|waves?|sea|ocean|beach)\b/gi, tall: [lighthouse], wide: [lighthouseWide], clips: [mix(2)], wideClips: wideMix(2) },
  { ...ofStory(STORIES.momo, [still("momo-plates"), still("momo-sauce")]) },
  { words: /\b(perfume|scent|bottle|luxury|product|gold)\b/gi, tall: [still("scent-2"), still("scent-1")], clips: [{ picture: still("scent-1"), clip: part(SCENT, 3.2, 7.2) }, { picture: still("scent-2"), clip: part(SCENT, 8.4, 12.4) }] },
  { words: /\b(apple|glass|knife|macro|fruit)\b/gi, tall: [apple], clips: [{ picture: apple, clip: shotOf("mix-tall", 5) }] },
  ofStory(STORIES.lake, [lake]), ofStory(STORIES.cats, [cats]), ofStory(STORIES.bigfoot, [forest]), ofStory(STORIES.shark, [shark]),
  { words: STORIES.planet.words, tall: [planet], wide: [planetWide, ...STORIES.planet.shots.slice(1).map((s) => s.picture)], clips: STORIES.planet.shots, wideClips: STORIES.planet.shots },
]

// ---- what is there at the start. Times are counted back from now
export const MIN = 60_000, HOUR = 60 * MIN, DAY = 24 * HOUR
export const done = (file: string): Cell => ({ status: "done", file, error: null, note: null })
let n = 0
type Old = { at: number; prompt: string; ratio?: string } & ({ picture: string; model?: string } | { film: string; poster: string; from?: string; seconds?: number })
const gen = (o: Old): Gen => ({
  id: `g${++n}`, prompt: o.prompt, ratio: o.ratio ?? "9:16", count: 1, end: null, refs: [], createdAt: Date.now() - o.at,
  ...("film" in o ? { kind: "video", mode: o.from ? "frames" : "text", model: null, clip: `s${o.seconds ?? 4}`, start: o.from ?? null, thumb: o.poster, cell: done(o.film) }
    : { kind: "image", mode: "image", model: o.model ?? "Standard", clip: null, start: null, thumb: null, cell: done(o.picture) }),
})
export const projects = (): { id: string; name: string; at: number; gens: Gen[] }[] => [
  { id: "momo-menu", name: "Momo shop, new menu", at: 40 * MIN, gens: [
    gen({ at: 40 * MIN, film: MOMO_AD, poster: `${WORK}momo-150.jpg`, seconds: 8, prompt: "A walking, smiling momo comes through the door of a small old momo shop and bows. Then a full plate with sauce, seen from above. Funny, warm light." }),
    gen({ at: 52 * MIN, picture: still("momo-plates"), prompt: "Seen from above: a big round plate of momos on a dark wooden table, two guests, small bowls of red sauce, one candle. Warm light." }),
    gen({ at: 58 * MIN, film: STORIES.momo.shots[7].clip, poster: still("momo-8"), from: still("momo-8"), prompt: "The lid of the steamer goes up and a big cloud of steam fills the kitchen. Slow, close, soft hissing sound." }),
    gen({ at: 66 * MIN, picture: still("momo-sauce"), model: "Pro", prompt: "A ladle pours red sauce over fresh momos, steam all around, close-up, dark kitchen behind it." }),
    gen({ at: 71 * MIN, picture: still("momo-7"), prompt: "A young couple shares one big plate of momos in a small old shop, warm yellow light, steam behind them." }),
    gen({ at: 80 * MIN, picture: still("momo-2"), prompt: "A young waiter with a wine red apron carries two plates through a full, old momo shop. Yellow bulbs, steam at the back." }),
  ] },
  { id: "perfume", name: "Perfume launch", at: DAY + 3 * HOUR, gens: [
    gen({ at: DAY + 3 * HOUR, film: SCENT, poster: `${WORK}perfume.jpg`, seconds: 8, from: still("scent-2"), prompt: "The perfume bottle stands on a wet black rock. The sun comes up behind snow mountains and shines through the golden glass. Slow push in." }),
    gen({ at: DAY + 4 * HOUR, picture: still("scent-2"), model: "Pro", prompt: "A square glass perfume bottle with a black stone lid on a dark rock, snow mountains and first sunlight behind it, no text." }),
    gen({ at: DAY + 5 * HOUR, picture: still("scent-1"), prompt: "The same bottle, very close, black background, a thin golden light runs along the edge of the glass." }),
  ] },
  { id: "trip-reel", name: "Mountain trip reel", at: 3 * DAY, gens: [
    gen({ at: 3 * DAY, picture: templeWide, ratio: "16:9", prompt: "A golden mountain temple on a cliff above a sea of clouds, prayer flags, snow peaks behind, first sunlight." }),
    gen({ at: 3 * DAY + HOUR, film: STORIES.trip.shots[3].clip, poster: still("trip-4"), ratio: "16:9", prompt: "Prayer flags move in the wind in front of a golden roof. Slow move to the left, calm wind sound." }),
    gen({ at: 3 * DAY + 2 * HOUR, picture: temple, prompt: "The same temple, tall picture, flags from the left to the right, warm morning light." }),
    gen({ at: 3 * DAY + 3 * HOUR, picture: lake, prompt: "A father and his little son fish at a misty lake at sunrise, painted like a storybook." }),
    gen({ at: 3 * DAY + 4 * HOUR, picture: still("trip-2"), ratio: "16:9", prompt: "Snow peaks above a sea of clouds, the first sun on the top, wide shot." }),
  ] },
  { id: "strange", name: "Strange ideas", at: 6 * DAY, gens: [
    gen({ at: 6 * DAY, picture: forest, prompt: "Bigfoot takes a selfie at his camp in a foggy forest, blue tent behind him, happy face." }),
    gen({ at: 6 * DAY + HOUR, picture: cats, prompt: "Two cats in human clothes on a sofa. The orange one in a pink cardigan looks closely at the shirt of the grey one." }),
    gen({ at: 6 * DAY + 2 * HOUR, film: shotOf("mix-tall", 5), poster: apple, prompt: "A sharp knife cuts slowly through a red glass apple on a dark wooden board. Small pieces fall. Crisp cracking sound." }),
    gen({ at: 6 * DAY + 3 * HOUR, picture: shark, prompt: "A tiny caveman in front of a giant megalodon, bright blue studio, like in a cooking show." }),
    gen({ at: 6 * DAY + 4 * HOUR, picture: planetWide, ratio: "16:9", prompt: "One astronaut on a silent planet, a giant with rings on the horizon, thin fog, evening light." }),
  ] },
  { id: "breakfast", name: "Breakfast card", at: 9 * DAY, gens: [gen({ at: 9 * DAY, picture: pancakes, ratio: "3:4", prompt: "Warm honey poured over a tall stack of pancakes with butter, white plate, bright morning kitchen." })] },
]
/** pictures and clips = how many shots have one already. */
export const boards = (): { id: string; story: Story; idea: string; at: number; pictures: number; clips: number; final: boolean; auto: boolean; refs: string[] }[] => [
  { id: "wrong-plate", story: STORIES.momo, at: 25 * MIN, pictures: 8, clips: 6, final: false, auto: false, refs: [still("momo-2")],
    idea: "A tired waiter in a small momo shop mixes up every order. The guests look at the wrong plates, change them with each other, and in the end everybody is happier than before." },
  { id: "above-the-clouds", story: STORIES.trip, at: 2 * HOUR, pictures: 2, clips: 0, final: false, auto: false, refs: [],
    idea: "One day in the mountains. First light on a monastery above the clouds, the peaks turn gold, prayer flags move in the wind. Calm and wide, nobody talks." },
  { id: "slow-cup", story: STORIES.tea, at: DAY + HOUR, pictures: 5, clips: 5, final: true, auto: true, refs: [still("tea-1")],
    idea: "A calm ad for a masala tea. We see the red tin, the pot, the pour and the first warm glass in an old kitchen. No talking, only the sounds of the kitchen." },
]
export const buddy = (): Omit<Buddy, "answering" | "chats"> => ({ name: "Pip", calls: "friend", facts: ["Makes short ads for small shops", "Posts on: Instagram Reels, TikTok"], plans: [{ text: "A short film about the morning market", done: false }], look: null })
