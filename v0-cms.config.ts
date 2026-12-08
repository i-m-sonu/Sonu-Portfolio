import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Portfolio',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string(),
        location: z.string(),
        email: fields.email(),
        github: fields.url(),
        linkedin: fields.url(),
        intro: fields.textarea(),
        about: fields.textarea(),
        projects: z.array(z.object({ title: z.string(), category: z.string(), description: fields.textarea(), tech: z.string() })),
        experience: z.array(z.object({ role: z.string(), company: z.string(), date: z.string(), description: fields.textarea() })),
        skills: z.array(z.object({ category: z.string(), items: z.string() })),
      }),
    }),
  },
})
