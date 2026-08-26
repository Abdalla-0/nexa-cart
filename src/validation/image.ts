import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE } from "@/constants/variables";
import z from "zod";

export const imageSchema = (isRequired: boolean = false) => {
  return z
    .union([z.string(), z.instanceof(File), z.null(), z.undefined()])
    .refine(
      (val) => {
        if (isRequired) {
          return (
            val instanceof File || (typeof val === "string" && val.length > 0)
          );
        }
        return true;
      },
      { message: "forms.validations.image.required" },
    )
    .refine(
      (file) => {
        if (!(file instanceof File)) return true;
        return file.size <= MAX_IMAGE_SIZE;
      },
      { message: "forms.validations.image.maxSize" },
    )
    .refine(
      (file) => {
        if (!(file instanceof File)) return true;
        return ACCEPTED_IMAGE_TYPES.includes(file.type);
      },
      { message: "forms.validations.image.invalidType" },
    );
};

export type TImageSchema = z.infer<ReturnType<typeof imageSchema>>;
