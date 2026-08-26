"use server";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { Routes } from "@/constants/enums";

export async function actionToggleUserWishlist(productId: string) {
  try {
    // Check if the user is authenticated
    const session = await auth();

    const userId = session?.user?.id;

    if (!userId) return { success: false, message: "haveToLogin" };

    // Check if the product exists
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) return { success: false, message: "productNotFound" };

    // Check if the product is already in the wishlist
    const existing = await prisma.wishlist.findUnique({
      where: {
        userId_productId: { userId, productId },
      },
    });

    if (existing) {
      // if exists -> remove
      await prisma.wishlist.delete({
        where: {
          userId_productId: { userId, productId },
        },
      });
      revalidatePath(Routes.WISHLIST);
      return {
        success: true,
        message: "removedFromWishlist",
        isLiked: false,
      };
    } else {
      // if not exists -> add
      await prisma.wishlist.create({
        data: { userId, productId },
      });
      revalidatePath(Routes.WISHLIST);
      return {
        success: true,
        message: "addedToWishlist",
        isLiked: true,
      };
    }
  } catch (error) {
    console.error("Wishlist Error:", error);
    return { success: false, message: "error" };
  }
}
