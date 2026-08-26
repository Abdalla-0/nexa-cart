"use client";
import Logo from "@/components/application/Logo";
import Sidebar from "@/components/application/Sidebar";
import { NavItems } from "@/constants/data";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ChartNoAxesGantt } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

const MobileMenu = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("shared.pages");
  return (
    <div className="lg:hidden flex">
      <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
        <ChartNoAxesGantt className={"text-muted size-5"} />
      </button>
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        header={<Logo />}
      >
        <div className="flex flex-col space-y-3.5 font-semibold tracking-wide">
          {NavItems?.map((item) => (
            <Link
              href={item?.href}
              key={item?.key}
              className={cn(
                "transition-all hover:text-primary",
                pathname === item?.href && "text-primary",
              )}
              onClick={() => setIsSidebarOpen(false)}
            >
              {t(item.key)}
            </Link>
          ))}
        </div>
      </Sidebar>
    </div>
  );
};

export default MobileMenu;
