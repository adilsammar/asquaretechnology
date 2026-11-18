// Sticky CTAs (header button, mobile bar, WhatsApp button) wait until the hero's own CTAs ([data-hero-cta]) have
// scrolled away: html.cta-away. html.scrolled turns the transparent header over the dark hero solid.
const root = document.documentElement, hero = document.querySelector('[data-hero-cta]');
// a hero inside the pinned scroll story never scrolls away: scene-client.js sets cta-away as the hero text fades out
const scrubbed = hero?.closest('.sys') && matchMedia('(prefers-reduced-motion: no-preference)').matches;
if (scrubbed) { /* owned by scene-client.js */ }
else if (hero && 'IntersectionObserver' in window)
  new IntersectionObserver(([e]) => root.classList.toggle('cta-away', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(hero);
else root.classList.add('cta-away');
// the enquiry form on screen: floating buttons step aside (html.form-in-view)
const form = document.getElementById('enquiry');
if (form && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => root.classList.toggle('form-in-view', e.isIntersecting)).observe(form);
const onScroll = () => root.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
