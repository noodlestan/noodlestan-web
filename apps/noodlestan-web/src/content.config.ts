import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

const projects = defineCollection({
	loader: file('../../data/projects/collection.json'),
	schema: z.object({
		id: z.string(),
		project: z.object({
			name: z.string(),
			purpose: z.string(),
			description: z.string(),
			website: z.string().nullable(),
			code: z.string().nullable(),
			repository: z.string(),
			owner: z.string(),
			resources: z.array(z.string()),
			private: z.boolean(),
		}),
	}),
});

const blog = defineCollection({
	loader: glob({
		pattern: '**/*.md',
		base: './src/content/blog',
		generateId: ({ entry }) => entry.replace(/\.md$/, ''),
	}),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		date: z.date(),
		keywords: z.array(z.string()).max(5),
	}),
});

export const collections = {
	projects,
	blog,
};
