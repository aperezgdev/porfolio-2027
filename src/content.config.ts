import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { projectIds } from "./i18n/ui";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    id: z.string(),
    translationKey: z.string(),
    title: z.string(),
    language: z.enum(["es", "en"]),
    description: z.string(),
    publishedDate: z.string(),
    updatedDate: z.iso.date().optional(),
    tags: z.array(z.string()),
    project: z.enum(projectIds).optional(),
  }),
});

export const collections = { blog };
