"use server";

import { auth } from "@/auth";
import prisma from "@/lib/prisma";

// server/wishlist/get.ts
export async function actionGetUserWishlist(
  locale: string,
  pageNumber: number = 1,
  limit: number = 4,
) {
  const session = await auth();
  if (!session?.user) return { products: [], totalPages: 0 };

  const skip = (pageNumber - 1) * limit;

  const [products, totalCount] = await Promise.all([
    prisma.product.findMany({
      where: {
        wishlist: { some: { userId: session.user.id } },
      },
      include: {
        translations: { where: { language: locale } },
        categories: {
          include: {
            category: {
              include: { translations: { where: { language: locale } } },
            },
          },
        },
        variants: true,
      },
      skip: skip,
      take: limit,
    }),
    prisma.wishlist.count({ where: { userId: session.user.id } }),
  ]);

  const productsWithLike = products.map((p) => ({ ...p, isLiked: true }));

  return {
    products: productsWithLike,
    totalPages: Math.ceil(totalCount / limit),
    totalCount,
  };
}

export async function actionGetWishlistCount(userId: string) {
  try {
    const wishlistCount = await prisma.wishlist.count({
      where: { userId },
    });
    return wishlistCount;
  } catch (error) {
    console.error("Error fetching wishlist count:", error);
    return 0;
  }
}
