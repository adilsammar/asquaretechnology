import { services, groups } from './services.js';

export const nav = {
  header: [
    { label: 'Services', href: '/services/', mega: groups.map((g) => ({ ...g, items: services.filter((s) => s.group === g.id).map((s) => ({ label: s.name, href: `/${s.slug}/` })) })) },
    { label: 'Projects', href: '/projects/' },
    { label: 'Clients', href: '/clients/' },
    { label: 'Insights', href: '/insights/' },
    { label: 'About', href: '/about-us/' },
    { label: 'Contact', href: '/contact/' },
  ],
  cta: { label: 'Request a site survey', href: '/contact/' },
  footer: [
    ...groups.map((g) => ({ title: g.name, links: services.filter((s) => s.group === g.id).map((s) => ({ label: s.name, href: `/${s.slug}/` })) })),
    { title: 'Company', links: [
      { label: 'About', href: '/about-us/' }, { label: 'Projects', href: '/projects/' }, { label: 'Clients', href: '/clients/' },
      { label: 'Insights', href: '/insights/' }, { label: 'Contact', href: '/contact/' },
      { label: 'Privacy policy', href: '/privacy-policy/' }, { label: 'Terms', href: '/terms/' },
    ] },
  ],
};
