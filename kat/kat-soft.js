/* Kat, soft render build: SVG with gradients + gloss, like a soft toy. See SPEC.md. */
(() => {
  let n = 0;
  const css = `
.ks{display:block;width:100%;height:100%;overflow:visible}
.ks *{transform-box:view-box}
.ks .fig{animation:ks-bob 3.2s ease-in-out infinite}
.ks .shd{transform-origin:110px 209px;animation:ks-shd 3.2s ease-in-out infinite}
.ks .eyes{transform-origin:111px 128px;animation:ks-blink 4.6s infinite}
.ks .pu{transition:transform .18s ease-out}
.ks .clap{transform-origin:53px 92px;transition:transform .2s}
.ks .arm{transform-origin:55px 150px;transition:transform .3s cubic-bezier(.22,1,.36,1)}
.ks .mo,.ks .dot,.ks .spk{opacity:0}
.ks .spk{transform-box:fill-box;transform-origin:center}
.ks .dot{transform-box:fill-box;transform-origin:center}
.ks[data-m=wave] .arm{transform:rotate(58deg);animation:ks-wave .45s .25s ease-in-out 2 alternate}
.ks[data-m=talk] .clap{animation:ks-flap .34s ease-in-out infinite alternate}
.ks[data-m=talk] .sm{opacity:0}
.ks[data-m=talk] .mo{opacity:1;transform-origin:111px 155px;animation:ks-mouth .34s ease-in-out infinite alternate}
.ks[data-m=think] .dot{opacity:1;animation:ks-pop .5s both}
.ks[data-m=think] .dot:nth-of-type(2){animation-delay:.25s}
.ks[data-m=think] .dot:nth-of-type(3){animation-delay:.5s}
.ks[data-m=think] .fig{animation-duration:4.5s}
.ks[data-m=yay] .fig{animation:ks-jump .7s cubic-bezier(.3,.7,.4,1)}
.ks[data-m=yay] .shd{animation:ks-jshd .7s cubic-bezier(.3,.7,.4,1)}
.ks[data-m=yay] .clap{animation:ks-snap .7s}
.ks[data-m=yay] .spk{animation:ks-spark 1.2s .15s both}
.ks[data-m=yay] .spk:nth-of-type(2n){animation-delay:.28s}
.ks[data-m=yay] .sm{transform-origin:111px 158px;transform:scale(1.25,1.4)}
@keyframes ks-bob{50%{transform:translateY(-4px)}}
@keyframes ks-shd{50%{transform:scale(.9);opacity:.75}}
@keyframes ks-blink{0%,93%,100%{transform:none}96%{transform:scaleY(.08)}}
@keyframes ks-wave{to{transform:rotate(92deg)}}
@keyframes ks-flap{to{transform:rotate(-13deg)}}
@keyframes ks-mouth{from{transform:scaleY(.45)}}
@keyframes ks-pop{0%{opacity:0;transform:scale(0)}70%{transform:scale(1.25)}100%{opacity:1;transform:none}}
@keyframes ks-jump{30%{transform:translateY(3px) scale(1.04,.95)}60%{transform:translateY(-22px) scale(.97,1.04)}85%{transform:translateY(1px) scale(1.03,.97)}}
@keyframes ks-jshd{60%{transform:scale(.7);opacity:.5}}
@keyframes ks-snap{0%{transform:none}35%{transform:rotate(-24deg)}55%,100%{transform:none}}
@keyframes ks-spark{0%{opacity:0;transform:scale(0) rotate(-40deg)}40%{opacity:1;transform:scale(1.15)}100%{opacity:0;transform:scale(.6) translateY(-10px)}}
@media (prefers-reduced-motion:reduce){
.ks *{animation:none!important;transition:none!important}
.ks[data-m=talk] .clap,.ks[data-m=yay] .clap{transform:none}
.ks[data-m=wave] .arm{transform:none}
.ks[data-m=think] .dot,.ks[data-m=yay] .spk{opacity:1}
.ks[data-m=yay] .sm{transform:none}}`;

  const svg = p => `<svg class="ks" viewBox="0 0 220 240" role="img" aria-label="Kat, the Traction Labs mascot" data-m="idle">
<defs>
<radialGradient id="${p}b" cx=".32" cy=".22" r=".95"><stop offset="0" stop-color="#4a4a50"/><stop offset=".45" stop-color="#1d1d20"/><stop offset="1" stop-color="#08080a"/></radialGradient>
<linearGradient id="${p}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="${p}l" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#eeffb8"/><stop offset=".45" stop-color="#C8FF3D"/><stop offset="1" stop-color="#97c41f"/></radialGradient>
<radialGradient id="${p}e" cx=".4" cy=".35" r=".7"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#d9d9dd"/></radialGradient>
<radialGradient id="${p}p" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#4a4a50"/><stop offset="1" stop-color="#101011"/></radialGradient>
<radialGradient id="${p}s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#101011" stop-opacity=".32"/><stop offset="1" stop-color="#101011" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}d" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e4e4e7"/><stop offset="1" stop-color="#8c8c92"/></radialGradient>
<clipPath id="${p}c"><rect x="50" y="70" width="120" height="22" rx="8"/></clipPath>
</defs>
<ellipse class="shd" cx="110" cy="209" rx="54" ry="7" fill="url(#${p}s)"/>
<g class="fig">
 <g stroke="#101011" stroke-width="6" stroke-linecap="round"><path d="M92 186v15M130 186v15"/></g>
 <ellipse cx="88" cy="205" rx="11" ry="5.5" fill="url(#${p}b)"/><ellipse cx="134" cy="205" rx="11" ry="5.5" fill="url(#${p}b)"/>
 <path d="M165 150l15 21" stroke="url(#${p}b)" stroke-width="6" stroke-linecap="round"/><circle cx="182" cy="174" r="8.5" fill="url(#${p}l)"/><circle cx="179.5" cy="171" r="2.6" fill="#fff" opacity=".7"/>
 <rect x="52" y="90" width="116" height="100" rx="26" fill="url(#${p}b)"/>
 <path d="M64 96h92a10 10 0 0 1 8 6c-30 8-80 8-108 0a10 10 0 0 1 8-6z" fill="url(#${p}g)"/>
 <path d="M66 176h88" stroke="#2a2a2d" stroke-width="2.2" stroke-linecap="round"/>
 <path d="M110 176v9" stroke="#2a2a2d" stroke-width="2" stroke-linecap="round"/>
 <ellipse cx="80" cy="150" rx="8" ry="4.5" fill="#3a3a3f" opacity=".7"/><ellipse cx="142" cy="150" rx="8" ry="4.5" fill="#3a3a3f" opacity=".7"/>
 <g class="eyes">
  <ellipse cx="92" cy="128" rx="14" ry="17" fill="url(#${p}e)"/><ellipse cx="130" cy="128" rx="14" ry="17" fill="url(#${p}e)"/>
  <g class="pu"><circle cx="92" cy="130" r="8" fill="url(#${p}p)"/><circle cx="130" cy="130" r="8" fill="url(#${p}p)"/>
   <circle cx="89" cy="126.5" r="2.8" fill="#fff"/><circle cx="127" cy="126.5" r="2.8" fill="#fff"/><circle cx="95" cy="133" r="1.2" fill="#fff"/><circle cx="133" cy="133" r="1.2" fill="#fff"/></g>
  <ellipse cx="86" cy="119" rx="5" ry="3" fill="#fff" opacity=".9" transform="rotate(-25 86 119)"/><ellipse cx="124" cy="119" rx="5" ry="3" fill="#fff" opacity=".9" transform="rotate(-25 124 119)"/>
 </g>
 <path class="sm" d="M102 154q9 10 18 0" fill="none" stroke="#C8FF3D" stroke-width="4" stroke-linecap="round"/>
 <path class="mo" d="M101 153q10 0 20 0q-1 14-10 14t-10-14z" fill="#050506" stroke="#C8FF3D" stroke-width="3" stroke-linejoin="round"/>
 <path d="M50 120C42 104 44 92 56 89" fill="none" stroke="url(#${p}l)" stroke-width="4" stroke-linecap="round"/>
 <path d="M49 140C52 166 80 170 94 163" fill="none" stroke="#97c41f" stroke-width="3" stroke-linecap="round"/>
 <rect x="41" y="114" width="15" height="28" rx="7.5" fill="url(#${p}l)"/><ellipse cx="45.5" cy="121" rx="2.2" ry="4.5" fill="#fff" opacity=".65"/>
 <g class="arm"><path d="M55 150l-15 21" stroke="url(#${p}b)" stroke-width="6" stroke-linecap="round"/><circle cx="38" cy="174" r="8.5" fill="url(#${p}l)"/><circle cx="35.5" cy="171" r="2.6" fill="#fff" opacity=".7"/></g>
 <circle cx="95" cy="162" r="4.6" fill="url(#${p}l)"/>
 <g class="clap">
  <rect x="50" y="70" width="120" height="22" rx="8" fill="#101011"/>
  <g clip-path="url(#${p}c)" fill="url(#${p}l)"><path d="M58 70h14l-12 22H46zM86 70h14L88 92H74zM114 70h14l-12 22h-14zM142 70h14l-12 22h-14zM170 70h14l-12 22h-14z"/></g>
  <rect x="50" y="70" width="120" height="11" rx="6" fill="url(#${p}g)"/>
  <circle cx="57" cy="88" r="3.6" fill="url(#${p}d)"/>
  <g transform="rotate(9 124 62)">
   <path d="M86 70c0-20 26-30 50-26 18 3 30 13 28 24-4 7-74 9-78 2z" fill="url(#${p}b)"/>
   <path d="M98 56c10-9 30-12 44-6" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3.5" stroke-linecap="round"/>
   <rect x="120" y="36" width="4.5" height="9" rx="2.2" fill="#101011"/>
  </g>
 </g>
</g>
<g fill="url(#${p}d)"><circle class="dot" cx="166" cy="62" r="3.5"/><circle class="dot" cx="178" cy="48" r="4.8"/><circle class="dot" cx="194" cy="32" r="6.2"/></g>
<g fill="url(#${p}l)" stroke="#97c41f" stroke-width="1">
 <path class="spk" d="M30 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path class="spk" d="M190 92l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z"/>
 <path class="spk" d="M178 20l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path class="spk" d="M44 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
</g>
</svg>`;

  window.makeKat = el => {
    if (!document.getElementById('ks-style')) {
      const st = document.createElement('style');
      st.id = 'ks-style';
      st.textContent = css;
      document.head.append(st);
    }
    el.innerHTML = svg('ks' + n++ + '_');
    const s = el.firstElementChild, pu = s.querySelector('.pu');
    let lx = 0, ly = 0, t;
    const aim = () => {
      const [x, y] = s.dataset.m === 'think' ? [.75, -.9] : [lx, ly];
      pu.style.transform = `translate(${x * 5}px,${y * 6}px)`;
    };
    const api = {
      mood(m) {
        clearTimeout(t);
        s.dataset.m = '';
        s.getBoundingClientRect(); // reflow so the same mood restarts its animation
        s.dataset.m = m;
        aim();
        const back = { wave: 1500, yay: 1500 }[m];
        if (back) t = setTimeout(() => api.mood('idle'), back);
      },
      look(dx, dy) { lx = dx; ly = dy; aim(); }
    };
    return api;
  };
})();
