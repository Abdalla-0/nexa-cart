"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Routes } from "@/constants/enums";
import { isDemoAccount } from "@/demo.config";
import { Link, usePathname } from "@/i18n/navigation";
import {
  MessageCircle,
  Newspaper,
  Package,
  Package2,
  Settings2,
  SquaresExclude,
  Star,
  Users2Icon,
} from "lucide-react";
import { useTranslations } from "next-intl";
type Props = {
  unreadCounts: Record<string, number>;
  email: string | null | undefined;
};

const NavTabs = ({ unreadCounts, email }: Props) => {
  const pathname = usePathname();

  const t = useTranslations("admin.navTabs");

  const adminNavLinks = [
    {
      value: "products",
      href: Routes.ADMIN_PRODUCTS,
      icon: Package,
      title: t("products"),
    },
    {
      value: "categories",
      href: Routes.ADMIN_CATEGORIES,
      icon: SquaresExclude,
      title: t("categories"),
    },
    {
      value: "articles",
      href: Routes.ADMIN_ARTICLES,
      icon: Newspaper,
      title: t("articles"),
    },
    {
      value: "article-categories",
      href: Routes.ADMIN_ARTICLE_CATEGORIES,
      icon: SquaresExclude,
      title: t("articleCategories"),
    },
    {
      value: "messages",
      href: Routes.ADMIN_MESSAGES,
      icon: MessageCircle,
      title: t("messages"),
      unreadCount: unreadCounts.messages,
      adminOnly: true,
    },
    {
      value: "orders",
      href: Routes.ADMIN_ORDERS,
      icon: Package2,
      title: t("orders"),
      unreadCount: unreadCounts.orders,
    },
    {
      value: "reviews",
      href: Routes.ADMIN_REVIEWS,
      icon: Star,
      title: t("reviews"),
      unreadCount: unreadCounts.reviews,
    },
    {
      value: "users",
      href: Routes.ADMIN_USERS,
      icon: Users2Icon,
      title: t("users"),
      adminOnly: true,
    },
    {
      value: "settings",
      href: Routes.ADMIN_SETTINGS_GENERAL,
      matchPrefix: Routes.ADMIN_SETTINGS,
      icon: Settings2,
      title: t("settings"),
    },
  ];

  const visibleLinks = adminNavLinks.filter(
    (link) => !link.adminOnly || !isDemoAccount(email),
  );

  const getActiveTab = () => {
    const activeItem = visibleLinks.find((item) => {
      const prefix = item.matchPrefix || item.href;
      return pathname === prefix || pathname.startsWith(`${prefix}/`);
    });

    return activeItem?.value || "projects";
  };

  return (
    <Tabs value={getActiveTab()}>
      <TabsList className="p-3 gap-2 md:gap-4 rounded-2xl md:rounded-full flex-wrap">
        {visibleLinks.map((item, index) => (
          <TabsTrigger
            key={index}
            value={item.value}
            className={
              "text-base px-2 py-1 md:px-4 md:py-2 hover:bg-black/10 flex-0 transition-all duration-300"
            }
          >
            <Link href={item.href} className="flex items-center gap-2">
              <div className="relative">
                <item.icon className="size-5" />
                {item.unreadCount && item.unreadCount > 0 ? (
                  <span className="absolute bottom-2.5 end-2.5 bg-destructive text-gray-100 text-xs size-5 element-center rounded-full">
                    {item.unreadCount}
                  </span>
                ) : null}
              </div>
              {item.title}
            </Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};

export default NavTabs;
