// JSON-LD nodes shared by pages. Every node points at the one business by @id, so agents read one entity.
import { company, contact } from '../data/facts.js';

export const businessId = (origin) => `${origin}/#business`;

export const serviceNode = (s, origin) => ({
  '@type': 'Service', name: s.name, description: s.description, url: `${origin}/${s.slug}/`,
  serviceType: s.name, areaServed: ['AE', 'CA'], provider: { '@id': businessId(origin) },
});

const address = (streetAddress, addressLocality, addressCountry, more = {}) => ({ '@type': 'PostalAddress', streetAddress, addressLocality, addressCountry, ...more });

// ponytail: no prices in the catalogue on purpose: every job is quoted after a site survey.
export const businessNode = (origin, services) => ({
  '@type': 'LocalBusiness', '@id': businessId(origin), name: company.name, url: `${origin}/`, image: `${origin}/og.jpg`,
  logo: `${origin}/apple-touch-icon.png`, telephone: contact.telUae, email: contact.email, slogan: company.tagline,
  address: address('7MHM+852, E88, Al Mtsannid Suburb', 'Sharjah', 'AE'),
  areaServed: ['AE', 'CA'], sameAs: [contact.linkedin, contact.instagram],
  department: [{ '@type': 'LocalBusiness', name: `${company.name} Canada`, telephone: contact.telCa, address: address('4040 Gordon Rd', 'Regina', 'CA', { addressRegion: 'SK', postalCode: 'S4S 6W2' }) }],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'IT, security and AV services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: serviceNode(s, origin) })),
  },
});

export const websiteNode = (origin) => ({
  '@type': 'WebSite', '@id': `${origin}/#website`, name: company.name, url: `${origin}/`, inLanguage: 'en', publisher: { '@id': businessId(origin) },
});

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
