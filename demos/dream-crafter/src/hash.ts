import { useSyncExternalStore } from "react"

// Every address is behind the #, the ?new too: a refresh always finds index.html, and "?new" is really gone when the window closes.
const GO = "demo:go", EVENTS = [GO, "popstate", "hashchange"]
const subscribe = (f: () => void) => { for (const e of EVENTS) addEventListener(e, f); return () => { for (const e of EVENTS) removeEventListener(e, f) } }
const now = () => location.hash.replace(/^#?\/?/, "/").split("?")
const navigate = (to: string, { replace = false }: { replace?: boolean } = {}) => { history[replace ? "replaceState" : "pushState"](null, "", `#${to}`); dispatchEvent(new Event(GO)) }
export const useHash = Object.assign((): [string, typeof navigate] => [useSyncExternalStore(subscribe, () => now()[0]), navigate], {
  hrefs: (to: string) => `#${to}`,
  searchHook: () => useSyncExternalStore(subscribe, () => now()[1] ?? ""),
})
