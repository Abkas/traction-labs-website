// Kat, real 3D build (Three.js r170, vendored in ./vendor). API per SPEC.md:
// window.makeKat(el) -> { mood(name), look(dx, dy) }. Three loads async; calls before that just set state.
(() => {
  const BASE = new URL('.', document.currentScript ? document.currentScript.src : location.href);
  const INK = '#101011', LIME = '#C8FF3D', CHALK = '#2a2a2d', WHITE = '#ffffff', STEEL = '#8a8b8f';
  const rmQuery = matchMedia('(prefers-reduced-motion: reduce)');

  window.makeKat = (el) => {
    const s = { mood: 'idle', t0: performance.now() / 1000, dx: 0, dy: 0 };
    const api = {
      mood(name) { if (['idle', 'wave', 'talk', 'think', 'yay'].includes(name)) { s.mood = name; s.t0 = performance.now() / 1000; s.kick = true; } },
      look(dx, dy) { s.dx = Math.max(-1, Math.min(1, +dx || 0)); s.dy = Math.max(-1, Math.min(1, +dy || 0)); },
    };
    Promise.all([
      import(new URL('vendor/three.module.min.js', BASE)),
      import(new URL('vendor/RoundedBoxGeometry.js', BASE)),
      import(new URL('vendor/RoomEnvironment.js', BASE)),
    ]).then(([T, { RoundedBoxGeometry }, { RoomEnvironment }]) => build(T, RoundedBoxGeometry, RoomEnvironment, el, s))
      .catch((e) => console.error('kat-3d: could not load three.js', e));
    return api;
  };

  function build(T, RoundedBoxGeometry, RoomEnvironment, el, s) {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = T.NeutralToneMapping; // keeps the brand lime true, ACES would wash it out
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    const cv = renderer.domElement;
    cv.style.cssText = 'display:block;width:100%;height:100%';
    cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', 'Kat, the Traction Labs clapperboard mascot');
    el.appendChild(cv);

    const scene = new T.Scene();
    const pmrem = new T.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.55;
    pmrem.dispose();

    scene.add(new T.HemisphereLight(0xffffff, 0x8a8b8f, 1.1));
    const key = new T.DirectionalLight(0xffffff, 2.2);
    key.position.set(-3, 5, 6);
    scene.add(key);
    const rim = new T.DirectionalLight(0xffffff, 1.4);
    rim.position.set(4, 2, -4);
    scene.add(rim);

    const camera = new T.PerspectiveCamera(28, 1, 0.1, 50);

    // ---------- materials ----------
    const std = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: 0.45, ...o });
    const mInk = new T.MeshPhysicalMaterial({ color: INK, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.25 });
    const mInkSoft = std(INK, { roughness: 0.55 });
    const mLime = std(LIME, { roughness: 0.35 });
    const mWhite = std(WHITE, { roughness: 0.2 });
    const mChalk = std(CHALK, { roughness: 0.8 });
    const mSteel = std(STEEL, { metalness: 0.8, roughness: 0.3 });

    const stripeTex = (() => {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 64;
      const g = c.getContext('2d');
      g.fillStyle = INK; g.fillRect(0, 0, 512, 64);
      g.fillStyle = LIME;
      for (let x = -64; x < 576; x += 80) {
        g.beginPath(); g.moveTo(x, 64); g.lineTo(x + 40, 64); g.lineTo(x + 80, 0); g.lineTo(x + 40, 0); g.closePath(); g.fill();
      }
      const t = new T.CanvasTexture(c);
      t.colorSpace = T.SRGBColorSpace;
      t.anisotropy = 4;
      return t;
    })();
    const mStripe = new T.MeshPhysicalMaterial({ map: stripeTex, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.3 });

    const mesh = (geo, mat, parent, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };

    // ---------- rig: root (look turn, jump) > body ----------
    const root = new T.Group();
    scene.add(root);
    const body = new T.Group();
    root.add(body);

    const W = 2.0, H = 1.7, D = 0.5, FZ = D / 2;
    mesh(new RoundedBoxGeometry(W, H, D, 4, 0.16), mInk, body);
    // chalk lines on the slate
    mesh(new T.BoxGeometry(1.64, 0.028, 0.01), mChalk, body, 0, -0.5, FZ + 0.004);
    mesh(new T.BoxGeometry(0.028, 0.26, 0.01), mChalk, body, -0.2, -0.65, FZ + 0.004);
    mesh(new T.BoxGeometry(0.028, 0.26, 0.01), mChalk, body, 0.35, -0.65, FZ + 0.004);
    // fixed striped strip on top of the slate, like a real clapperboard
    const strip = mesh(new RoundedBoxGeometry(W, 0.2, D, 2, 0.05), mStripe, body, 0, H / 2 - 0.02, 0);
    strip.scale.set(1, 1, 0.98);

    // clapper bar, hinged at his left... viewer's left edge
    const hinge = new T.Group();
    hinge.position.set(-W / 2 + 0.04, H / 2 + 0.1, 0);
    body.add(hinge);
    mesh(new RoundedBoxGeometry(W + 0.06, 0.24, D + 0.02, 2, 0.06), mStripe, hinge, (W + 0.06) / 2 - 0.04, 0.13, 0);
    const pin = mesh(new T.CylinderGeometry(0.06, 0.06, D + 0.1, 16), mSteel, hinge, 0, 0.02, 0);
    pin.rotation.x = Math.PI / 2;

    // beret rides on the bar, leaning right
    const beret = new T.Group();
    beret.position.set(1.32, 0.27, 0);
    beret.rotation.set(0.12, 0, -0.32);
    hinge.add(beret);
    const cap = mesh(new T.SphereGeometry(0.5, 32, 16), mInkSoft, beret, 0.08, 0.1, 0);
    cap.scale.set(1, 0.36, 0.88);
    mesh(new T.TorusGeometry(0.34, 0.05, 10, 32), mInkSoft, beret, 0, 0.02, 0).rotation.x = Math.PI / 2;
    mesh(new T.CylinderGeometry(0.025, 0.035, 0.12, 10), mInkSoft, beret, 0.12, 0.31, 0).rotation.z = -0.3;

    // face
    const face = new T.Group();
    face.position.set(0, 0.08, FZ);
    body.add(face);
    const eyes = new T.Group();
    face.add(eyes);
    const pupils = [];
    for (const ex of [-0.38, 0.38]) {
      const e = mesh(new T.SphereGeometry(0.25, 32, 16), mWhite, eyes, ex, 0.08, 0);
      e.scale.set(0.95, 1.2, 0.36);
      const p = new T.Group();
      p.position.set(ex, 0.06, 0.075);
      eyes.add(p);
      mesh(new T.SphereGeometry(0.12, 24, 12), mInkSoft, p).scale.set(1, 1.1, 0.45);
      mesh(new T.SphereGeometry(0.035, 12, 8), mWhite, p, 0.04, 0.05, 0.05);
      pupils.push(p);
    }
    const mouth = new T.Group();
    mouth.position.set(0, -0.28, 0.01);
    face.add(mouth);
    const smile = mesh(new T.TorusGeometry(0.15, 0.035, 10, 32, Math.PI), mLime, mouth);
    smile.rotation.z = Math.PI;
    const openShape = new T.Shape();
    openShape.moveTo(-0.15, 0);
    openShape.absarc(0, 0, 0.15, Math.PI, 2 * Math.PI, false);
    openShape.lineTo(-0.15, 0);
    const mouthOpen = mesh(new T.ShapeGeometry(openShape, 16), std(CHALK, { roughness: 0.9 }), mouth, 0, 0, 0.005);
    const tongue = mesh(new T.CircleGeometry(0.07, 16), mLime, mouth, 0, -0.1, 0.008);
    tongue.scale.y = 0.5;
    const topLip = mesh(new T.BoxGeometry(0.33, 0.05, 0.04), mLime, mouth, 0, 0, 0);

    // headset: earpiece on his right side (x<0, the side the 3/4 view shows), band, boom to the mouth corner
    const ear = new T.Group();
    ear.position.set(-W / 2 - 0.02, 0.15, 0);
    body.add(ear);
    const cup = mesh(new T.CylinderGeometry(0.2, 0.2, 0.12, 28), mLime, ear);
    cup.rotation.z = Math.PI / 2;
    const pad = mesh(new T.CylinderGeometry(0.13, 0.13, 0.04, 24), mInkSoft, ear, -0.075, 0, 0);
    pad.rotation.z = Math.PI / 2;
    // headband runs up his side and tucks under the clapper strip
    const bandCurve = new T.CatmullRomCurve3([
      new T.Vector3(-W / 2 - 0.03, 0.3, 0), new T.Vector3(-W / 2 - 0.05, 0.6, 0),
      new T.Vector3(-W / 2 + 0.02, H / 2 - 0.06, 0), new T.Vector3(-W / 2 + 0.2, H / 2 - 0.08, 0),
    ]);
    mesh(new T.TubeGeometry(bandCurve, 24, 0.045, 8, false), mLime, body);
    const boomCurve = new T.CatmullRomCurve3([
      new T.Vector3(-W / 2 - 0.06, 0.05, 0.08),
      new T.Vector3(-W / 2 - 0.08, -0.25, 0.35),
      new T.Vector3(-0.6, -0.34, FZ + 0.18),
      new T.Vector3(-0.28, -0.22, FZ + 0.1),
    ]);
    mesh(new T.TubeGeometry(boomCurve, 32, 0.025, 8, false), mLime, body);
    mesh(new T.SphereGeometry(0.075, 16, 12), mInkSoft, body, -0.26, -0.21, FZ + 0.1).scale.set(1.2, 1, 1);

    // arms: shoulder pivots, ink sticks, lime mittens
    const arm = (side) => {
      const piv = new T.Group();
      piv.position.set(side * (W / 2 - 0.02), -0.15, 0);
      body.add(piv);
      mesh(new T.CapsuleGeometry(0.065, 0.36, 4, 12), mInkSoft, piv, 0, -0.24, 0);
      const hand = new T.Group();
      hand.position.set(0, -0.52, 0);
      piv.add(hand);
      mesh(new T.SphereGeometry(0.15, 24, 16), mLime, hand).scale.set(1, 1.08, 0.9);
      mesh(new T.SphereGeometry(0.065, 16, 12), mLime, hand, -side * 0.12, 0.07, 0.05);
      return piv;
    };
    const armR = arm(-1), armL = arm(1); // his right = viewer's left

    // legs and feet
    for (const lx of [-0.42, 0.42]) {
      mesh(new T.CapsuleGeometry(0.075, 0.18, 4, 10), mInkSoft, body, lx, -H / 2 - 0.12, 0);
      mesh(new T.SphereGeometry(0.16, 24, 12), mInkSoft, body, lx, -H / 2 - 0.27, 0.07).scale.set(1.25, 0.55, 1.5);
    }

    // soft contact shadow (cheaper than shadow maps, shrinks on the jump)
    const shTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const g = c.getContext('2d');
      const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, 'rgba(16,16,17,0.42)'); gr.addColorStop(0.55, 'rgba(16,16,17,0.16)'); gr.addColorStop(1, 'rgba(16,16,17,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      return new T.CanvasTexture(c);
    })();
    const shadow = mesh(new T.PlaneGeometry(2.8, 1.3), new T.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }), scene, 0, -H / 2 - 0.37, 0.1);
    shadow.rotation.x = -Math.PI / 2;

    // think dots + yay sparkles
    const dots = [0, 1, 2].map((i) => mesh(new T.SphereGeometry(0.07 + i * 0.03, 16, 12), mInkSoft, root, 0.95 + i * 0.28, 1.4 + i * 0.25, 0.3));
    const sparkGeo = new T.OctahedronGeometry(0.13);
    const sparks = Array.from({ length: 8 }, (_, i) => {
      const m = mesh(sparkGeo, std(LIME, { emissive: LIME, emissiveIntensity: 0.25, roughness: 0.3 }), root);
      const a = Math.PI * (0.05 + 0.9 * i / 7);
      m.userData.v = new T.Vector3(Math.cos(a) * 2.6, Math.sin(a) * 1.6 + 0.6, 0.4);
      m.visible = false;
      return m;
    });

    // ---------- animation ----------
    const BASE_YAW = 0.34; // slight 3/4 view, showing his right side and the headset
    const cur = { yaw: BASE_YAW, pitch: 0, px: 0, py: 0, bar: 0, open: 0, armR: -0.45, armL: 0.45, blink: 1, y: 0, sq: 1 };
    let nextBlink = 2, blinkT = -1;
    const ease = (k, dt) => 1 - Math.exp(-k * dt);
    const pulse = (x) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, x))));

    let last = performance.now() / 1000;
    function frame() {
      const now = performance.now() / 1000;
      const dt = Math.min(0.05, now - last); last = now;
      const t = now - s.t0, rm = rmQuery.matches;
      let { mood } = s;
      if (mood === 'wave' && t > 1.6) mood = s.mood = 'idle';
      if (mood === 'yay' && t > 1.3) mood = s.mood = 'idle';

      // targets
      let px = s.dx, py = -s.dy, bar = 0, open = 0, aR = -0.45, aL = 0.45, y = 0, sq = 1, happy = 1;
      if (!rm) y = Math.sin(now * 2.2) * 0.04;
      if (!rm) { aR += Math.sin(now * 2.2 + 1) * 0.05; aL -= Math.sin(now * 2.2 + 1) * 0.05; }
      if (mood === 'wave') {
        if (!rm) aR = -1.95 + Math.sin(Math.min(t, 1.3) / 1.3 * Math.PI * 4) * 0.35 * Math.min(1, t * 4);
        open = 0.35;
      } else if (mood === 'talk') {
        open = 0.25 + 0.75 * Math.abs(Math.sin(t * 11)) * (0.6 + 0.4 * Math.sin(t * 3.1));
        if (!rm) { bar = 0.08 + 0.22 * Math.abs(Math.sin(t * 5.5)); aL = 0.9 + Math.sin(t * 3) * 0.15; }
      } else if (mood === 'think') {
        px = 0.85; py = 0.9;
        if (!rm) aL = 2.0; // hand to chin-ish, out on his left
      } else if (mood === 'yay') {
        open = 0.8; happy = 0.55;
        if (!rm) {
          const j = t / 0.7;
          y = j < 1 ? Math.sin(Math.PI * j) * 0.55 : 0;
          sq = j < 0.08 ? 1 - j * 1.2 : (j > 1 && j < 1.25 ? 1 - Math.sin((j - 1) / 0.25 * Math.PI) * 0.08 : 1);
          bar = t < 0.18 ? 0.55 * t / 0.18 : (t < 0.26 ? 0.55 * (1 - (t - 0.18) / 0.08) : Math.max(0, Math.sin((t - 0.26) * 30) * 0.04 * Math.exp(-(t - 0.26) * 10)));
          aR = -2.4; aL = 2.4;
        }
      }
      // think dots pop in sequence
      dots.forEach((d, i) => {
        const on = mood === 'think' ? Math.min(1, Math.max(0, (t - 0.15 - i * 0.22) * 5)) : 0;
        const bob = mood === 'think' && !rm ? Math.sin(now * 3 + i) * 0.03 : 0;
        d.scale.setScalar(Math.max(0.0001, on * (on < 1 ? 1 + 0.25 * Math.sin(on * Math.PI) : 1)));
        d.position.y = 1.4 + i * 0.25 + bob;
        d.visible = on > 0;
      });
      // sparkles burst when the clapper snaps
      sparks.forEach((m) => {
        const st = t - 0.24;
        m.visible = mood === 'yay' && !rm && st > 0 && st < 0.9;
        if (!m.visible) return;
        const k = st / 0.9;
        const out = 1 - Math.pow(1 - k, 3);
        m.position.set(m.userData.v.x * out * 0.75, 0.85 + cur.y * 0.6 + m.userData.v.y * out * 0.4, m.userData.v.z);
        m.scale.setScalar(Math.sin(Math.PI * k) * 1.1 + 0.001);
        m.rotation.set(st * 6, st * 8, 0);
      });

      // blink every few seconds (all moods except yay squint)
      nextBlink -= dt;
      if (nextBlink <= 0) { blinkT = 0; nextBlink = 2.5 + Math.random() * 3; }
      let blink = 1;
      if (blinkT >= 0) { blinkT += dt; blink = 1 - pulse(blinkT / 0.16) * 0.92; if (blinkT > 0.16) blinkT = -1; }

      // smooth everything
      const f = ease(14, dt), fs = ease(7, dt);
      cur.px += (px - cur.px) * f; cur.py += (py - cur.py) * f;
      cur.yaw += (BASE_YAW + s.dx * 0.28 - cur.yaw) * fs;
      cur.pitch += (s.dy * 0.12 - cur.pitch) * fs;
      cur.bar = mood === 'yay' ? bar : cur.bar + (bar - cur.bar) * ease(25, dt);
      cur.open += (open - cur.open) * ease(20, dt);
      cur.armR += (aR - cur.armR) * ease(mood === 'wave' ? 18 : 9, dt);
      cur.armL += (aL - cur.armL) * ease(9, dt);
      cur.y = mood === 'yay' ? y : cur.y + (y - cur.y) * ease(10, dt);
      cur.sq += (sq - cur.sq) * ease(30, dt);
      cur.blink += (Math.min(blink, happy) - cur.blink) * ease(40, dt);

      root.rotation.set(cur.pitch, cur.yaw, mood === 'think' && !rm ? -0.05 : 0);
      body.position.y = cur.y;
      body.scale.set(2 - cur.sq, cur.sq, 1);
      hinge.rotation.z = cur.bar;
      pupils.forEach((p, i) => p.position.set((i ? 0.38 : -0.38) + cur.px * 0.1, 0.06 + cur.py * 0.12, 0.075));
      eyes.scale.y = cur.blink; eyes.position.y = 0.08 * (1 - cur.blink);
      mouthOpen.scale.set(1, Math.max(0.001, cur.open), 1);
      tongue.visible = cur.open > 0.3; tongue.position.y = -0.1 * cur.open;
      topLip.visible = cur.open > 0.05;
      // the smile arc rides the bottom of the open mouth
      smile.scale.y = Math.max(0.35, cur.open);
      armR.rotation.z = cur.armR; armL.rotation.z = cur.armL;
      const lift = Math.max(0, cur.y);
      shadow.scale.setScalar(1 - lift * 0.6);
      shadow.material.opacity = 1 - lift * 0.9;

      renderer.render(scene, camera);
    }

    // ---------- size, visibility, pause ----------
    function resize() {
      const w = Math.max(1, el.clientWidth), h = Math.max(1, el.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const half = T.MathUtils.degToRad(camera.fov / 2);
      const dist = Math.max(3.9 / 2 / Math.tan(half), 3.7 / 2 / (Math.tan(half) * camera.aspect));
      camera.position.set(0, 0.55, dist);
      camera.lookAt(0, 0.2, 0);
      camera.updateProjectionMatrix();
      if (!running) frame();
    }
    let onScreen = true, running = false;
    const update = () => {
      const want = onScreen && !document.hidden;
      if (want === running) return;
      running = want;
      if (want) last = performance.now() / 1000;
      renderer.setAnimationLoop(want ? frame : null);
    };
    new ResizeObserver(resize).observe(el);
    new IntersectionObserver((es) => { onScreen = es[es.length - 1].isIntersecting; update(); }).observe(el);
    document.addEventListener('visibilitychange', update);
    resize();
    update();
  }
})();
