"use client";

import { Palette } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslations } from "next-intl";

export function ThemeToggler() {
  const { setTheme } = useTheme();
  const t = useTranslations("settings.theme");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-muted dark:border-white/10"
        >
          <Palette className="w-4 h-4" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("green")}>
          {t("green")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("purple")}>
          {t("purple")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("ocean")}>
          {t("ocean")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("orange")}>
          {t("orange")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
