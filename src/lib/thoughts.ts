import { getCollection, type CollectionEntry } from 'astro:content';

export type Thought = CollectionEntry<'thoughts'>;
export type ThoughtKind = Thought['data']['kind'];

// The tabs on /thoughts/. Each is a page of its own; a thought's slug may not clash.
export const thoughtTabs = [
  { label: 'all thoughts', path: '/thoughts/' },
  { label: 'thinking about', path: '/thoughts/thinking/', kind: 'thinking' as const },
  { label: 'writing about', path: '/thoughts/writing/', kind: 'writing' as const },
];

/** Thoughts newest first. Drafts are included in `npm run dev` only. */
export async function allThoughts(kind?: ThoughtKind): Promise<Thought[]> {
  const entries = await getCollection('thoughts', ({ data }) => (!data.draft || import.meta.env.DEV) && (!kind || data.kind === kind));
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
