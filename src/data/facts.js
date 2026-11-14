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

export const offices = [
  { id: 'sharjah', label: 'Sharjah, UAE (HQ)', address: '7MHM+852, E88, Al Mtsannid Suburb, Sharjah, UAE', phone: contact.phoneUae, tel: contact.telUae, hours: todo('business hours'), map: todo('Google Maps pin') },
  { id: 'regina', label: 'Regina, Canada', address: '4040 Gordon Rd, Regina, Saskatchewan S4S 6W2, Canada', phone: contact.phoneCa, tel: contact.telCa, hours: todo('business hours'), map: todo('Google Maps pin') },
];

// confirmed:false -> the client must still confirm these (FACTS §5)
export const stats = [
  { value: 165, suffix: '+', label: 'projects delivered', confirmed: false },
  { value: 6, suffix: '+', label: 'years of experience', confirmed: false },
  { value: 2, suffix: '', label: 'countries', confirmed: false },
];
