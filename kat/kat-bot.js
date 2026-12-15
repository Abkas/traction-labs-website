// Kat on bot-avatars (MIT, © Jakub Antalik, libraries.dev/bots), bundled with Preact in vendor/bot.js
// (patched with a `lid` prop for half-shut eyes, see vendor/build). The body never changes (user's pick
// 2026-12-15): a sky-blue glossy cloud. What changes: an outfit for the time in Nepal, a scene outfit for
// what he does in the chat, a mood (how he moves), and small drawn extras round him (emotes).
(() => {
const BODY = {type:'cloud', color:'#7FD6FF', shading:'plastic', face:'mouth'};
const NONE = {hat:'none', glasses:'none', headphones:false, bowTie:false, accessoryColor:undefined, lid:0, muffler:null};
const INK = '#1A1A1C', LIME = '#C8FF3D', CLAY = '#E07A4F', NIGHT = '#3B3F8F', PJ = '#8C8FE8', CREAM = '#F1E6CF';

// time of day (Asia/Kathmandu). Each time has a pool of `looks`; he wears a random one per visit (user 2026-12-15:
// "randomize it and use all of them", not headphones every time). `rest` = the mood he falls back to.
// Library pieces: hat beanie/beret/party/crown, glasses round/square/shades, headphones, bowTie (one accessoryColor).
// Ours, drawn on top: muffler (its own colour, so it can differ from the hat).
const OUTFITS = {
  morning: {label:'Morning, 5–10', note:'just woke up: droopy eyes, coffee', rest:'tired', emote:'coffee', looks:[
    {note:'lime beanie', hat:'beanie', accessoryColor:LIME},
    {note:'beanie and muffler, cold morning', hat:'beanie', accessoryColor:CREAM, muffler:CLAY},
    {note:'muffler only', muffler:LIME},
    {note:'round glasses, still sleepy', glasses:'round', accessoryColor:INK, muffler:CREAM},
  ]},
  day: {label:'Work hours, 10–17', note:'at his desk', looks:[
    {note:'clay beret', hat:'beret', accessoryColor:CLAY},
    {note:'round glasses and bow tie', glasses:'round', bowTie:true, accessoryColor:INK},
    {note:'shades and a lime muffler', glasses:'shades', accessoryColor:INK, muffler:LIME},
    {note:'ink beanie, square glasses', hat:'beanie', glasses:'square', accessoryColor:INK},
    {note:'headphones, deep in an edit', headphones:true, accessoryColor:INK},
    {note:'lime beret and muffler', hat:'beret', accessoryColor:LIME, muffler:INK},
  ]},
  evening: {label:'Evening, 17–21', note:'the creative hour', looks:[
    {note:'his clay beret', hat:'beret', accessoryColor:CLAY},
    {note:'beret and shades', hat:'beret', glasses:'shades', accessoryColor:INK},
    {note:'shades and a cream muffler, going out', glasses:'shades', accessoryColor:INK, muffler:CREAM},
    {note:'lime beanie, round glasses', hat:'beanie', glasses:'round', accessoryColor:LIME},
  ]},
  late: {label:'Late night, 21–1', note:'locked in', rest:'locked', looks:[
    {note:'beanie and square glasses', hat:'beanie', glasses:'square', accessoryColor:NIGHT},
    {note:'round glasses and a muffler', glasses:'round', accessoryColor:INK, muffler:NIGHT},
    {note:'headphones and square glasses', headphones:true, glasses:'square', accessoryColor:NIGHT},
    {note:'ink beanie, lime muffler', hat:'beanie', accessoryColor:INK, muffler:LIME},
  ]},
  night: {label:'Night, 1–5', note:'in his pyjamas, asleep; a tap wakes him for a bit', rest:'sleep', emote:'bed', looks:[
    {note:'pyjama beanie', hat:'beanie', accessoryColor:PJ},
    {note:'pyjama beanie and muffler', hat:'beanie', accessoryColor:PJ, muffler:'#B7B9F2'},
  ]},
};
// what he is doing in the chat: sits on top of the outfit for a while (also a random pick from `looks`)
const SCENES = {
  think: {label:'Writing your script', note:'reading glasses', looks:[{note:'round glasses', glasses:'round'}, {note:'square glasses', glasses:'square'}]},
  film:  {label:'Showing cinematic ads', note:'director look', looks:[{note:'beret and shades', hat:'beret', glasses:'shades', accessoryColor:CLAY}, {note:'shades and muffler', glasses:'shades', muffler:CLAY}]},
  price: {label:'Talking prices', note:'dressed up', looks:[{note:'bow tie', bowTie:true, accessoryColor:INK}, {note:'bow tie and round glasses', bowTie:true, glasses:'round', accessoryColor:CLAY}]},
  party: {label:'Lead sent', note:'celebrates, hearts', emote:'heart', looks:[{note:'party hat', hat:'party', accessoryColor:LIME}, {note:'a crown, you made his day', hat:'crown', accessoryColor:'#E8B93A'}]},
};
// moods: how he moves (the library's jump and pose numbers) + an emote; `ms` = plays once, then back to rest
const MOODS = {
  idle:     {label:'Idle', note:'looks round, follows your pointer'},
  happy:    {label:'Happy', note:'after showing work or a script', jumpEvery:1.1, jumpSpin:0, jumpHeight:30, jumpStretch:1.4, jumpSquashEase:'bouncy', emote:'spark', ms:2600},
  thinking: {label:'Thinking', note:'while you type, while he writes', jumpEvery:0, turn:0.3, pose:{pitch:0.2, roll:-0.08}, emote:'dots'},
  talk:     {label:'Talking', note:'while he types a reply', jumpEvery:0, pose:{pitch:0.12}},
  confused: {label:'Confused', note:'a question he did not get', jumpEvery:0, turn:0.2, lid:0.15, pose:{roll:0.28, pitch:0.06}, emote:'what', ms:2800},
  surprised:{label:'Surprised', note:'something big', jumpEvery:0.9, jumpSpin:0, jumpHeight:36, jumpStretch:1.7, pose:{pitch:0.25}, emote:'bang', ms:1600},
  walking:  {label:'Walking', note:'off to fetch the work you asked for', jumpEvery:0, turn:0, pose:{yaw:0.75}, cls:'walk', emote:'dust', ms:2400},
  locked:   {label:'Locked in', note:'late night focus: squint, no looking round', jumpEvery:0, turn:0, lid:0.38, speed:1.3, pose:{pitch:-0.1}, emote:'focus'},
  tired:    {label:'Tired', note:'morning: slow, eyes half shut', jumpEvery:0, turn:0.4, lid:0.55, speed:0.55, pose:{pitch:-0.14}},
  love:     {label:'Love', note:'you sent your number', jumpEvery:1.6, jumpSpin:0, jumpHeight:12, jumpSquashEase:'soft', speed:0.8, pose:{pitch:0.18}, emote:'heart', ms:3000},
  sleep:    {label:'Asleep', note:'nods, Zzz', state:'sleeping', jumpEvery:0, speed:0.6, emote:'zzz'},
};
// old names the site already calls
const ALIAS = {yay:'happy', think:'thinking'};

const EMOTES = {
  coffee: `<svg class="e-coffee" viewBox="0 0 40 46"><path class="e-steam" d="M15 12c-3-3 3-5 0-9M22 12c-3-3 3-5 0-9"/><path d="M7 17h22v15a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9z" fill="#F4F4F0"/><path d="M7 23h22" stroke="${LIME}" stroke-width="5"/><path d="M7 17h22v15a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9zM29 21h3a5.5 5.5 0 0 1 0 11h-3"/></svg>`,
  zzz:   `<span class="e-zzz"><b>z</b><b>z</b><b>Z</b></span>`,
  what:  `<span class="e-what">?</span>`,
  bang:  `<span class="e-bang">!</span>`,
  dots:  `<svg class="e-dots" viewBox="0 0 48 30"><path d="M8 4h32a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6H20l-8 6v-6H8a6 6 0 0 1-6-6v-6a6 6 0 0 1 6-6z" fill="#fff"/><circle cx="15" cy="13" r="2.6"/><circle cx="24" cy="13" r="2.6"/><circle cx="33" cy="13" r="2.6"/></svg>`,
  focus: `<svg class="e-focus" viewBox="0 0 100 40"><path d="M14 30 6 22M22 20l-5-11M86 30l8-8M78 20l5-11"/></svg>`,
  heart: `<svg class="e-heart" viewBox="0 0 24 22"><path d="M12 21S2 14.5 2 7.5A5 5 0 0 1 12 5a5 5 0 0 1 10 2.5C22 14.5 12 21 12 21z" fill="${CLAY}"/></svg><svg class="e-heart e2" viewBox="0 0 24 22"><path d="M12 21S2 14.5 2 7.5A5 5 0 0 1 12 5a5 5 0 0 1 10 2.5C22 14.5 12 21 12 21z" fill="${LIME}"/></svg>`,
  spark: `<svg class="e-spark" viewBox="0 0 24 24"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="${LIME}"/></svg><svg class="e-spark e2" viewBox="0 0 24 24"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="${LIME}"/></svg>`,
  dust:  `<span class="e-dust"><i></i><i></i><i></i></span>`,
  bed:   `<span class="e-pillow"></span><span class="e-blanket"></span><span class="e-zzz"><b>z</b><b>z</b><b>Z</b></span>`,
};
const CSS = `
.kat-bot{position:relative;container-type:inline-size}.kat-bot .kb{width:100%;height:100%;position:relative;z-index:1}
.kat-bot .ke{position:absolute;inset:0;pointer-events:none;z-index:2;color:${INK};font:800 22cqw/1 system-ui,sans-serif}
.kat-bot .ke svg{position:absolute;fill:none;stroke:${INK};stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;overflow:visible}
.e-coffee{width:30%;left:-6%;bottom:2%;rotate:-8deg}.e-steam{opacity:.45;animation:k-steam 2.4s ease-in-out infinite}
.e-zzz{position:absolute;right:2%;top:8%;display:flex;gap:.1em;align-items:flex-end}.e-zzz b{font-size:.5em;opacity:0;animation:k-up 3s ease-out infinite}
.e-zzz b:nth-child(2){font-size:.68em;animation-delay:.8s}.e-zzz b:nth-child(3){font-size:.9em;animation-delay:1.6s}
.e-what,.e-bang{position:absolute;right:6%;top:6%;font-size:1.25em;color:${INK};-webkit-text-stroke:.03em ${INK};animation:k-pop .4s cubic-bezier(.22,1,.36,1) both,k-tilt 1.2s ease-in-out .4s infinite;transform-origin:50% 90%}
.e-bang{color:${CLAY};right:10%}
.e-dots{width:34%;right:-4%;top:6%}.e-dots circle{fill:${INK};stroke:none;animation:k-blink 1.2s ease-in-out infinite}.e-dots circle:nth-child(3){animation-delay:.2s}.e-dots circle:nth-child(4){animation-delay:.4s}
.e-focus{width:84%;left:8%;top:14%;animation:k-throb .9s ease-in-out infinite}
.e-heart{width:18%;right:6%;top:12%;stroke:none!important;animation:k-float 2s ease-out infinite}.e-heart.e2{width:12%;right:24%;top:20%;animation-delay:.9s}
.e-spark{width:16%;left:6%;top:14%;stroke:none!important;animation:k-twinkle 1.1s ease-in-out infinite}.e-spark.e2{width:11%;left:auto;right:8%;top:26%;animation-delay:.5s}
.e-dust{position:absolute;left:4%;bottom:6%;display:flex;gap:4%;width:40%}.e-dust i{width:22%;aspect-ratio:1;border-radius:50%;background:#D9D9D2;opacity:0;animation:k-puff .8s ease-out infinite}
.e-dust i:nth-child(2){animation-delay:.27s}.e-dust i:nth-child(3){animation-delay:.54s}
.e-pillow{position:absolute;left:6%;right:6%;bottom:12%;height:30%;border-radius:45%;background:#F4F4F0;box-shadow:inset 0 -.4em .6em #0000000f;z-index:-1}
.kat-bot.bed .ke{z-index:2}.kat-bot.bed .kb{z-index:auto}
.e-blanket{position:absolute;left:8%;right:8%;bottom:4%;height:26%;border-radius:18% 18% 26% 26%/40% 40% 30% 30%;background:repeating-linear-gradient(90deg,${PJ} 0 9%,#B7B9F2 9% 18%);box-shadow:0 -.08em 0 #ffffff80 inset}
.kat-bot.walk .kb,.kat-bot.walk .kw{animation:k-walk .5s ease-in-out infinite}
.kat-bot .kw{position:absolute;inset:0;pointer-events:none;z-index:1;transition:opacity .2s}.kat-bot.jumping .kw{opacity:0}
.w-muffler{position:absolute;width:76%;left:12%;top:58%;overflow:visible}
@keyframes k-up{0%{opacity:0;translate:0 .3em}30%{opacity:1}100%{opacity:0;translate:.25em -.6em}}
@keyframes k-pop{from{scale:.2;opacity:0}}@keyframes k-tilt{50%{rotate:12deg}}
@keyframes k-blink{50%{opacity:.25}}@keyframes k-throb{50%{opacity:.35;scale:1.06}}
@keyframes k-float{0%{opacity:0;translate:0 .4em;scale:.6}25%{opacity:1;scale:1}100%{opacity:0;translate:0 -.9em}}
@keyframes k-twinkle{50%{scale:.4;rotate:45deg;opacity:.5}}
@keyframes k-puff{0%{opacity:.9;scale:.3;translate:60% 0}100%{opacity:0;scale:1.2;translate:-80% -40%}}
@keyframes k-steam{50%{translate:0 -.12em;opacity:.15}}
@keyframes k-walk{0%,100%{translate:0 0;rotate:-5deg}50%{translate:0 -5%;rotate:5deg}}
@media (prefers-reduced-motion:reduce){.kat-bot .ke *,.kat-bot.walk .kb,.kat-bot.walk .kw{animation:none!important}.e-zzz b,.e-dust i{opacity:1}}`;

function period(d = new Date()) {
  const h = +new Intl.DateTimeFormat('en-GB', {hour:'numeric', hourCycle:'h23', timeZone:'Asia/Kathmandu'}).format(d);
  return h >= 5 && h < 10 ? 'morning' : h >= 10 && h < 17 ? 'day' : h >= 17 && h < 21 ? 'evening' : h >= 21 || h < 1 ? 'late' : 'night';
}
const strip = o => { const {label, note, rest, emote, ms, cls, looks, ...p} = o || {}; return p; };
// one dice roll per page load, so every Kat on the page wears the same thing
const ROLL = Math.random();
// outfits rotate: every 40 s he changes into the next look of the pool (all Kats on the page together)
let shift = 0;
setInterval(() => { shift++; document.dispatchEvent(new Event('kat-shift')); }, 40000);
const pickLook = (o, i) => o?.looks ? o.looks[(i ?? Math.floor(ROLL * 997) + shift) % o.looks.length] : null;
// `look` = a fixed index into the pools (the preview page); otherwise the roll picks
const lookFor = (time, scene, mood, look) => ({...BODY, ...NONE, ...strip(pickLook(OUTFITS[time], look)), ...strip(pickLook(SCENES[scene])), ...strip(MOODS[mood])});

// our own muffler: a band round his lower half and a tail with fringe, in its own colour
const MUFFLER = c => `<svg class="w-muffler" viewBox="0 0 100 40"><path d="M14 10c22 9 50 9 72 0l2 12c-25 10-51 10-76 0z" fill="${c}"/><path d="M14 10c22 9 50 9 72 0" stroke="#0000001f" stroke-width="1.4" fill="none"/>`
  + `<path d="M24 20c9 3 7 6 9 13l-10 2c-1-6-2-10-7-13z" fill="${c}"/><path d="M19 34l1 4M23 33l1 4.5M27 33l1 4M31 32.5l1 4" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`
  + `<path d="M30 17.5v8M42 19.5v8M54 19.6v8M66 18.8v8M78 16v8" stroke="#ffffff38" stroke-width="3"/></svg>`;

window.katLooks = {OUTFITS, SCENES, MOODS, lookFor, period};

// opts (for kat/outfits.html): {time, scene, mood} held fixed
window.makeKat = (el, opts = {}) => {
  if (!document.getElementById('kat-bot-css')) document.head.insertAdjacentHTML('beforeend', `<style id="kat-bot-css">${CSS}</style>`);
  const q = new URLSearchParams(location.search), fixed = !!opts.mood;
  let time = opts.time || (OUTFITS[q.get('time')] ? q.get('time') : period()), scene = opts.scene || null, mood = opts.mood || null;
  let sceneT, moodT, wakeT, awakeTill = 0;
  el.textContent = ''; el.classList.add('bot', 'kat-bot');
  const kb = document.createElement('div'), ke = document.createElement('div'), kw = document.createElement('div');
  kb.className = 'kb'; ke.className = 'ke'; kw.className = 'kw'; ke.setAttribute('aria-hidden', 'true'); kw.setAttribute('aria-hidden', 'true'); el.append(kb, kw, ke);
  // what he does when nothing is going on; at night a tap keeps him groggy-awake for 20 s
  const rest = () => time === 'night' && Date.now() < awakeTill ? 'tired' : OUTFITS[time].rest || 'idle';
  const now = () => mood || rest();
  let shown = '', worn = '', set;
  const draw = () => {
    const m = now(), o = MOODS[m] || {};
    // a one-off mood beats the scene, the scene beats the time-of-day extra (coffee, bed), that beats the mood's own
    const em = (o.ms && o.emote) || SCENES[scene]?.emote || ((m === rest() || m === 'tired') && OUTFITS[time].emote) || o.emote || '';
    const html = EMOTES[em] || '';
    if (html !== shown) { ke.innerHTML = html; shown = html; }
    el.classList.toggle('walk', o.cls === 'walk'); el.classList.toggle('bed', em === 'bed');
    // shortcut: our muffler is drawn over the canvas and can't follow his jumps, so it hides while he jumps
    el.classList.toggle('jumping', !!o.jumpEvery);
    const look = lookFor(time, scene, m, opts.look), w = look.muffler ? MUFFLER(look.muffler) : '';
    if (w !== worn) { kw.innerHTML = w; worn = w; }
    set(look);
  };
  set = mountBot(kb, {...lookFor(time, scene, now(), opts.look), size:'100%', 'aria-hidden':'true'});
  draw();
  const hop = () => kb.querySelector('canvas')?.dispatchEvent(new MouseEvent('click', {bubbles:true}));
  const wake = () => { if (time !== 'night' || fixed) return; const was = now() === 'sleep'; awakeTill = Date.now() + 20000;
    clearTimeout(wakeT); wakeT = setTimeout(draw, 20100); if (was) { draw(); hop(); } };
  if (!fixed) {
    ['pointerdown','keydown'].forEach(e => addEventListener(e, wake, {passive:true}));
    setInterval(() => { const t = q.get('time') ? time : period(); if (t !== time) { time = t; draw(); } }, 60000);
    // change outfit only while he's idle, so a scene or a one-off mood isn't cut short
    document.addEventListener('kat-shift', () => { if (!scene && !moodT) { hop(); draw(); } });
  }
  return {
    mood(m) {
      if (fixed) return;
      if (m === 'wave') { el.classList.remove('wave'); void el.offsetWidth; el.classList.add('wave'); hop(); setTimeout(() => el.classList.remove('wave'), 1400); return; }
      m = ALIAS[m] || m; if (!MOODS[m]) return;
      // a one-off mood (walking, confused...) plays out; the site's talk/idle calls don't cut it short
      if (moodT && (m === 'talk' || m === 'idle')) return;
      clearTimeout(moodT); moodT = null; wake();
      mood = m === 'idle' ? null : m; draw();
      if (MOODS[m].ms) moodT = setTimeout(() => { moodT = null; mood = null; draw(); }, MOODS[m].ms);
    },
    scene(s, ms = 20000) { if (fixed) return; clearTimeout(sceneT); scene = SCENES[s] ? s : null; draw(); if (scene) sceneT = setTimeout(() => { scene = null; draw(); }, ms); },
    look() {}, // the library follows the pointer by itself
  };
};
// self-check (localhost only): the hours land in the right outfit
if (['localhost','127.0.0.1'].includes(location.hostname)) [[0,'late'],[1,'night'],[4,'night'],[5,'morning'],[9,'morning'],[10,'day'],[16,'day'],[17,'evening'],[20,'evening'],[21,'late'],[23,'late']]
  .forEach(([h, want]) => { const d = new Date(Date.UTC(2026, 0, 1, h) - 5.75 * 3600e3); console.assert(period(d) === want, 'kat period', h, period(d), want); });
})();
