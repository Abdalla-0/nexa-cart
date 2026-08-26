import z from "zod";

export const checkoutSchema = z.object({
  firstName: z
    .string()
    .min(2, { message: "forms.validations.firstName.required" }),
  lastName: z
    .string()
    .min(2, { message: "forms.validations.lastName.required" }),
  address: z.string().min(5, { message: "forms.validations.address.required" }),
  city: z.string().min(2, { message: "forms.validations.city.required" }),
  state: z.string().min(2, { message: "forms.validations.state.required" }),
  zipCode: z.string().min(3, { message: "forms.validations.zipCode.required" }),
  phone: z.string().min(10, { message: "forms.validations.phone.required" }),
  paymentMethod: z.enum(["CASH", "CARD"], {
    message: "forms.validations.payment.required",
  }),
});

export type TCheckoutSchema = z.infer<typeof checkoutSchema>;
