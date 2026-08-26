"use server";
import { signIn, signOut } from "@/auth";
import { generateVerificationToken } from "@/lib/generateToken";
import { sendVerificationEmail } from "@/lib/mail";
import prisma from "@/lib/prisma";
import { TServerActionResponse } from "@/lib/types";
import {
  loginSchema,
  registerSchema,
  TLoginSchema,
  TRegisterSchema,
} from "@/validation/auth";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";

// login
export const actionLogin = async (
  data: TLoginSchema,
): Promise<TServerActionResponse> => {
  const validation = loginSchema.safeParse(data);
  if (!validation.success)
    return { success: false, message: validation.error.issues[0].message };
  const { email, password } = validation.data;

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !user.email || !user.password)
      return { success: false, message: "validations.invalidEmailOrPassword" };

    if (!user.emailVerified) {
      const verificationToken = await generateVerificationToken(email);

      await sendVerificationEmail(
        verificationToken.email,
        verificationToken.token,
      );

      return { success: true, message: "messages.verifyEmailSend" };
    }

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (!result || result.error) {
      return { success: false, message: "validations.invalidEmailOrPassword" };
    }
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return {
            success: false,
            message: "validations.invalidEmailOrPassword",
          };
        default:
          return { success: false, message: "messages.error" };
      }
    }
    throw error;
  }
  return { success: true, message: "messages.successLogin" };
};

// register
export const actionRegister = async (
  data: TRegisterSchema,
): Promise<TServerActionResponse> => {
  const validation = registerSchema.safeParse(data);
  if (!validation.success)
    return { success: false, message: validation.error.issues[0].message };

  const { name, email, phone, password } = validation.data;
  try {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (user) return { success: false, message: "validations.email.exists" };
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);
    await prisma.user.create({
      data: {
        name,
        email,
        phone,
        password: hashPassword,
      },
    });

    const verificationToken = await generateVerificationToken(email);

    await sendVerificationEmail(
      verificationToken.email,
      verificationToken.token,
    );

    return { success: true, message: "messages.verifyEmailSend" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "messages.error" };
  }
};

// logout

export const actionLogout = async () => {
  await signOut();
};
