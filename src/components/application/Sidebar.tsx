"use client";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useLocale } from "next-intl";
import { FC, ReactNode } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  header?: ReactNode;
  panelClassName?: string;
};

const Sidebar: FC<Props> = ({
  isOpen,
  onClose,
  children,
  header,
  panelClassName,
}) => {
  const sidebarRef = useOutsideClick<HTMLDivElement>(onClose);
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <div
      className={cn(
        "fixed inset-y-0 h-screen start-0 z-50 w-full bg-black/50 text-foreground shadow-xl transition-all duration-300",
        isRTL ? "translate-x-full" : "-translate-x-full",
        isOpen && "translate-x-0",
      )}
    >
      <div
        ref={sidebarRef}
        className={cn(
          "max-sm:w-60 flex flex-col gap-6 min-w-72 max-w-96 bg-background h-screen border-e border-e-border overflow-y-auto",
          panelClassName,
        )}
      >
        <div className="flex items-center justify-between gap-5 px-4 py-3.5">
          {header}
          <button
            onClick={onClose}
            className="text-foreground hover:text-primary/80 transition-all cursor-pointer"
          >
            <X />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
};

export default Sidebar;
