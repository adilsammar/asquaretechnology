import { todo } from '../lib/todo.js';

export const company = {
  name: 'Asquare Technologies',
  legalName: todo('confirm legal name'),
  tagline: 'IT Partner, Not Just a Vendor.',
  mission: 'Our mission is to make technology simpler for businesses.',
};

export const contact = {
  phoneUae: '+971 58 883 2782',
  telUae: '+971588832782',
  whatsapp: '971588832782',
  phoneCa: '+1 306 502 6224',
  telCa: '+13065026224',
  email: 'info@asquaretechnologies.ae',
  linkedin: 'https://www.linkedin.com/company/asquare-technologies-uae/',
  instagram: 'https://www.instagram.com/asquare.technologies/',
};

// ponytail: hours and map pin are still TODO(client); until then, honest wording and a Maps search on the address.
const hours = 'Visits by appointment. Call or WhatsApp to arrange a time.';
const mapUrl = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export const offices = [
  { id: 'sharjah', label: 'Sharjah, UAE (HQ)', address: '7MHM+852, E88, Al Mtsannid Suburb, Sharjah, UAE', phone: contact.phoneUae, tel: contact.telUae, hours, map: mapUrl('7MHM+852, E88, Al Mtsannid Suburb, Sharjah, UAE') },
  { id: 'regina', label: 'Regina, Canada', address: '4040 Gordon Rd, Regina, Saskatchewan S4S 6W2, Canada', phone: contact.phoneCa, tel: contact.telCa, hours, map: mapUrl('4040 Gordon Rd, Regina, Saskatchewan S4S 6W2, Canada') },
];

// confirmed:false -> the client must still confirm these (FACTS §5)
export const stats = [
  { value: 165, suffix: '+', label: 'projects delivered', confirmed: false },
  { value: 6, suffix: '+', label: 'years of experience', confirmed: false },
  { value: 2, suffix: '', label: 'countries', confirmed: false },
];
