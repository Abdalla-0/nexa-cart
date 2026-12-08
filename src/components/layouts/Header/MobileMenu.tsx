"use client";
import Logo from "@/components/application/Logo";
import Sidebar from "@/components/application/Sidebar";
import { DemoLoginButton } from "@/components/shared/DemoLoginButton";
import { NavItems } from "@/constants/data";
import { Routes, UserRole } from "@/constants/enums";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ChartNoAxesGantt } from "lucide-react";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { useState } from "react";

const MobileMenu = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("shared.pages");
  const session = useSession();
  
  const handleClose = () => setIsSidebarOpen(false);

  const navLinks = NavItems.filter(
    (item) => !item.adminOnly || session.data?.user?.role === UserRole.ADMIN,
  );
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
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Navigation */}
          <nav className="flex flex-col space-y-3.5 font-semibold tracking-wide">
            {navLinks.map((item) => {
              const isActive =
                item.href === Routes.ROOT
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
              return (
                <Link
                  href={item.href}
                  key={item.key}
                  className={cn(
                    "transition-all hover:text-primary",
                    isActive && "text-primary",
                  )}
                  onClick={handleClose}
                >
                  {t(item.key)}
                </Link>
              );
            })}
            <div className="mt-4 pt-4 border-t border-border">
              <DemoLoginButton />
            </div>
          </nav>
        </div>
      </Sidebar>
    </div>
  );
};

export default MobileMenu;
