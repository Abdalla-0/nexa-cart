"use server";

import prisma from "@/lib/prisma";
import { requireAdmin, requireUser } from "../server-utils";
import { revalidatePath } from "next/cache";
import { Routes } from "@/constants/enums";
import { AuthRequired } from "@/lib/utils";

export async function actionUserCancelOrder(orderId: string) {
  try {
    const user = await requireUser();

    // 1. We retrieve the order and make sure it belongs to this user and that its status allows cancellation.
    const order = await prisma.order.findFirst({
      where: { id: orderId, userId: user.id },
      include: { products: true },
    });

    if (!order)
      return { success: false, message: "shared.messages.orderNoutFound" };

    // Cancellation is prohibited if the shipment has been processed.
    if (
      order.status === "SHIPPED" ||
      order.status === "DELIVERED" ||
      order.status === "CANCELLED" ||
      order.paymentStatus === "PAID"
    ) {
      return {
        success: false,
        message: "shared.messages.cannotCancelOrder",
      };
    }

    // 2. Executing the transaction
    await prisma.$transaction(async (tx) => {
      // A. Order status update
      await tx.order.update({
        where: { id: orderId },
        data: { status: "CANCELLED", cancelReason: "USER_CANCELLED" },
      });

      // b. Returning products to the stock
      for (const item of order.products) {
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stock: { increment: item.quantity } },
          });
        } else {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { increment: item.quantity } },
          });
        }
      }
    });

    revalidatePath(Routes.PROFILE_ORDERS);
    revalidatePath(Routes.ADMIN_ORDERS);
    return { success: true, message: "shared.messages.orderCancelled" };
  } catch (error) {
    console.error("Cancel Order Error:", error);
    return {
      success: false,
      message:
        error instanceof AuthRequired ? error.message : "shared.messages.error",
    };
  }
}

export async function actionAdminCancelOrder(orderId: string) {
  try {
    await requireAdmin();

    // 1. We retrieve the order and make sure it belongs to this user and that its status allows cancellation.
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { products: true },
    });

    if (!order)
      return { success: false, message: "shared.messages.orderNoutFound" };

    // Cancellation is prohibited if the shipment has been processed.
    if (
      order.status === "SHIPPED" ||
      order.status === "DELIVERED" ||
      order.status === "CANCELLED"
    ) {
      return {
        success: false,
        message: "shared.messages.cannotCancelOrder",
      };
    }

    // 2. Executing the transaction
    await prisma.$transaction(async (tx) => {
      // A. Order status update
      await tx.order.update({
        where: { id: orderId },
        data: { status: "CANCELLED", cancelReason: "ADMIN_CANCELLED" },
      });

      // b. Returning products to the stock
      for (const item of order.products) {
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stock: { increment: item.quantity } },
          });
        } else {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { increment: item.quantity } },
          });
        }
      }
    });

    revalidatePath(Routes.PROFILE_ORDERS);
    revalidatePath(Routes.ADMIN_ORDERS);
    return { success: true, message: "shared.messages.orderCancelled" };
  } catch (error) {
    console.error("Cancel Order Error:", error);
    return {
      success: false,
      message:
        error instanceof AuthRequired ? error.message : "shared.messages.error",
    };
  }
}
