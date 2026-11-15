import { getCollection } from 'astro:content';
import { bySlug } from '../data/services.js';

export const getProjects = async () => (await getCollection('projects', (p) => !p.data.draft)).sort((a, b) => (b.data.year ?? 0) - (a.data.year ?? 0) || a.id.localeCompare(b.id));

// Props for <ProjectCard> / <RelatedProjects>.
export const cardProps = (p) => ({
  title: p.data.title,
  href: `/projects/${p.id}/`,
  service: bySlug(p.data.services[0])?.name ?? 'Project',
  location: p.data.location ?? undefined,
  photo: p.data.photos[0] ?? null,
  note: `${p.data.title} photo`,
});
