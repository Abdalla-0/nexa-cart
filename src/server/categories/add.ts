"use server";

import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import { AuthRequired, generateSlug } from "@/lib/utils";
import { categorySchema } from "@/validation/category";
import { requireAdmin } from "../server-utils";

export const actionAddCategory = async (formData: FormData) => {
  try {
    await requireAdmin();
    const locale = formData.get("locale") as string;
    const name = formData.get("name") as string;
    const imageFile = formData.get("image") as File | null;
    const translations = formData.get("translations") as string;

    const rawData = {
      name,
      image: imageFile,
      translations: JSON.parse(translations),
    };

    const validation = categorySchema.safeParse(rawData);

    if (!validation.success) {
      return {
        success: false,
        message: validation.error.issues[0].message,
      };
    }

    let imageUrl;

    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadImage({
        file: imageFile,
        folder: "categories",
        publicId: validation.data.translations[0].title,
      });
    }

    if (!imageUrl) return { success: false, message: "messages.error" };

    await prisma.category.create({
      data: {
        slug: generateSlug(name),
        name,
        ...(imageUrl && { image: imageUrl }),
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
