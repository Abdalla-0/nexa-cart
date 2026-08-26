"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "../server-utils";
import { AuthRequired } from "@/lib/utils";
import { SortOption } from "@/lib/types";
import { UserRole } from "@/constants/enums";


type UserFilters = {
  pageNumber?: number;
  search?: string;
  pageSize?: number;
  sort?: SortOption;
};

export const actionGetUsers = async (filters: UserFilters) => {
  try {
    // 1. Ensure that the person requesting the data is an admin (Security First)
    await requireAdmin();

    const { pageNumber = 1, search = "", pageSize = 10, sort } = filters;
    const skip = (pageNumber - 1) * pageSize;

    // 2. search and filtering
    const where = {
      deletedAt: null,
      ...(search && {
        OR: [
          { name: { contains: search, mode: "insensitive" as const } },
          { email: { contains: search, mode: "insensitive" as const } },
          { phone: { contains: search, mode: "insensitive" as const } },
          ...(search.toUpperCase() === "ADMIN" ||
          search.toUpperCase() === "USER"
            ? [{ role: search.toUpperCase() as UserRole }]
            : []),
        ],
      }),
    };

    // 3. Executing the query in the database
    const [users, totalCount] = await prisma.$transaction([
      prisma.user.findMany({
        where,
        take: pageSize,
        skip: skip,
        orderBy: { [sort?.field || "createdAt"]: sort?.order || "desc" },
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          phone: true,
          role: true,
          status: true,
          createdAt: true,
          emailVerified: true,
          lastLoginAt: true,
          orders: true,
          reviews: true,
          _count: {
            select: { orders: true, reviews: true },
          },
        },
      }),
      prisma.user.count({ where }),
    ]);

    return {
      success: true,
      users,
      totalCount,
    };
  } catch (error) {
    console.error("Action Get Users Error:", error);
    return {
      success: false,
      message:
        error instanceof AuthRequired ? error.message : "shared.messages.error",
      users: [],
      totalCount: 0,
    };
  }
};

export const actionGetUserById = async (id: string) => {
  try {
    await requireAdmin();
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        image: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        lastLoginAt: true,
        createdAt: true,
        emailVerified: true,
        orders: true,
        reviews: true,
        _count: {
          select: { orders: true, reviews: true },
        },
      },
    });

    if (!user) {
      return {
        success: false,
        message: "shared.messages.userNotFound",
        user: null,
      };
    }
    return { success: true, user };
  } catch (error) {
    console.error("Action Get User Error:", error);
    return {
      success: false,
      message:
        error instanceof AuthRequired ? error.message : "shared.messages.error",
      user: null,
    };
  }
};
