"use server";

import prisma from "@/lib/prisma";
import { checkoutSchema, TCheckoutSchema } from "@/validation/checkout";
import { revalidatePath } from "next/cache";
import { getFinancialSettings, requireUser } from "../server-utils";
import { Routes } from "@/constants/enums";
import { AuthRequired } from "@/lib/utils";
import { customAlphabet } from "nanoid";

export async function actionCreateOrder(
  checkoutData: TCheckoutSchema,
  cartData: {
    productId: string;
    variantId: string | null;
    quantity: number | undefined;
    locale: string;
  }[],
) {
  try {
    const user = await requireUser();

    const validation = checkoutSchema.safeParse(checkoutData);

    if (!validation.success)
      return { success: false, message: validation.error.issues[0].message };

    // 1. Retrieve complete data (products and their variants)
    const dbProducts = await prisma.product.findMany({
      where: { id: { in: cartData.map((i) => i.productId) } },
      include: {
        variants: true,
        translations: { select: { title: true, language: true } },
      },
    });

    const financial = await getFinancialSettings();

    let subTotal = 0;
    let totalDiscount = 0;

    const outOfStockItems: string[] = [];
    const notFoundItems: string[] = [];

    // 2. Preparing Order Items data and calculating the price
    const orderItemsData = cartData.map((item) => {
      const product = dbProducts.find((p) => p.id === item.productId);
      if (!product) {
        notFoundItems.push(`Unknown Product (ID: ${item.productId})`);
        return null;
      }
      const productTitle =
        product.translations.find((t) => t.language === item.locale)?.title ||
        product.translations[0]?.title;
      const originalPrice = product.price;
      const discountPerUnit = product.discount || 0;
      const priceAfterDiscount = originalPrice - discountPerUnit;

      let finalPricePerUnit = priceAfterDiscount;
      let currentStock = product.stock;
      let variantLabel = null;

      if (item.variantId) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (!variant) throw new Error("Selected Size not found");

        const variantBasePrice = variant.price || originalPrice;
        finalPricePerUnit = variantBasePrice - discountPerUnit;
        currentStock = variant.stock;
        variantLabel = variant.optionLabel || variant.option;
      }

      if (currentStock < (item.quantity || 1)) {
        outOfStockItems.push(
          productTitle + (variantLabel ? ` (${variantLabel})` : ""),
        );
        return null;
      }

      subTotal += finalPricePerUnit * (item.quantity || 1);
      totalDiscount += discountPerUnit * (item.quantity || 1);

      return {
        productId: item.productId,
        variantId: item.variantId || null,
        quantity: item.quantity,
        priceAtPurchase: finalPricePerUnit,
        discountPerUnit,
        productTitle,
        productImage: product.image,
        variantLabel: variantLabel,
      };
    });

    const isFreeDelivery =
      financial.freeDeliveryLimit > 0 &&
      subTotal >= financial.freeDeliveryLimit;
    const deliveryFee = isFreeDelivery ? 0 : financial.deliveryFee;
    const taxAmount = (subTotal * financial.taxPercentage) / 100;
    const finalAmountToPay = subTotal + deliveryFee + taxAmount;

    const nanoid = customAlphabet("1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ", 8);
    const orderNumber = `ORD-${nanoid()}`;

    if (notFoundItems.length > 0) {
      return {
        success: false,
        message: `Sorry, item(s) are no longer available: ${notFoundItems.join(", ")}`,
      };
    }

    if (outOfStockItems.length > 0) {
      return {
        success: false,
        message: `Sorry, item(s) just ran out of stock: ${outOfStockItems.join(", ")}`,
      };
    }

    const finalOrderItems = orderItemsData.filter(
      (item): item is NonNullable<typeof item> => item !== null,
    );

    // 3. Before creating the order, looking for a "twin" order for this user in the last 5 minutes.
    const recentDuplicateOrder = await prisma.order.findFirst({
      where: {
        userId: user.id,
        status: "PENDING",
        totalPrice: finalAmountToPay,
        paymentMethod: validation.data.paymentMethod,
        createdAt: { gte: new Date(Date.now() - 5 * 60 * 1000) }, // 5 minutes
      },
      include: { products: true },
    });

    // 4. If we find an exact match order in the last 5 minutes, we renew it.
    if (recentDuplicateOrder) {
      if (validation.data.paymentMethod === "CARD") {
        return {
          success: true,
          orderNumber: recentDuplicateOrder.orderNumber,
          url: `/api/checkout?orderId=${recentDuplicateOrder.id}`,
        };
      }
      return {
        success: true,
        message: "checkoutPage.messages.success",
        orderNumber: recentDuplicateOrder.orderNumber,
      };
    }

    // 5. Creating the order
    const newOrder = await prisma.$transaction(async (tx) => {
      // 1. Creating the main order
      const order = await tx.order.create({
        data: {
          orderNumber,
          userId: user.id,
          userEmail: user.email!,
          phone: validation.data.phone,
          street: validation.data.address,
          city: validation.data.city,
          country: validation.data.state,
          postalCode: validation.data.zipCode,
          subTotal: subTotal,
          discount: totalDiscount,
          deliveryFee: deliveryFee,
          totalPrice: finalAmountToPay,
          tax: taxAmount,
          taxPercentage: financial.taxPercentage,
          currencyCode: financial.currencyCode,
          status: "PENDING",
          paymentMethod: validation.data.paymentMethod,
          products: {
            create: finalOrderItems.map((item) => ({
              quantity: item.quantity as number,
              priceAtPurchase: item.priceAtPurchase,
              discountPerUnit: item.discountPerUnit,
              productName: item.productTitle,
              productImage: item.productImage,
              variantLabel: item.variantLabel,
              product: { connect: { id: item.productId } },
              ...(item.variantId && {
                variant: { connect: { id: item.variantId } },
              }),
            })),
          },
        },
      });

      // 2. update stock for each item
      for (const item of cartData) {
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stock: { decrement: item.quantity } },
          });
        } else {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { decrement: item.quantity } },
          });
        }
      }

      return order;
    });
    if (validation.data.paymentMethod === "CARD") {
      return {
        success: true,
        orderNumber: newOrder.orderNumber,
        url: `/api/checkout?orderId=${newOrder.id}`,
      };
    }
    // 6. refresh the profile page
    revalidatePath(Routes.PROFILE_ORDERS);
    return {
      success: true,
      message: "checkoutPage.messages.success",
      orderNumber: newOrder.orderNumber,
    };
  } catch (error) {
    console.error("Order Action Error:", error);
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    return { success: false, message: "shared.messages.error" };
  }
}
