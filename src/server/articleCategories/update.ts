"use server";

import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import { articleCategorySchema } from "@/validation/articleCategory";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../server-utils";
import { AuthRequired } from "@/lib/utils";

export const actionUpdateArticleCategory = async (
  formData: FormData,
  id: string,
) => {
  try {
    await requireAdmin();
    const name = formData.get("name") as string;
    const imageFile = formData.get("image") as File | null;
    const translations = formData.get("translations") as string;
    const locale = formData.get("locale") as string;

    const rawData = {
      name,
      image: imageFile,
      translations: JSON.parse(translations),
    };

    const validation = articleCategorySchema.safeParse(rawData);

    if (!validation.success) {
      return {
        success: false,
        message: validation.error.issues[0].message,
      };
    }

    const category = await prisma.articleCategory.findUnique({ where: { id } });
    if (!category)
      return { success: false, message: "messages.categoryNotFound" };

    let imageUrl;

    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadImage({
        file: imageFile,
        folder: "categories",
        publicId: validation.data.translations[0].title,
      });
    }

    await prisma.articleCategory.update({
      where: { id },
      data: {
        ...(imageUrl && { image: imageUrl }),
        translations: {
          upsert: validation.data.translations?.map((t) => ({
            where: {
              categoryId_language: { categoryId: id, language: locale },
            },
            create: {
              language: locale,
              title: t.title,
            },
            update: {
              title: t.title,
            },
          })),
        },
      },
    });

    revalidatePath(Routes.ADMIN_ARTICLE_CATEGORIES);

    return { success: true, message: "messages.categoryUpdated" };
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
