import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: z.object({
    order: z.number(),
    slug: z.string(),
    category: z.string(),
    title: z.string(),
    subtitle: z.string(),
    role: z.string(),
    period: z.string(),
    tools: z.string(),
    problem: z.string(),
    approach: z.string(),
    built: z.string(),
    result: z.string(),
  }),
});

export const collections = { portfolio };
