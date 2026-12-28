// The app's functions, answered from memory. q()/m() are typed by the real function: wrong arguments or a wrong shape stop the build.
// Rows are changed in place, so a window that is already open shows the change too.
import { ConvexError } from "convex/values"
import { getFunctionName, type FunctionArgs, type FunctionReference, type FunctionReturnType } from "convex/server"
import { api } from "@convex/_generated/api"
import type { Doc, Id } from "@convex/_generated/dataModel"
import { answer } from "./answers"
import * as db from "./data"
import TEMPLATES from "./templates.json"

/* ---------- plumbing ---------- */
let v = 0
const listeners = new Set<() => void>()
export const version = () => v
export const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f) } }
const changed = () => { v++; listeners.forEach((f) => f()) }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any
const queries = new Map<string, (a: Any) => unknown>(), mutations = new Map<string, (a: Any) => unknown>()
function q<F extends FunctionReference<"query">>(ref: F, run: (a: FunctionArgs<F>) => FunctionReturnType<F>) { queries.set(getFunctionName(ref), run) }
function m<F extends FunctionReference<"mutation">>(ref: F, run: (a: FunctionArgs<F>) => FunctionReturnType<F>) { mutations.set(getFunctionName(ref), run) }
export function runQuery(name: string, args: Record<string, unknown>) { return queries.get(name)?.(args) ?? null }
export async function runMutation(name: string, args: Record<string, unknown>) {
  const r = (mutations.get(name) ?? demo)(args)
  changed()
  return r
}

const say = (text: string) => new ConvexError(text)
/** What needs a server: the app shows this text as a toast (sonner.ts makes it a calm note). */
const demo = (): never => { throw say("This is a demo, so nothing is made or posted.") }
const newest = <T extends { _creationTime: number }>(l: T[]) => [...l].sort((a, b) => b._creationTime - a._creationTime)
let ids = 0
const id = <T extends string>(t: string) => `new-${t}-${++ids}` as T
function find<T extends { _id: string }>(l: T[], x: string): T { const r = l.find((i) => i._id === x); if (!r) throw say("Not found"); return r }
const drop = <T extends { _id: string }>(l: T[], x: string) => { const i = l.findIndex((r) => r._id === x); if (i >= 0) l.splice(i, 1) }
const WS = "demo"

/* ---------- brands ---------- */
q(api.brands.list, () => [...db.brands])
q(api.brands.get, ({ brandId }) => { const b = db.brands.find((x) => x._id === brandId); return b ? { ...b } : null })
/** A web address as the app keeps it: https:// added; anything that isn't one is refused. */
const site = (s: string) => {
  if (!s.trim()) return ""
  try { const u = new URL(/^https?:/i.test(s.trim()) ? s.trim() : `https://${s.trim()}`); if (u.hostname.includes(".")) return u.toString().replace(/\/$/, "") } catch { /* below */ }
  throw say("Use a public web address (https://...)")
}
m(api.brands.create, ({ name, website }) => {
  if (!name.trim()) throw say("Give the product a name (up to 80 characters)")
  const b: Doc<"brands"> = { _id: id("brand"), _creationTime: Date.now(), workspace: WS, name: name.trim(), website: site(website), about: "", audience: "", voice: "", avoid: "", offers: "", look: "", knowledge: "", repoAccess: "none", releasesFeed: "", updatedBy: "you", updatedAt: Date.now() }
  db.brands.push(b)
  return b._id
})
m(api.brands.update, ({ brandId, ...f }) => {
  if (!f.name.trim()) throw say("Give the product a name (up to 80 characters)")
  const b = find(db.brands, brandId)
  Object.assign(b, f, { name: f.name.trim(), website: site(f.website), releasesFeed: site(f.releasesFeed), updatedAt: Date.now() })
  db.drafts.forEach((d) => { if (d.brandId === b._id) d.brandName = b.name })
  return null
})
m(api.brands.remove, ({ brandId }) => { drop(db.brands, brandId); return null })
m(api.brands.toggleTemplate, ({ brandId, templateId }) => {
  const b = find(db.brands, brandId), now = b.templates ?? []
  if (!TEMPLATES.some((t) => t.id === templateId)) throw say("Unknown template")
  b.templates = now.includes(templateId) ? now.filter((t) => t !== templateId) : [...now, templateId]
  return null
})

/* ---------- posts ---------- */
q(api.drafts.list, ({ status }) => newest(db.drafts.filter((d) => d.status === status)))
q(api.drafts.forBrand, ({ brandId }) => newest(db.drafts.filter((d) => d.brandId === brandId)))
/** Approved without a time (or with a past one): in the real app it goes straight to the posting queue. */
const book = (d: db.Draft, t?: number) => { d.scheduledAt = t; d.postline = t && t > Date.now() ? undefined : { id: "demo", state: "queued" } }
m(api.drafts.setCaption, ({ draftId, caption }) => { find(db.drafts, draftId).caption = caption; return null })
m(api.drafts.decide, ({ draftId, status, scheduledAt }) => {
  const d = find(db.drafts, draftId)
  if (d.status !== "review") throw say("Already decided")
  Object.assign(d, { status, decidedBy: "you", decidedAt: Date.now() })
  if (status === "approved") book(d, scheduledAt)
  return null
})
m(api.drafts.reschedule, ({ draftId, scheduledAt }) => { book(find(db.drafts, draftId), scheduledAt); return null })
m(api.drafts.unbook, ({ draftId }) => { Object.assign(find(db.drafts, draftId), { status: "review", scheduledAt: undefined, postline: undefined, decidedBy: undefined, decidedAt: undefined }); return null })
m(api.drafts.requestChanges, demo)
m(api.postline.retry, demo)
q(api.postline.link, ({ brandId }) => { const b = db.brands.find((x) => x._id === brandId); return b?.about ? { channel: b.name, keyEnd: "demo" } : null })
m(api.postline.setLink, demo)

/* ---------- work ---------- */
q(api.jobs.active, () => [])
q(api.jobs.forBrand, ({ brandId, limit }) => newest(db.jobs.filter((j) => j.brandId === brandId)).slice(0, limit ?? 10))
m(api.jobs.start, demo)

/* ---------- plan, news, references ---------- */
q(api.planning.news, ({ brandId }) => db.news.filter((x) => x.brandId === brandId))
m(api.planning.useNews, demo)
q(api.planning.calendar, ({ brandId, from, to }) => ({
  plan: db.plan.filter((p) => p.brandId === brandId && p.status !== "skipped" && p.day >= from - 86_400_000 && p.day < to),
  posts: newest(db.drafts.filter((d) => { const t = d.scheduledAt ?? d.postline?.postedAt; return d.brandId === brandId && d.status === "approved" && !!t && t >= from && t < to })),
}))
m(api.planning.skipSlot, ({ planId }) => { find(db.plan, planId).status = "skipped"; return null })
m(api.planning.runNow, demo)
q(api.planning.refs, ({ brandId }) => newest(db.refs.filter((r) => r.brandId === brandId)))
m(api.planning.refUploadUrl, demo)
m(api.planning.addRef, ({ brandId, kind, url, note }) => {
  if (kind !== "link") return demo()
  if (!/^https?:\/\/\S+$/.test(url.trim())) throw say("That isn't a link")
  db.refs.push({ _id: id("ref"), _creationTime: Date.now(), workspace: WS, brandId: brandId as Id<"brands">, kind, url: url.trim(), note: note.trim(), who: "you", fileUrl: null })
  return null
})
m(api.planning.removeRef, ({ refId }) => { drop(db.refs, refId); return null })

/* ---------- emails ---------- */
q(api.outreach.forBrand, ({ brandId, status }) => newest(db.outreach.filter((o) => o.brandId === brandId && o.status === status)))
m(api.outreach.edit, ({ outreachId, subject, body }) => { Object.assign(find(db.outreach, outreachId), { subject, body }); return null })
m(api.outreach.decide, ({ outreachId, status }) => { Object.assign(find(db.outreach, outreachId), { status, decidedBy: "you", decidedAt: Date.now() }); return null })

/* ---------- series ---------- */
/** The next post time after now, for a local "HH:MM" on the given weekdays (as convex/series.ts does it). */
function nextAt(time: string, days: number[]) {
  const [h, min] = time.split(":").map(Number)
  for (let i = 0; i < 8; i++) { const d = new Date(); d.setDate(d.getDate() + i); d.setHours(h, min, 0, 0); if (d.getTime() > Date.now() && days.includes(d.getDay())) return d.getTime() }
  return null
}
function clean(a: { name: string; brief: string; items: string[]; time: string; tz: number; days: number[] }) {
  if (!a.name.trim()) throw say("Give the series a name")
  if (a.brief.trim().length < 5) throw say("Say what each post is, in 5 to 300 characters")
  if (!a.time) throw say("Pick a time")
  if (!a.days.length) throw say("Pick at least one day")
  return { name: a.name.trim(), brief: a.brief.trim(), items: a.items.map((i) => i.trim()).filter(Boolean), time: a.time, tz: a.tz, days: [...a.days].sort() }
}
q(api.series.list, ({ brandId }) => db.series.filter((s) => s.brandId === brandId).map((s) => ({ ...s, upcoming: s.active ? nextAt(s.time, s.days) : null })))
m(api.series.create, ({ brandId, kind, auto, ...rest }) => {
  const s: Doc<"series"> = { _id: id("series"), _creationTime: Date.now(), workspace: WS, brandId: brandId as Id<"brands">, kind, auto, ...clean(rest), next: 0, active: true, made: 0 }
  db.series.push(s)
  return s._id
})
m(api.series.update, ({ seriesId, kind, auto, ...rest }) => { Object.assign(find(db.series, seriesId), { kind, auto, ...clean(rest) }); return null })
m(api.series.setActive, ({ seriesId, active }) => { find(db.series, seriesId).active = active; return null })
m(api.series.remove, ({ seriesId }) => { drop(db.series, seriesId); return null })
m(api.series.makeNow, demo)

/* ---------- library ---------- */
q(api.assets.list, ({ brandId }) => newest(db.assets.filter((a) => a.brandId === brandId)))
m(api.assets.uploadUrl, demo)
m(api.assets.add, demo)
m(api.assets.update, ({ assetId, name, about, price }) => { Object.assign(find(db.assets, assetId), { name, about, price }); return null })
m(api.assets.remove, ({ assetId }) => { drop(db.assets, assetId); return null })

/* ---------- explore ---------- */
const MINUTES = { carousel: 45, video: 120, email: 15, trend: 5 } // the app's own rough guess per piece, shown as "our estimate"
q(api.explore.overview, () => {
  const of = <T extends { brandId: string }>(l: T[]) => l.filter((x) => db.brands.some((b) => b._id === x.brandId))
  const posts = of(db.drafts), mail = of(db.outreach), ideas = of(db.news)
  return {
    totals: {
      posts: posts.length, approved: posts.filter((d) => d.status === "approved").length, emails: mail.length, sent: mail.filter((o) => o.status === "sent").length, trends: ideas.length,
      minutes: posts.reduce((t, d) => t + MINUTES[d.kind], 0) + mail.length * MINUTES.email + ideas.length * MINUTES.trend,
    },
    brands: db.brands.map((b) => {
      const next = db.plan.filter((p) => p.brandId === b._id && p.status === "planned").sort((x, y) => x.day - y.day)[0]
      return {
        _id: b._id, name: b.name, website: b.website,
        waiting: db.drafts.filter((d) => d.brandId === b._id && d.status === "review").length + db.outreach.filter((o) => o.brandId === b._id && o.status === "review").length,
        fresh: db.news.filter((x) => x.brandId === b._id && x.post && !x.used).length,
        next: next ? { day: next.day, topic: next.topic, kind: next.kind } : null,
      }
    }),
  }
})
q(api.explore.today, () => db.trends)
m(api.explore.use, demo)

/* ---------- chat ---------- */
const current = () => newest(db.chats)[0] as db.Chat | undefined
const chatOf = (c?: string) => (c ? db.chats.find((x) => x._id === c) : current())
q(api.chat.chats, () => newest(db.chats).map((c) => ({ id: c._id, title: c.title || "New chat", at: c._creationTime })))
q(api.chat.list, ({ chatId }) => { const c = chatOf(chatId); return c ? db.messages.filter((x) => x.chatId === c._id) : [] })
const open = () => { const c: db.Chat = { _id: id("chat"), _creationTime: Date.now(), title: "" }; db.chats.push(c); return c }
m(api.chat.newChat, () => { const c = current(); return c && !db.messages.some((x) => x.chatId === c._id) ? c._id : open()._id })
m(api.chat.renameChat, ({ chatId, title }) => { if (!title.trim()) throw say("Give the chat a name"); find(db.chats, chatId).title = title.trim(); return null })
m(api.chat.deleteChat, ({ chatId }) => {
  drop(db.chats, chatId)
  for (const x of db.messages.filter((y) => y.chatId === chatId)) drop(db.messages, x._id)
  return null
})
m(api.chat.uploadUrl, demo)
m(api.chat.stop, ({ chatId }) => {
  const waiting = db.messages.filter((x) => x.status !== "done")
  waiting.forEach((x) => { x.status = "done" })
  const c = chatOf(chatId)
  if (waiting.length && c) db.messages.push(db.message(c._id, "intern", Date.now(), "Okay, I stopped. Tell me when you want me to carry on."))
  return waiting.length
})

/** The brand a message is about: named in it, else the one on screen. */
function brandFor(text: string) {
  const t = text.toLowerCase()
  return db.brands.find((b) => t.includes(b.name.toLowerCase())) ?? db.brands.find((b) => location.hash.includes(b._id)) ?? db.brands.find((b) => b._id === localStorage.getItem("intern:brand")) ?? db.brands[0]
}
m(api.chat.send, ({ text, chatId }) => {
  text = text.trim()
  if (!text) return null
  const c = chatOf(chatId) ?? open()
  if (!c.title) c.title = text.replace(/\s+/g, " ").slice(0, 60)
  const asked = db.message(c._id, "you", Date.now(), text, { _id: id("msg"), status: "new" })
  db.messages.push(asked)
  setTimeout(() => {
    if (asked.status === "done" || !db.messages.includes(asked)) return // stopped, or the chat was deleted
    asked.status = "done"
    const a = answer(text, brandFor(text))
    db.messages.push(db.message(c._id, "intern", Date.now(), a.text, { _id: id("msg"), choices: a.choices, ...(a.draft ? { draft: a.draft, draftId: a.draft._id } : {}) }))
    changed()
  }, 1500 + Math.random() * 900)
  return null
})
