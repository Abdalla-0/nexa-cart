"use server";

import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import {
  financialSettingsSchema,
  TFinancialSettingsSchema,
} from "@/validation/settings";
import { revalidatePath } from "next/cache";
import { requireAdmin, requireDashboardAccess } from "../server-utils";
import { AuthRequired } from "@/lib/utils";

export async function actionGetFinancialSettings() {
  try {
    await requireDashboardAccess();
    const settings = await prisma.financialSettings.findUnique({
      where: { id: 1 },
      select: {
        deliveryFee: true,
        freeDeliveryLimit: true,
        taxPercentage: true,
        currencyCode: true,
      },
    });

    if (!settings) return { success: true, data: undefined };

    const formattedData: TFinancialSettingsSchema = {
      deliveryFee: settings.deliveryFee,
      freeDeliveryLimit: settings.freeDeliveryLimit,
      taxPercentage: settings.taxPercentage,
      currencyCode: settings.currencyCode,
    };

    return { success: true, data: formattedData };
  } catch (error) {
    console.error("Get Shipping Settings Error:", error);
    return {
      success: false,
      message:
        error instanceof AuthRequired ? error.message : "shared.messages.error",
    };
  }
}

export async function actionUpdateFinancialSettings(
  data: TFinancialSettingsSchema,
) {
  try {
    await requireAdmin();

    const validatedData = financialSettingsSchema.safeParse(data);
    if (!validatedData.success) {
      return { success: false, message: validatedData.error.issues[0].message };
    }

    await prisma.financialSettings.upsert({
      where: { id: 1 },
      update: {
        deliveryFee: validatedData.data.deliveryFee,
        freeDeliveryLimit: validatedData.data.freeDeliveryLimit,
        taxPercentage: validatedData.data.taxPercentage,
        currencyCode: validatedData.data.currencyCode,
      },
      create: {
        id: 1,
        deliveryFee: validatedData.data.deliveryFee,
        freeDeliveryLimit: validatedData.data.freeDeliveryLimit,
        taxPercentage: validatedData.data.taxPercentage,
        currencyCode: validatedData.data.currencyCode,
      },
    });

    revalidatePath(Routes.ADMIN_SETTINGS);
    revalidatePath(Routes.CART);
    revalidatePath(Routes.CHECKOUT);

    return {
      success: true,
      message: "shared.messages.shippingSettingsUpdated",
    };
  } catch (error) {
    console.error("Shipping Settings Update Error:", error);
    return {
      success: false,
      message:
        error instanceof AuthRequired ? error.message : "shared.messages.error",
    };
  }
}
