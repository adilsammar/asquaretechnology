// Validates the enquiry form inline, then POSTs JSON to the endpoint or opens WhatsApp with the message prefilled.
import { validateEnquiry, buildWhatsAppUrl } from '../lib/enquiry.js';

const WA = 'https://wa.me/971588832782';

document.querySelectorAll('form.enq__form').forEach((form) => {
  const status = form.querySelector('.enq__status');
  const endpoint = form.dataset.endpoint;
  const fieldNames = ['name', 'email', 'phone', 'country', 'service'];

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const fields = Object.fromEntries(new FormData(form));
    const errors = validateEnquiry(fields);
    let first = null;
    for (const n of fieldNames) {
      const el = form.elements[n];
      const msg = form.querySelector(`#${form.id}-${n}-err`);
      msg.textContent = errors[n] ?? '';
      if (errors[n]) { el.setAttribute('aria-invalid', 'true'); first ??= el; } else el.removeAttribute('aria-invalid');
    }
    status.textContent = '';
    if (first) { first.focus(); return; }
    if (!endpoint) { window.location.href = buildWhatsAppUrl(fields); return; }
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(fields) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      status.textContent = "Thanks, we'll call you within one working day.";
    } catch {
      status.replaceChildren("That didn't send. Please ", Object.assign(document.createElement('a'), { href: buildWhatsAppUrl(fields), textContent: 'WhatsApp us' }), ' instead.');
    }
  });
});
