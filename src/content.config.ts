import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const berita = defineCollection({
	loader: glob({ base: './src/content/berita', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			category: z.string().optional().default('kegiatan'),
			author: z.string().optional().default('Tim Media Panti Sajadah'),
		}),
});

export const collections = { berita };
