import { getCollection } from 'astro:content';

export const getInsights = async () => (await getCollection('insights', (p) => !p.data.draft)).sort((a, b) => b.data.date - a.data.date);
export const fmtDate = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
