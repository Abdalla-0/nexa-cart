import z from "zod";

const categoryTranslationsSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.title.required" }),
});

export const articleCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.slug.required" }),
  translations: z.array(categoryTranslationsSchema),
});

export type TArticleCategorySchema = z.infer<typeof articleCategorySchema>;
