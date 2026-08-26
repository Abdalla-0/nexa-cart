"use client";

import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Routes } from "@/constants/enums";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  LogOut,
  RefreshCcw,
  Settings,
  Star
} from "lucide-react";
import { useTranslations } from "next-intl";

const NavMenu = () => {
  const pathname = usePathname();
  const t = useTranslations("profile.menu");

  const isActive = (href: string, exact?: boolean) => {
    if (exact) {
      return pathname === href;
    }

    return pathname.startsWith(href);
  };

  const profileNavigation = [
    {
      href: Routes.PROFILE,
      icon: LayoutDashboard,
      title: t("dashboard"),
      exact: true,
    },
    {
      href: Routes.PROFILE_ORDERS,
      icon: RefreshCcw,
      title: t("orders"),
    },
    {
      href: Routes.PROFILE_REVIEWS,
      icon: Star,
      title: t("reviews"),
    },
    {
      href: Routes.PROFILE_SETTINGS,
      icon: Settings,
      title: t("settings"),
    },
  ];

  return (
    <SidebarContent>
      <SidebarGroup className="p-0">
        <SidebarGroupContent>
          <SidebarMenu className="gap-0">
            {profileNavigation.map((item) => {
              const active = isActive(item.href, item.exact);

              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={active}
                    className={cn(
                      "flex items-center gap-3 px-5 py-6 font-medium transition-all rounded-none",
                      active
                        ? "bg-primary/10 text-primary border-s-4 border-s-primary font-semibold"
                        : "hover:bg-primary/10",
                    )}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}

            <SidebarMenuItem className="mt-auto">
              <SidebarMenuButton
                type="button"
                className="rounded-none px-5 py-6 hover:text-destructive hover:bg-destructive/10 transition-all"
              >
                <LogOut />
                <span>{t("logout")}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
};

export default NavMenu;
