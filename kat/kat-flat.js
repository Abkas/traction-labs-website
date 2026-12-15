// Kat, flat vector build. API in kat/SPEC.md: window.makeKat(el) -> {mood, look}
(() => {
const css = `
.kf{width:100%;height:100%;display:block;overflow:visible}
.kf *{transform-box:view-box}
.kf .all{transform-origin:100px 200px;animation:kf-bob 3.2s ease-in-out infinite}
.kf .eyes{transform-origin:100px 108px;animation:kf-blink 5s infinite}
.kf .pup{transition:transform .25s cubic-bezier(.16,1,.3,1)}
.kf .top{transform-origin:40px 56px;transition:transform .2s}
.kf .arm{transform-origin:160px 118px;transition:transform .35s cubic-bezier(.16,1,.3,1)}
.kf .open,.kf .dots,.kf .spark{opacity:0}
.kf .dots circle,.kf .spark path{transform-origin:center;transform-box:fill-box}
[data-mood=wave] .kf .arm{animation:kf-wave 1.4s cubic-bezier(.45,0,.55,1)}
[data-mood=talk] .kf .top{animation:kf-flap .32s ease-in-out infinite alternate}
[data-mood=talk] .kf .smile{opacity:0}[data-mood=talk] .kf .open{opacity:1;animation:kf-jaw .32s ease-in-out infinite alternate;transform-origin:100px 132px}
[data-mood=think] .kf .pup{transform:translate(4px,-6px)!important}
[data-mood=think] .kf .dots{opacity:1}[data-mood=think] .kf .dots circle{animation:kf-pop 1.2s ease-in-out infinite}
[data-mood=think] .kf .dots circle:nth-child(2){animation-delay:.2s}[data-mood=think] .kf .dots circle:nth-child(3){animation-delay:.4s}
[data-mood=yay] .kf .all{animation:kf-jump .7s cubic-bezier(.3,0,.3,1)}
[data-mood=yay] .kf .top{animation:kf-snap .7s}
[data-mood=yay] .kf .spark{opacity:1}[data-mood=yay] .kf .spark path{animation:kf-spark .8s ease-out both}
[data-mood=yay] .kf .arm{transform:rotate(-150deg)}
@keyframes kf-bob{50%{transform:translateY(-4px)}}
@keyframes kf-blink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes kf-wave{0%,100%{transform:none}20%,60%{transform:rotate(-150deg)}40%,80%{transform:rotate(-115deg)}}
@keyframes kf-flap{to{transform:rotate(-16deg)}}
@keyframes kf-jaw{from{transform:scaleY(.5)}}
@keyframes kf-pop{0%,100%{transform:scale(.4)}50%{transform:scale(1)}}
@keyframes kf-jump{40%{transform:translateY(-22px) scaleY(1.04)}70%{transform:translateY(0) scaleY(.94)}}
@keyframes kf-snap{0%{transform:rotate(-24deg)}35%{transform:none}}
@keyframes kf-spark{from{transform:scale(0)}50%{transform:scale(1.2)}to{transform:scale(0)}}
@media (prefers-reduced-motion:reduce){.kf .all,.kf .top,.kf .arm,.kf .open,.kf .dots circle,.kf .spark path{animation:none!important}}`;
const stripes = (y, h) => [48,74,100,126,152].map(x => `<path d="M${x} ${y}h13l-9 ${h}h-13z"/>`).join('');
const SVG = `<svg class="kf" viewBox="0 0 200 220" aria-hidden="true">
<ellipse cx="100" cy="206" rx="54" ry="6" fill="#101011" opacity=".08"/>
<g class="all">
 <g stroke="#101011" stroke-width="7" stroke-linecap="round" fill="none"><path d="M82 168v24M118 168v24M42 118 24 146"/></g>
 <g fill="#101011"><ellipse cx="78" cy="195" rx="11" ry="6"/><ellipse cx="122" cy="195" rx="11" ry="6"/></g>
 <circle cx="22" cy="150" r="9" fill="#C8FF3D" stroke="#101011" stroke-width="3"/>
 <g class="arm"><path d="M160 118l18 28" stroke="#101011" stroke-width="7" stroke-linecap="round"/><circle cx="180" cy="150" r="9" fill="#C8FF3D" stroke="#101011" stroke-width="3"/></g>
 <rect x="40" y="70" width="120" height="102" rx="18" fill="#101011"/>
 <path d="M54 154h92M100 154v12" stroke="#2a2a2d" stroke-width="2.5" stroke-linecap="round"/>
 <g class="eyes"><ellipse cx="78" cy="106" rx="15" ry="18" fill="#fff"/><ellipse cx="122" cy="106" rx="15" ry="18" fill="#fff"/>
  <g class="pup" fill="#101011"><circle cx="79" cy="109" r="7.5"/><circle cx="123" cy="109" r="7.5"/><circle cx="82" cy="105" r="2.2" fill="#fff"/><circle cx="126" cy="105" r="2.2" fill="#fff"/></g></g>
 <path class="smile" d="M88 132q12 12 24 0" stroke="#C8FF3D" stroke-width="5" stroke-linecap="round" fill="none"/>
 <ellipse class="open" cx="100" cy="136" rx="10" ry="8" fill="#C8FF3D"/>
 <rect x="157" y="94" width="10" height="24" rx="5" fill="#C8FF3D"/>
 <path d="M162 114q2 22-34 24" stroke="#C8FF3D" stroke-width="3.5" stroke-linecap="round" fill="none"/><circle cx="127" cy="138" r="4.5" fill="#C8FF3D"/>
 <g><rect x="40" y="56" width="120" height="16" rx="4" fill="#101011"/><g fill="#C8FF3D">${stripes(57, 14)}</g></g>
 <g class="top"><rect x="38" y="38" width="124" height="16" rx="4" fill="#101011"/><g fill="#C8FF3D">${stripes(39, 14)}</g>
  <path d="M72 38c-6-16 14-28 40-26 26 2 40 14 34 26z" fill="#101011"/><path d="M84 22c10-6 30-6 42 0" stroke="#2a2a2d" stroke-width="3" stroke-linecap="round" fill="none"/>
  <path d="M110 13l4-8" stroke="#101011" stroke-width="5" stroke-linecap="round"/></g>
 <circle cx="40" cy="64" r="3" fill="#C8FF3D"/>
</g>
<g class="dots" fill="#101011"><circle cx="160" cy="34" r="4"/><circle cx="174" cy="22" r="5"/><circle cx="190" cy="8" r="6"/></g>
<g class="spark" fill="#C8FF3D" stroke="#101011" stroke-width="2"><path d="M18 60l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/><path d="M182 58l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M30 18l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" style="animation-delay:.12s"/><path d="M170 14l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" style="animation-delay:.2s"/></g>
</svg>`;
let styled = false;
window.makeKat = el => {
  if (!styled) { const s = document.createElement('style'); s.textContent = css; document.head.append(s); styled = true; }
  el.innerHTML = SVG; el.dataset.mood = 'idle';
  const pup = el.querySelector('.pup'); let t = 0;
  return {
    mood(m) { clearTimeout(t); el.dataset.mood = ''; void el.offsetWidth; el.dataset.mood = m;
      if (m === 'wave' || m === 'yay') t = setTimeout(() => el.dataset.mood = 'idle', m === 'wave' ? 1450 : 900); },
    look(dx, dy) { pup.style.transform = `translate(${dx * 5}px,${dy * 5}px)`; },
  };
};
})();
