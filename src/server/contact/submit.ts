"use server";

import prisma from "@/lib/prisma";
import { contactSchema, TContactForm } from "@/validation/contact";

export async function actionSubmitContact(data: TContactForm) {
  const validation = contactSchema.safeParse(data);
  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0].message,
    };
  }
  try {
    await prisma.contact.create({
      data: {
        name: validation.data.name,
        email: validation.data.email,
        message: validation.data.message,
      },
    });
    return { success: true, message: "forms.messages.contactSent" };
  } catch {
    return { success: false, message: "forms.messages.error" };
  }
}
