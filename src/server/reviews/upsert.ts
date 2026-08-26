"use server";

import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import { reviewSchema, TReview } from "@/validation/review";
import { revalidatePath } from "next/cache";
import { requireUser } from "../server-utils";
import { AuthRequired } from "@/lib/utils";

export async function actionReviewHandler(
  data: TReview,
  productId: string,
  productSlug: string,
) {
  try {
    // 1. Check if the user is authenticated
    const user = await requireUser();
    const userId = user?.id;

    // 2. Validate the data
    const validation = reviewSchema.safeParse(data);
    if (!validation.success)
      return { success: false, message: validation.error.issues[0].message };
    
    // 3. Use Transaction to ensure that all steps are completed or fail together
    await prisma.$transaction(async (tx) => {
      // a- create or update review
      await tx.review.upsert({
        where: {
          userId_productId: {
            userId,
            productId,
          },
        },
        update: {
          rating: data.rating,
          comment: data.comment,
          productId,
          userId: userId,
        },
        create: {
          rating: data.rating,
          comment: data.comment,
          productId,
          userId: userId,
        },
      });

      // b- calculating the average rating
      const stats = await tx.review.aggregate({
        where: { productId },
        _avg: { rating: true },
        _count: { rating: true },
      });

      // c- update product rating and reviews count
      await tx.product.update({
        where: { id: productId },
        data: {
          averageRating: Math.round(stats._avg.rating ?? 0),
          reviewsCount: stats._count.rating,
        },
      });
    });

    // 4. Revalidate the page
    revalidatePath(`${Routes.SHOP}/${productSlug}`);
    return { success: true };
  } catch (error) {
    console.error("Review Error:", error);
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    return { success: false, message: "shared.messages.error" };
  }
}
