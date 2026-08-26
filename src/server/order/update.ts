// actions/orders.ts
"use server";

import prisma from "@/lib/prisma";

import { revalidatePath } from "next/cache";
import { Routes } from "@/constants/enums";
import { requireAdmin } from "../server-utils";
import { TOrderStatus, TPaymentStatus } from "@/lib/types";

export async function actionUpdateOrderStatus(
  orderId: string,
  newStatus: TOrderStatus,
) {
  try {
    await requireAdmin();
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      select: { id: true },
    });

    if (!order) {
      return {
        success: false,
        message: "shared.messages.orderNotFound",
      };
    }

    await prisma.order.update({
      where: { id: order?.id },
      data: { status: newStatus },
    });

    revalidatePath(Routes.ADMIN_ORDERS);
    return { success: true, message: "shared.messages.statusUpdated" };
  } catch (error) {
    console.error("Error updating order status:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "shared.messages.error",
    };
  }
}

export async function actionUpdatePaymentStatus(
  orderId: string,
  newStatus: TPaymentStatus,
) {
  try {
    await requireAdmin();

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      select: { id: true },
    });

    if (!order) {
      return {
        success: false,
        message: "shared.messages.orderNotFound",
      };
    }

    await prisma.order.update({
      where: { id: order.id },
      data: { paymentStatus: newStatus },
    });

    revalidatePath(Routes.ADMIN_ORDERS);
    return { success: true, message: "shared.messages.statusUpdated" };
  } catch (error) {
    console.error("Error updating order status:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "shared.messages.error",
    };
  }
}
