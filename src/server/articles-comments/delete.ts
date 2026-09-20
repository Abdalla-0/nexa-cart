"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "../server-utils";
import { AuthRequired } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { Routes } from "@/constants/enums";

export const actionDeleteArticleComments = async (ids: string[]) => {
  try {
    await requireAdmin();

    if (!ids || ids.length === 0) {
      return { success: false, message: "admin.messages.noIdsProvided" };
    }

    const deleteBatch = await prisma.articleComment.deleteMany({
      where: {
        id: { in: ids },
      },
    });

    if (deleteBatch.count === 0) {
      return { success: false, message: "admin.messages.commentNotFound" };
    }

    revalidatePath(Routes.ADMIN_ARTICLE_COMMENTS);
    revalidatePath(Routes.BLOGS);

    return {
      success: true,
      message:
        ids.length > 1
          ? "admin.messages.commentsDeleted"
          : "admin.messages.commentDeleted",
    };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return { success: false, message: error.message };
    }
    console.error("Error deleting comments:", error);
    return { success: false, message: "shared.messages.error" };
  }
};
