"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "../server-utils";
import { AuthRequired } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { Routes } from "@/constants/enums";

export const actionDeleteContactMessages = async (ids: string[]) => {
  try {
    await requireAdmin();
    if (!ids || ids.length === 0) {
      return {
        success: false,
        message: "admin.messages.noIdsProvided",
      };
    }

    const deleteBatch = await prisma.contact.deleteMany({
      where: {
        id: { in: ids },
      },
    });

    if (deleteBatch.count === 0) {
      return { success: false, message: "admin.messages.messageNotFound" };
    }

    revalidatePath(Routes.ADMIN_MESSAGES);

    return {
      success: true,
      message:
        ids.length > 1
          ? "admin.messages.messagesDeleted"
          : "admin.messages.messageDeleted",
    };
  } catch (error) {
    if (error instanceof AuthRequired) {
      return {
        success: false,
        message: error.message,
      };
    }
    console.error("Error fetching contact:", error);
    return { success: false, message: "shared.messages.error" };
  }
};
