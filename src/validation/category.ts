import z from "zod";
import { imageSchema } from "./image";

const categoryTranslationsSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.title.required" }),
});

export const categorySchema = z.object({
  image: imageSchema(),
  name: z.string().trim().min(1, { message: "forms.validations.slug.required" }),
  translations: z.array(categoryTranslationsSchema),
});

export type TCategorySchema = z.infer<typeof categorySchema>;
