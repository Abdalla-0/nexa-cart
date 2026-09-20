"use server";
import prisma from "@/lib/prisma";
import { Routes } from "@/constants/enums";
import { revalidatePath } from "next/cache";
import { commentSchema, TComment } from "@/validation/comment";

export const actionAddComment = async (
  data: TComment,
  articleId: string,
  articleSlug: string,
) => {
  try {
    const validation = commentSchema.safeParse(data);

    if (!validation.success) {
      return {
        success: false,
        message: validation.error.issues[0].message,
      };
    }

    await prisma.articleComment.create({
      data: {
        articleId,
        name: validation.data.name,
        email: validation.data.email,
        content: validation.data.content,
        status: "APPROVED",
      },
    });

    revalidatePath(`${Routes.BLOGS}/${articleSlug}`);

    return { success: true, message: "shared.messages.commentAdded" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
};
