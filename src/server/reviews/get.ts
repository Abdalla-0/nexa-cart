"use server";

import prisma from "@/lib/prisma";
import { requireAdmin, requireDashboardAccess } from "../server-utils";
import { ReviewStatus } from "@/generated/prisma/enums";
import { Prisma } from "@/generated/prisma/client";
import { SortOption } from "../../lib/types";
import { revalidatePath } from "next/cache";
import { Routes } from "@/constants/enums";
import { AuthRequired } from "@/lib/utils";

type Pagination = {
  skip?: number;
  take?: number;
};

export async function actionGetProductReviews(
  productId: string,
  pagination?: Pagination,
) {
  try {
    const [reviews, totalCount] = await Promise.all([
      prisma.review.findMany({
        where: { productId },
        skip: pagination?.skip,
        take: pagination?.take,
        include: {
          user: { select: { name: true, image: true } },
          product: productId ? false : { select: { translations: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.review.count({
        where: { productId },
      }),
    ]);

    return { success: true, data: reviews, totalCount };
  } catch (error) {
    console.error("Fetch Reviews Error:", error);
    return {
      success: false,
      message: "shared.messages.error",
      data: [],
      totalCount: 0,
    };
  }
}

export async function actionGetTestimonilasReviews(limit: number = 5) {
  try {
    const reviews = await prisma.review.findMany({
      take: limit,
      orderBy: { rating: "desc" },
      include: {
        user: { select: { name: true } },
        product: {
          select: {
            translations: {
              where: { language: "en" },
              select: { title: true },
            },
          },
        },
      },
    });
    return { success: true, data: reviews };
  } catch (error) {
    console.error("Fetch Reviews Error:", error);
    return {
      success: false,
      message: "shared.messages.error",
      data: [],
    };
  }
}

interface GetReviewsProps {
  search?: string;
  pageNumber?: number;
  pageSize?: number;
  status?: ReviewStatus;
  rating?: number;
  sort?: SortOption;
}
export const actionGetAdminReviews = async ({
  search,
  pageNumber = 1,
  pageSize = 10,
  status,
  rating,
  sort,
}: GetReviewsProps) => {
  try {
    await requireDashboardAccess();

    const where: Prisma.ReviewWhereInput = {
      AND: [
        // Filter by search
        search
          ? {
              OR: [
                { comment: { contains: search, mode: "insensitive" } },
                { user: { name: { contains: search, mode: "insensitive" } } },
                {
                  product: {
                    translations: {
                      some: {
                        title: { contains: search, mode: "insensitive" },
                      },
                    },
                  },
                },
              ],
            }
          : {},
        // Filter by rating
        rating ? { rating: Number(rating) } : {},
        // Filter by status
        status ? { status: status } : {},
      ],
    };

    // 2. Pagination
    const skip = (pageNumber - 1) * pageSize;

    // 3. Fetching the reviews
    const [reviews, totalCount] = await Promise.all([
      prisma.review.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { [sort?.field || "createdAt"]: sort?.order || "desc" },
        include: {
          user: {
            select: {
              name: true,
              email: true,
              image: true,
            },
          },
          product: {
            select: {
              image: true,
              translations: {
                select: {
                  title: true,
                  language: true,
                },
              },
            },
          },
        },
      }),
      prisma.review.count({ where }),
    ]);

    return {
      success: true,
      data: reviews,
      totalCount,
      totalPages: Math.ceil(totalCount / pageSize),
    };
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "shared.messages.error",
    };
  }
};

// mark as read
export async function actionMarkAsRead(id: string) {
  try {
    await requireAdmin();

    await prisma.review.update({
      where: { id, isRead: false },
      data: { isRead: true },
    });
    revalidatePath(Routes.ADMIN_REVIEWS);
    return { success: true };
  } catch (error) {
    console.error("Error fetching contact:", error);
    return {
      success: false,
      message:
        error instanceof AuthRequired ? error.message : "forms.messages.error",
    };
  }
}
