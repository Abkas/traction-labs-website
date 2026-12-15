# Adds a `lid` prop to bot-avatars 0.2.2 (0 = eyes open, 1 = shut): droopy morning eyes, a focused squint.
# Run on node_modules/bot-avatars/dist/index.es.js before bundling; it refuses a different version.
import sys
p = sys.argv[1]; s = open(p).read()
if 'this.lid' in s: sys.exit('already patched')
for a, b in [
  ('bowTie: m = !1,', 'bowTie: m = !1, lid: __lid = 0,'),
  ('  t0(() => () => {\n    var kt;', '  U.current && (U.current.lid = __lid);\n  t0(() => () => {\n    var kt;'),
  ('U.current.setTurn(uo(Et, 0, 2)),', 'U.current.setTurn(uo(Et, 0, 2)), U.current.lid = __lid,'),
  ('s.blinkL = p, s.blinkR = p,', 's.blinkL = Math.max(p, this.lid || 0), s.blinkR = Math.max(p, this.lid || 0),'),
  # a fixed `pose` draws its own pose object, so the lid has to go in there too
  ('pitch: fo.pitch ?? So.pitch, roll: fo.roll ?? So.roll }', 'pitch: fo.pitch ?? So.pitch, roll: fo.roll ?? So.roll, blinkL: __lid, blinkR: __lid }'),
]:
  assert s.count(a) == 1, a; s = s.replace(a, b)
open(p, 'w').write(s)
