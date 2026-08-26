"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Routes } from "@/constants/enums";
import { Link, usePathname } from "@/i18n/navigation";
import { Home, SettingsIcon, TruckElectric } from "lucide-react";
import { useTranslations } from "next-intl";

const NavTabs = () => {
  const pathname = usePathname();

  const t = useTranslations("settings.navTabs");

  const tabTriggerData = [
    {
      value: "general",
      href: Routes.ADMIN_SETTINGS_GENERAL,
      icon: SettingsIcon,
      title: t("general"),
    },
    {
      value: "financial",
      href: Routes.ADMIN_SETTINGS_FINANCIAL,
      icon: TruckElectric,
      title: t("financial"),
    },
    {
      value: "home",
      href: Routes.ADMIN_SETTINGS_HOMEPAGE,
      icon: Home,
      title: t("homePage"),
    },
  ];

  const getActiveTab = () => {
    const activeItem = tabTriggerData.find((item) =>
      pathname.startsWith(item.href),
    );
    return activeItem?.value || "general";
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
              <item.icon className="size-5" />
              {item.title}
            </Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};

export default NavTabs;
