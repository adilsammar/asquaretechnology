import { services } from '../data/services.js';
import { getProjects } from '../lib/projects.js';
import { getInsights } from '../lib/insights.js';

const day = (d) => d.toISOString().slice(0, 10);

export async function GET({ site }) {
  // ponytail: pages share one build, so lastmod is the build day (the site deploys on every push to main);
  // posts carry their own publish date.
  const built = day(new Date());
  const pages = [
    '/', '/services/', ...services.map((s) => `/${s.slug}/`),
    '/projects/', ...(await getProjects()).map((p) => `/projects/${p.id}/`),
    '/clients/', '/insights/', '/about-us/', '/contact/',
  ].map((p) => [p, built]);
  const posts = (await getInsights()).map((p) => [`/insights/${p.id}/`, day(p.data.date)]);
  const body = [...pages, ...posts].map(([p, d]) => `  <url><loc>${new URL(p, site).href}</loc><lastmod>${d}</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
