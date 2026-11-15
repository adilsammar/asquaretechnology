import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// null = the client has not supplied it yet; pages render a <Placeholder> for every null.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    client: z.string().nullable(),
    location: z.string().nullable(),
    year: z.number().nullable(),
    services: z.array(z.string()),
    industry: z.string().nullable(),
    challenge: z.string().nullable(),
    result: z.string().nullable(),
    brands: z.array(z.string()),
    photos: z.array(image()).default([]),
    quote: z.string().nullable(),
    draft: z.boolean(),
    featured: z.boolean(),
    description: z.string().optional(),
    order: z.number().default(99),
  }),
});
const insights = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/insights' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.date(),
    service: z.string(),
    excerpt: z.string().max(160),
    cover: image().optional(),
    author: z.string().default('Asquare Technologies'),
    draft: z.boolean().default(false),
  }),
});
export const collections = { projects, insights };
