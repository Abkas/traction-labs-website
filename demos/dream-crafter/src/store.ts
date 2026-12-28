// The demo's "server": everything is kept in this page and gone after a refresh. The addresses and shapes are the app's own.
import { tell } from "./note"
import { IDEAS } from "@/lib/ideas"
import type { Cell, Gen, NewGen, NewStoryboard, ProjectCard, Shot, Storyboard, StoryboardCard } from "#types"
import { chatOf, chats, dropChat, memory, press, say, stopAnswer, answering } from "./buddy"
import { boards as firstBoards, done, me, MIX, projects as firstProjects, SAMPLES, STORIES, type Made, type Sample, type Story } from "./sample"

/** Something only the real app can do. */
export class OnlyReal extends Error {}
export class Gone extends Error {}
const NOTHING_MADE = "This is a demo, so nothing is made."
type Body = Record<string, any>

// ---- telling the page
let at = 0
const subs = new Set<() => void>()
export const version = () => at
export const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const changed = () => { at++; subs.forEach((f) => f()) }

// ---- small things
let ids = 0
export const newId = () => `n${++ids}${Math.random().toString(36).slice(2, 8)}`
const idle = (): Cell => ({ status: "idle", file: null, error: null, note: null })
const busy = (c: Cell) => c.status === "queued" || c.status === "running"
const find = <T extends { id: string }>(list: T[], id: string): T => { const x = list.find((y) => y.id === id); if (!x) throw new Gone("This is not here any more"); return x }
const cap = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n)
const note = (text: string) => tell(text, "sample")

// ---- the line: three pictures and three clips at a time, the others wait their turn like in the real app
type Lane = "write" | "image" | "clip" | "join"
type Job = { lane: Lane; cell: Cell; of: string; id: string; ms: number; end: () => void; timers: number[] }
const waiting: Job[] = [], running = new Set<Job>(), TOOK: Record<Lane, number> = { write: 3400, image: 2800, clip: 3600, join: 3400 }
function start(lane: Lane, cell: Cell, of: string, id: string, end: () => void) {
  if (busy(cell)) return
  Object.assign(cell, { status: "queued", error: null, note: null })
  waiting.push({ lane, cell, of, id, ms: TOOK[lane] * (.85 + Math.random() * .3), end, timers: [] })
  setTimeout(next, 300)
}
function next() {
  for (const j of [...waiting]) if ([...running].filter((r) => r.lane === j.lane).length < 3) { waiting.splice(waiting.indexOf(j), 1); go(j) }
  changed()
}
function go(j: Job) {
  running.add(j)
  Object.assign(j.cell, { status: "running", stage: "opening", since: Date.now(), sentAt: null })
  const step = (share: number, f: () => void) => j.timers.push(window.setTimeout(() => { f(); changed() }, j.ms * share)), board = j.lane === "join" ? find(boards, j.of) : null
  step(.14, () => { j.cell.stage = "sending" }); step(.3, () => { j.cell.stage = "making"; j.cell.sentAt = Date.now() }); step(.9, () => { j.cell.stage = "saving" })
  if (board) for (const p of [.12, .27, .41, .58, .74, .92]) step(p, () => { board.final.progress = p })
  step(1, () => { running.delete(j); j.cell.status = "done"; delete j.cell.stage; j.end(); next() })
}
/** Leaves the line, with what was there before. */
function stop(mine: (j: Job) => boolean) {
  const all = [...waiting, ...running].filter(mine)
  for (const j of all) { j.timers.forEach(clearTimeout); running.delete(j); const i = waiting.indexOf(j); if (i >= 0) waiting.splice(i, 1); j.cell.status = j.cell.file ? "done" : "idle"; delete j.cell.stage }
  setTimeout(next, 0)
  return all.length
}

// ---- which sample fits the words (or the picture they start from). The best match wins; none = the next one in turn, and we say so
const hits = (words: RegExp, text: string) => text.match(words)?.length ?? 0
function best<T extends { words: RegExp }>(all: T[], text: string) { let top = 0, found: T | null = null; for (const s of all) { const n = hits(s.words, text); if (n > top) { top = n; found = s } } return found }
let turn = 0
function sample(text: string, from: string | null = null): { s: Sample; sure: boolean } {
  const has = (s: Sample) => !!from && [...s.tall, ...(s.wide ?? []), ...s.clips.map((c) => c.picture)].includes(from), s = SAMPLES.find(has) ?? best(SAMPLES, text)
  return s ? { s, sure: true } : { s: SAMPLES[turn++ % 6], sure: false }
}
const picturesOf = (s: Sample, ratio: string) => (["16:9", "4:3"].includes(ratio) && s.wide ? s.wide : s.tall)
const clipsOf = (s: Sample, ratio: string) => (ratio === "16:9" && s.wideClips ? s.wideClips : s.clips)

// ---- projects ------------------------------------------------------------------------------------------------------------------
const projects = firstProjects().map(({ at, ...p }) => ({ ...p, createdAt: Date.now() - at }))
const genAt = (id: string) => { for (const p of projects) { const g = p.gens.find((x) => x.id === id); if (g) return { p, g } } throw new Gone("This is not here any more") }
const projectCards = (): ProjectCard[] => projects.map((p) => {
  const made = p.gens.filter((g) => g.cell.file), images = made.filter((g) => g.kind === "image").length
  return { id: p.id, name: p.name, updatedAt: Math.max(p.createdAt, ...p.gens.map((g) => g.createdAt)), pictures: images, clips: made.length - images, working: p.gens.filter((g) => busy(g.cell)).length, covers: made.map((g) => g.thumb ?? g.cell.file!).slice(0, 3) }
}).sort((a, b) => b.updatedAt - a.updatedAt)
function makeGen(p: (typeof projects)[number], g: Gen) {
  start(g.kind === "image" ? "image" : "clip", g.cell, p.id, g.id, () => {
    const { s, sure } = sample(g.prompt, g.start ?? g.refs[0]), files: (string | Made)[] = g.kind === "image" ? picturesOf(s, g.ratio) : clipsOf(s, g.ratio)
    // from a picture: the clip that starts with it. Otherwise one that is not in this project yet
    const seen = new Set(p.gens.map((x) => x.cell.file)), nameOf = (f: string | Made) => (typeof f === "string" ? f : f.clip), first = files.find((f) => typeof f !== "string" && f.picture === g.start)
    const order = [...(first ? [first] : []), ...files.filter((f) => f !== first && !seen.has(nameOf(f))), ...files.filter((f) => f !== first && seen.has(nameOf(f)))]
    const all = Array.from({ length: g.count }, (_, i): Gen => { const f = order[i % order.length]; return { ...g, id: i ? newId() : g.id, count: 1, thumb: typeof f === "string" ? null : f.picture, cell: done(nameOf(f)) } })
    const i = p.gens.findIndex((x) => x.id === g.id)
    if (i >= 0) p.gens.splice(i, 1, ...all)
    if (!sure) note(`This is a sample ${g.kind === "image" ? "picture" : "clip"}. The real app makes what you wrote.`)
  })
}
function generate(id: string, b: Partial<NewGen>) {
  const p = find(projects, id), mode = b.mode ?? "image", picture = mode === "image" || (mode === "ingredients" && !!b.asImage)
  const g: Gen = { id: newId(), kind: picture ? "image" : "video", mode, prompt: cap(b.prompt, 4000), ratio: b.ratio ?? "9:16", model: picture ? b.model || me.imageModels[0] : null, clip: picture ? null : b.clip || me.clips[0].id, count: Math.min(4, Math.max(1, Number(b.count) || 1)),
    start: b.start ?? null, end: b.end ?? null, refs: [...(b.refs ?? [])], createdAt: Date.now(), thumb: null, cell: idle() }
  p.gens.unshift(g)
  makeGen(p, g)
  return { id: g.id }
}

// ---- storyboards ---------------------------------------------------------------------------------------------------------------
type Before = { image: string; own: boolean; clip: string | null }
/** next = what comes when its picture and clip are made. */
type Hidden = { next: Made; image: Before | null; clip: string | null }
const hidden = new Map<string, Hidden>(), stories = new Map<string, Story>()
const words = (style: string, text: string, motion: string) => ({ imagePrompt: `${style}. ${text}`, clipPrompt: `${text} ${motion}` })
function newShot(style: string, text: string, motion: string, next: Made): Shot {
  const s: Shot = { id: newId(), text, ...words(style, text, motion), line: "", oldPrompts: false, image: { ...idle(), thumb: null, own: false, old: false }, clip: { ...idle(), old: false }, voice: { ...idle(), seconds: null } }
  hidden.set(s.id, { next, image: null, clip: null })
  return s
}
const newBoard = (id: string, title: string, idea: string, story: Story, more: Partial<Storyboard>): Storyboard => {
  stories.set(id, story)
  return { id, title, idea, own: false, ratio: story.ratio, clip: me.clips[0].id, narrator: null, autoClips: true, createdAt: Date.now(), style: story.style, characters: story.characters, refs: [],
    finish: { captions: true, clipSound: true, music: null, musicName: null, musicVolume: .25, transition: "cut" }, writing: done("written"), shots: [], final: { ...idle(), progress: 0, stale: false, info: null }, older: [], ...more }
}
const boards: Storyboard[] = firstBoards().map((b) => {
  const sb = newBoard(b.id, b.story.title, b.idea, b.story, { createdAt: Date.now() - b.at, autoClips: b.auto, refs: b.refs, shots: b.story.shots.map((s) => newShot(b.story.style, s.text, s.motion, s)) })
  sb.shots.forEach((s, i) => { if (i < b.pictures) setPicture(s, hidden.get(s.id)!.next.picture); if (i < b.clips) Object.assign(s.clip, done(hidden.get(s.id)!.next.clip)) })
  if (b.final) finish(sb, sb.createdAt + 9 * 60_000)
  return sb
})
const shotAt = (id: string) => { for (const sb of boards) { const s = sb.shots.find((x) => x.id === id); if (s) return { sb, s, h: hidden.get(id)! } } throw new Gone("That shot is not here any more") }
function setPicture(s: Shot, file: string, own = false) { Object.assign(s.image, done(file), { thumb: file, own }) }
const boardCards = (): StoryboardCard[] => boards.map((b): StoryboardCard => {
  const working = [b.writing, b.final, ...b.shots.flatMap((s) => [s.image, s.clip])].some(busy)
  return { id: b.id, title: b.title, createdAt: b.createdAt, shots: b.shots.length, clips: b.shots.filter((s) => s.clip.file).length, covers: b.shots.flatMap((s) => (s.image.file ? [s.image.file] : [])).slice(0, 3), state: working ? (b.shots.length ? "working" : "writing") : b.final.file ? (b.final.stale ? "old" : "done") : "draft" }
}).sort((a, b) => b.createdAt - a.createdAt)
export const cards = boardCards

/** The finished video: the film the shots are from, as long as there are clips. */
function finish(sb: Storyboard, when = Date.now()) {
  const { film, shots } = stories.get(sb.id)!, clips = sb.shots.filter((s) => s.clip.file).length, ends = shots.map((s) => Number(s.clip.split(",").at(-1))), all = clips >= shots.length
  const seconds = all ? film.seconds : ends[clips - 1], file = all ? `${film.file}#t=0.1` : `${film.file}#t=0,${seconds}`
  if (sb.final.info) sb.older = [sb.final.info, ...sb.older]
  Object.assign(sb.final, done(file), { progress: 1, info: { file, at: when, clips, missing: sb.shots.length - clips, seconds, size: film.size } })
}
const outdate = (sb: Storyboard) => { if (sb.final.file) sb.final.stale = true }
const join = (sb: Storyboard) => { sb.final.stale = false; sb.final.progress = 0; start("join", sb.final, sb.id, sb.id, () => finish(sb)) }
const makeClip = (sb: Storyboard, s: Shot) => { if (s.image.file && !busy(s.image)) start("clip", s.clip, sb.id, s.id, () => {
  const h = hidden.get(s.id)!
  if (s.clip.file) { h.clip = s.clip.file; s.clip.old = true }
  Object.assign(s.clip, done(h.next.clip)); outdate(sb)
  if (sb.autoClips && sb.shots.every((x) => x.clip.file && !busy(x.clip) && !busy(x.image)) && !busy(sb.final)) join(sb)
}) }
/** Another picture: the one before, with its clip, is kept for "Use the old one". */
function swap(sb: Storyboard, s: Shot, file: string | null, own = false) {
  const h = hidden.get(s.id)!
  if (s.image.file) { h.image = { image: s.image.file, own: s.image.own, clip: s.clip.file }; s.image.old = true }
  if (s.clip.file) outdate(sb)
  h.clip = null
  Object.assign(s.clip, idle(), { old: false })
  if (file) setPicture(s, file, own); else Object.assign(s.image, idle(), { thumb: null, own: false })
}
const makePicture = (sb: Storyboard, s: Shot) => { if (!busy(s.clip)) start("image", s.image, sb.id, s.id, () => { swap(sb, s, hidden.get(s.id)!.next.picture); if (sb.autoClips) makeClip(sb, s) }) }
const makePictures = (sb: Storyboard) => { const todo = sb.shots.filter((s) => !s.image.file && !busy(s.image)); todo.forEach((s) => makePicture(sb, s)); return todo.length }

/** What their words get: a story of ours that fits, one that fits line by line, or the plain one. */
function writeShots(sb: Storyboard, wanted: number) {
  const story = stories.get(sb.id)!
  start("write", sb.writing, sb.id, sb.id, () => {
    sb.writing.file = "written"
    sb.shots = Array.from({ length: wanted }, (_, i) => { const s = story.shots[i % story.shots.length]; return newShot(sb.style, s.text, s.motion, s) })
    if (!IDEAS.some((i) => i.prompt === sb.idea)) note("These are sample shots. The real app writes them from your idea.")
    makePictures(sb)
  })
}
export function createBoard(b: Partial<NewStoryboard>) {
  const idea = cap(b.idea, 4000), ratio = b.ratio === "16:9" ? "16:9" : "9:16", lines = b.own ? idea.split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 20) : [], look = cap(b.look, 200)
  const fits = best(Object.values(STORIES) as Story[], idea), story = !b.own && fits ? fits : MIX[ratio], known = IDEAS.find((i) => i.prompt === idea)
  const sb = newBoard(newId(), known?.title ?? cap(lines[0] ?? idea, 70), idea, story, { own: !!b.own, ratio, clip: b.clip || me.clips[0].id, autoClips: !!b.autoClips, style: look || story.style, characters: b.own ? "" : story.characters })
  boards.unshift(sb)
  if (b.narrator && !b.own) tell("This is a demo, so no voices are made. The video comes without a narrator.")
  if (b.own) { sb.shots = lines.map((l) => fitted(sb, l)); makePictures(sb) } else { sb.writing = idle(); wantedShots.set(sb.id, Math.min(12, Math.max(1, Number(b.shots) || 5))); writeShots(sb, wantedShots.get(sb.id)!) }
  return { id: sb.id }
}
const wantedShots = new Map<string, number>()
/** A shot in their own words, with the sample that is closest to them. */
function fitted(sb: Storyboard, text: string) {
  const { s } = sample(text), made = clipsOf(s, sb.ratio), used = new Set(sb.shots.map((x) => hidden.get(x.id)!.next.clip))
  return newShot(sb.style || "Photorealistic, cinematic", text, "Slow, smooth camera.", made.find((m) => !used.has(m.clip)) ?? made[0])
}
function makeBoard(id: string, what: string) {
  const sb = find(boards, id)
  if (what === "write") writeShots(sb, wantedShots.get(id) ?? 5)
  else if (what === "images") makePictures(sb)
  else if (what === "clips") sb.shots.filter((s) => s.image.file && !s.clip.file).forEach((s) => makeClip(sb, s))
  else if (what === "join") { if (!sb.shots.some((s) => s.clip.file)) throw new Error("Make at least one clip first"); join(sb) }
  else throw new OnlyReal(NOTHING_MADE)
}
function setup(id: string, b: Body) {
  const sb = find(boards, id), voice = b.narrator !== undefined, other = Object.keys(b).some((k) => k !== "narrator")
  if (voice && !other) throw new OnlyReal("This is a demo, so no voices are made.")
  if (b.refs) sb.refs = b.refs.slice(0, 3)
  const style = b.style === undefined ? sb.style : cap(b.style, 600), characters = b.characters === undefined ? sb.characters : cap(b.characters, 3000)
  if (!sb.own && (style !== sb.style || characters !== sb.characters)) sb.shots.forEach((s) => { s.oldPrompts = true })
  Object.assign(sb, { style, characters })
}
function reword(sb: Storyboard, s: Shot) { Object.assign(s, words(sb.style, s.text, "Slow, smooth camera.")); s.oldPrompts = false }
function useOld(id: string, kind: string) {
  const { sb, s, h } = shotAt(id)
  if (kind === "clip" && h.clip) { const now = s.clip.file; Object.assign(s.clip, done(h.clip)); h.clip = now; s.clip.old = !!now }
  else if (kind === "image" && h.image) {
    const was = h.image, now = s.image.file ? { image: s.image.file, own: s.image.own, clip: s.clip.file } : null
    setPicture(s, was.image, was.own); Object.assign(s.clip, was.clip ? done(was.clip) : idle(), { old: false }); h.image = now; s.image.old = !!now
  } else throw new Error("There is no older one")
  outdate(sb)
}

// ---- the addresses ---------------------------------------------------------------------------------------------------------------
export function read(url: string): unknown {
  const [, what, id] = url.split("?")[0].split("/")
  if (what === "me") return me
  if (what === "projects") { if (!id) return projectCards(); const { name, gens } = find(projects, id); return { id, name, gens } }
  if (what === "storyboards") return id ? find(boards, id) : boardCards()
  if (what === "takes") return []
  if (what === "buddy") return id === "news" ? news() : { ...memory, answering: answering(), chats: chats.map((c) => ({ id: c.id, title: c.title })) }
  if (what === "chats") { const c = chatOf(id); if (!c) throw new Gone("This chat is not here any more"); return { id: c.id, msgs: c.msgs } }
  throw new Gone("This is not here any more")
}
/** What Pip says in its bubble. */
function news() {
  const v = boardCards().find((b) => b.covers.length && b.state === "draft"), left = v ? v.shots - v.clips : 0, plan = memory.plans.find((p) => !p.done)
  return [...(v ? [{ text: left ? `“${v.title}” still needs ${left} clip${left === 1 ? "" : "s"}. Tap to open it.` : `“${v.title}” has all its clips. Tap to open it and make the video.`, href: `/s/${v.id}` }] : []), ...(plan ? [{ text: `Reminder: ${plan.text}` }] : [])]
}
export function write(method: string, url: string, b: Body): unknown {
  const answer = route(method, url, b)
  changed()
  return answer
}
function route(method: string, url: string, b: Body): unknown {
  const [, what, id, act] = url.split("/"), out = <T extends { id: string }>(list: T[]) => { const i = list.indexOf(find(list, id)); return list.splice(i, 1)[0] }
  switch (`${method} ${what}${act ? ` ${act}` : ""}`) {
    case "POST projects": { const p = { id: newId(), name: cap(b.name, 80) || "New project", createdAt: Date.now(), gens: [] as Gen[] }; projects.push(p); return { id: p.id } }
    case "PATCH projects": find(projects, id).name = cap(b.name, 80); return
    case "DELETE projects": stop((j) => j.of === id); out(projects); return
    case "POST projects gens": return generate(id, b)
    case "POST gens again": { const { p, g } = genAt(id); makeGen(p, g); return }
    case "POST gens stop": return { stopped: stop((j) => j.id === id) }
    case "DELETE gens": { const { p } = genAt(id); stop((j) => j.id === id); p.gens = p.gens.filter((g) => g.id !== id); return }

    case "POST storyboards": return createBoard(b)
    case "PATCH storyboards": { const sb = find(boards, id); if (b.title) sb.title = cap(b.title, 120); if (b.clip) sb.clip = b.clip; if (b.finish) { Object.assign(sb.finish, b.finish); outdate(sb) } return }
    case "DELETE storyboards": stop((j) => j.of === id); out(boards); return
    case "POST storyboards make": return makeBoard(id, b.what)
    case "POST storyboards stop": return { stopped: stop((j) => j.of === id) }
    case "POST storyboards setup": return setup(id, b)
    case "POST storyboards rewrite": { const sb = find(boards, id); sb.shots.filter((s) => s.oldPrompts).forEach((s) => reword(sb, s)); return }
    case "POST storyboards shots": { const sb = find(boards, id); sb.shots.push(fitted(sb, cap(b.text, 2000))); outdate(sb); return }

    case "PATCH shots": { const { s } = shotAt(id); if (b.imagePrompt) s.imagePrompt = cap(b.imagePrompt, 4000); if (b.clipPrompt) s.clipPrompt = cap(b.clipPrompt, 4000); return }
    case "DELETE shots": { const { sb, s } = shotAt(id); if (s.clip.file) outdate(sb); sb.shots = sb.shots.filter((x) => x !== s); return }
    case "POST shots make": { const { sb, s } = shotAt(id); if (b.kind === "image") makePicture(sb, s); else if (b.kind === "clip") makeClip(sb, s); else throw new OnlyReal(NOTHING_MADE); return }
    case "POST shots stop": return { stopped: stop((j) => j.id === id) }
    case "POST shots move": { const { sb, s } = shotAt(id), i = sb.shots.indexOf(s), to = i + (Number(b.by) < 0 ? -1 : 1); if (sb.shots[to]) { sb.shots[i] = sb.shots[to]; sb.shots[to] = s; outdate(sb) } return }
    case "POST shots rewrite": { const { sb, s, h } = shotAt(id); swap(sb, s, null); s.text = cap(b.text, 2000); reword(sb, s); h.next = hidden.get(fitted(sb, s.text).id)!.next; return }
    case "POST shots prompt": { const { sb, s } = shotAt(id); reword(sb, s); if (b.make) { if (b.kind === "clip") makeClip(sb, s); else makePicture(sb, s) } return }
    case "POST shots old": return useOld(id, b.kind)
    case "POST shots picture": { const { sb, s, h } = shotAt(id); swap(sb, s, b.file, true); const { s: like } = sample(s.text, b.file); h.next = { picture: h.next.picture, clip: clipsOf(like, sb.ratio)[0].clip }; return }

    case "POST takes": case "POST takes make": throw new OnlyReal(NOTHING_MADE)
    case "PATCH buddy": { for (const k of ["name", "calls", "facts", "plans", "look"] as const) if (k in b) Object.assign(memory, { [k]: b[k] }); return }
    case "DELETE buddy": Object.assign(memory, { name: "", calls: "", facts: [], plans: [] }); return
    case "POST buddy": return id === "stop" ? stopAnswer() : say(b)
    case "DELETE chats": return dropChat(id)
    case "POST chats press": return press(id, Number(b.index), b.yes === true)
  }
  throw new OnlyReal(NOTHING_MADE)
}
