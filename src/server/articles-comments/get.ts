"use server";
import prisma from "@/lib/prisma";

export const actionGetArticleComments = async (
  articleId: string,
  { skip = 0, take = 5 }: { skip?: number; take?: number },
) => {
  try {
    const comments = await prisma.articleComment.findMany({
      where: { articleId },
      orderBy: { createdAt: "desc" },
      skip,
      take,
    });
    return { success: true, data: comments };
  } catch (error) {
    console.log(error);
    return { success: false, data: [] };
  }
};