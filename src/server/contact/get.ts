"use server";

import prisma from "@/lib/prisma";
import { PaginationParams } from "@/lib/types";
import { AuthRequired, getPaginationQuery } from "@/lib/utils";
import { requireAdmin } from "../server-utils";
import { revalidatePath } from "next/cache";
import { Routes } from "@/constants/enums";

export async function actionGetContactMessage(params: PaginationParams) {
  try {
    await requireAdmin();
    const { limit, page, skip, search } = getPaginationQuery(params);

    // make where object for not repetition
    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" } as const },
            { email: { contains: search, mode: "insensitive" } as const },
            { message: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {};

    const [messages, totalCount, unreadCount] = await Promise.all([
      prisma.contact.findMany({
        ...(limit && { take: limit }),
        ...(page && { skip: skip }),
        where,
        orderBy: { createdAt: "desc" },
      }),
      prisma.contact.count({ where }),
      prisma.contact.count({ where: { isRead: false } }),
      ,
    ]);

    const totalPages = Math.max(1, Math.ceil(totalCount / limit));
    return {
      success: true,
      data: messages,
      totalCount,
      totalPages,
      unreadCount,
    };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    console.error("Error fetching contact:", error);
    return { success: false, message: "forms.messages.error" };
  }
}

// mark as read
export async function actionMarkAsRead(id: string) {
  try {
    await requireAdmin();
    
    await prisma.contact.update({
      where: { id },
      data: { isRead: true },
    });
    revalidatePath(Routes.ADMIN_MESSAGES);
    return { success: true };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    console.error("Error fetching contact:", error);
    return { success: false, message: "forms.messages.error" };
  }
}
