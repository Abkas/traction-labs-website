import { createRoot } from "react-dom/client"
import { ThemeProvider } from "next-themes"
import { tell } from "./note"
import { Router } from "wouter"
import App from "@/App"
import { Toaster } from "@/components/ui/sonner"
import { blockStrayDrops } from "@/lib/drag"
import "@/index.css"
import "./demo.css"
import { useHash } from "./hash"
import { read } from "./store"

// ---- nothing may leave this page: a request is answered from the sample data, or not at all
window.fetch = async (input) => {
  const { pathname } = new URL(input instanceof Request ? input.url : input, location.href)
  try { if (pathname.startsWith("/api/")) return Response.json(read(pathname.slice(4))) } catch { /* not there */ }
  return new Response(null, { status: 404 })
}
// no file window: a file could not go anywhere
const click = HTMLInputElement.prototype.click
HTMLInputElement.prototype.click = function () {
  if (this.type !== "file") return click.call(this)
  tell("This is a demo, so nothing is uploaded.")
  this.dispatchEvent(new Event("cancel"))
}
document.addEventListener("click", (e) => {
  if (!/[#&]save$/.test((e.target as Element).closest?.("a")?.getAttribute("href") ?? "")) return
  e.preventDefault()
  tell("This is a demo, so nothing is downloaded.")
}, true)

// ---- a sample clip is often a part of a longer film (#t=from,to): it plays only that part, over and over where the app wants that
const partOf = (v: HTMLMediaElement) => { const m = /#t=([\d.]+),([\d.]+)/.exec(v.currentSrc || v.src); return m && ([Number(m[1]), Number(m[2])] as const) }
const watched = new WeakSet<HTMLMediaElement>()
document.addEventListener("play", ({ target }) => {
  const v = target as HTMLMediaElement
  if (!partOf(v) || watched.has(v)) return
  watched.add(v)
  const look = () => {
    const p = partOf(v)
    if (!p || v.paused || !v.isConnected) { watched.delete(v); return }
    if (v.currentTime >= p[1] - .06) { v.currentTime = p[0]; if (!v.loop) v.pause() }
    requestAnimationFrame(look)
  }
  look()
}, true)
document.addEventListener("pause", ({ target }) => { const v = target as HTMLMediaElement, p = partOf(v); if (p && v.loop && v.isConnected && v.currentTime >= p[1] - .3) { v.currentTime = p[0]; void v.play().catch(() => {}) } }, true)
document.addEventListener("seeking", ({ target }) => { const v = target as HTMLMediaElement, p = partOf(v); if (p && (v.currentTime < p[0] - .05 || v.currentTime > p[1] + .05)) v.currentTime = p[0] }, true)

// after a refresh their own project or storyboard is gone: start at the list, not at an empty page
const [, kind, id] = /^#\/([ps])\/([^/?]+)/.exec(location.hash) ?? []
if (id) try { read(kind === "s" ? `/storyboards/${id}` : `/projects/${id}`) } catch { history.replaceState(null, "", kind === "s" ? "#/storyboards" : "#/") }

blockStrayDrops()
createRoot(document.getElementById("root")!).render(
  <ThemeProvider attribute="class" defaultTheme="dark" storageKey="demo-dc:theme" disableTransitionOnChange>
    <div className="demo-strip"><span>Demo with sample data. Nothing is saved or made.</span><a href="/projects" target="_top">Traction Labs</a></div>
    <Router hook={useHash} searchHook={useHash.searchHook} hrefs={useHash.hrefs}><App /></Router>
    <Toaster position="bottom-center" />
  </ThemeProvider>,
)
