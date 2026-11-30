/* Sawab opening scene v2.
   Act 1: wrong answers (red ✕) scatter around the true curve, converge onto it, a check mark lands.
   Act 2: the converged points take flight and assemble the SAWAB wordmark; the outline draws, the mark fills,
          the check strikes in mint, the star ignites, a light sweeps across.
   Motto: أخطئ · افهم · أصِب  /  Miss it · Learn why · Get it right.
   Once per browser session on the home page (?intro=1 replays). Tap, click, Esc, Enter or Skip ends it. */
(() => {
  const KEY = 'sawab_intro_seen', qs = location.search;
  if (/[?&]need=/.test(qs)) return;
  try { if (!/[?&]intro=1/.test(qs) && sessionStorage.getItem(KEY)) return; sessionStorage.setItem(KEY, '1') } catch (e) {}
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LOGO = __LOGO__;
  const css = document.createElement('style');
  css.textContent = `
#sw-intro{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(120% 90% at 50% 40%,#10193a 0%,#070b18 55%,#03050b 100%);color:#eaf1f6;overflow:hidden;transition:opacity .9s ease;font-family:Inter,system-ui,'Segoe UI',Tahoma,sans-serif;direction:ltr}
#sw-intro.out{opacity:0;pointer-events:none}
#sw-intro canvas{position:absolute;inset:0;width:100%;height:100%}
#sw-intro .sw-cap{position:absolute;left:0;right:0;bottom:14vh;text-align:center;padding:0 20px;pointer-events:none}
#sw-intro .sw-cap>div{position:absolute;left:0;right:0;opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s ease}
#sw-intro .sw-cap>div.on{opacity:1;transform:none}
#sw-intro .ar{display:block;font:600 clamp(1.7rem,5.2vw,3rem)/1.3 'Noto Kufi Arabic','Noto Naskh Arabic',Tahoma,sans-serif;color:#f5e6b8;direction:rtl}
#sw-intro .en{display:block;font:italic 400 clamp(1rem,2.6vw,1.45rem)/1.4 Newsreader,Georgia,serif;color:#9fb0ba;margin-top:6px;letter-spacing:.02em}
#sw-intro .sw-fin{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(10px,2.4vh,22px);pointer-events:none;text-align:center;padding:0 16px;}
#sw-intro .sw-stage{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2.4vh,22px);will-change:transform}
#sw-intro .sw-logo{width:min(88vw,720px);height:auto;opacity:0;overflow:visible}
#sw-intro .sw-tag{font:500 clamp(.72rem,1.9vw,.95rem) Inter,system-ui,sans-serif;letter-spacing:.46em;text-indent:.46em;text-transform:uppercase;color:#8aa0b4;opacity:0;transform:translateY(8px);transition:opacity 1.2s ease,transform 1.2s ease}
#sw-intro .sw-tag.on{opacity:1;transform:none}
#sw-intro .sw-rule{width:min(46vw,300px);height:1px;background:linear-gradient(90deg,transparent,rgba(245,230,184,.8),transparent);transform:scaleX(0);transition:transform 1.4s cubic-bezier(.2,.8,.2,1)}
#sw-intro .sw-rule.on{transform:scaleX(1)}
#sw-intro .sw-tri{display:flex;gap:clamp(8px,3vw,22px);justify-content:center}
#sw-intro .sw-tri span{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;opacity:0;transform:translateY(12px);transition:opacity .9s ease,transform .9s ease}
#sw-intro .sw-tri.on span{opacity:1;transform:none}
#sw-intro .sw-tri.on span:nth-child(1){transition-delay:0s}#sw-intro .sw-tri.on span:nth-child(3){transition-delay:.35s}#sw-intro .sw-tri.on span:nth-child(5){transition-delay:.7s}
#sw-intro .sw-tri b{font:600 clamp(1.25rem,3.6vw,1.9rem) 'Noto Kufi Arabic','Noto Naskh Arabic',Tahoma,sans-serif;color:#f5e6b8}
#sw-intro .sw-tri i{font:italic 400 clamp(.85rem,2vw,1.05rem) Newsreader,Georgia,serif;color:#9fb0ba}
#sw-intro .sw-tri em{color:#3b4a6b;font-style:normal;align-self:center;opacity:0;transition:opacity 1s ease .4s}
#sw-intro .sw-tri.on em{opacity:1}
#sw-intro button{position:absolute;right:18px;bottom:18px;background:rgba(255,255,255,.08);color:#cfd8de;border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:9px 18px;font:500 .85rem system-ui,Tahoma,sans-serif;cursor:pointer;}
#sw-intro button:hover{background:rgba(255,255,255,.16)}`;
  document.head.appendChild(css);
  const root = document.createElement('div'); root.id = 'sw-intro'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Sawab');
  const BEATS = [['أخطئ', 'Miss it'], ['افهم', 'Learn why'], ['أصِب', 'Get it right']];
  const G = LOGO.glyph, C = LOGO.check, ST = LOGO.star;
  root.innerHTML = `<canvas></canvas>
<div class="sw-cap">${BEATS.map(b => `<div><span class="ar" lang="ar">${b[0]}</span><span class="en">${b[1]}</span></div>`).join('')}</div>
<div class="sw-fin"><div class="sw-stage">
<svg class="sw-logo" viewBox="0 0 600 260" role="img" aria-label="Sawab · صواب"><defs>
<linearGradient id="swmint" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#2fd1a5"/><stop offset="1" stop-color="#8af0d6"/></linearGradient>
<linearGradient id="swsh" gradientUnits="userSpaceOnUse" x1="-90" y1="0" x2="-20" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="swglow" filterUnits="userSpaceOnUse" x="60" y="-110" width="90" height="130"><feGaussianBlur stdDeviation="5"/></filter></defs>
<g transform="translate(28.1,179.2) scale(1.9672)">
<path class="g" d="${G}" fill="#fff" fill-opacity="0" stroke="#cfeee6" stroke-width=".7" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
<path class="sh" d="${G}" fill="url(#swsh)" opacity="0"/>
<path class="ckg" d="${C}" fill="none" stroke="#2fd1a5" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" filter="url(#swglow)" opacity="0"/>
<path class="ck" d="${C}" fill="none" stroke="url(#swmint)" stroke-width="14.9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
<circle class="halo" cx="43.4" cy="15.6" r="14.6" fill="#ffd76a" opacity="0"/>
<path class="star" d="${ST}" fill="#ffd76a" opacity="0"/></g></svg>
<div class="sw-rule"></div><div class="sw-tag">Practice · Master · Shine</div>
<div class="sw-tri">${BEATS.map((b, i) => `${i ? '<em>·</em>' : ''}<span><b lang="ar">${b[0]}</b><i>${b[1]}</i></span>`).join('')}</div></div></div>
<button type="button">Skip · تخطَّ</button>`;
  document.body.appendChild(root);
  const html = document.documentElement, prevOv = html.style.overflow; html.style.overflow = 'hidden';
  const cv = root.querySelector('canvas'), cx = cv.getContext('2d'), caps = [...root.querySelectorAll('.sw-cap>div')];
  const $ = s => root.querySelector(s), svg = $('.sw-logo'), stage = $('.sw-stage');
  const eG = $('.g'), eSh = $('.sh'), eCk = $('.ck'), eCg = $('.ckg'), eHalo = $('.halo'), eStar = $('.star'), eTag = $('.sw-tag'), eRule = $('.sw-rule'), eTri = $('.sw-tri'), gSh = svg.querySelector('#swsh');
  let W = 0, H = 0, DPR = 1, done = false, raf = 0, t0 = 0, mx = 0, my = 0, rx = 0, ry = 0, px0 = 99, py0 = 99;
  const size = () => { DPR = Math.min(1.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0) };
  size(); const onRs = () => { size(); RI = null }; addEventListener('resize', onRs);
  const onMove = e => { mx = (e.clientX / W - .5) * 2; my = (e.clientY / H - .5) * 2 };
  addEventListener('pointermove', onMove);
  const end = () => { if (done) return; done = true; cancelAnimationFrame(raf); root.classList.add('out'); html.style.overflow = prevOv; removeEventListener('resize', onRs); removeEventListener('keydown', onKey); removeEventListener('pointermove', onMove); setTimeout(() => { root.remove(); css.remove() }, 1000) };
  const onKey = e => { if (e.key === 'Escape' || e.key === 'Enter') end() };
  addEventListener('keydown', onKey);
  $('button').onclick = e => { e.stopPropagation(); end() };
  root.addEventListener('click', () => { if (performance.now() - t0 > 900) end() });

  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => 1 - Math.pow(1 - clamp(x), 3), eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2 };
  const back = x => { x = clamp(x); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2) };
  const pr = (t, a, b) => clamp((t - a) / (b - a));
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const RED = [255, 107, 107], TEAL = [127, 216, 192], GOLD = [245, 230, 184], WHITE = [226, 247, 240], MINT = [96, 232, 196], SUN = [255, 215, 106];
  const rgb = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const lastA = new WeakMap(); const A = (el, n, v) => { const key = typeof v === 'number' ? v.toFixed(3) : v, m = lastA.get(el) || {}; if (m[n] === key) return; m[n] = key; lastA.set(el, m); el.setAttribute(n, v) };
  let cap = -1; const setCap = i => { if (i === cap) return; cap = i; caps.forEach((c, k) => c.classList.toggle('on', k === i)) };

  /* pre-rendered glow sprites: one drawImage replaces an expensive shadowBlur */
  const sprite = (c, n = 64) => { const o = document.createElement('canvas'); o.width = o.height = n; const g = o.getContext('2d'), r = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); r.addColorStop(0, rgb(c, 1)); r.addColorStop(.18, rgb(c, .85)); r.addColorStop(.45, rgb(c, .28)); r.addColorStop(1, rgb(c, 0)); g.fillStyle = r; g.fillRect(0, 0, n, n); return o };
  const SP = { teal: sprite(TEAL), white: sprite(WHITE), mint: sprite(MINT), sun: sprite(SUN), red: sprite(RED), gold: sprite(GOLD) };
  const AUR = { g: sprite([47, 209, 165], 256), b: sprite([59, 130, 246], 256) };
  const blob = (img, x, y, r, a) => { cx.globalAlpha = a; cx.drawImage(img, x - r, y - r, 2 * r, 2 * r) };
  /* act 1 data */
  const N = 64, P = [];
  const f = u => { const a = 1 / (1 + Math.exp(-9 * (u - .5))), lo = 1 / (1 + Math.exp(4.5)), hi = 1 / (1 + Math.exp(-4.5)); return (a - lo) / (hi - lo) };
  for (let i = 0; i < N; i++) { const u = (i + .5) / N; P.push({ u, ang: rnd() * 6.283, mag: .35 + rnd() * .65, ph: rnd() * 6.283 }) }
  /* ambient */
  const STARS = Array.from({ length: 110 }, () => ({ x: rnd(), y: rnd(), r: .4 + rnd() * 1.1, ph: rnd() * 6.283, sp: .6 + rnd() * 1.6 }));
  const MOTES = Array.from({ length: 46 }, () => ({ x: rnd(), y: rnd(), r: .6 + rnd() * 1.6, v: .01 + rnd() * .03, ph: rnd() * 6.283 }));
  const geom = () => { const S = Math.min(W, H), m = Math.max(28, W * .09); return { S, x0: m, x1: W - m, y1: H * .62, y0: H * .2 } };
  const T_FLY = 6.0;
  let parts = null;
  let RI = null; const rectInfo = () => RI || (RI = (() => { const r = svg.getBoundingClientRect(), k = r.width / 600; return { r, k, map: (x, y) => [r.left + (28.1 + 1.9672 * x) * k, r.top + (179.2 + 1.9672 * y) * k] } })());
  function spawn() {
    const g = geom(), ri = rectInfo(), pg = [], pc = [], ps = [];
    const samp = (el, n, out, kind) => { const L = el.getTotalLength(); for (let i = 0; i < n; i++) { const p = el.getPointAtLength(L * (i + .5) / n); out.push({ x: p.x, y: p.y, kind }) } };
    const gs = svg.querySelector('.g'), cs = svg.querySelector('.ck'), ss = svg.querySelector('.star');
    samp(gs, 200, pg, 0); samp(cs, 56, pc, 1); samp(ss, 28, ps, 2);
    const T = [...pg, ...pc, ...ps].map(q => { const [X, Y] = ri.map(q.x, q.y); return { ...q, X, Y } });
    const src = []; for (let i = 0; i < T.length; i++) { const u = i < N ? P[i].u : rnd(); src.push({ u, X: g.x0 + (g.x1 - g.x0) * u, Y: g.y1 - f(u) * (g.y1 - g.y0) }) }
    src.sort((a, b) => a.X - b.X); T.sort((a, b) => a.X - b.X);
    parts = T.map((q, i) => ({ q, s: src[i], d: (i / T.length) * .75 + rnd() * .25, dur: 1.25 + rnd() * .5, off: (rnd() - .5) * g.S * .7, lift: g.S * (.05 + rnd() * .22), tw: rnd() * 6.283 }));
  }
  const rings = [], sparks = [];
  let ringed = 0, starred = 0;

  function render(t) {
    cx.clearRect(0, 0, W, H);
    const gm = geom(), S = gm.S, { x0, x1, y0, y1 } = gm;
    /* backdrop: stars and drifting aurora */
    const bgA = ease(t / 1.4);
    cx.save(); cx.globalCompositeOperation = 'screen';
    const au = (px, py, r, c, a) => blob(c === 0 ? AUR.g : AUR.b, px, py, r, Math.min(1, a * 1.25));
    const boost = .5 + .5 * ease((t - 8.4) / 1.2);
    au(W * (.25 + .08 * Math.sin(t * .23)), H * (.35 + .06 * Math.cos(t * .19)), S * .9, 0, .07 * bgA * boost);
    au(W * (.78 + .07 * Math.cos(t * .21)), H * (.55 + .06 * Math.sin(t * .17)), S * .95, 1, .09 * bgA * boost);
    for (const s of STARS) { const a = (.25 + .6 * (.5 + .5 * Math.sin(t * s.sp + s.ph))) * bgA; cx.globalAlpha = a * .8; cx.fillStyle = '#d2e1ff'; cx.fillRect(s.x * W - s.r, s.y * H - s.r, s.r * 2, s.r * 2) }
    cx.restore();

    /* act 1: plot */
    const plotA = 1 - ease((t - 6.1) / 1.2);
    if (plotA > .002) {
      cx.save(); cx.globalAlpha = plotA;
      const gA = ease(t / 1.1), step = Math.max(34, S / 14);
      cx.strokeStyle = `rgba(140,170,220,${.1 * gA})`; cx.lineWidth = 1; cx.beginPath();
      for (let x = x0; x <= x1 + 1; x += step) { cx.moveTo(x, y0 - 20); cx.lineTo(x, y1 + 20) }
      for (let y = y1 + 20; y >= y0 - 20; y -= step) { cx.moveTo(x0, y); cx.lineTo(x1, y) }
      cx.stroke();
      cx.strokeStyle = `rgba(200,215,240,${.5 * gA})`; cx.lineWidth = 1.5; cx.beginPath();
      cx.moveTo(x0, y1 + 20); cx.lineTo(x0 + (x1 - x0) * ease(t / 1.2), y1 + 20); cx.moveTo(x0, y1 + 20); cx.lineTo(x0, y1 + 20 - (y1 - y0 + 40) * ease(t / 1.2)); cx.stroke();
      const cd = ease((t - 4.2) / 1.3), px = u => x0 + (x1 - x0) * u, py = u => y1 - f(u) * (y1 - y0);
      if (cd > 0) { cx.save(); cx.lineCap = 'round'; cx.beginPath(); for (let k = 0; k <= 120 * cd; k++) { const u = k / 120; k ? cx.lineTo(px(u), py(u)) : cx.moveTo(px(u), py(u)) } cx.lineWidth = 11; cx.strokeStyle = rgb(TEAL, .16); cx.stroke(); cx.lineWidth = 3; cx.strokeStyle = rgb(TEAL, .95); cx.stroke(); cx.restore() }
      const R = S * .035, dotFade = 1 - ease((t - T_FLY) / .25);
      for (const p of P) {
        const app = ease((t - .5 - p.u * 1.7) / .5); if (app <= 0) continue;
        const k = eio((t - 2.7 - (1 - p.u) * .9) / 1.1), jit = (1 - k) * (1 + .08 * Math.sin(t * 2.2 + p.ph));
        const X = px(p.u) + Math.cos(p.ang) * R * 2.6 * p.mag * jit, Y = py(p.u) + Math.sin(p.ang) * R * 4.2 * p.mag * jit, col = mix(RED, TEAL, k), r = S * .0075 * (.8 + .6 * k);
        cx.globalAlpha = plotA * app * dotFade;
        if (k < .98) { const s = r * 1.5 * (1 - k); cx.strokeStyle = rgb(col, 1 - k); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(X - s, Y - s); cx.lineTo(X + s, Y + s); cx.moveTo(X + s, Y - s); cx.lineTo(X - s, Y + s); cx.stroke() }
        if (k > .3) { cx.globalAlpha = plotA * app * dotFade * k * .6; cx.drawImage(SP.teal, X - r * 3.2, Y - r * 3.2, r * 6.4, r * 6.4); cx.globalAlpha = plotA * app * dotFade } cx.fillStyle = rgb(col, .25 + .75 * k); cx.beginPath(); cx.arc(X, Y, r, 0, 6.283); cx.fill();
      }
      cx.globalAlpha = plotA;
      const ck = ease((t - 5.3) / .6);
      if (ck > 0) {
        const ex = x1, ey = y0, c = S * .05; cx.save(); cx.lineWidth = Math.max(4, S * .012); cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.strokeStyle = rgb(GOLD, 1);
        const pts = [[-.55, .05], [-.15, .5], [.6, -.55]].map(q => [ex - c * 1.1 + q[0] * c, ey - c * 1.0 + q[1] * c]), seg = [Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]), Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1])], tot = seg[0] + seg[1];
        cx.beginPath(); cx.moveTo(pts[0][0], pts[0][1]); const L = ck * tot;
        if (L <= seg[0]) { const q = L / seg[0]; cx.lineTo(pts[0][0] + (pts[1][0] - pts[0][0]) * q, pts[0][1] + (pts[1][1] - pts[0][1]) * q) } else { cx.lineTo(pts[1][0], pts[1][1]); const q = (L - seg[0]) / seg[1]; cx.lineTo(pts[1][0] + (pts[2][0] - pts[1][0]) * q, pts[1][1] + (pts[2][1] - pts[1][1]) * q) }
        cx.lineWidth *= 2.6; cx.strokeStyle = rgb(GOLD, .16); cx.stroke(); cx.restore();
        const rp = (t - 5.6) / 1.4; if (rp > 0 && rp < 1) { cx.strokeStyle = rgb(GOLD, .6 * (1 - rp)); cx.lineWidth = 2; cx.beginPath(); cx.arc(ex - c * .5, ey - c * 1.0, c * (1 + rp * 4), 0, 6.283); cx.stroke() }
      }
      cx.restore();
    }

    /* act 2: points take flight and assemble the wordmark */
    if (t >= T_FLY && !parts) spawn();
    if (parts && t < 9.8) {
      const ri = rectInfo(), fade = 1 - ease((t - 8.6) / 1.1);
      cx.save(); cx.globalCompositeOperation = 'lighter';
      for (const p of parts) {
        const k = eio((t - T_FLY - p.d) / p.dur); if (k <= 0 && fade <= 0) continue;
        const [TX, TY] = ri.map(p.q.x, p.q.y), tx = p.q.X + (TX - p.q.X), ty = TY;
        const mxp = (p.s.X + tx) / 2 + p.off, myp = (p.s.Y + ty) / 2 - p.lift;
        const bz = (a, c, b, s) => (1 - s) * (1 - s) * a + 2 * (1 - s) * s * c + s * s * b;
        const X = bz(p.s.X, mxp, tx, k), Y = bz(p.s.Y, myp, ty, k), k2 = Math.max(0, k - .06), X2 = bz(p.s.X, mxp, tx, k2), Y2 = bz(p.s.Y, myp, ty, k2);
        const tgt = p.q.kind === 0 ? WHITE : p.q.kind === 1 ? MINT : SUN, col = mix(TEAL, tgt, ease(k * 1.2)), spr = k < .5 ? SP.teal : p.q.kind === 0 ? SP.white : p.q.kind === 1 ? SP.mint : SP.sun;
        const tw = .75 + .25 * Math.sin(t * 5 + p.tw), a = (k <= 0 ? plotA : 1) * fade * (k >= 1 ? tw : 1);
        if (k <= 0 && plotA <= .02) continue;
        if (k > 0 && k < 1) { cx.globalAlpha = 1; cx.strokeStyle = rgb(col, .45 * a); cx.lineWidth = S * .0035; cx.beginPath(); cx.moveTo(X2, Y2); cx.lineTo(X, Y); cx.stroke() }
        const r = S * (.0042 + .0016 * (k >= 1 ? tw : 1));
        cx.globalAlpha = Math.min(1, a); cx.drawImage(spr, X - r * 3.4, Y - r * 3.4, r * 6.8, r * 6.8);
      }
      cx.restore();
    }
    /* shockwaves and sparks when the mark lands */
    if (!ringed && t > 8.95) { ringed = 1; const ri = rectInfo(); rings.push({ t: t, c: MINT, cx: ri.r.left + ri.r.width * .5, cy: ri.r.top + ri.r.height * .5 }); }
    if (ringed === 1 && t > 9.25) { ringed = 2; const ri = rectInfo(); rings.push({ t: t, c: GOLD, cx: ri.r.left + ri.r.width * .5, cy: ri.r.top + ri.r.height * .5 }) }
    for (const r of rings) { const p = (t - r.t) / 1.8; if (p < 0 || p > 1) continue; cx.strokeStyle = rgb(r.c, .55 * (1 - p) * (1 - p)); cx.lineWidth = 1.5 + 3 * (1 - p); cx.beginPath(); cx.ellipse(r.cx, r.cy, S * (.12 + p * .85), S * (.12 + p * .85) * .6, 0, 0, 6.283); cx.stroke() }
    if (!starred && t > 9.4) { starred = 1; const ri = rectInfo(), [X, Y] = ri.map(43.4, 15.6); for (let i = 0; i < 22; i++) sparks.push({ t: t, X, Y, a: rnd() * 6.283, v: S * (.05 + rnd() * .16), life: .9 + rnd() * .9, r: S * (.003 + rnd() * .004) }) }
    cx.save(); cx.globalCompositeOperation = 'lighter';
    for (const s of sparks) { const p = (t - s.t) / s.life; if (p < 0 || p > 1) continue; const d = s.v * ease(p); const rr = s.r * (1 - p * .6) * 3.4; cx.globalAlpha = 1 - p; cx.drawImage(SP.sun, s.X + Math.cos(s.a) * d - rr, s.Y + Math.sin(s.a) * d - 14 * p - rr, rr * 2, rr * 2) }
    const mA = ease((t - 9.6) / 1.5);
    if (mA > 0) for (const m of MOTES) { const y = ((m.y - (t - 9) * m.v) % 1 + 1) % 1, a = mA * (.25 + .5 * (.5 + .5 * Math.sin(t * 1.4 + m.ph))); const rr = m.r * 3.2; cx.globalAlpha = Math.min(1, a * .9); cx.drawImage(SP.gold, m.x * W + Math.sin(t * .5 + m.ph) * 8 - rr, y * H - rr, rr * 2, rr * 2) }
    cx.restore();

    { const ga = ease(pr(t, 8.9, 10.5)); if (ga > 0) { const ri = rectInfo(), r = ri.r; cx.save(); cx.globalCompositeOperation = 'lighter'; blob(SP.teal, r.left + r.width * .5, r.top + r.height * .5, r.width * .62, .16 * ga * (.85 + .15 * Math.sin(t * 1.3))); cx.restore() } }
    /* the logo itself */
    { const o = ease(pr(t, 7.2, 7.9)).toFixed(3); if (svg.dataset.o !== o) { svg.dataset.o = o; svg.style.opacity = o } }
    A(eG, 'stroke-dashoffset', 1 - eio(pr(t, 7.3, 9.0)));
    A(eG, 'fill-opacity', ease(pr(t, 8.4, 9.5)));
    A(eG, 'stroke-opacity', 1 - ease(pr(t, 9, 9.8)));
    A(eCk, 'stroke-dashoffset', 1 - eio(pr(t, 8.5, 9.25)));
    A(eCg, 'opacity', .6 * ease(pr(t, 9.1, 9.6)));
    const sp = pr(t, 9.3, 10.1), ss = back(sp);
    A(eStar, 'opacity', ease(pr(t, 9.3, 9.5))); A(eStar, 'transform', `translate(43.4 15.6) rotate(${(1 - ease(sp)) * -200}) scale(${Math.max(0, ss)}) translate(-43.4 -15.6)`);
    A(eHalo, 'opacity', .2 * ease(pr(t, 9.5, 10.2)));
    const sh = pr(t, 9.9, 11.4); A(eSh, 'opacity', sh > 0 && sh < 1 ? 1 : 0); if (sh > 0 && sh < 1) { const sx = -90 + sh * 330; gSh.setAttribute('x1', sx); gSh.setAttribute('x2', sx + 70) }
    if (t > 10.0) { eRule.classList.add('on'); eTag.classList.add('on') }
    if (t > 10.7) eTri.classList.add('on');
    /* gentle parallax */
    rx += (my * -5 - rx) * .06; ry += (mx * 8 - ry) * .06; if (Math.abs(rx - px0) > .04 || Math.abs(ry - py0) > .04) { px0 = rx; py0 = ry; stage.style.transform = `translate3d(${ry.toFixed(1)}px,${rx.toFixed(1)}px,0)` }
    setCap(t < .7 ? -1 : t < 2.6 ? 0 : t < 5.0 ? 1 : t < 6.3 ? 2 : -1);
  }

  const FT = (qs.match(/[?&]introT=([\d.]+)/) || [])[1];
  if (FT) { t0 = performance.now(); const tt = +FT; for (let q = 0; q <= tt; q += .1) render(q); render(tt); return }
  if (reduce) { render(99); t0 = performance.now(); setTimeout(end, 3400); return }
  function frame(now) {
    if (!t0) t0 = now; const t = (now - t0) / 1000;
    render(t);
    if (t > 15.5) return end();
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
})();
