/* The steps and words every sign-in design shares. Nothing is sent, and nothing here is real app code. */
const S = { step: 'signin', ways: 'now', look: 'dark', open: false, email: '', bad: '' };
const WAYS = [['now', 'As now'], ['invite', 'With an invitation'], ['password', 'With passwords']];
const LOOKS = [['dark', 'Dark'], ['light', 'Light']];
const STEPS = [['signin', 'First step'], ['email', 'Email'], ['sent', 'Link sent']];
const G = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.300h5.900a5 5 0 0 1-2.200 3.300v2.800h3.600c2.100-2 3.300-4.800 3.300-8.200z"/><path fill="#34A853" d="M12 23c3 0 5.500-1 7.300-2.700l-3.600-2.700c-1 .6-2.200 1-3.700 1-2.900 0-5.300-1.900-6.200-4.500H2.200v2.800A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.800 14.100a6.600 6.600 0 0 1 0-4.200V7.100H2.200a11 11 0 0 0 0 9.900z"/><path fill="#EA4335" d="M12 5.400c1.600 0 3 .6 4.200 1.600l3.200-3.100A11 11 0 0 0 2.200 7.100l3.600 2.800C6.700 7.300 9.100 5.400 12 5.400z"/></svg>';
const MAIL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.500 7 8.500 6 8.500-6"/></svg>';
const esc = (x) => x.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const address = () => `<b class="to" style="font-weight:500">${esc(S.email || 'sam@example.com')}</b>`;
const go = (step, words, cls = 'lk') => `<button type="button" class="${cls}" data-set="step:${step}">${words}</button>`;

/* The pieces. A design places them; it never changes their words. */
const google = (on = false) => `<button type="button" class="bt ${on ? 'on' : ''}">${G}Sign in with Google</button>`;
const mailButton = () => go('email', `${MAIL}Email me a sign-in link`, 'bt');
const field = (id, label, type, value = '') => `<div class="fld"><label for="${id}">${label}</label><input id="${id}" data-key="${id}" type="${type}" value="${esc(value)}" autocomplete="off" ${S.bad && id === 'email' ? 'aria-invalid="true" aria-describedby="bad"' : ''}>${S.bad && id === 'email' ? `<p class="bad" id="bad" role="alert">${S.bad}</p>` : ''}</div>`;
const emailForm = () => `<form class="st" data-form="email" novalidate>${field('email', 'Your email', 'email', S.email)}<button class="bt on">Email me a sign-in link</button></form>`;
const passwordForm = () => `<form class="st" data-form="password" novalidate>${field('user', 'Your email', 'email')}${field('pass', 'Password', 'password')}<button class="bt on">Sign in</button>${S.ways === 'password' ? '<div class="lks"><button type="button" class="lk">Make an account</button><button type="button" class="lk q">Forgot your password?</button></div>' : ''}</form>`;
const or = () => '<p class="or">or</p>';
const invitation = () => (S.ways !== 'invite' ? '' : S.open ? passwordForm() : '<button type="button" class="lk q" data-set="open:true">Have an invitation? Sign in here</button>');
/* The way back names a password only while there is one. */
const back = () => go('signin', S.ways === 'now' ? 'Back to sign in' : 'Sign in with a password instead', 'lk q');
const legal = () => '<p class="legal">By continuing, you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.</p>';
const sentWords = () => `<p class="mu">We sent a sign-in link to ${address()}. Open it in this browser.</p><p class="mu">It works once. Can’t find it? Look in your spam folder.</p>`;
const sentLinks = () => `<div class="lks">${go('email', 'Use a different email')}${go('signin', 'Back to sign in', 'lk q')}</div>`;

/* One whole step in a column, for the designs that only change the box around it. */
const step = (title = 'Sign in') => ({
  signin: () => `<div class="st"><h2>${title}</h2>${S.ways === 'password' ? passwordForm() + or() : ''}${google(S.ways !== 'password')}${mailButton()}${invitation()}</div>`,
  email: () => `<div class="st"><h2>Sign in with email</h2><p class="mu">No password. We email you a link that works once.</p>${emailForm()}${or()}${google()}${back()}</div>`,
  sent: () => `<div class="st"><h2>Check your email</h2>${sentWords()}${sentLinks()}</div>`,
})[S.step]();
const welcome = () => '<h1>Welcome to Acme</h1>';
const centred = (box) => `<section class="mid">${welcome()}${box}${S.step === 'sent' ? '' : legal()}</section>`;

/* Designs 11 to 20: the title and the terms sit inside the box, and the dots stay behind it. */
const crosses = '<i class="x" aria-hidden="true"></i>'.repeat(4);
const foot = () => (S.step === 'sent' ? '' : `<div class="foot">${legal()}</div>`);
const card = (extra = '') => `<div class="card">${extra}<div class="in">${step('Welcome to Acme')}</div>${foot()}</div>`;
const stage = (inside, cls = '') => `<section class="stage ${cls}">${inside}</section>`;
/* Dots on a canvas behind the box. `size(x, y, w, h, time, mouse)` gives a dot's size, from 0 to 1.
   With `moves`: they move for the first seconds and while the mouse does, then rest, and nothing is drawn. */
const LEVELS = 14, FRAME_MS = 32, FIRST_MS = 3800, AFTER_MOUSE_MS = 1200;
function dotField(gap, size, moves = false) {
  const still = !moves || matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mouse = { x: 0, y: 0, glow: 0, here: false };
  let time = 0, speed = still ? 0 : 1, awakeUntil = FIRST_MS, last = 0, running = false;
  window.dotStats = { frames: 0, ms: 0, worst: 0 };
  const canvas = () => document.querySelector('canvas');
  const paint = () => {
    const c = canvas();
    if (!c) return;
    const g = c.getContext('2d'), d = Math.min(2, devicePixelRatio), w = c.clientWidth, h = c.clientHeight, began = performance.now();
    if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, w, h);
    const paths = Array.from({ length: LEVELS + 1 }, () => new Path2D());
    for (let y = (h / 2) % gap; y < h; y += gap) for (let x = (w / 2) % gap; x < w; x += gap) {
      const s = Math.min(1, size(x, y, w, h, time, mouse));
      if (s < 0.04) continue;
      const r = 0.5 + s * gap * 0.24, p = paths[Math.round(s * LEVELS)];
      p.moveTo(x + r, y); p.arc(x, y, r, 0, 7);
    }
    paths.forEach((p, i) => { const v = Math.round(40 + (i / LEVELS) * 130); g.fillStyle = `rgb(${v},${v},${v})`; g.fill(p); });
    const took = performance.now() - began;
    window.dotStats.frames += 1; window.dotStats.ms += took; window.dotStats.worst = Math.max(window.dotStats.worst, took);
  };
  const frame = (now) => {
    if (now - last < FRAME_MS) { requestAnimationFrame(frame); return; }
    const dt = Math.min(100, now - last); last = now;
    const awake = now < awakeUntil;
    speed += ((awake ? 1 : 0) - speed) * Math.min(1, dt / 220);
    mouse.glow += ((mouse.here ? 1 : 0) - mouse.glow) * Math.min(1, dt / 160);
    time += (dt / 1000) * speed;
    paint();
    running = awake || speed > 0.01 || Math.abs(mouse.glow - (mouse.here ? 1 : 0)) > 0.01;
    if (running) requestAnimationFrame(frame);
  };
  const wake = () => { if (!running) { running = true; last = performance.now() - FRAME_MS; requestAnimationFrame(frame); } };
  window.onDraw = () => { paint(); if (!still && performance.now() < awakeUntil) wake(); };
  addEventListener('resize', paint);
  if (still) return;
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = canvas().getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    mouse.here = mouse.y > 0 && mouse.y < r.height;
    awakeUntil = performance.now() + AFTER_MOUSE_MS;
    wake();
  });
  document.documentElement.addEventListener('pointerleave', () => { mouse.here = false; wake(); });
}

const pick = (key, list) => `<div class="seg" role="group">${list.map(([v, l]) => `<button data-key="${key}-${v}" data-set="${key}:${v}" aria-pressed="${S[key] === v}">${l}</button>`).join('')}</div>`;
function draw() {
  document.documentElement.dataset.look = S.look;
  const key = document.activeElement?.dataset?.key;
  document.body.innerHTML = `<div class="sample"><b>${document.title}</b>${window.noSteps ? '' : pick('step', STEPS) + pick('ways', WAYS)}${pick('look', LOOKS)}<a href="README.md">All designs</a></div>
<div class="fr"><div class="col"><header><b>▷ Acme</b><span class="hide">Examples</span><span class="hide">How it works</span><span class="hide">Pricing</span><span class="hide">Developers</span><span class="sp"></span><span class="wh">Sign in</span></header><main>${window.design()}</main><footer><b>▷ Acme</b><span>Pricing</span><span>Privacy</span><span>Terms</span></footer></div></div>`;
  if (key) document.querySelector(`[data-key="${key}"]`)?.focus();
  window.onDraw?.();
}
addEventListener('click', (e) => {
  const b = e.target.closest('[data-set]');
  if (e.target.closest('a[href="#"]')) e.preventDefault();
  if (!b) return;
  const [k, v] = b.dataset.set.split(':');
  S[k] = v === 'true' ? true : v;
  S.bad = '';
  if (k === 'ways') S.open = false;
  draw();
});
addEventListener('input', (e) => { if (e.target.id === 'email') S.email = e.target.value; });
addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.dataset.form !== 'email') return;
  S.bad = /^\S+@\S+\.\S+$/.test(S.email.trim()) ? '' : 'Type your email address, like sam@example.com.';
  if (!S.bad) S.step = 'sent';
  draw();
});
/* `11-halo.html#email,invite,light` opens on that step, in that look. */
addEventListener('DOMContentLoaded', () => {
  const [step, ways, look] = location.hash.slice(1).split(',');
  if (step) S.step = step;
  if (ways) S.ways = ways;
  if (look) S.look = look;
  draw();
});
