import { test } from 'node:test'; import assert from 'node:assert/strict';
import { normalizePhone, validateEnquiry, buildWhatsAppUrl } from '../src/lib/enquiry.js';
test('UAE phone formats', () => {
  assert.equal(normalizePhone('058 883 2782'), '+971588832782');
  assert.equal(normalizePhone('00971 58 883 2782'), '+971588832782');
  assert.equal(normalizePhone('+1 (306) 502-6224'), '+13065026224');
});
test('validation', () => {
  const ok = { name:'Sara', email:'s@x.ae', phone:'0501234567', country:'UAE', service:'cctv-camera-installation' };
  assert.deepEqual(validateEnquiry(ok), {});
  assert.deepEqual(Object.keys(validateEnquiry({ ...ok, email:'nope', phone:'12', country:'' })).sort(), ['country','email','phone']);
});
test('whatsapp url', () => {
  const url = buildWhatsAppUrl({ name:'Sara', email:'s@x.ae', phone:'0501234567', country:'UAE', service:'cctv-camera-installation' });
  assert.ok(url.startsWith('https://wa.me/971588832782?text='));
  assert.equal(decodeURIComponent(url.split('text=')[1]), 'Site survey request\nName: Sara\nPhone: +971501234567\nEmail: s@x.ae\nCountry: UAE\nService: CCTV & Surveillance');
});
test('whatsapp url includes optional lines and not-sure', () => {
  const url = buildWhatsAppUrl({ name:'A', company:'Co', email:'a@b.ae', phone:'0501234567', country:'Canada', service:'not-sure', location:'Regina', details:'Hi' });
  assert.equal(decodeURIComponent(url.split('text=')[1]), 'Site survey request\nName: A\nCompany: Co\nPhone: +971501234567\nEmail: a@b.ae\nCountry: Canada\nService: Not sure yet\nLocation: Regina\nDetails: Hi');
});
test('phone edge cases', () => {
  assert.equal(normalizePhone('+971 0 58 883 2782'), '+971588832782');
  assert.equal(normalizePhone('501234567'), '+971501234567');
  const ok = { name:'Sara', email:'s@x.ae', phone:'0501234567', country:'UAE', service:'not-sure' };
  assert.ok('phone' in validateEnquiry({ ...ok, phone:'0501234567 ext 5' }));
  assert.deepEqual(Object.keys(validateEnquiry({ name:' ', email:' ', phone:' ', country:' ', service:' ' })).sort(), ['country','email','name','phone','service']);
});
test('Canadian local numbers become +1', () => {
  assert.equal(normalizePhone('306 502 6224', 'Canada'), '+13065026224');
  assert.equal(normalizePhone('(306) 502-6224', 'Canada'), '+13065026224');
  assert.equal(normalizePhone('1 306 502 6224', 'Canada'), '+13065026224');
  assert.equal(normalizePhone('058 883 2782', 'UAE'), '+971588832782');
  assert.equal(buildWhatsAppUrl({ name:'A', email:'a@b.ca', phone:'306 502 6224', country:'Canada', service:'not-sure' }).includes(encodeURIComponent('Phone: +13065026224')), true);
});
