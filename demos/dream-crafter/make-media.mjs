// Makes the sample pictures and clips in ../../demo/dream-crafter/media. Only needed when those should change (needs ffmpeg and internet).
//   node make-media.mjs
// stills = single frames of films that are already public on the website. films = slow camera moves over the app's own bundled pictures, 4 s a shot.
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs"
import os from "node:os"
import path from "node:path"

const here = import.meta.dirname, app = process.env.DC_APP ?? path.resolve(here, "../../../video auto/dreamcrafter-web")
const out = path.resolve(here, "../../demo/dream-crafter/media"), tmp = path.join(process.env.DEMO_TMP ?? os.tmpdir(), "dream-crafter-demo")
mkdirSync(out, { recursive: true }); mkdirSync(tmp, { recursive: true })
const ff = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: ["ignore", "inherit", "inherit"] })
const webp = (name) => ["-frames:v", "1", "-c:v", "libwebp", "-quality", "74", "-compression_level", "6", path.join(out, `${name}.webp`)]

// ---- stills: film, then [name, second]
const STILLS = {
  chiya: [["tea-1", 1.6], ["tea-2", 4.2], ["tea-3", 6.4], ["tea-4", 9.6], ["tea-5", 11.4]],
  "galat-order": [["momo-1", 0.9], ["momo-2", 3.4], ["momo-3", 5.7], ["momo-4", 7.8], ["momo-5", 11.6], ["momo-6", 18.4], ["momo-7", 24.3], ["momo-8", 26.0], ["momo-plates", 21.6], ["momo-sauce", 27.4]],
  perfume: [["scent-1", 5.0], ["scent-2", 11.2]],
}
for (const [film, list] of Object.entries(STILLS)) {
  const file = path.join(tmp, `${film}.mp4`)
  if (!existsSync(file)) writeFileSync(file, Buffer.from(await (await fetch(`https://tractionlabs.tech/work/${film}-720.mp4`)).arrayBuffer()))
  for (const [name, at] of list) ff("-ss", String(at), "-i", file, "-vf", "scale=396:-2:flags=lanczos", ...webp(name))
}

// ---- films: one line for each shot: picture, x, y and height of the part (0 to 1 of the picture), how the camera moves
const FILMS = {
  bigfoot: { ratio: "9:16", stills: true, shots: [["ideas/forest", .13, 0, 1, "in"], ["ideas/forest", .04, .19, .5, "right"], ["ideas/forest", .36, .15, .46, "in"], ["ideas/forest", .62, .51, .48, "in"], ["ideas/forest", .69, .08, .4, "up"]] },
  cats: { ratio: "9:16", stills: true, shots: [["ideas/cats", .12, 0, 1, "in"], ["ideas/cats", .15, .46, .52, "in"], ["ideas/cats", .62, .52, .47, "in"], ["ideas/cats", .22, .06, .5, "up"], ["ideas/cats", .36, .48, .46, "out"]] },
  shark: { ratio: "9:16", stills: true, shots: [["ideas/shark", .16, 0, 1, "in"], ["ideas/shark", .54, .38, .38, "in"], ["ideas/shark", .32, .66, .34, "in"], ["ideas/shark", .46, .2, .32, "in"], ["ideas/shark", .27, 0, .6, "up"]] },
  lake: { ratio: "9:16", stills: true, shots: [["ideas/lake", .15, 0, 1, "in"], ["ideas/lake", .38, .23, .44, "in"], ["ideas/lake", .03, .28, .5, "right"], ["ideas/lake", .28, .6, .38, "in"], ["ideas/lake", .5, 0, .48, "up"]] },
  planet: { ratio: "16:9", stills: true, shots: [["hero/1", 0, 0, 1, "in"], ["hero/1", .01, .05, .42, "out"], ["hero/1", .6, .22, .38, "in"], ["hero/1", .2, .5, .44, "right"], ["hero/1", .34, .2, .66, "in"]] },
  trip: { ratio: "16:9", stills: true, shots: [["hero/3", 0, 0, 1, "in"], ["hero/3", .05, .03, .56, "right"], ["hero/3", .56, .27, .36, "in"], ["hero/3", .64, .07, .36, "left"], ["hero/3", 0, .28, .52, "out"]] },
  "mix-tall": { ratio: "9:16", shots: [["ideas/temple", .12, 0, 1, "in"], ["ideas/rain", .13, 0, 1, "in"], ["ideas/lighthouse", .15, 0, 1, "in"], ["ideas/lake", .15, 0, 1, "out"], ["ideas/pancakes", .12, 0, 1, "in"], ["ideas/apple", .1, 0, 1, "in"]] },
  "mix-wide": { ratio: "16:9", shots: [["hero/3", 0, 0, 1, "in"], ["hero/2", 0, 0, 1, "in"], ["hero/5", 0, 0, 1, "in"], ["hero/4", 0, 0, 1, "right"], ["hero/1", 0, 0, 1, "out"]] },
}
const FPS = 24, N = 4 * FPS, K = .12
const MOVE = { in: [`1+${K}*on/${N}`, "iw/2-iw/zoom/2", "ih/2-ih/zoom/2"], out: [`1+${K}-${K}*on/${N}`, "iw/2-iw/zoom/2", "ih/2-ih/zoom/2"],
  left: [`1+${K}`, `(iw-iw/zoom)*(1-on/${N})`, "(ih-ih/zoom)/2"], right: [`1+${K}`, `(iw-iw/zoom)*on/${N}`, "(ih-ih/zoom)/2"], up: [`1+${K}`, "(iw-iw/zoom)/2", `(ih-ih/zoom)*(1-on/${N})`] }
for (const [name, { ratio, shots, stills }] of Object.entries(FILMS)) {
  const [W, H] = ratio === "9:16" ? [360, 640] : [640, 360], parts = []
  shots.forEach(([pic, x, y, h, how], i) => {
    const src = path.join(app, "web/src/assets", `${pic}.webp`), cut = `crop='min(iw,2*floor(ih*${h}*${W}/${H}/2))':'2*floor(ih*${h}/2)':'min(iw*${x},iw-ow)':'min(ih*${y},ih-oh)'`
    if (stills) ff("-i", src, "-vf", `${cut},scale=${ratio === "9:16" ? 270 : 480}:-2:flags=lanczos`, ...webp(`${name}-${i + 1}`))
    const [z, px, py] = MOVE[how], part = path.join(tmp, `${name}-${i}.mp4`)
    ff("-i", src, "-vf", `${cut},scale=${W * 4}:${H * 4}:flags=lanczos,setsar=1,zoompan=z='${z}':x='${px}':y='${py}':d=${N}:s=${W}x${H}:fps=${FPS},format=yuv420p`, "-frames:v", String(N), "-c:v", "libx264", "-crf", "12", "-preset", "veryfast", part)
    parts.push(part)
  })
  const list = path.join(tmp, `${name}.txt`)
  writeFileSync(list, parts.map((p) => `file '${p.replaceAll("\\", "/")}'`).join("\n"))
  ff("-f", "concat", "-safe", "0", "-i", list, "-c:v", "libx264", "-crf", "30", "-preset", "veryslow", "-g", String(N), "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", path.join(out, `${name}.mp4`))
  for (const p of parts) rmSync(p)
}
