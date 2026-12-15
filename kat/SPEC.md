# Kat mascot: one look, three builds

Kat is the Traction Labs chat agent: a film clapperboard with a face. He sits in the middle of the home page above the chat box.
Three builds of the SAME character, so the owner can pick one:

| file | build |
|---|---|
| kat-flat.js | flat vector SVG, crisp lines, like a sticker |
| kat-soft.js | soft rendered look in SVG (gradients, soft shadow, glossy highlights), like a toy, like foundable.com's cloud mascot |
| kat-3d.js | real 3D in Three.js (vendored in kat/vendor/), soft studio light, transparent background |

## The character
- Body: rounded slate, ink #101011, a little wider than tall. A thin lighter line (#2a2a2d) across the lower body like chalk lines on a slate.
- Clapper bar on top, hinged at the LEFT: diagonal stripes, lime #C8FF3D and ink. It lifts open a little when he talks and snaps shut on "yay".
- Face on the slate: two big white oval eyes with ink pupils (pupils follow the pointer via look()), a small lime smile.
- Accessories (all three builds must have them):
  1. A tilted ink beret (director) sitting on the clapper bar, leaning right, with a tiny stem on top.
  2. A lime headset: earpiece on his right side, thin mic boom curving to the corner of the mouth (he's the one who talks to visitors).
  3. Short ink stick arms with round lime mitten hands; short legs with small ink feet.
- Palette only: ink #101011, lime #C8FF3D, white #FFFFFF, greys. No other colours.

## The API (same for all three)
Each file defines one global:
```js
window.makeKat = (el) => ({ mood(name){}, look(dx, dy){} })
```
- `el` is an empty element; Kat fills it (size from el's box, keeps aspect, transparent background).
- `mood(name)`: 'idle' (gentle bob + blink every few seconds), 'wave' (right hand waves twice, then idle),
  'talk' (clapper flaps + mouth opens, loops until another mood), 'think' (eyes look up-right, three small dots pop above), 'yay' (little jump, clapper snaps, a few lime sparkles, then idle).
- `look(dx, dy)`: dx, dy in -1..1, where the pointer is relative to him. Pupils move (3D: head turns slightly too).
- `prefers-reduced-motion: reduce` → no bob/jump, moods only change the face.
- No network calls, no fonts. Starts at 'idle'.
