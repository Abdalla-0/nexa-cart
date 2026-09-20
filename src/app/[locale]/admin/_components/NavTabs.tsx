"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Routes } from "@/constants/enums";
import { Link, usePathname } from "@/i18n/navigation";
import {
  MessageCircle,
  Newspaper,
  Package,
  Package2,
  Settings2,
  SquaresExclude,
  Star,
  Text,
  Users2Icon,
} from "lucide-react";
import { useTranslations } from "next-intl";
type Props = {
  unreadCounts: Record<string, number>; // Object مفتاحه اسم التاب وقيمته العدد
};

const NavTabs = ({ unreadCounts }: Props) => {
  const pathname = usePathname();

  const t = useTranslations("admin.navTabs");

  const tabTriggerData = [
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
    },
    {
      value: "settings",
      href: Routes.ADMIN_SETTINGS_GENERAL,
      icon: Settings2,
      title: t("settings"),
    },
  ];

  const getActiveTab = () => {
    const activeItem = tabTriggerData.find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
    );

    return activeItem?.value || "products";
  };

  return (
    <Tabs value={getActiveTab()}>
      <TabsList className="p-3 gap-2 md:gap-4 rounded-2xl md:rounded-full flex-wrap">
        {tabTriggerData.map((item, index) => (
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
