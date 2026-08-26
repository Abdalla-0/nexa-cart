"use server";

import { auth } from "@/auth";
import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import { AuthRequired } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../server-utils";

export async function actionUserDeleteReview(
  productId: string,
  productSlug: string,
) {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) return { success: false, message: "messages.userNotFound" };

    await prisma.$transaction(async (tx) => {
      // 1. delete review
      await tx.review.delete({
        where: {
          userId_productId: { userId, productId },
        },
      });

      // 2. recalculating the average rating
      const stats = await tx.review.aggregate({
        where: { productId },
        _avg: { rating: true },
        _count: { rating: true },
      });

      // 3. update product
      await tx.product.update({
        where: { id: productId },
        data: {
          averageRating: Math.round(stats._avg.rating ?? 0),
          reviewsCount: stats._count.rating,
        },
      });
    });

    revalidatePath(`${Routes.SHOP}/${productSlug}`);
    return { success: true, message: "shared.messages.reviewDeleted" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
}

export const actionAdminDeleteReviews = async (ids: string[]) => {
  try {
    await requireAdmin();
    if (!ids || ids.length === 0) {
      return {
        success: false,
        message: "admin.messages.noIdsProvided",
      };
    }

    const deleteBatch = await prisma.review.deleteMany({
      where: {
        id: { in: ids },
      },
    });

    if (deleteBatch.count === 0) {
      return { success: false, message: "admin.messages.reviewNotFound" };
    }

    revalidatePath(Routes.ADMIN_REVIEWS);

    return {
      success: true,
      message:
        ids.length > 1
          ? "admin.messages.reviewsDeleted"
          : "admin.messages.reviewDeleted",
    };
  } catch (error) {
    console.error("Error fetching review:", error);
    return {
      success: false,
      message:
        error instanceof AuthRequired ? error.message : "shared.messages.error",
    };
  }
};
