import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    categories: z.array(z.string()).default([]),
    author: z.string().optional(),
    description: z.string().optional(),
    // Legacy posts are pre-rendered blogdown HTML injected verbatim (never
    // reprocessed through markdown). New posts are .mdx and omit this flag.
    legacyHtml: z.boolean().default(false),
  }),
});

export const collections = { blog };
