import { defineCollection, z } from 'astro:content'

// Files are named <lang>-<slug>.md; images live in src/assets/news/<slug>/
const newsCollection = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        date: z.date(),
        excerpt: z.string(),
        lang: z.enum(['en', 'fr', 'ro', 'de', 'el']),
        image: image().optional(),
        imageAlt: z.string().optional(),
        author: z.string().optional(),
        tags: z.array(z.string()).optional()
      })
      .refine((data) => !data.image || !!data.imageAlt, {
        message: 'imageAlt is required when image is set',
        path: ['imageAlt']
      })
})

export const collections = {
  news: newsCollection
}
