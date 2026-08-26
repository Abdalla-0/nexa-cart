"use client";
import { Button } from "@/components/ui/button";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ListFilter, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
const Sidebar = ({ children }: { children: React.ReactNode }) => {
  const t = useTranslations("shopPage");
  const [isOpen, setIsOpen] = useState(false);
  const sidebarToggler = () => setIsOpen(false);
  const sidebarRef = useOutsideClick<HTMLDivElement>(sidebarToggler);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const isRTL = locale === "ar";
  useEffect(() => {
    const sidebarToggler = () => setIsOpen(false);
    sidebarToggler();
  }, [pathname, searchParams]);
  return (
    <div>
      <Button
        variant={"ghost"}
        className="md:hidden text-primary w-fit"
        onClick={() => setIsOpen(true)}
      >
        <ListFilter />
        <span>{t("filter-items.filter-btn")}</span>
      </Button>
      <div
        className={cn(
          "max-md:fixed inset-y-0 h-screen start-0 z-50 w-full max-md:bg-black/50 transition-all duration-300",
          isRTL ? "max-md:translate-x-full" : "max-md:-translate-x-full",
          isOpen && "max-md:translate-x-0",
        )}
      >
        <div
          className={cn(
            "w-60 h-full py-6 overflow-auto",
            "max-md:fixed max-md:top-0 max-md:start-0 max-md:bg-background max-md:transition-all max-md:duration-300 max-md:z-20 max-md:ps-6",
            isOpen
              ? "max-md:translate-x-0"
              : "max-md:-translate-x-full max-md:rtl:translate-x-full",
          )}
        >
          <button
            className="md:hidden text-foreground hover:text-primary/80 transition-all cursor-pointer flex pe-4 mb-4 ms-auto"
            onClick={sidebarToggler}
          >
            <X />
          </button>
          <div className="grid gap-6 divide-y divide-border" ref={sidebarRef}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
