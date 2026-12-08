"use server";
import prisma from "@/lib/prisma";
import {
  TChangePasswordSchema,
  changePasswordSchema,
} from "@/validation/profile";
import bcrypt from "bcryptjs";
import { requireUser } from "../server-utils";
import { isDemoAccount } from "@/demo.config";

export const actionChangePassword = async (data: TChangePasswordSchema) => {
  try {
    const user = await requireUser();
    const userId = user?.id;

    if (isDemoAccount(user.email)) {
      return {
        success: false,
        message: "demo.readOnlyMessage",
      };
    }

    const validation = changePasswordSchema.safeParse(data);
    if (!validation.success)
      return { success: false, message: validation.error.issues[0].message };

    const userFromDB = await prisma.user.findUnique({
      where: { id: userId },
      select: { password: true },
    });
    if (!userFromDB || !userFromDB.password)
      return { success: false, message: "messages.passwordNotSet" };

    const { currentPassword, newPassword } = validation.data;
    const isPasswordMatch = await bcrypt.compare(
      currentPassword,
      userFromDB.password!,
    );

    if (!isPasswordMatch)
      return { success: false, message: "messages.invalidCurrentPassword" };

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(newPassword, salt);

    await prisma.user.update({
      where: { id: userId },
      data: { password: hashPassword },
    });

    await prisma.session.deleteMany({
      where: { userId },
    });

    return { success: true, message: "messages.successChangePassword" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "messages.error" };
  }
};
