"use server";

import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import { AuthRequired, generateSlug } from "@/lib/utils";
import { articleSchema } from "@/validation/articles";
import { requireAdmin } from "../server-utils";

export const actionAddArticle = async (formData: FormData) => {
  try {
    await requireAdmin();
    const slug = formData.get("slug") as string;
    const name = formData.get("name") as string;
    const locale = formData.get("locale") as string;
    const imageFile = formData.get("image") as File | null;
    const isFeatured = formData.get("isFeatured") === "true";
    const isPublished = formData.get("isPublished") === "true";
    const categoryId = formData.get("categoryId") as string | null;
    const translations = formData.get("translations") as string;

    const rawData = {
      slug,
      name,
      image: imageFile,
      isFeatured,
      isPublished,
      categoryId,
      translations: JSON.parse(translations),
    };

    const validation = articleSchema.safeParse(rawData);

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
        folder: "articles",
        publicId: validation.data.translations[0].title,
      });
    }

    await prisma.article.create({
      data: {
        slug: generateSlug(name),
        name,
        ...(imageUrl && { image: imageUrl }),
        isFeatured: validation.data.isFeatured,
        isPublished: validation.data.isPublished,
        publishedAt: validation.data.isPublished ? new Date() : null,
        articleTranslations: {
          create: validation.data.translations.map((translation) => ({
            language: locale,
            title: translation.title,
            excerpt: translation.excerpt,
            content: translation.content,
          })),
        },
        ...(validation.data.categoryId && {
          category: {
            connect: {
              id: validation.data.categoryId,
            },
          },
        }),
      },
    });

    return {
      success: true,
      message: "messages.articleAdded",
    };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }

    console.log(error);

    return {
      success: false,
      message: "messages.error",
    };
  }
};
