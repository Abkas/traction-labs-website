// Runs before the app. Makes the page safe to show inside another site: nothing kept in the browser, no jumping of the
// page around it, no speech service, no links to made-up websites.
import { toast } from "sonner"

/** The app's saved settings live in memory only, so a refresh starts fresh and nothing mixes with the main site's keys. */
function memory(): Storage {
  const m = new Map<string, string>()
  return {
    get length() { return m.size },
    key: (i) => [...m.keys()][i] ?? null,
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => { m.set(k, String(v)) },
    removeItem: (k) => { m.delete(k) },
    clear: () => m.clear(),
  }
}
for (const k of ["localStorage", "sessionStorage"]) Object.defineProperty(window, k, { configurable: true, value: memory() })

/** Voice typing uses the browser maker's servers: off, so the microphone button hides itself. */
for (const k of ["SpeechRecognition", "webkitSpeechRecognition"]) Object.defineProperty(window, k, { configurable: true, value: undefined })

/** The normal scrollIntoView also scrolls the page around an iframe. This one moves only the nearest scrolling box in here. */
Element.prototype.scrollIntoView = function (o) {
  let p = this.parentElement
  while (p && !(p.scrollHeight > p.clientHeight && /auto|scroll/.test(getComputedStyle(p).overflowY))) p = p.parentElement
  if (!p) return
  const a = this.getBoundingClientRect(), b = p.getBoundingClientRect(), block = typeof o === "object" ? o.block : "start"
  if (block === "end") p.scrollTop += a.bottom - b.bottom + 24
  else if (block === "nearest") p.scrollTop += a.top < b.top ? a.top - b.top : a.bottom > b.bottom ? a.bottom - b.bottom : 0
  else p.scrollTop += a.top - b.top - 8
}

/** In-page jumps (#basics) would change the hash route; links to other sites are made up. */
function onLink(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
  if (!a) return
  const href = a.getAttribute("href")!
  if (href.startsWith("#") && !href.startsWith("#/")) {
    e.preventDefault()
    document.getElementById(href.slice(1))?.scrollIntoView()
  } else if (a.origin !== location.origin) {
    e.preventDefault()
    toast.info("This is a demo, so this link goes nowhere.", { id: "demo" })
  }
}
document.addEventListener("click", onLink, true)
document.addEventListener("auxclick", onLink, true)
