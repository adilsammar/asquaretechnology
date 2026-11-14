// Scrubs the "one system" drawing from scroll: --o-<layer> offsets + the lit layer and step.
import { layerOffsets, activeStep, glowShift } from '../lib/explode.js';

const sec = document.querySelector('.sys');
const svg = sec?.querySelector('.sys__stage svg');
if (svg) {
  const ids = ['av', 'security', 'network', 'power'];
  const order = ['power', 'network', 'security', 'av'];
  const layers = [...svg.querySelectorAll('.layer')];
  const steps = [...sec.querySelectorAll('.step')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let queued = false, last = null;

  const props = [...ids.map((id) => `--o-${id}`), '--glow-y'];
  const update = () => {
    queued = false;
    if (still.matches || innerWidth <= 768) return; // static exploded drawing (CSS defaults)
    const r = sec.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    if (p === last) return;
    last = p;
    const offsets = layerOffsets(p);
    offsets.forEach((o, i) => svg.style.setProperty(`--o-${ids[i]}`, `${o}px`));
    const a = activeStep(p);
    svg.style.setProperty('--glow-y', `${glowShift(a, offsets)}px`);
    svg.dataset.active = a;
    layers.forEach((g) => g.classList.toggle('is-active', g.dataset.layer === order[a]));
    steps.forEach((s, i) => s.classList.toggle('is-on', i === a));
  };
  // back to the static exploded drawing if reduced motion is switched on mid-visit
  const reset = () => {
    props.forEach((n) => svg.style.removeProperty(n));
    delete svg.dataset.active;
    [...layers, ...steps].forEach((el) => el.classList.remove('is-active', 'is-on'));
    last = null;
  };
  still.addEventListener('change', () => (still.matches ? reset() : update()));
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  update();
}
