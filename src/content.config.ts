import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    /**
     * Each doc must be flipped to `published: true` after proofreading
     * before it shows up on the site or in the sitemap. Default is false
     * so newly-imported drafts never leak to production.
     */
    published: z.boolean().default(false),
    /** Defaults to the folder: `<locale>/<slug>.md`. */
    locale: z.enum(['en', 'ar', 'ms', 'ur']).optional(),
    last_updated: z.coerce.date().optional(),
    description: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** A post goes out with the owner's yes, one post at a time. */
    published: z.boolean().default(false),
    /** The day it was published; a correction afterwards goes in `last_updated`. */
    date: z.coerce.date(),
    last_updated: z.coerce.date().optional(),
  }),
});

export const collections = { docs, posts };
