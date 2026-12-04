import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });

// One canonical entry per project. Landing pages choose which projects to
// show and in what order (src/data/audiences.ts); they never restate facts.
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shortTitle: z.string().optional(),
      summary: z.string(),
      // A short account of the project, one or more paragraphs separated by blank lines:
      // what it is, what I did, where it stands. Shown when the page is brief
      // (`projectPages` in src/data/site.ts). Falls back to `summary`.
      abstract: z.string().optional(),
      // Optional alternate one-liners for audience pages (e.g. product framing).
      emphasis: z.record(z.string(), z.string()).default({}),
      period: z.string(),
      // Used for newest-first ordering on the base site.
      sortDate: z.coerce.date(),
      status: z.string(),
      institution: z.string().optional(),
      role: z.string(),
      collaborators: z.array(z.string()).default([]),
      topics: z.array(z.string()).default([]),
      accent: z.enum(['orange', 'blue', 'dusk', 'dawn']).default('orange'),
      image: image().optional(),
      imageAlt: z.string().optional(),
      links: z.array(link).default([]),
      // Keys into src/data/publications.ts
      publications: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

// Thoughts: the visual blog. Each entry is a square drawing with a short title and a
// few lines of text. The drawing is an SVG at src/assets/thoughts/<id>.svg (strokes in
// currentColor, so it takes the tile's colours), or an exported image via `image`.
const thoughts = defineCollection({
  loader: glob({ base: './src/content/thoughts', pattern: '**/*.mdx' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      // Which tab it lives under: something being thought about, or something written up.
      kind: z.enum(['thinking', 'writing']).default('thinking'),
      topics: z.array(z.string()).default([]),
      image: image().optional(),
      imageAlt: z.string().optional(),
      // Drafts show in `npm run dev` only; they never reach the built site.
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, thoughts };
