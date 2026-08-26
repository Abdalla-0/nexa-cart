import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE } from "@/constants/variables";
import z from "zod";

export const galleryItemSchema = z.object({
  id: z.string(),
  url: z.string(),
  order: z.coerce.number(),
  file: z
    .instanceof(File)
    .optional()
    .refine(
      (file) => {
        if (!file) return true;
        return file.size <= MAX_IMAGE_SIZE;
      },
      { message: "forms.validations.image.maxSize" },
    )
    .refine(
      (file) => {
        if (!file) return true;
        return ACCEPTED_IMAGE_TYPES.includes(file.type);
      },
      { message: "forms.validations.image.invalidType" },
    ),
});

export const gallerySchema = () =>
  z.array(galleryItemSchema).optional().default([]);

export type TGalleryItemSchema = z.infer<typeof galleryItemSchema>;
