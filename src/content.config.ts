import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const textes = defineCollection({
  loader: glob({ base: './src/content/textes', pattern: '**/*.md' }),
  schema: z.object({
    titre: z.string().trim().min(1),
    date: z.coerce.date().optional(),
    categorie: z.enum(['Politique', 'Sociologie']),
    resume: z.string().trim().min(1),
  }),
});

export const collections = { textes };
