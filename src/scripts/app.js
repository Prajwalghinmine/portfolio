import { startNetwork } from './hero.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const data = JSON.parse($('#data').textContent);
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

/* Lay out the lower sections one per idle moment, or all at once as soon as the visitor acts,
   so that jumps always land in the right place. */
const later = $$('.later');
const layOutAll = () => later.splice(0).forEach((el) => el.classList.remove('later'));
const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
const layOutNext = () => { const el = later.shift(); if (!el) return; el.classList.remove('later'); setTimeout(() => idle(layOutNext), 150); };
for (const ev of ['pointerdown', 'keydown', 'click', 'popstate']) addEventListener(ev, layOutAll, { capture: true, once: true });
if (location.hash) layOutAll(); else addEventListener('load', () => setTimeout(() => idle(layOutNext), 600), { once: true });

/* Toast */
let toastTimer;
function toast(text) { $('#toast').textContent = text; clearTimeout(toastTimer); toastTimer = setTimeout(() => ($('#toast').textContent = ''), 3600); }

/* Sound: off until asked for, synthesised so there is nothing to download */
let sound = store.get('sound') === 'on', audio;
function blip(freq = 520, to = 880, len = 0.09) {
  if (!sound) return;
  audio ??= new AudioContext(); audio.resume();
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.type = 'triangle'; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
}
function paintSound() { $('#sound').textContent = sound ? 'Sound on' : 'Sound off'; $('#sound').setAttribute('aria-pressed', sound); }
function toggleSound() { sound = !sound; store.set('sound', sound ? 'on' : 'off'); paintSound(); blip(); }
$('#sound').addEventListener('click', toggleSound); paintSound();
document.addEventListener('click', (e) => { if (e.target.closest('[data-sound], .chip, .proof')) blip(); });

/* Missions */
const panels = $$('.mission'), tabs = $$('[data-tab]');
function showMission(id, { scroll = false, animate = true } = {}) {
  if (!panels.some((p) => p.dataset.mission === id)) return;
  $$('video').forEach((v) => v.pause());
  panels.forEach((p) => { const on = p.dataset.mission === id; p.hidden = !on; p.classList.toggle('enter', on && animate); });
  tabs.forEach((t) => {
    const on = t.dataset.tab === id;
    if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    const row = t.parentElement;
    if (on && (animate || scroll) && row.scrollWidth > row.clientWidth) row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2 });
  });
  $('.screen').classList.add('ready');
  if (scroll) $('.levels').scrollIntoView({ block: 'start' });
}

/* Skill tree */
const chips = $$('.chip'), proofs = $$('.proof'), wires = $('#wires'), status = $('#tree-status'), open = $('#tree-open');
let wired = false; // the first drawing waits for the ResizeObserver, after layout is done
let pick = { type: 'skill', id: 'python' };
const label = (el) => (el.querySelector('strong') || el.firstChild).textContent.trim();
const list = (a) => new Intl.ListFormat('en').format(a);
function drawWires(still) {
  wires.classList.toggle('still', still === true);
  if (getComputedStyle(wires).display === 'none') return;
  const low = matchMedia('(max-width: 60rem)').matches, box = wires.getBoundingClientRect(), from = $$('.chip.on'), to = $$('.proof.on');
  wires.replaceChildren(...from.flatMap((c) => to.map((p) => {
    const a = c.getBoundingClientRect(), b = p.getBoundingClientRect();
    const x1 = a.right - box.left, y1 = a.top + a.height / 2 - box.top, x2 = b.left - box.left, y2 = b.top + b.height / 2 - box.top, mid = Math.max(50, (x2 - x1) / 2);
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const cx = a.left + a.width / 2 - box.left, px = Math.min(Math.max(b.left + b.width / 2 - box.left, 0), box.width), cy = a.bottom - box.top, ty = $('.proofs').getBoundingClientRect().top - box.top;
    path.setAttribute('d', low ? `M${cx} ${cy}C${cx} ${cy + (ty - cy) * 0.6} ${px} ${ty - (ty - cy) * 0.5} ${px} ${ty}` : `M${x1} ${y1}C${x1 + mid} ${y1} ${x2 - mid} ${y2} ${x2} ${y2}`); path.setAttribute('pathLength', '1');
    return path;
  })));
}
function paintTree() {
  const { type, id } = pick;
  chips.forEach((c) => { const on = type === 'skill' ? c.dataset.skill === id : c.dataset.proof.split(' ').includes(id); c.classList.toggle('on', on); c.setAttribute('aria-pressed', type === 'skill' && on); });
  const uses = type === 'skill' ? chips.find((c) => c.dataset.skill === id).dataset.proof.split(' ') : [id];
  proofs.forEach((p) => { const on = uses.includes(p.dataset.proofId); p.classList.toggle('on', on); p.setAttribute('aria-pressed', type === 'proof' && on); });
  const onProofs = $$('.proof.on').map(label), onChips = $$('.chip.on').map(label);
  const text = type === 'skill' ? `${onChips[0]} is used in ${list(onProofs)}.` : `${onProofs[0]} uses ${list(onChips)}.`;
  if (status.textContent !== text) status.textContent = text;
  const mission = type === 'proof' && data.missions.some((m) => m[0] === id);
  open.hidden = !mission; if (mission) open.href = `#mission-${id}`;
  if (wired) drawWires();
}
chips.forEach((c) => c.addEventListener('click', () => { pick = { type: 'skill', id: c.dataset.skill }; paintTree(); }));
proofs.forEach((p) => p.addEventListener('click', () => { pick = { type: 'proof', id: p.dataset.proofId }; paintTree(); }));
new ResizeObserver(() => { wired = true; drawWires(); }).observe($('.tree'));

/* On phones the project strip stays in view, so its wires follow the scroll */
let queued = false;
addEventListener('scroll', () => {
  if (queued || !wired || innerWidth > 960) return;
  queued = true; requestAnimationFrame(() => { queued = false; const r = $('.tree').getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) drawWires(true); });
}, { passive: true });

/* Links such as #mission-kairos and #skill-python work from anywhere */
function route(hash, first) {
  const [, kind, id] = hash.match(/^#(mission|skill)-(.+)$/) || [];
  if (kind === 'mission') showMission(id, { scroll: true, animate: !first });
  if (kind === 'skill' && chips.some((c) => c.dataset.skill === id)) { pick = { type: 'skill', id }; paintTree(); $('#skills').scrollIntoView(); if (!first) document.getElementById(`skill-${id}`).focus({ preventScroll: true }); }
  return Boolean(kind);
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#mission-"], a[href^="#skill-"]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); history.pushState(null, '', a.hash);
  if (a.dataset.tab) showMission(a.dataset.tab); else route(a.hash);
});
addEventListener('popstate', () => route(location.hash));
showMission(data.missions[0][0], { animate: false }); paintTree(); route(location.hash, true);

/* Screenshot and video galleries */
$$('.gallery').forEach((g) => g.addEventListener('click', (e) => {
  const b = e.target.closest('[data-shot]'); if (!b) return;
  $$('.shot', g).forEach((s, i) => { const on = i === Number(b.dataset.shot); s.classList.toggle('on', on); const v = $('video', s); if (v) { if (on) v.play().catch(() => {}); else v.pause(); } });
  $$('[data-shot]', g).forEach((t) => t.setAttribute('aria-pressed', t === b));
}));

/* A demo shows one clear play button; the browser's own controls appear once it runs */
$$('.player').forEach((d) => {
  const v = $('video', d), b = $('.playbig', d);
  v.controls = false; b.hidden = false;
  b.addEventListener('click', () => { v.play().catch(() => {}); v.focus(); });
  v.addEventListener('play', () => { b.hidden = true; v.controls = true; });
  v.addEventListener('ended', () => { v.controls = false; v.load(); b.hidden = false; });
});

/* Cards light up under the pointer */
addEventListener('pointermove', (e) => {
  const c = e.pointerType === 'mouse' && e.target.closest?.('.card, .mission'); if (!c) return;
  const b = c.getBoundingClientRect(); c.style.setProperty('--mx', `${e.clientX - b.left}px`); c.style.setProperty('--my', `${e.clientY - b.top}px`);
}, { passive: true });

/* Mark the section being read */
const navLinks = $$('.bar nav a, .dock a');
const watch = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) navLinks.forEach((a) => (a.hash === `#${e.target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section').forEach((s) => watch.observe(s));

/* Screenshots open larger in place */
const zoom = $('#zoom');
$$('[data-zoom]').forEach((a) => a.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); const im = $('img', zoom); im.src = a.href; im.alt = a.dataset.alt; zoom.showModal(); }));
$$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));

/* Copy email */
async function copyEmail() { try { await navigator.clipboard.writeText(data.person.email); toast('Email address copied'); } catch { toast(data.person.email); } }
$('#copy').addEventListener('click', copyEmail);

/* Jump to anything */
const palette = $('#palette'), q = $('#q'), results = $('#results');
const go = (url) => () => { location.href = url; };
const hash = (h) => () => { history.pushState(null, '', h); if (!route(h)) $(h).scrollIntoView(); };
const items = [
  ...data.missions.map(([id, name, short]) => ({ name, kind: short, run: hash(`#mission-${id}`) })),
  ...[['Missions', '#missions'], ['Skill tree', '#skills'], ['Timeline', '#timeline'], ['Contact', '#contact']].map(([name, h]) => ({ name, kind: 'Section', run: hash(h) })),
  { name: 'Download resume', kind: 'PDF', run: () => { const a = document.createElement('a'); a.href = data.person.resume; a.download = ''; a.click(); } },
  { name: 'Recruiter view', kind: 'One-page summary', run: go('/recruiter/') },
  { name: 'Copy email', kind: 'Action', run: copyEmail },
  { name: 'Turn sound on or off', kind: 'Action', run: toggleSound },
  { name: 'GitHub', kind: 'Link', run: go(data.person.github) }, { name: 'LinkedIn', kind: 'Link', run: go(data.person.linkedin) },
  ...data.skills.map(([id, name]) => ({ name, kind: 'Skill', run: hash(`#skill-${id}`) })),
];
let shown = [], at = 0;
function mark(i) { at = i; [...results.children].forEach((li, n) => li.setAttribute('aria-selected', n === i)); const li = results.children[i]; if (li && shown.length) { q.setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest' }); } else q.removeAttribute('aria-activedescendant'); }
function search() {
  const s = q.value.trim().toLowerCase();
  shown = items.filter((i) => `${i.name} ${i.kind}`.toLowerCase().includes(s)).sort((a, b) => b.name.toLowerCase().startsWith(s) - a.name.toLowerCase().startsWith(s));
  results.replaceChildren(...shown.map((i, n) => { const li = document.createElement('li'), k = document.createElement('span'); li.id = `r${n}`; li.role = 'option'; li.append(i.name, k); k.textContent = i.kind; li.addEventListener('click', () => run(n)); li.addEventListener('pointermove', () => at !== n && mark(n)); return li; }));
  if (!shown.length) { const li = document.createElement('li'); li.role = 'option'; li.setAttribute('aria-disabled', 'true'); li.textContent = 'Nothing matches. Try a project or skill name.'; results.append(li); }
  mark(0);
}
function run(n) { const item = shown[n]; if (!item) return; palette.close(); item.run(); }
function openPalette() { if (palette.open) return; $$('dialog[open]').forEach((d) => d.close()); q.value = ''; palette.showModal(); search(); q.focus(); blip(420, 700); }
$('#open-palette').addEventListener('click', openPalette);
q.addEventListener('input', search);
q.addEventListener('keydown', (e) => {
  const n = shown.length;
  if (e.key === 'ArrowDown' && n) { e.preventDefault(); mark((at + 1) % n); } else if (e.key === 'ArrowUp' && n) { e.preventDefault(); mark((at - 1 + n) % n); } else if (e.key === 'Enter') { e.preventDefault(); run(at); }
});

/* Easter egg: a Draco lizard glides past when you type its name, or tap the logo five times */
let typed = '', taps = 0, tapTimer;
function glide() {
  if ($('.lizard')) return;
  toast('Draco volans, the gliding lizard behind the thesis optimizer');
  blip(900, 240, 0.7);
  if (calm.matches) return;
  const w = document.createElement('div'); w.className = 'lizard'; w.setAttribute('aria-hidden', 'true');
  w.innerHTML = '<svg viewBox="0 0 150 90"><path d="M52 40C44 14 66 4 92 10c10 8 10 20 4 31zM52 47c-8 26 14 36 40 30 10-8 10-20 4-31z" fill="#ff4fb3" opacity=".85"/><path d="M58 40 72 9M70 40l14-32M82 41l12-28M58 47l14 31M70 47l14 32M82 46l12 28" stroke="#070c26" stroke-width="2"/><path d="M4 45c18-7 30-3 46-6 20-4 42-4 58-1 10-6 26-4 34 6-8 10-24 12-34 6-16 3-38 3-58-1-16-3-28 1-46-4z" fill="#23e5ff"/><circle cx="129" cy="41" r="2.6" fill="#070c26"/></svg>';
  document.body.append(w);
  const W = innerWidth, H = innerHeight;
  w.animate([{ transform: `translate(-160px, ${H * 0.12}px) rotate(18deg)` }, { transform: `translate(${W * 0.45}px, ${H * 0.5}px) rotate(12deg)`, offset: 0.5 }, { transform: `translate(${W + 20}px, ${H * 0.62}px) rotate(-8deg)` }], { duration: 3200, easing: 'cubic-bezier(.4,.1,.6,1)' }).onfinish = () => w.remove();
}
$('.mark').addEventListener('click', () => { clearTimeout(tapTimer); tapTimer = setTimeout(() => (taps = 0), 1500); if (++taps === 5) { taps = 0; glide(); } });
addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); return; }
  if (e.target.matches('input') || e.key.length !== 1) return;
  typed = (typed + e.key.toLowerCase()).slice(-5); if (typed === 'draco') glide();
});

setTimeout(() => startNetwork(calm));
