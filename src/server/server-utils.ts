"use server";
import { auth } from "@/auth";
import { UserRole } from "@/constants/enums";
import { DEMO_EMAIL } from "@/constants/variables";
import prisma from "@/lib/prisma";
import { AuthRequired } from "@/lib/utils";

import { cache } from "react";

export async function requireUser() {
  const session = await auth();

  const userFromSession = session?.user;

  if (!userFromSession) throw new AuthRequired("shared.messages.haveToLogin");

  const user = await prisma.user.findUnique({
    where: { id: userFromSession.id },
  });

  if (!user) {
    throw new AuthRequired("forms.messages.unauthorized");
  }

  if (!user || user.deletedAt) {
    throw new AuthRequired("shared.messages.userDeleted");
  }

  if (user.status === "BANNED") {
    throw new AuthRequired("shared.messages.userBanned");
  }

  return user;
}

export async function requireDashboardAccess() {
  const user = await requireUser();

  const isDemo = user.email === DEMO_EMAIL;
  if (user.role !== UserRole.ADMIN && !isDemo) {
    throw new AuthRequired("shared.messages.forbidden");
  }

  return { user, isDemo };
}

export async function requireAdmin() {
  const user = await requireUser();

  if (user.role !== UserRole.ADMIN) {
    throw new AuthRequired(
      user.email === DEMO_EMAIL
        ? "demo.readOnlyMessage"
        : "shared.messages.forbidden",
    );
  }

  return user;
}

export const actionGetAdminNavCounts = async () => {
  try {
    await requireDashboardAccess();

    const [unreadMessages, unreadReviews, unreadOrders] = await Promise.all([
      // Unread messages
      prisma.contact.count({
        where: { isRead: false },
      }),
      // Unread reviews
      prisma.review.count({
        where: { isRead: false },
      }),
      // Unread orders
      prisma.order.count({ where: { status: "PENDING" } }),
    ]);

    return {
      success: true,
      data: {
        messages: unreadMessages || 0,
        reviews: unreadReviews || 0,
        orders: unreadOrders || 0,
      },
    };
  } catch (error) {
    console.error("Error fetching admin nav counts:", error);

    return {
      success: false,
      message: error instanceof Error ? error.message : "shared.messages.error",
      data: {
        messages: 0,
        reviews: 0,
        orders: 0,
      },
    };
  }
};

export const getPublicSettings = cache(async (locale: string) => {
  try {
    const settings = await prisma.siteSettings.findUnique({
      where: { id: 1 },
      include: {
        translations: {
          where: { language: locale },
          select: { siteName: true, siteDescription: true },
        },
      },
    });

    if (!settings) return null;

    return {
      logoUrl: settings.logoUrl,
      faviconUrl: settings.faviconUrl,
      contactEmail: settings.contactEmail,
      contactPhone: settings.contactPhone,
      siteName:
        settings.translations[0]?.siteName || "Etry: Online Perfume Store",
      siteDescription:
        settings.translations[0]?.siteDescription ||
        "The best place to find the best perfumes.",
    };
  } catch (error) {
    console.error("Error fetching public settings:", error);
    return null;
  }
});

export async function getMaintenanceMode() {
  const settings = await prisma.siteSettings.findFirst({
    select: {
      isMaintenanceMode: true,
    },
  });

  return settings?.isMaintenanceMode ?? false;
}

export const getFinancialSettings = cache(async () => {
  const settings = await prisma.financialSettings.findUnique({
    where: { id: 1 },
  });
  return (
    settings || {
      deliveryFee: 100,
      freeDeliveryLimit: 0,
      taxPercentage: 0,
      currencyCode: "EGP",
    }
  );
});
export const getCurrencyCode = cache(async () => {
  const currencyCode = await prisma.financialSettings.findUnique({
    where: { id: 1 },
    select: { currencyCode: true },
  });
  return currencyCode?.currencyCode || "EGP";
});
