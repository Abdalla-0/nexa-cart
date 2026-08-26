import z from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty("forms.validations.email.required")
    .email({ message: "forms.validations.email.invalid" }),
  password: z
    .string()
    .nonempty("forms.validations.password.required")
    .min(6, "forms.validations.password.minLength")
    .max(20, "forms.validations.password.maxLength"),
  remember: z.boolean().optional(),
});

export const registerSchema = z
  .object({
    name: z.string().trim().nonempty("forms.validations.name.required"),
    email: z
      .string()
      .trim()
      .nonempty("forms.validations.email.required")
      .email("forms.validations.email.invalid"),
    phone: z.string().optional(),
    password: z
      .string()
      .nonempty("forms.validations.password.required")
      .min(8, "forms.validations.password.minLength")
      .max(20, "forms.validations.password.maxLength"),
    confirmPassword: z
      .string()
      .nonempty("forms.validations.password.confirmRequired")
      .min(8, "forms.validations.password.minLength")
      .max(20, "forms.validations.password.maxLength"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "forms.validations.password.match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty("forms.validations.email.required")
    .email("forms.validations.email.invalid"),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .nonempty("forms.validations.password.required")
      .min(8, "forms.validations.password.minLength")
      .max(20, "forms.validations.password.maxLength"),
    confirmPassword: z
      .string()
      .nonempty("forms.validations.password.confirmRequired")
      .min(8, "forms.validations.password.minLength")
      .max(20, "forms.validations.password.maxLength"),

    token: z.string().min(1, "Token is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "forms.validations.password.match",
    path: ["confirmPassword"],
  });

export type TLoginSchema = z.infer<typeof loginSchema>;

// export type TTwoStepSchema = z.infer<typeof twoStepSchema>;

export type TRegisterSchema = z.infer<typeof registerSchema>;

export type TForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;

export type TResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
