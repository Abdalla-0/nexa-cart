import prisma from "@/lib/prisma";
import { requireUser } from "../server-utils";

export async function getUserStats() {
  try {
    const user = await requireUser();

    const [activeCount, wishlistCount, totalCount] = await Promise.all([
      // 1. Active orders count
      prisma.order.count({
        where: {
          userId: user.id,
          status: {
            in: ["PENDING", "PROCESSING", "SHIPPED"],
          },
        },
      }),

      // 2. Wishlist count
      prisma.wishlist.count({
        where: { userId: user.id },
      }),

      // 3. Orders count
      prisma.order.count({
        where: { userId: user.id },
      }),
    ]);

    return {
      success: true,
      data: { activeCount, wishlistCount, totalCount },
    };
  } catch (error) {
    console.error("Error fetching user stats:", error);
    return {
      success: false,
      data: { activeCount: 0, wishlistCount: 0, totalCount: 0 },
      message: "shared.messages.error",
    };
  }
}

export async function actionGetUserReviews() {
  try {
    const user = await requireUser();
    const userId = user?.id;
    const reviews = await prisma.review.findMany({
      where: { userId },
      include: {
        product: { select: { slug: true, image: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return { success: true, data: reviews };
  } catch (error) {
    console.error("Error fetching user reviews:", error);
    return { success: false, message: "shared.messages.error", data: [] };
  }
}
