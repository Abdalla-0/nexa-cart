import z from "zod";
import { imageSchema } from "./image";
import { gallerySchema } from "./gallery";

const VariantSchema = z.object({
  option: z.string().trim().min(1),
  optionLabel: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.sizeLabelRequired" }),
  price: z.coerce.number().min(1),
  stock: z.coerce.number().min(0),
  discount: z.coerce.number().optional(),
});

const productTranslationsSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.title.required" }),
  description: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.description.required" }),
  longTitle: z.string().trim().optional(),
  longDescription: z.string().trim().optional(),
});

const productSchema = z.object({
  image: imageSchema(),
  gallery: gallerySchema(),
  name: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.slug.required" }),
  price: z.coerce
    .number()
    .min(0, { message: "forms.validations.price.required" }),
  discount: z.coerce.number().optional(),
  maxQuantity: z.coerce.number().optional(),
  stock: z.coerce
    .number()
    .min(0, { message: "forms.validations.stock.required" }),
  categories: z.array(z.string()),
  variants: z
    .array(VariantSchema)
    .optional()
    .default([])
    .refine(
      (arr) =>
        arr.length === 0 ||
        arr.every((v) => v.option && v.price >= 1 && v.stock >= 0),
      {
        message: "All variants must have size, price, and stock",
      },
    ),
  translations: z.array(productTranslationsSchema),
});

export const addProductSchema = productSchema.extend({
  image: imageSchema(true),
});

export const updateProductSchema = productSchema.extend({
  image: imageSchema(),
});

export type TProductSchema = z.infer<typeof productSchema>;
