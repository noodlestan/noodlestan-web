import { type CollectionEntry, getCollection } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

/** Format a post `date` as `YYYY-MM-DD` in UTC (avoids timezone day-shifts). */
export function formatPostDate(date: Date): string {
	const pad = (value: number) => String(value).padStart(2, '0');
	return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}

/** Published posts: publication `date` (UTC calendar date) not after the build date (UTC calendar date), newest first. Used by every blog surface. Calendar-date comparison via `formatPostDate` — not raw instants — so a post dated today is published all day today (UTC), never day-shifted by timezone. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
	const today = formatPostDate(new Date());
	const posts = await getCollection('blog');
	return posts
		.filter(post => formatPostDate(post.data.date) <= today)
		.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
