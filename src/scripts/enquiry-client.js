// Validates the enquiry form inline, then POSTs JSON to the endpoint or opens WhatsApp with the message prefilled.
import { validateEnquiry, buildWhatsAppUrl, normalizePhone } from '../lib/enquiry.js';
import { services } from '../data/services.js';

document.querySelectorAll('form.enq__form').forEach((form) => {
  const status = form.querySelector('.enq__status');
  const button = form.querySelector('.enq__submit');
  const endpoint = form.dataset.endpoint;
  const fieldNames = ['name', 'email', 'phone', 'country', 'service'];
  form.hidden = false; // hidden in markup when there is no endpoint (no-JS shows the WhatsApp link only)
  form.noValidate = true; // native required/type=email stay in markup for no-JS posts

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (button.disabled) return;
    const fields = Object.fromEntries(new FormData(form));
    const errors = validateEnquiry(fields);
    let first = null;
    for (const n of fieldNames) {
      const el = form.elements[n];
      form.querySelector(`#${form.id}-${n}-err`).textContent = errors[n] ?? '';
      if (errors[n]) { el.setAttribute('aria-invalid', 'true'); first ??= el; } else el.removeAttribute('aria-invalid');
    }
    status.textContent = '';
    if (first) { first.focus(); return; }
    if (!endpoint) { window.location.href = buildWhatsAppUrl(fields); return; }
    button.disabled = true; form.setAttribute('aria-busy', 'true'); status.textContent = 'Sending…';
    const payload = { ...fields, phone: normalizePhone(fields.phone, fields.country), phoneRaw: fields.phone, serviceName: services.find((s) => s.slug === fields.service)?.name ?? 'Not sure yet' };
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      status.textContent = "Thanks, we'll get back to you as soon as we can.";
    } catch {
      status.replaceChildren("That didn't send. Please ", Object.assign(document.createElement('a'), { href: buildWhatsAppUrl(fields), textContent: 'WhatsApp us' }), ' instead.');
    } finally {
      button.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
});
