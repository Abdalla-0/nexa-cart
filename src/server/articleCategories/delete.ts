"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "../server-utils";
import { AuthRequired } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { Routes } from "@/constants/enums";

export const actionDeleteArticleCategories = async (ids: string[]) => {
  try {
    await requireAdmin();

    if (!ids || ids.length === 0) {
      return { success: false, message: "admin.messages.noIdsProvided" };
    }

    const deleteBatch = await prisma.articleCategory.deleteMany({
      where: {
        id: { in: ids },
      },
    });

    if (deleteBatch.count === 0) {
      return { success: false, message: "admin.messages.categoryNotFound" };
    }

    revalidatePath(Routes.ADMIN_ARTICLE_CATEGORIES);
    revalidatePath(Routes.ROOT);

    return {
      success: true,
      message:
        ids.length > 1
          ? "admin.messages.categoriesDeleted"
          : "admin.messages.categoryDeleted",
    };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return { success: false, message: error.message };
    }
    console.error("Error deleting categories:", error);
    return { success: false, message: "shared.messages.error" };
  }
};
