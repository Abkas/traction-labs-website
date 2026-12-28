// Builds the clickable Tung demo into ../../demo/tung. Run: node demos/tung/build.mjs
// TUNG_SRC = a copy of the app's source (src/, convex/, public/) with its installed node_modules next to it.
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import { fileURLToPath, pathToFileURL } from "node:url"

const HERE = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.resolve(process.env.TUNG_SRC ?? "D:/dev/tmp/demo-src/tung")
const OUT = path.resolve(HERE, "../../demo/tung")
const BASE = "/demo/tung/"
const slash = (p) => p.replaceAll("\\", "/")
if (!fs.existsSync(path.join(SRC, "node_modules"))) throw new Error(`No node_modules in ${SRC}. Link the app's installed packages there (see README.md).`)

// Names that must never be public. They are kept next to the private source, because this repo is public too.
const WORDS = path.join(SRC, "private-words.txt")
if (!fs.existsSync(WORDS)) throw new Error(`No ${WORDS}. Make it: one private word per line (see README.md).`)
const PRIVATE = fs.readFileSync(WORDS, "utf8").split(/\r?\n/).map((w) => w.trim()).filter(Boolean)

const req = createRequire(path.join(SRC, "package.json"))
const load = (id) => import(pathToFileURL(req.resolve(id)).href)
const fromApp = path.join(SRC, "src/App.tsx") // packages are looked up as if the app itself asked for them
const TEMPLATES = JSON.parse(fs.readFileSync(path.join(HERE, "templates.json"), "utf8"))

/** Small text changes in the app's own files. A text that is no longer there stops the build, so nothing slips through after an app update. */
const EDITS = {
  "src/App.tsx": [["Add my app: https://", "Add my shop: https://"]],
  "src/Home.tsx": [["Make a video ad of ${name}'s app", "Make a video ad for ${name}"]],
  "src/Inbox.tsx": [["Make a video ad of my app", "Make a video ad for my shop"]],
  "src/Chat.tsx": [
    ["Make a video ad of my app", "Make a video ad for my shop"],
    ["Give me your app's link and I'll learn it, then make videos and posts of your real app.", "Give me your website and I'll learn your business, then make videos and posts for it."],
    ["Add my app: https://", "Add my shop: https://"],
    ["Paste your app's link, like https://yourapp.com", "Paste your website's link"],
    ["Paste your app's link. I'll read it, write your brand kit and make a first video in about a minute.", "Paste your website's link. I'll read it, write your brand kit and make a first video."],
    ["My app isn't on the web yet. It's called ", "I don't have a website yet. My shop is called "],
    // the strip of examples: only looks that ship with the demo
    ["/templates/video-story.jpg", `${BASE}templates/video-offer-drop.jpg`],
    ["/templates/kids-fun.jpg", `${BASE}templates/photo-offer.jpg`],
    ["/templates/announce.jpg", `${BASE}templates/announce.jpg`],
    ["/templates/chat.jpg", `${BASE}templates/chat.jpg`],
    ["/templates/big-stat.jpg", `${BASE}templates/receipt.jpg`],
    ["Big numbers", "Price lists"],
  ],
  "src/Templates.tsx": [["`/templates/", `\`${BASE}templates/`]],
  "src/Explore.tsx": [["What Tung did in {month}", "Sample numbers: what Tung did in {month}"], ['"our estimate"', '"a rough guess"']],
  "src/Series.tsx": [
    ["like a verse every morning", "like a menu tip every Monday"],
    ["Verse of the day", "Tip of the week"],
    ["One Bible verse per post: the verse on the first slide, then a short, warm one-line reflection on how to live it today. Calm, hopeful look.", "One tip per post: the tip on the first slide, then one line on how to use it today. Warm, simple look."],
    ["One Bible verse, with a one-line reflection. Calm, hopeful look.", "One tip, with one line on how to use it. Warm, simple look."],
    ["John 3:16\\nPsalm 23:1\\nPhilippians 4:13", "How to reheat momo\\nWhich achar goes with veg\\nWhat to order for ten"],
  ],
  "src/Brands.tsx": [[/placeholder="Scene\w+"/g, 'placeholder="Your shop"'], ['placeholder={link ? "Leave empty to keep the saved key" : "pl_…"}', 'disabled placeholder="Not needed in the demo"']],
  // the real button opens the visitor's own mail app
  "src/Outreach.tsx": [["if (status === \"sent\") window.location.href = `mailto:${o.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`", "if (status === \"sent\") throw new ConvexError(\"This is a demo, so nothing is sent.\")"]],
}
const FAKES = {
  "convex/react": "convex-react.tsx", "@clerk/clerk-react": "clerk.tsx", sonner: "sonner.ts",
  "@/Landing": "stubs.tsx", "@/CloudGate": "stubs.tsx", "@/Making": "stubs.tsx", "../worker/templates.json": "templates.json",
}

function demo() {
  return {
    name: "tung-demo", enforce: "pre",
    async resolveId(id, importer) {
      if (FAKES[id]) return path.join(HERE, FAKES[id])
      if (id === "sonner-original") return this.resolve("sonner", fromApp, { skipSelf: true })
      if (id.startsWith("@/")) return this.resolve(path.join(SRC, "src", id.slice(2)), fromApp, { skipSelf: true })
      if (id.startsWith("@convex/")) return this.resolve(path.join(SRC, "convex", id.slice(8)), fromApp, { skipSelf: true })
      const bare = !/^[./\0]|^\w:/.test(id)
      if (bare && importer && slash(importer).startsWith(slash(HERE))) return this.resolve(id, fromApp, { skipSelf: true })
    },
    transform(code, id) {
      const file = slash(id.split("?")[0]), rel = file.startsWith(slash(SRC) + "/") ? file.slice(slash(SRC).length + 1) : ""
      if (rel === "src/index.css") return { code: `${code}\n@source "./";\n@source "${slash(HERE)}/*.tsx";\n`, map: null }
      if (!EDITS[rel]) return
      for (const [from, to] of EDITS[rel]) {
        if (from instanceof RegExp ? !code.match(from) : !code.includes(from)) throw new Error(`${rel}: this text is gone, check build.mjs: ${from}`)
        code = code.replaceAll(from, to)
      }
      return { code, map: null }
    },
    generateBundle() {
      for (const t of TEMPLATES) for (const ext of t.kind === "video" ? ["jpg", "mp4"] : ["jpg"])
        this.emitFile({ type: "asset", fileName: `templates/${t.id}.${ext}`, source: fs.readFileSync(path.join(SRC, "public/templates", `${t.id}.${ext}`)) })
    },
  }
}

/* 1. Types: the sample data must have the shape the app's functions return. */
const ts = (await load("typescript")).default
const options = {
  target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, jsx: ts.JsxEmit.ReactJSX,
  lib: ["lib.es2023.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"], strict: true, noEmit: true, skipLibCheck: true, allowImportingTsExtensions: true, resolveJsonModule: true, types: [],
  paths: { "@/*": [slash(path.join(SRC, "src/*"))], "@convex/*": [slash(path.join(SRC, "convex/*"))], "sonner-original": [slash(path.join(SRC, "node_modules/sonner"))] },
}
const host = ts.createCompilerHost(options)
host.resolveModuleNameLiterals = (names, file, _r, o) => names.map((n) => ts.resolveModuleName(n.text, !n.text.startsWith(".") && slash(file).startsWith(slash(HERE)) ? fromApp : file, o, host))
const program = ts.createProgram([path.join(SRC, "node_modules/vite/client.d.ts"), ...["main.tsx", ...Object.values(FAKES).filter((f) => f !== "templates.json")].map((f) => path.join(HERE, f))], options, host)
const wrong = ts.getPreEmitDiagnostics(program).filter((d) => !d.file || slash(d.file.fileName).startsWith(slash(HERE)))
if (wrong.length) { console.error(ts.formatDiagnostics(wrong, { getCanonicalFileName: (f) => f, getCurrentDirectory: () => HERE, getNewLine: () => "\n" })); process.exit(1) }
console.log("types: ok")

/* 2. Every function the app's screens call must have an answer in store.ts. */
const used = new Set(fs.readdirSync(path.join(SRC, "src")).filter((f) => f.endsWith(".tsx") && f !== "Landing.tsx").flatMap((f) => fs.readFileSync(path.join(SRC, "src", f), "utf8").match(/\bapi\.\w+\.\w+/g) ?? []))
const store = fs.readFileSync(path.join(HERE, "store.ts"), "utf8")
const missing = [...used].filter((u) => !store.includes(`q(${u},`) && !store.includes(`m(${u},`))
if (missing.length) { console.error("store.ts has no answer for:", missing.join(", ")); process.exit(1) }
console.log(`functions: all ${used.size} answered`)

/* 3. Build. */
const { build } = await load("vite")
const react = (await load("@vitejs/plugin-react")).default
const tailwind = (await load("@tailwindcss/vite")).default
await build({
  configFile: false, root: HERE, base: BASE, publicDir: false, logLevel: "warn",
  cacheDir: path.join(SRC, ".vite-demo"),
  plugins: [demo(), react(), tailwind()],
  build: { outDir: OUT, emptyOutDir: true, sourcemap: false, modulePreload: { polyfill: false }, chunkSizeWarningLimit: 2000 },
})

/* 4. Nothing private in the public files: the built ones and this folder. */
const BAD = ["convex.cloud", "convex.site", "clerk.", "pk_", "sk_", "workers.dev", "@gmail", "ts.net", "node_modules", ...PRIVATE]
const files = fs.readdirSync(OUT, { recursive: true }).map((f) => path.join(OUT, String(f))).filter((f) => fs.statSync(f).isFile())
let bad = 0, size = 0
for (const f of files) {
  size += fs.statSync(f).size
  const text = fs.readFileSync(f, "latin1").toLowerCase()
  if (/\.(jpg|mp4|woff2)$/.test(f)) continue // pictures and fonts: random bytes
  for (const w of BAD) if (text.includes(w.toLowerCase())) { bad++; console.error(`FOUND "${w}" in ${path.relative(OUT, f)}: …${text.slice(Math.max(0, text.indexOf(w.toLowerCase()) - 40), text.indexOf(w.toLowerCase()) + 50)}…`) }
}
for (const f of fs.readdirSync(HERE)) if (/\.(ts|tsx|mjs|css|html|json|md)$/.test(f)) {
  const text = fs.readFileSync(path.join(HERE, f), "utf8").toLowerCase()
  for (const w of PRIVATE) if (text.includes(w.toLowerCase())) { bad++; console.error(`FOUND "${w}" in demos/tung/${f}`) }
}
console.log(`output: ${files.length} files, ${(size / 1e6).toFixed(2)} MB; private words found: ${bad}`)
if (bad) process.exit(1)
