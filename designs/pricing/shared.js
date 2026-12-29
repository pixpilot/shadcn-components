/* Sample prices and the small behaviour every design shares. Nothing here is real app code. */
const PLANS = [
  { id: 'free', name: 'Free', text: 'Try it, and keep what you make.', credits: 100, price: { GBP: 0, EUR: 0, USD: 0 }, storage: '5 GB', longest: '1 minute', mark: 'With our mark' },
  { id: 'creator', name: 'Creator', text: 'For a few videos every week.', credits: 600, price: { GBP: 12, EUR: 15, USD: 15 }, storage: '50 GB', longest: '3 minutes', mark: 'No mark' },
  { id: 'studio', name: 'Studio', text: 'For a team that posts every day.', credits: 2400, price: { GBP: 39, EUR: 48, USD: 49 }, storage: '50 GB', longest: '10 minutes', mark: 'No mark' },
];
const PACKS = [
  { id: 'p300', name: 'Small pack', credits: 300, price: { GBP: 5, EUR: 7, USD: 7 } },
  { id: 'p1000', name: 'Medium pack', credits: 1000, price: { GBP: 15, EUR: 19, USD: 19 } },
  { id: 'p3000', name: 'Large pack', credits: 3000, price: { GBP: 40, EUR: 50, USD: 50 } },
];
const COSTS = [
  ['1 second of video', 'Every shape, the AI voice and ready-made music included', '1 credit'],
  ['4 seconds of custom music', 'Made only for your video, from your own words', '1 credit'],
];
const S = { year: false, cur: 'GBP', few: false, sec: 300, music: 0, col: 'creator' };
const plans = () => (S.few ? PLANS.slice(0, 1) : PLANS);
const packs = () => (S.few ? [{ ...PACKS[0], name: 'Pack', credits: 400 }] : PACKS);
const n = (x) => x.toLocaleString('en-GB');
const cash = (x) => ({ GBP: '£', EUR: '€', USD: '$' })[S.cur] + (Number.isInteger(x) ? x : x.toFixed(2));
/* A year costs ten months. */
const perMonth = (p) => cash(S.year ? (p.price[S.cur] * 10) / 12 : p.price[S.cur]);
const after = (p) => (p.price[S.cur] === 0 ? 'for ever' : S.year ? `a month, ${cash(p.price[S.cur] * 10)} paid once a year` : 'a month');
const time = (s) => {
  const m = Math.floor(s / 60), r = s % 60;
  return [m && `${m} min`, r && `${r} sec`].filter(Boolean).join(' ') || '0 sec';
};
const need = () => S.sec + Math.ceil(S.music / 4);
/* The smallest plan that is enough; past the biggest one, the cheapest packs fill the gap. */
function best() {
  const all = plans(), p = all.find((x) => x.credits >= need());
  if (p) return { plan: p, pack: null, count: 0 };
  const plan = all.at(-1), gap = need() - plan.credits;
  const sum = (x) => Math.ceil(gap / x.credits) * x.price[S.cur];
  const pack = packs().reduce((a, b) => (sum(b) < sum(a) ? b : a));
  return { plan, pack, count: Math.ceil(gap / pack.credits) };
}
const features = (p) => [`${p.storage} of storage`, `Videos up to ${p.longest}`, p.mark];
const cta = (p) => (p.price[S.cur] === 0 ? 'Start free' : `Choose ${p.name}`);
/* The words in one plan or pack, for the designs that only decorate the cells (14 to 23). */
const isHot = (p) => p.id === 'creator' || (S.few && p.id === 'free');
const planBody = (p) => `<h3>${p.name}</h3><p class="mu">${p.text}</p><p class="price num">${perMonth(p)}</p><p class="mu">${after(p)}</p><ul><li class="wh">${n(p.credits)} credits, ${time(p.credits)} of video</li>${features(p).map((f) => `<li>${f}</li>`).join('')}</ul><a class="bt ${isHot(p) ? 'on' : ''}" href="#">${cta(p)}</a>`;
const packBody = (p) => `<h3>${n(p.credits)} credits</h3><p class="mu">${time(p.credits)} of video</p><p class="price num">${cash(p.price[S.cur])}</p><a class="bt" href="#">Buy</a>`;
const decorated = (plansHtml, packsHtml) => `${top_()}<section class="wrap"><div class="hd"><h3>Every month</h3>${controls()}</div>${plansHtml}</section><section class="wrap"><div class="hd"><h3>Once, when you need more</h3><p class="mu">Credits from a pack last 12 months.</p></div>${packsHtml}</section>${costSection()}`;
const yearSwitch = () => (S.few ? '' : `<div class="seg" role="group" aria-label="Pay by"><button data-key="m" data-set="year:false" aria-pressed="${!S.year}">Monthly</button><button data-key="y" data-set="year:true" aria-pressed="${S.year}">Yearly<small>, 2 months free</small></button></div>`);
const currency = () => `<select class="cur" data-key="cur" aria-label="Currency">${[['GBP', '£ GBP'], ['EUR', '€ EUR'], ['USD', '$ USD']].map(([v, l]) => `<option value="${v}" ${S.cur === v ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
const controls = () => `<div class="ctl">${yearSwitch()}${currency()}</div>`;
const top_ = (extra = '') => `<section class="top"><h1>Videos, priced by the second</h1><p class="mu">1 credit makes 1 second of video. Get credits every month, or buy a pack when you need one.</p>${extra}</section>`;
const costTable = () => `<table class="costs"><tbody>${COSTS.map(([a, b, c]) => `<tr><th scope="row"><b class="wh" style="font-weight:500">${a}</b><span>${b}</span></th><td>${c}</td></tr>`).join('')}</tbody></table>`;
const calculator = () => `<div class="calc"><h3>How many credits do you need?</h3>
<label for="sec"><span>Video</span><output data-out="sec"></output></label><input id="sec" data-key="sec" data-calc="sec" type="range" min="0" max="3000" step="15" value="${S.sec}">
<label for="music"><span>Custom music</span><output data-out="music"></output></label><input id="music" data-key="music" data-calc="music" type="range" min="0" max="600" step="4" value="${S.music}">
<p class="need"><span class="mu">You need</span><b class="num" data-out="need"></b></p></div>`;
const costSection = () => `<section class="split"><div><h2>What a credit buys</h2></div><div>${costTable()}${calculator()}</div></section>`;
function outs() {
  const v = { sec: time(S.sec), music: S.music ? time(S.music) : 'None', need: `${n(need())} credits` };
  document.querySelectorAll('[data-out]').forEach((e) => { if (v[e.dataset.out] !== undefined) e.textContent = v[e.dataset.out]; });
  window.onCalc?.();
}
function draw() {
  const key = document.activeElement?.dataset?.key;
  document.body.innerHTML = `<div class="sample"><b>${document.title}</b><span>Sample prices.</span><button data-key="few" data-set="few:${!S.few}">${S.few ? 'Show 3 plans and 3 packs' : 'Show 1 plan and 1 pack, as now'}</button><a href="README.md">All designs</a></div>
<div class="fr"><div class="col"><header><b>▷ Acme</b><span class="hide">Examples</span><span class="hide">How it works</span><span class="hide wh">Pricing</span><span class="hide">Developers</span><span class="sp"></span><span>Sign in</span></header><main>${window.design()}</main><footer><b>▷ Acme</b><span>Pricing</span><span>Privacy</span><span>Terms</span></footer></div></div>`;
  outs();
  if (key) document.querySelector(`[data-key="${key}"]`)?.focus();
}
addEventListener('click', (e) => {
  const b = e.target.closest('[data-set]');
  if (!b) return;
  const [k, v] = b.dataset.set.split(':');
  S[k] = v === 'true' ? true : v === 'false' ? false : v;
  if (k === 'few') { S.col = S.few ? 'free' : 'creator'; S.sec = Math.min(S.sec, 300); }
  draw();
});
addEventListener('change', (e) => { if (e.target.matches('.cur')) { S.cur = e.target.value; draw(); } });
addEventListener('input', (e) => { const k = e.target.dataset.calc; if (k) { S[k] = Number(e.target.value); outs(); } });
addEventListener('DOMContentLoaded', draw);
