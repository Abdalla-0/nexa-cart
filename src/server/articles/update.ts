"use server";

import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import { AuthRequired } from "@/lib/utils";
import { articleSchema } from "@/validation/articles";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../server-utils";

export const actionUpdateArticle = async (formData: FormData, id: string) => {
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

    const article = await prisma.article.findUnique({ where: { id } });
    if (!article) {
      return { success: false, message: "messages.articleNotFound" };
    }

    let imageUrl;

    if (imageFile && imageFile.size > 0) {
      imageUrl = await uploadImage({
        file: imageFile,
        folder: "articles",
        publicId: validation.data.translations[0].title,
      });
    }

    // publishedAt: We set a new publication date only if the article was not published and is now published.
    // If it was already published, we leave the original publication date as is.
    let publishedAt = article.publishedAt;
    if (validation.data.isPublished && !article.isPublished) {
      publishedAt = new Date();
    } else if (!validation.data.isPublished) {
      publishedAt = null;
    }

    await prisma.article.update({
      where: { id },
      data: {
        name,
        ...(imageUrl && { image: imageUrl }),
        isFeatured: validation.data.isFeatured,
        isPublished: validation.data.isPublished,
        publishedAt,
        articleTranslations: {
          upsert: validation.data.translations.map((translation) => ({
            where: {
              articleId_language: { articleId: id, language: locale },
            },
            update: {
              title: translation.title,
              excerpt: translation.excerpt,
              content: translation.content,
            },
            create: {
              language: locale,
              title: translation.title,
              excerpt: translation.excerpt,
              content: translation.content,
            },
          })),
        },
        category: validation.data.categoryId
          ? { connect: { id: validation.data.categoryId } }
          : { disconnect: true },
      },
    });

    revalidatePath(Routes.ADMIN_ARTICLES);

    return {
      success: true,
      message: "messages.articleUpdated",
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
