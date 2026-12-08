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

  const navLinks = NavItems.filter(
    (item) => !item.adminOnly || session.data?.user?.role === UserRole.ADMIN,
  );

  return (
    <ul className="hidden sm:flex gap-6">
      {navLinks.map((item) => {
        const isActive =
          item.href === Routes.ROOT
            ? pathname === item.href
            : pathname.startsWith(item.href);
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
    </ul>
  );
};

export default Navbar;
