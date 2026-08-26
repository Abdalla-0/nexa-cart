"use server";

import { generateResetPasswordToken } from "@/lib/generateToken";
import { sendResetPasswordEmail } from "@/lib/mail";
import prisma from "@/lib/prisma";
import { TServerActionResponse } from "@/lib/types";
import {
  forgotPasswordSchema,
  TResetPasswordSchema,
  TForgotPasswordSchema,
  resetPasswordSchema,
} from "@/validation/auth";
import bcrypt from "bcryptjs";

// verify email
export const actionVerifyEmail = async (
  token: string,
): Promise<TServerActionResponse> => {
  try {
    if (!token)
      return { success: false, message: "forms.messages.tokenNotFound" };

    const verificationToken = await prisma.verificationToken.findUnique({
      where: { token },
    });

    if (!verificationToken)
      return { success: false, message: "forms.messages.tokenNotFound" };

    const isExpired = new Date(verificationToken.expires) < new Date();

    if (isExpired)
      return { success: false, message: "forms.messages.tokenExpired" };

    const user = await prisma.user.findUnique({
      where: { email: verificationToken.email },
      select: { id: true, emailVerified: true },
    });

    if (!user)
      return { success: false, message: "forms.messages.userNotFound" };

    if (user.emailVerified)
      return { success: true, message: "forms.messages.alreadyVerified" };

    await prisma.$transaction([
      prisma.user.update({
        where: { id: user.id },
        data: { emailVerified: new Date() },
      }),
      prisma.verificationToken.delete({ where: { id: verificationToken.id } }),
    ]);

    return { success: true, message: "forms.messages.successVerify" };
  } catch (error) {
    console.error(
      "Verification Error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return { success: false, message: "forms.messages.error" };
  }
};

// forgot password
export const actionForgotPassword = async (
  data: TForgotPasswordSchema,
): Promise<TServerActionResponse> => {
  try {
    const validation = forgotPasswordSchema.safeParse(data);
    if (!validation.success)
      return { success: false, message: validation.error.issues[0].message };

    const { email } = validation.data;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user)
      return { success: false, message: "forms.messages.userNotFound" };

    const resetPasswordToken = await generateResetPasswordToken(email);

    await sendResetPasswordEmail(
      resetPasswordToken.email,
      resetPasswordToken.token,
    );

    return { success: true, message: "forms.messages.resetPasswordSend" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "forms.messages.error" };
  }
};

// reset password
export const actionResetPassword = async (
  data: TResetPasswordSchema,
): Promise<TServerActionResponse> => {
  try {
    const validation = resetPasswordSchema.safeParse(data);
    if (!validation.success)
      return { success: false, message: validation.error.issues[0].message };

    const { password, token } = validation.data;

    const resetPasswordToken = await prisma.resetPasswordToken.findUnique({
      where: { token },
    });

    if (!resetPasswordToken)
      return { success: false, message: "forms.messages.tokenNotFound" };

    const isExpired = new Date(resetPasswordToken.expires) < new Date();

    if (isExpired)
      return { success: false, message: "forms.messages.tokenExpired" };

    const user = await prisma.user.findUnique({
      where: { email: resetPasswordToken.email },
    });

    if (!user)
      return { success: false, message: "forms.messages.userNotFound" };

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashPassword },
    });

    await prisma.resetPasswordToken.delete({
      where: { id: resetPasswordToken.id },
    });
    return { success: true, message: "forms.messages.successResetPassword" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "forms.messages.error" };
  }
};

// two step verification
// export const actionToggleTwoStep = async (
//   userId: string,
//   isEnabled: boolean,
// ): Promise<TServerActionResponse> => {

//   try {
//     await prisma.user.update({
//       where: { id: userId },
//       data: { isTwoStepEnabled: isEnabled },
//     });
//     return {
//       success: true,
//       message: isEnabled
//         ? "messages.twoStep.enabled"
//         : "messages.twoStep.disabled",
//     };
//   } catch (error) {
//     console.log(error);
//     return { success: false, message: "messages.error" };
//   }
// };
