import z from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "forms.validations.name.required"),
  email: z
    .string()
    .trim()
    .min(1, "forms.validations.email.required")
    .email("forms.validations.email.invalid"),
  message: z
    .string()
    .trim()
    .min(10, "forms.validations.message.min")
    .max(2000, "forms.validations.message.max"),
});

export type TContactForm = z.infer<typeof contactSchema>;
