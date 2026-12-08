import { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { SortOption } from "@/lib/types";
import {
  requireDashboardAccess,
  requireUser
} from "../server-utils";

type Props = {
  limit?: number;
  pageNumber?: number;
  search?: string;
  sort?: SortOption;
};

export async function actionGetUserOrders(options: Props = {}) {
  const {
    limit = 10,
    pageNumber = 1,
    search,
    sort = { field: "createdAt", order: "desc" },
  } = options;
  try {
    const user = await requireUser();
    const where: Prisma.OrderWhereInput = {
      userId: user.id,
      status: { not: "CANCELLED" },
      ...(search && {
        OR: [
          { id: { contains: search, mode: "insensitive" } },
          {
            products: {
              some: {
                productName: { contains: search, mode: "insensitive" },
              },
            },
          },
        ],
      }),
    };
    const [orders, totalCount] = await Promise.all([
      prisma.order.findMany({
        where,
        ...(pageNumber && limit && { skip: (pageNumber - 1) * limit }),
        ...(limit && { take: limit }),
        orderBy: { [sort.field]: sort.order },
        include: {
          products: {
            select: {
              productId: true,
              productName: true,
              productImage: true,
              quantity: true,
              priceAtPurchase: true,
              discountPerUnit: true,
              variantOption: true,
              variantLabel: true,
            },
          },
          _count: { select: { products: true } },
        },
      }),
      prisma.order.count({ where }),
    ]);
    return { success: true, data: orders, totalCount };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
}

export const actionGetUserOrder = async (orderId: string) => {
  try {
    await requireUser();
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        products: {
          select: {
            productId: true,
            productName: true,
            productImage: true,
            quantity: true,
            priceAtPurchase: true,
            discountPerUnit: true,
            variantOption: true,
            variantLabel: true,
          },
        },
        _count: { select: { products: true } },
      },
    });
    return { success: true, data: order };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
};

export async function actionGetAdminOrders(options: Props = {}) {
  const {
    limit = 10,
    pageNumber = 1,
    search,
    sort = { field: "createdAt", order: "desc" },
  } = options;
  try {
    await requireDashboardAccess();
    const where: Prisma.OrderWhereInput = {
      ...(search && {
        OR: [
          { orderNumber: { contains: search, mode: "insensitive" } },
          {
            products: {
              some: {
                productName: { contains: search, mode: "insensitive" },
              },
            },
          },
        ],
      }),
    };
    const [orders, totalCount] = await Promise.all([
      prisma.order.findMany({
        where,
        ...(pageNumber && limit && { skip: (pageNumber - 1) * limit }),
        ...(limit && { take: limit }),
        orderBy: { [sort.field]: sort.order },
        include: {
          user: {
            select: { image: true, name: true, email: true, phone: true },
          },
          products: {
            select: {
              productId: true,
              productName: true,
              productImage: true,
              quantity: true,
              priceAtPurchase: true,
              discountPerUnit: true,
              variantOption: true,
              variantLabel: true,
            },
          },
          _count: { select: { products: true } },
        },
      }),
      prisma.order.count({ where }),
    ]);
    return { success: true, data: orders, totalCount };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
}

export const actionGetAdminOrder = async (orderId: string) => {
  try {
    await requireDashboardAccess();
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        user: {
          select: { image: true, name: true, email: true, phone: true },
        },
        products: {
          select: {
            productId: true,
            productName: true,
            productImage: true,
            quantity: true,
            priceAtPurchase: true,
            discountPerUnit: true,
            variantOption: true,
            variantLabel: true,
          },
        },
        _count: { select: { products: true } },
      },
    });
    return { success: true, data: order };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
};
