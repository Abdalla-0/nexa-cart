import z from "zod";
import { imageSchema } from "./image";

const articleTranslationsSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.title.required" }),

  excerpt: z.string().trim().optional(),

  content: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.content.required" }),
});

export const articleSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.slug.required" }),

  image: imageSchema().optional(),

  isFeatured: z.boolean(),

  isPublished: z.boolean(),

  categoryId: z.string().optional(),

  translations: z
    .array(articleTranslationsSchema)
    .min(1, { message: "forms.validations.translations.required" }),
});

export type TArticleSchema = z.infer<typeof articleSchema>;
