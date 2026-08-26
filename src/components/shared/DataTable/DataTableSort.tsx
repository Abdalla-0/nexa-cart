"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { _Translator } from "next-intl";
import { SortOption } from "@/lib/types";

type Props = {
  t: _Translator;
  startTransition: React.TransitionStartFunction;
  sortOptions: SortOption[];
};

export function DataTableSort({ t, startTransition, sortOptions }: Props) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();



  const currentField = searchParams.get("sortField") || "createdAt";
  const currentOrder = searchParams.get("sortOrder") || "desc";

  const handleSort = (field: string, order: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("sortField", field);
    params.set("sortOrder", order);
    params.set("pageNumber", "1");
    startTransition(() => {
      replace(`${pathname}?${params.toString()}`);
    });
  };

  const activeLabel =
    sortOptions?.find(
      (opt) => opt.field === currentField && opt.order === currentOrder,
    )?.label || t("sort.title");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" className="ms-auto flex gap-2 w-full">
          {activeLabel}
          <ChevronsUpDown className="h-4 w-4 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-50">
        <DropdownMenuLabel>{t("sort.label")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {sortOptions?.map((option) => (
          <DropdownMenuItem
            key={`${option.field}-${option.order}`}
            onClick={() => handleSort(option.field, option.order)}
            className="flex items-center justify-between"
          >
            {option.label}
            {currentField === option.field && currentOrder === option.order && (
              <Check className="h-4 w-4 text-primary" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
