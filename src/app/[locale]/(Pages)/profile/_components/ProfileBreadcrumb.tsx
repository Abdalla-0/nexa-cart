// _components/ProfileBreadcrumb.tsx

"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { Routes } from "@/constants/enums";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export const profileNavigation = [
  {
    key: "profile",
    href: Routes.PROFILE,
    exact: true,
  },
  {
    key: "orders",
    href: Routes.PROFILE_ORDERS,
  },
  {
    key: "reviews",
    href: Routes.PROFILE_REVIEWS,
  },
  {
    key: "settings",
    href: Routes.PROFILE_SETTINGS,
  },
];

const ProfileBreadcrumb = () => {
  const pathname = usePathname();

  const t = useTranslations("profile.breadcrumb");

  const currentIndex = profileNavigation.findIndex((item) => {
    if ("exact" in item && item.exact) {
      return pathname === item.href;
    }

    return pathname.startsWith(item.href);
  });

  if (currentIndex === -1) {
    return null;
  }

  const currentItem = profileNavigation[currentIndex];
  if (currentItem.href === Routes.PROFILE) {
    return (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="md:text-2xl">
            <BreadcrumbPage>{t(currentItem.key)}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    );
  }
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {/* Profile */}
        <BreadcrumbItem className="hidden md:block">
          <BreadcrumbLink asChild>
            <Link href={Routes.PROFILE}>{t("profile")}</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator className="hidden md:block" />

        {/* Current page */}
        <BreadcrumbItem>
          <BreadcrumbPage>{t(currentItem.key)}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default ProfileBreadcrumb;
