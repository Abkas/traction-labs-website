#!/usr/bin/env python3
"""Make motion/<piece>/live.html from motion/<piece>/index.html (the HyperFrames composition).

live.html = the same markup, CSS and GSAP timeline, played in a browser in a 9:16 box:
GSAP inlined (no network), fonts from Google Fonts, tap restarts, reduced motion shows the poster frame.
Usage: python3 build_live.py 01-word-roll [02-... ...]   (no args = every piece)
"""
import pathlib, re, sys

HERE = pathlib.Path(__file__).parent
GSAP = (HERE / "_shared/gsap.min.js").read_text()
FONTS = "https://fonts.googleapis.com/css2?family=Anek+Devanagari:wght@400..700&family=Host+Grotesk:wght@400..700&display=swap"

PLAYER = """<style>
html,body{margin:0;height:100%;background:transparent;overflow:hidden}
#lv-box{position:relative;height:100%;max-width:100%;aspect-ratio:9/16;margin:0 auto;overflow:hidden;cursor:pointer;border-radius:inherit}
#lv-stage{position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0}
</style>"""

PLAYER_JS = """<script>
(function(){
  var box=document.getElementById('lv-box'), stage=document.getElementById('lv-stage');
  function fit(){ stage.style.transform='scale('+(box.clientWidth/1080)+')'; }
  fit(); new ResizeObserver(fit).observe(box);
  var tl=window.__timelines.main, poster=%POSTER%;
  var still=matchMedia('(prefers-reduced-motion: reduce)');
  function start(){ if(still.matches){ tl.pause(poster); } else { tl.restart(); } }
  window.restartMotion=start;
  box.addEventListener('click',start);
  box.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); start(); } });
  document.fonts.ready.then(start);
})();
</script>"""


def build(piece: str) -> None:
    d = HERE / piece
    src = (d / "index.html").read_text()
    style = re.search(r"<style>(.*?)</style>", src, re.S).group(1)
    style = re.sub(r"@font-face\s*{[^}]*}\s*", "", style)  # Google Fonts serves the same families
    style = re.sub(r"html, body \{[^}]*\}", "", style)
    style = style.replace("#root {", "#lv-stage #root {")
    body = re.search(r"<body>(.*?)</body>", src, re.S).group(1)
    script = re.search(r"<script>(.*?)</script>", body, re.S).group(1)
    markup = re.sub(r"<script>.*?</script>", "", body, flags=re.S).strip()
    markup = markup.replace("data-composition-id=", "data-live-of=")  # so `hyperframes check` sees one root
    title = re.search(r'data-title="([^"]*)"', src)
    poster = re.search(r'data-poster="([\d.]+)"', src)
    assert poster, f"{piece}: add data-poster=\"<seconds>\" on #root"
    html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title.group(1) if title else piece}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{FONTS}">
{PLAYER}
<style>{style}</style>
<script>{GSAP}</script>
</head><body>
<div id="lv-box" role="button" tabindex="0" aria-label="{title.group(1) if title else piece}. Tap to replay">
<div id="lv-stage">{markup}</div></div>
<script>{script}</script>
{PLAYER_JS.replace('%POSTER%', poster.group(1))}
</body></html>
"""
    (d / "live.html").write_text(html)
    print("wrote", d / "live.html")


if __name__ == "__main__":
    pieces = sys.argv[1:] or sorted(p.name for p in HERE.iterdir() if (p / "index.html").exists())
    for p in pieces:
        build(p)
