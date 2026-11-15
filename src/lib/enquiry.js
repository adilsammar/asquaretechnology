import { services } from '../data/services.js';
import { contact } from '../data/facts.js';

// Canada: 10 digits (or 11 starting with 1), area code 2-9 without a + -> +1XXXXXXXXXX. Otherwise UAE rules:
// UAE local numbers start with 0 (058...) -> +971; 00 prefix -> +; bare 9-digit mobile (5xxxxxxxx) -> +971; stray 0 after 971 dropped.
export function normalizePhone(raw = '', country = '') {
  const s = String(raw).trim();
  let d = s.replace(/\D/g, '');
  if (!s.startsWith('+')) {
    if (country === 'Canada' && /^1?[2-9]\d{9}$/.test(d)) return '+1' + d.slice(-10);
    if (d.startsWith('00')) d = d.slice(2);
    else if (d.startsWith('0')) d = '971' + d.slice(1);
    else if (/^5\d{8}$/.test(d)) d = '971' + d;
  }
  if (d.startsWith('9710')) d = '971' + d.slice(4);
  return '+' + d;
}

export function validateEnquiry(f) {
  const e = {};
  if (!f.name?.trim()) e.name = 'Please enter your name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email?.trim() ?? '')) e.email = 'Please enter a valid email';
  const phone = String(f.phone ?? '');
  if (!/^[\d\s+().-]*$/.test(phone) || normalizePhone(phone, f.country).replace(/\D/g, '').length < 7) e.phone = 'Please enter a phone or WhatsApp number';
  if (!['UAE', 'Canada'].includes(f.country)) e.country = 'Please choose a country';
  if (f.service !== 'not-sure' && !services.some((s) => s.slug === f.service)) e.service = 'Please choose a service';
  return e;
}

export function buildWhatsAppUrl(f, number = contact.whatsapp) {
  const service = f.service === 'not-sure' ? 'Not sure yet' : services.find((s) => s.slug === f.service)?.name ?? f.service;
  const lines = [
    'Site survey request',
    `Name: ${f.name.trim()}`,
    f.company?.trim() && `Company: ${f.company.trim()}`,
    `Phone: ${normalizePhone(f.phone, f.country)}`,
    `Email: ${f.email.trim()}`,
    `Country: ${f.country}`,
    `Service: ${service}`,
    f.location?.trim() && `Location: ${f.location.trim()}`,
    f.details?.trim() && `Details: ${f.details.trim()}`,
  ].filter(Boolean);
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
}
