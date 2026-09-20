import z from "zod";

export const commentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "forms.validations.name.required" }),
  email: z
    .string()
    .trim()
    .email({ message: "forms.validations.email.invalid" }),
  content: z
    .string()
    .trim()
    .min(3, { message: "forms.validations.content.required" }),
  remember: z.boolean().optional(),
});

export type TComment = z.infer<typeof commentSchema>;
