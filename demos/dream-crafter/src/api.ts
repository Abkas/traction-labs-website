// Stands in for the app's lib/api.ts: the same functions, answered by store.ts in this page. No request is ever sent.
import { useCallback, useSyncExternalStore } from "react"
import { toast } from "sonner"
import { tell } from "./note"
import { Gone, OnlyReal, read, subscribe, version, write } from "./store"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
/** Files are plain addresses here. The mark at the end of a download link is caught in main.tsx. */
export const media = (file: string, saveAs?: string) => (saveAs == null ? file : `${file}${file.includes("#") ? "&" : "#"}save`)

export async function send<T = { ok: true }>(method: "POST" | "PATCH" | "DELETE", url: string, body?: object): Promise<T> {
  await wait(/\/(rewrite|prompt|setup|shots)$/.test(url) ? 1500 : 140)   // where the real app thinks for a moment
  return (write(method, url, (body ?? {}) as Record<string, never>) ?? { ok: true }) as T
}
export async function upload(_file: File): Promise<{ file: string; kind: "image" | "audio"; name: string }> { throw new OnlyReal("This is a demo, so nothing is uploaded.") }
export const attempt = (job: Promise<unknown>, done?: string) => job.then(() => { if (done) toast.success(done); return true }, (e: Error) => { if (e instanceof OnlyReal) tell(e.message); else toast.error(e.message); return false })

type View = { data: any; error: string | null; gone: boolean; status: number }
const views = new Map<string, { at: number; text: string; view: View }>()
function look(url: string): View {
  const v = views.get(url)
  if (v?.at === version()) return v.view
  let view: View, text: string
  try { const data = read(url); text = JSON.stringify(data); view = { data: JSON.parse(text), error: null, gone: false, status: 200 } }
  catch (e) { if (!(e instanceof Gone)) throw e; text = "gone"; view = { data: v?.view.data, error: e.message, gone: true, status: 404 } }
  if (v?.text === text) { v.at = version(); return v.view }   // the same object while nothing changed, or React would draw for ever
  views.set(url, { at: version(), text, view })
  return view
}
export const known = <T,>(url: string) => views.get(url)?.view.data as T | undefined
export const reload = (_url: string) => undefined
export const refresh = () => {}
export function useLive<T>(url: string) {
  return useSyncExternalStore(subscribe, useCallback(() => look(url), [url])) as { data: T | undefined; error: string | null; gone: boolean; status: number }
}
