import z from "zod";
import { imageSchema } from "./image";

export const updateInfoSchema = z.object({
  image: imageSchema(),
  name: z.string().trim().nonempty("forms.validations.name.required"),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (value) => {
        if (!value) return true;
        return /^\+?[1-9]\d{1,14}$/.test(value);
      },
      {
        message: "forms.validations.phone.countryCode",
      },
    ),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .nonempty("forms.validations.password.currentPasswordRequired")
      .min(8, "forms.validations.password.minLength")
      .max(20, "forms.validations.password.maxLength"),
    newPassword: z
      .string()
      .nonempty("forms.validations.password.newPasswordRequired")
      .min(8, "forms.validations.password.minLength")
      .max(20, "forms.validations.password.maxLength"),
    confirmNewPassword: z
      .string()
      .nonempty("forms.validations.password.confirmNewPasswordRequired")
      .min(8, "forms.validations.password.minLength")
      .max(20, "forms.validations.password.maxLength"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "forms.validations.password.match",
    path: ["confirmNewPassword"],
  });

export type TUpdateInfoSchema = z.infer<typeof updateInfoSchema>;
export type TChangePasswordSchema = z.infer<typeof changePasswordSchema>;
