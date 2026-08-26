"use server";

import prisma from "@/lib/prisma";
import { requireUser } from "../server-utils";

export async function actionGetUserProductReview(productId: string) {
  try {
    const user = await requireUser();
    const userId = user?.id;
    const review = await prisma.review.findUnique({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
      select: {
        rating: true,
        comment: true,
      },
    });
    return review;
  } catch (error) {
    console.error("Error fetching user review:", error);
    return null;
  }
}
