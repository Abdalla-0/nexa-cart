"use server";

import prisma from "@/lib/prisma";
import { AuthRequired, generateSlug } from "@/lib/utils";
import { articleCategorySchema } from "@/validation/articleCategory";
import { requireAdmin } from "../server-utils";

export const actionAddArticleCategory = async (formData: FormData) => {
  try {
    await requireAdmin();
    const locale = formData.get("locale") as string;
    const name = formData.get("name") as string;
    const translations = formData.get("translations") as string;

    const rawData = {
      name,
      translations: JSON.parse(translations),
    };

    const validation = articleCategorySchema.safeParse(rawData);

    if (!validation.success) {
      return {
        success: false,
        message: validation.error.issues[0].message,
      };
    }

    await prisma.articleCategory.create({
      data: {
        slug: generateSlug(name),
        name,
        translations: {
          create: {
            language: locale,
            title: validation.data.translations[0].title,
          },
        },
      },
    });

    return { success: true, message: "messages.categoryAdded" };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    console.log(error);
    return { success: false, message: "messages.error" };
  }
};
