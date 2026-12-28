// Scene Buddy without an AI: a few prepared answers, and an honest one for everything else.
import type { BuddyPlan, Chat, ChatMsg } from "#types"
import { buddy } from "./sample"
import { cards, changed, createBoard, newId } from "./store"

export const memory = buddy()
export const chats: (Chat & { title: string })[] = []
export const chatOf = (id: string) => chats.find((c) => c.id === id)
export const dropChat = (id: string) => { chats.splice(chats.findIndex((c) => c.id === id), 1) }
let timer = 0
export const answering = () => timer > 0

const PLANS: Record<"momo" | "tea" | "trip", Pick<BuddyPlan, "idea" | "shots" | "ratio" | "look">> = {
  momo: { idea: "A tired waiter in a small momo shop mixes up every order. The guests change plates with each other, and everybody ends up happier.", shots: 5, ratio: "9:16", look: "Photorealistic, cinematic" },
  tea: { idea: "A calm ad for a masala tea: the red tin, the boiling pot, the long pour and the first warm glass.", shots: 5, ratio: "9:16", look: "Photorealistic, cinematic" },
  trip: { idea: "One day in the mountains: first light on a monastery above the clouds, golden peaks, prayer flags in the wind.", shots: 5, ratio: "16:9", look: "Photorealistic, cinematic" },
}
const plan = (k: keyof typeof PLANS): Answer => ({ content: "Good one! Here is a plan. **Nothing starts before you press the button.**", plan: { ...PLANS[k], narration: false, language: "English", seconds: PLANS[k].shots * 4, state: "ask" } })
type Answer = Omit<ChatMsg, "role">
const PICK = ["A momo shop", "A tea brand", "A day in the mountains"], SHOW = ["Make a new video", "How are my videos doing?", "What can I make here?"]
const STATE = { writing: "the shots are being written", working: "it is being made right now", needs: "it needs you", old: "something changed, make the video again", done: "finished", draft: "" }

/** The first line that fits their words. */
const ANSWERS: [RegExp, () => Answer][] = [
  [/\b(momos?|dumplings?|restaurant)\b/i, () => plan("momo")],
  [/\b(tea|chiya|chai)\b/i, () => plan("tea")],
  [/\b(mountains?|trek|travel|trip|himalayas?)\b/i, () => plan("trip")],
  [/how (are|is) my|doing\?|progress|status|finished/i, () => { const all = cards().slice(0, 4); return { content: all.length ? `Here is where they are:\n${all.map((c) => `- **${c.title}**: ${c.clips} of ${c.shots} clips${STATE[c.state] && `, ${STATE[c.state]}`}`).join("\n")}` : "There is no storyboard yet. Shall we start one?", ...(all.length ? { notes: all.slice(0, 3).map((c) => ({ text: `Open “${c.title}”`, href: `/s/${c.id}` })) } : { options: PICK }) } }],
  [/what can i|what can you|how does (this|it)|what is this|help|explain/i, () => ({ content: "Three things:\n- **Projects**: single pictures and clips, one prompt at a time\n- **Storyboards**: one idea in, a whole video out. Shots, pictures and clips, then all of it joined\n- **Voice**: your text, read aloud\nI plan with you and tell you how your videos are doing.", notes: [{ text: "Projects", href: "/" }, { text: "Storyboards", href: "/storyboards" }, { text: "Voice", href: "/voice" }] })],
  [/voice|narrat|read (it )?aloud|speak/i, () => ({ content: "On the **Voice** page you paste a text, pick one of 30 voices and a style, and get a sound file. A storyboard can have a narrator too.\nThis is a demo, so no sound is made here.", notes: [{ text: "Voice", href: "/voice" }] })],
  [/price|cost|how much|\bpay|\bbuy\b/i, () => ({ content: "I do not know any prices. The people at **Traction Labs** can tell you, the link is at the top of the page." })],
  [/demo|sample|\breal\b|fake|save/i, () => ({ content: "This is a **demo with sample data**. The screens are the real ones. The pictures, clips and my answers were prepared before, and nothing is saved: after a refresh everything is as it was." })],
  [/character|same (face|person|look)|reference/i, () => ({ content: "To keep a character the same in every shot:\n1. Open a storyboard and its **Setup** tab\n2. Say how the character looks, or add up to 3 pictures\n3. Every new picture uses it\nIn a project it is the button **References** under the prompt." })],
  [/caption|music|transition|download|final|join/i, () => ({ content: "The **Video** tab of a storyboard has music, the sound of the clips, the change from one clip to the next, and the download. Press **Make video** when the clips are there.", notes: [{ text: "Storyboards", href: "/storyboards" }] })],
  [/change|rewrite|edit|\bshots?\b|again/i, () => ({ content: "Every shot can be changed on its own. Write other words in its box and press **Rewrite shot**, or press **Try again** under a picture or clip. The old one is kept, you find it in the small menu." })],
  [/new video|make (a|me|an)|idea|video|film|clip|story|\bad\b/i, () => ({ content: `Happy to, ${memory.calls || "friend"}! What is it about? Pick one of these, or write your own idea under **New storyboard**.`, options: PICK, notes: [{ text: "New storyboard", href: "/storyboards?new" }] })],
  [/who are you|your name/i, () => ({ content: `I am **${memory.name || "Scene Buddy"}**, your video buddy. In this demo I only know a few answers.` })],
  [/^\W*(hi|hello|hey|namaste|yo)\b/i, () => ({ content: `Hi ${memory.calls || "friend"}! What are we making today?`, options: SHOW })],
  [/thank|great|nice|cool|love/i, () => ({ content: "Any time! What is next?", options: SHOW })],
]
const answer = (text: string): Answer => ANSWERS.find(([words]) => words.test(text))?.[1]() ?? { content: `This is a demo with sample data. In the real app I would think about “${text.length > 80 ? `${text.slice(0, 80)}...` : text}” with your own videos in mind and give you a plan for it. Here I can show you these:`, options: SHOW }

export function say(b: { text?: string; chat?: string | null; again?: boolean; hello?: boolean }) {
  if (answering()) throw new Error("I am still answering the last one")
  let c = b.chat ? chatOf(b.chat) : undefined
  if (!c) chats.unshift((c = { id: newId(), title: b.hello ? "Hello" : String(b.text).slice(0, 60), msgs: [] }))
  if (b.again) while (c.msgs.at(-1)?.quiet) c.msgs.pop()
  else c.msgs.push({ role: "user", content: b.hello ? "hello" : String(b.text), ...(b.hello ? { hidden: true } : {}) })
  const chat = c, text = c.msgs.at(-1)!.content
  timer = window.setTimeout(() => { timer = 0; chat.msgs.push({ role: "assistant", ...answer(text) }); changed() }, 1500 + Math.random() * 900)
  return { chat: c.id }
}
export function stopAnswer() { if (!timer) return; clearTimeout(timer); timer = 0; chats.find((c) => c.msgs.at(-1)?.role === "user")?.msgs.push({ role: "assistant", content: "Stopped.", quiet: true }) }
/** The click on a plan: only now something starts. */
export function press(id: string, index: number, yes: boolean): { video?: string } {
  const c = chatOf(id), p = c?.msgs[index]?.plan
  if (!c || p?.state !== "ask") throw new Error("This was already answered")
  p.state = yes ? "started" : "cancelled"
  if (!yes) return {}
  const video = createBoard({ idea: p.idea, shots: p.shots, ratio: p.ratio, look: p.look, autoClips: true }).id
  c.msgs.push({ role: "assistant", content: "Started. The shots are being written, then the pictures and clips are made.", notes: [{ text: "Open it", href: `/s/${video}` }] })
  return { video }
}
