// Builds the demo: the app's own screens (read from its private repo, nothing is changed there) with src/ in place of its server.
//   node demos/dream-crafter/build.mjs
import { spawnSync } from "node:child_process"
import { existsSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { pathToFileURL } from "node:url"

const here = import.meta.dirname, slash = (p) => p.replaceAll("\\", "/")
const app = process.env.DC_APP ?? path.resolve(here, "../../../video auto/dreamcrafter-web"), web = path.join(app, "web/src"), out = path.resolve(here, "../../demo/dream-crafter"), base = "/demo/dream-crafter/"
if (!existsSync(web)) throw new Error(`The app is not at ${app}. Set DC_APP to its folder`)

// ---- 1. types: the sample data has to fit what the screens expect
const need = createRequire(path.join(app, "package.json")), load = (name) => import(pathToFileURL(need.resolve(name)).href)
const tsc = spawnSync(process.execPath, [path.join(app, "node_modules/typescript/bin/tsc"), "-p", path.join(here, "tsconfig.json")], { stdio: "inherit" })
if (tsc.status) process.exit(tsc.status)

// ---- 2. what is different from the app
/** Whole files: ours instead of theirs. */
const OURS = { "lib/api": "src/api.ts", "pages/Settings": "src/Settings.tsx", "pages/Sign": "src/stubs.tsx" }
/** Small pieces, by their shape. A build stops when one is not found: then the app has changed and this list needs a look. */
const EDITS = {
  "App.tsx": [
    [/\{me\.\w+ && <DropdownMenuItem[^]*?<\/DropdownMenuItem>\}/, ""], [/<DropdownMenuSeparator \/>\s*<DropdownMenuItem onClick=\{\(\) => void signOut\(\)\}>[^]*?<\/DropdownMenuItem>/, ""],
    [/(import\("\.\/pages\/Settings"\)\)), \w+ = lazy\(\(\) => import\("[^"]+"\)\)/, "$1"], [/\{me\.\w+ && <Route [^]*?<\/Route>\}/, ""],
    [/<Route path="\/sign-out">[^]*?<\/Route>\s*<Route path="\/account">[^]*?<\/Route>/, ""], [/\{\(error \|\| !me\.workerAlive\)[^]*?<\/p>\}/, ""],
  ],
  "components/BuddyChat.tsx": [
    [/POS = "[^"]+"/, 'POS = "demo-dc:buddy"'], [/const steps = \[\[[^]*?\]\](?=\n)/, "const steps: string[][] = []"], [/(<p className="text-base font-semibold">)[^<]*(<\/p>)/, "$1I'm asleep.$2"],
    // room for the strip on top
    [/innerHeight - 80\)/, "innerHeight - 112)"], [/innerHeight - H - 64/, "innerHeight - H - 96"], [/Math\.max\(64,/, "Math.max(96,"], [/innerHeight - SIZE - 64/, "innerHeight - SIZE - 96"],
  ],
  // the slide that says what the app is for comes first
  "components/Banner.tsx": [[/const SLIDES = (\[[^]*?\n\])\n/, "const SLIDES = (([first, ...others]) => [...others.slice(0, 1), first, ...others.slice(1)])($1)\n"]],
  "pages/Storyboards.tsx": [[/Pixar style 3D animation/, "3D animated film"], [/<Link href="\/settings">[^<]*<\/Link>/, '<Link href="/settings">Settings</Link>'], [/(v === "on" \? )"\w+"/, '$1"Leo"']],
  "pages/Setup.tsx": [[/Pixar style 3D animation/, "3D animated film"], [/(sb\.narrator \?\? )"\w+"/, '$1"Leo"']],
  "pages/Voice.tsx": [[/voice: "\w+", style/, 'voice: "Leo", style'], [/<Link href="\/settings">[^<]*<\/Link>/, '<Link href="/settings">Settings</Link>']],
  "pages/Storyboard.tsx": [[/\{noVoicesLeft && view !== "setup" && <Notice [^]*?<\/Notice>\}/, ""]],
  // tailwind looks for class names in the app and in the demo
  "index.css": [[/^/, `@source "${slash(web)}";\n@source "${slash(path.join(here, "src"))}";\n`]],
}
const left = new Set(Object.keys(EDITS)), rel = (id) => { const p = slash(id.split("?")[0]); return p.startsWith(`${slash(web)}/`) ? p.slice(slash(web).length + 1) : null }
const edit = (name, code) => { left.delete(name); return EDITS[name].reduce((c, [find, put]) => { if (!find.test(c)) throw new Error(`${name} has changed: ${find} is not in it any more`); return c.replace(find, put) }, code) }
const demo = {
  name: "dream-crafter-demo", enforce: "pre",
  async resolveId(source, from, options) {
    const target = source.startsWith("@/") ? path.join(web, source.slice(2)) : source.startsWith(".") && from && rel(from) ? path.resolve(path.dirname(from.split("?")[0]), source) : null
    const ours = target && OURS[rel(target)?.replace(/\.tsx?$/, "")]
    if (ours) return path.join(here, ours)
    if (target) return this.resolve(target, from, { ...options, skipSelf: true })
    // packages come from the app's node_modules
    if (from && !/^[./\0]/.test(source) && !path.isAbsolute(source) && slash(from).startsWith(slash(here))) return this.resolve(source, path.join(web, "main.tsx"), { ...options, skipSelf: true })
  },
  load(id) { const name = rel(id); if (name && EDITS[name] && !id.includes("?")) return edit(name, readFileSync(id, "utf8").replaceAll("\r\n", "\n")) },
  generateBundle() { this.emitFile({ type: "asset", fileName: "favicon.svg", source: readFileSync(path.join(app, "web/public/favicon.svg"), "utf8") }); if (left.size) this.error(`Not used by the app any more: ${[...left]}`) },
}

// ---- 3. build
const { build } = await load("vite"), { default: react } = await load("@vitejs/plugin-react"), { default: tailwindcss } = await load("@tailwindcss/vite")
rmSync(path.join(out, "assets"), { recursive: true, force: true })   // media/ stays: make-media.mjs fills it
await build({ configFile: false, root: here, base, publicDir: false, plugins: [demo, react(), tailwindcss()], build: { outDir: out, emptyOutDir: false, target: "es2023", sourcemap: false, modulePreload: { polyfill: false } } })

const files = readdirSync(out, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => path.join(f.parentPath, f.name))
console.log(`${files.length} files, ${(files.reduce((n, f) => n + statSync(f).size, 0) / 1024 ** 2).toFixed(2)} MB in ${out}`)
