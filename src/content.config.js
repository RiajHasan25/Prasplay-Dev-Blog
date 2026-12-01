// -----------------------------------------------------------------------------
// Blog content collection
// -----------------------------------------------------------------------------
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Read Markdown articles from the local blog directory and validate metadata.
const blog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/data/blog',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()),
  }),
});

// Register collections for use with Astro's content APIs.
export const collections = { blog };
