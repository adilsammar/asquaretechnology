// /llms.txt (llmstxt.org): a plain summary of the business and links to its key pages, built from the site data.
import { groups, services } from '../data/services.js';
import { company, contact, offices } from '../data/facts.js';
import { getProjects } from '../lib/projects.js';
import { getInsights } from '../lib/insights.js';

export async function GET({ site }) {
  const url = (p) => new URL(p, site).href;
  const link = (name, p, note) => `- [${name}](${url(p)})${note ? `: ${note}` : ''}`;
  const projects = await getProjects(), insights = await getInsights();
  const text = [
    `# ${company.name}`,
    '',
    `> ${company.name} designs, installs and supports networks, structured cabling, CCTV, door access, meeting-room AV and screens for businesses in Sharjah, the UAE and Canada. One team plans the systems together, installs them and supports them after handover. Each project is planned and priced after a site survey, so there is no public price list.`,
    '',
    `Offices: ${offices.map((o) => `${o.label}, ${o.address}, ${o.phone}`).join('; ')}. Email: ${contact.email}. WhatsApp: +${contact.whatsapp}.`,
    '',
    '## Services',
    ...groups.flatMap((g) => services.filter((s) => s.group === g.id).map((s) => link(s.name, `/${s.slug}/`, s.description))),
    '',
    '## Company',
    link('About us', '/about-us/', 'who we are, how we work, offices in Sharjah and Regina'),
    link('Contact', '/contact/', 'request a site survey, phone, WhatsApp and email'),
    link('Clients and brands', '/clients/', 'businesses we work with and the brands we install'),
    link('All services', '/services/'),
    '',
    '## Projects',
    link('All projects', '/projects/'),
    ...projects.map((p) => link(p.data.title, `/projects/${p.id}/`)),
    '',
    '## Insights',
    link('All articles', '/insights/'),
    ...insights.map((p) => link(p.data.title, `/insights/${p.id}/`, p.data.excerpt)),
    '',
    '## Optional',
    link('Privacy policy', '/privacy-policy/'),
    link('Terms of service', '/terms/'),
    link('Sitemap', '/sitemap.xml'),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
