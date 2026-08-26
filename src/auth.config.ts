import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { loginSchema } from "./validation/auth";
import { TLoginSchema } from "@/validation/auth";
import bcrypt from "bcryptjs";
import type { NextAuthConfig } from "next-auth";
import prisma from "./lib/prisma";

export default {
  providers: [
    Credentials({
      async authorize(credentials) {
        try {
          const data = credentials as TLoginSchema;
          const validation = loginSchema.safeParse(data);

          if (validation.success) {
            const user = await prisma.user.findUnique({
              where: { email: data.email },
              select: {
                id: true,
                email: true,
                password: true,
                role: true,
                phone: true,
              },
            });

            if (!user || !user.password) return null;

            const isPasswordMatch = await bcrypt.compare(
              data.password,
              user.password,
            );

            if (isPasswordMatch) return user;
          }

          return null;
        } catch (error) {
          console.log(error);
          return null;
        }
      },
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
      authorization: {
        params: {
          prompt: "select_account",
        },
      },
    }),
  ],
} satisfies NextAuthConfig;
