import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import authConfig from "./auth.config";
import prisma from "./lib/prisma";

export const { handlers, signIn, signOut, auth } = NextAuth({
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.role = user.role;
        token.phone = user.phone;
        token.status = user.status;
      }

      const userFromDB = await prisma.user.findUnique({
        where: { id: token.sub },
        select: {
          role: true,
          status: true,
          phone: true,
          name: true,
          image: true,
        },
      });

      if (!userFromDB || userFromDB.status === "BANNED") {
        return null;
      }

      if (trigger === "update" && session) {
        token.role = userFromDB.role as string;
        token.name = userFromDB.name;
        token.phone = userFromDB.phone;
        token.picture = userFromDB.image;
        token.status = userFromDB.status;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        session.user.role = token.role as string;
        session.user.name = token.name;
        session.user.phone = token.phone as string;
        session.user.image = token.picture;
      }

      return session;
    },
    async signIn({ user, account }) {
      const userFromDB = await prisma.user.findUnique({
        where: { id: user.id },
        select: { emailVerified: true, status: true },
      });

      if (userFromDB?.status === "BANNED") return false;

      if (account?.provider === "credentials") {
        if (!userFromDB?.emailVerified) return false;
      }

      return true;
    },
  },
  events: {
    async linkAccount({ user }) {
      await prisma.user.update({
        where: { id: user.id },
        data: { emailVerified: new Date(), lastLoginAt: new Date() },
      });
    },
    async signIn({ user }) {
      if (user.id) {
        await prisma.user.update({
          where: { id: user.id },
          data: { lastLoginAt: new Date() },
        });
      }
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  adapter: PrismaAdapter(prisma as any),
  session: { strategy: "jwt" },
  ...authConfig,
});
