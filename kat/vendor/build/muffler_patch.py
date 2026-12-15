# Adds a `muffler` prop (a colour, or null) to bot-avatars 0.2.2: a knitted band round the neck plus a hanging tail,
# drawn in 3D like the beanie cuff, so it turns and bobs with the body. Run after patch.py.
import sys
p = sys.argv[1]; s = open(p).read()
if 'muff:ring' in s: sys.exit('already patched')
M1 = r'''
function KatMuffler(t, n, o, s, a, e, r, i) {
  if (o.facing < 0.05) return;
  const w = s.right - s.left, u = Math.min(s.bottom - 0.1 * w, Math.max(i.y + 26 * i.scale, s.bottom - 0.16 * w)), row = Math.max(0, Math.min(s.widths.length - 1, Math.round((u + ot) / s.step - 0.5))),
    hw = 0.5 * (s.widths[row] || w) * 0.99, zc = Math.max(e(50, u), 0.3 * hw) * 1.06, bh = 0.065 * w, sag = 0.03 * w,
    ring = ($, T) => { const E = Math.PI * (1 + $), b = 1 + 0.07 * Math.sin(Math.PI * T); return [50 + hw * b * Math.cos(E), u + (2 * T - 1) * bh + sag * Math.sin(Math.PI * $), -zc * b * Math.sin(E)]; },
    tx = 50 + 0.3 * hw, tl = 0.22 * w, tw = 0.065 * w,
    tail = ($, T) => { const x = tx + (2 * $ - 1) * tw + 0.04 * w * T * T, y = u + 0.2 * bh + T * tl, z = Math.max(e(x, Math.min(y, s.bottom - 2)), 0.2 * hw) * 1.08 + 0.02 * w + 0.012 * w * Math.sin(Math.PI * $); return [x, y, z]; },
    k = `${u.toFixed(1)},${hw.toFixed(1)},${zc.toFixed(1)}`, c = No(a), d = No(un(a, -0.05)),
    R = Zn(n, `muff:ring@${k}`, ring, Xn(n, Math.PI * hw, 18, 40), 5, [50, u, 0]),
    L = Zn(n, `muff:tail@${k}`, tail, 4, Xn(n, tl, 6, 14, 6), [tx, u + tl / 2, 0]), g = n.toScreen(tail(0.5, 1));
  wo(t, [{ parts: [L], shade: gs(n, d, 0.96) }], n.px), A0 = wo(t, [{ parts: [R], shade: gs(n, c, 0.97) }], n.px);
  const P = new Path2D();
  for (let j = 0; j <= 5; j++) { const q = n.toScreen(tail(j / 5, 1)), v = n.toScreen([tail(j / 5, 1)[0] + 0.005 * w, u + 0.2 * bh + tl + 0.06 * w, tail(j / 5, 1)[2]]); P.moveTo(q[0], q[1]), P.lineTo(v[0], v[1]); }
  t.save(), t.lineCap = "round", t.lineWidth = 0.022 * w * n.px / n.px, t.strokeStyle = un(a, -0.05), t.stroke(P), t.restore();
}
'''
for a, b in [
  ('function Z1(t, n, o, s, a, e, r) {', M1 + 'function Z1(t, n, o, s, a, e, r) {'),
  ('switch (s.bowTie && B1(', 'switch (s.muffler && KatMuffler(t, l, o, i, s.muffler, e, a, r), s.bowTie && B1('),
  ('R.headphones || R.bowTie)', 'R.headphones || R.bowTie || R.muffler)'),
  ('bowTie: m = !1, lid: __lid = 0,', 'bowTie: m = !1, lid: __lid = 0, muffler: __muf = null,'),
  ('wear: { hat: b, glasses: M, headphones: y, bowTie: m, color: A,', 'wear: { hat: b, glasses: M, headphones: y, bowTie: m, muffler: __muf, color: A,'),
]:
  assert s.count(a) == 1, a; s = s.replace(a, b)
open(p, 'w').write(s)
