/* The hero network. Named nodes are real links in the page; the canvas draws the wiring,
   the travelling signals and a quiet field of background neurons. */
export function startNetwork(calm) {
  const canvas = document.getElementById('net'), hero = canvas.parentElement, listEl = document.getElementById('nodes');
  const ctx = canvas.getContext('2d');
  const small = matchMedia('(max-width: 60rem)');
  const els = [...listEl.querySelectorAll('.node')];
  const nodes = els.map((el, i) => ({ el, id: el.dataset.id, project: el.classList.contains('project'), core: el.classList.contains('me'), seed: i * 1.7, dx: 0, dy: 0 }));
  const byId = Object.fromEntries(nodes.filter((n) => n.project).map((n) => [n.id, n]));
  const edges = nodes.filter((n) => !n.project).flatMap((n) => n.el.dataset.links.split(' ').filter((p) => byId[p]).map((p) => ({ a: n, b: byId[p], bend: ((n.seed * 13) % 1 - 0.5) * 0.35 })));
  let ready = false, paused = false, W = 0, H = 0, dust = [], live = [], pulses = [], hot = null, visible = true, frame = 0, last = 0, spawn = 0;
  const mouse = { x: -999, y: -999 };

  function measure() {
    const r = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, small.matches ? 1.5 : 2);
    for (const n of nodes) {
      const li = n.el.parentElement; n.on = li.offsetParent !== null; if (!n.on) continue;
      const b = li.getBoundingClientRect(); n.hx = b.left - r.left; n.hy = b.top - r.top; n.x = n.hx + n.dx; n.y = n.hy + n.dy;
    }
    // The label hangs under the dot, so the dot sits a fixed distance from the box's middle.
    for (const n of nodes) if (n.on) { const h = n.el.offsetHeight; n.up = n.core ? 0 : n.project ? 18 - h / 2 + 25 : 12 - h / 2 + 17; }
    // All reading is done before anything is written, so the browser lays the page out once.
    W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    live = edges.filter((e) => e.a.on && e.b.on);
    const want = small.matches ? 16 : 74;
    dust = Array.from({ length: want }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 9, vy: (Math.random() - 0.5) * 9 }));
    if (!frame) draw(performance.now(), 0);
  }
  const py = (n) => n.y + n.up;
  const curve = (e) => { const ax = e.a.x, ay = py(e.a), bx = e.b.x, by = py(e.b); return [ax, ay, (ax + bx) / 2 - (by - ay) * e.bend, (ay + by) / 2 + (bx - ax) * e.bend, bx, by]; };

  function draw(t, dt) {
    ctx.clearRect(0, 0, W, H);
    // background neurons
    ctx.lineWidth = 1;
    for (const d of dust) { d.x = (d.x + d.vx * dt + W) % W; d.y = (d.y + d.vy * dt + H) % H; }
    for (let i = 0; i < dust.length; i++) {
      const d = dust[i], m = Math.max(0, 1 - Math.hypot(d.x - mouse.x, d.y - mouse.y) / 230);
      ctx.fillStyle = `rgba(150,170,255,${0.2 + m * 0.8})`; ctx.fillRect(d.x - 1, d.y - 1, 2 + m, 2 + m);
      for (let j = i + 1; j < dust.length; j++) {
        const o = dust[j], q = Math.hypot(d.x - o.x, d.y - o.y);
        if (q < 120) { ctx.strokeStyle = `rgba(90,120,255,${(1 - q / 120) * (0.13 + m * 0.6)})`; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(o.x, o.y); ctx.stroke(); }
      }
    }
    // named nodes drift, and lean toward the pointer
    for (const n of nodes) {
      if (!n.on) continue;
      let tx = Math.sin(t / 1900 + n.seed) * 4, ty = Math.cos(t / 2300 + n.seed * 2) * 4;
      const ex = mouse.x - n.hx, ey = mouse.y - n.hy, d = Math.hypot(ex, ey);
      if (d < 210 && d > 1) { const f = (1 - d / 210) * 13; tx += (ex / d) * f; ty += (ey / d) * f; }
      if (n === hot || calm.matches) { tx = n.dx; ty = n.dy; }
      n.dx += (tx - n.dx) * Math.min(1, dt * 6); n.dy += (ty - n.dy) * Math.min(1, dt * 6);
      n.x = n.hx + n.dx; n.y = n.hy + n.dy;
      n.el.style.translate = `${n.dx.toFixed(1)}px ${n.dy.toFixed(1)}px`;
    }
    // wiring: a wide faint stroke under a thin bright one reads as a neon tube
    ctx.globalCompositeOperation = 'lighter';
    for (const e of live) {
      const on = hot && (e.a === hot || e.b === hot), c = curve(e);
      ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.quadraticCurveTo(c[2], c[3], c[4], c[5]);
      const g = ctx.createLinearGradient(c[0], c[1], c[4], c[5]); g.addColorStop(0, '#23e5ff'); g.addColorStop(1, '#ff4fb3'); ctx.strokeStyle = g;
      const dim = hot && !on ? 0.3 : 1;
      ctx.globalAlpha = (on ? 0.32 : 0.1) * dim; ctx.lineWidth = on ? 11 : 7; ctx.stroke();
      ctx.globalAlpha = (on ? 1 : 0.55) * dim; ctx.lineWidth = on ? 2.6 : 1.4; ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // signals
    spawn -= dt;
    if (dt && spawn <= 0 && live.length) {
      const pool = hot ? live.filter((e) => e.a === hot || e.b === hot) : live;
      if (pool.length) pulses.push({ e: pool[(Math.random() * pool.length) | 0], p: 0 });
      spawn = hot ? 0.09 : small.matches ? 0.5 : 0.22;
    }
    pulses = pulses.filter((s) => (s.p += dt * 0.75) < 1 && s.e.a.on && s.e.b.on);
    for (const s of pulses) {
      const c = curve(s.e), p = s.p, q = 1 - p, x = q * q * c[0] + 2 * q * p * c[2] + p * p * c[4], y = q * q * c[1] + 2 * q * p * c[3] + p * p * c[5];
      ctx.fillStyle = 'rgba(35,229,255,.25)'; ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fill();
      ctx.fillStyle = '#eaffff'; ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 7); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  // Phones draw at 30 frames a second, which halves the work and still looks smooth.
  function loop(t) { if (small.matches && t - last < 30) { frame = requestAnimationFrame(loop); return; } const dt = Math.min(0.05, (t - last) / 1000); last = t; draw(t, dt); frame = requestAnimationFrame(loop); }
  function sync() {
    const run = ready && visible && !document.hidden && !calm.matches && !paused;
    if (run && !frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
    if (!run && frame) { cancelAnimationFrame(frame); frame = 0; }
    if (calm.matches) { pulses = []; draw(0, 0); }
  }
  const hint = document.getElementById('hint'), rest = hint.textContent, name = (n) => n.el.dataset.label || n.el.textContent.trim(), list = (a) => new Intl.ListFormat('en').format(a.map(name));
  function describe(n) {
    if (!n) return rest;
    if (n.core) return 'That is me. Open my timeline.';
    return n.project ? `${name(n)} uses ${list(edges.filter((e) => e.b === n && !e.a.core).map((e) => e.a))}.` : `${name(n)} is used in ${list(edges.filter((e) => e.a === n).map((e) => e.b))}.`;
  }
  function heat(n) {
    hint.textContent = describe(n);
    hot = n; listEl.classList.toggle('busy', Boolean(n));
    for (const o of nodes) o.el.classList.toggle('on', Boolean(n) && (o === n || live.some((e) => (e.a === n && e.b === o) || (e.b === n && e.a === o))));
    if (!frame) draw(0, 0);
  }
  nodes.forEach((n) => { for (const ev of ['pointerenter', 'focus']) n.el.addEventListener(ev, () => heat(n)); for (const ev of ['pointerleave', 'blur']) n.el.addEventListener(ev, () => heat(null)); });
  hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  new ResizeObserver(measure).observe(hero); // also fires once on start
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(hero);
  // Let the page settle first: the network is drawn at once and starts moving a moment later.
  const begin = () => setTimeout(() => { ready = true; pulses = live.filter((e) => e.a.core).map((e) => ({ e, p: 0 })); sync(); }, small.matches ? 1200 : 200);
  if (document.readyState === 'complete') begin(); else addEventListener('load', begin, { once: true });
  const stop = document.getElementById('motion'); stop.hidden = calm.matches;
  stop.addEventListener('click', () => { paused = !paused; stop.textContent = paused ? 'Play motion' : 'Pause motion'; stop.setAttribute('aria-pressed', paused); sync(); });
  document.addEventListener('visibilitychange', sync); calm.addEventListener('change', sync);
}
