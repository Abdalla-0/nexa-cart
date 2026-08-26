"use client";
import { NavItems } from "@/constants/data";
import { Routes, UserRole } from "@/constants/enums";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";

const Navbar = () => {
  const t = useTranslations("shared.pages");
  const pathname = usePathname();
  const session = useSession();
  const isAdminRoute = pathname.startsWith(Routes.ADMIN);

  return (
    <ul className="hidden sm:flex gap-6">
      {NavItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <li key={item.key}>
            <Link
              href={item.href}
              className={cn("nav-link", isActive && "text-background!")}
            >
              {t(item.key)}
            </Link>
          </li>
        );
      })}
      {session.data?.user?.role === UserRole.ADMIN && (
        <li>
          <Link
            href={Routes.ADMIN_PRODUCTS}
            className={cn("nav-link", isAdminRoute && "text-background!")}
          >
            {t("dashboard")}
          </Link>
        </li>
      )}
    </ul>
  );
};

export default Navbar;
