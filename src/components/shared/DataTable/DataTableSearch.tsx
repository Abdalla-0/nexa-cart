"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { Input } from "@/components/ui/input";
import { SEARCH_DELAY } from "@/constants/variables";
import { _Translator } from "next-intl";

type Props = {
  t: _Translator;
  startTransition: React.TransitionStartFunction;
};
export default function DataTableSearch({ t, startTransition }: Props) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set("search", term);
      params.set("pageNumber", "1");
    } else {
      params.delete("search");
    }

    startTransition(() => {
      replace(`${pathname}?${params.toString()}`);
    });
  }, SEARCH_DELAY);

  return (
    <div className="relative flex flex-1 shrink-0 md:col-span-2">
      <Input
        placeholder={t("searchPlaceholder")}
        onChange={(e) => handleSearch(e.target.value)}
        defaultValue={searchParams.get("search")?.toString()}
        className="placeholder:text-muted h-9 border-primary/20"
      />
    </div>
  );
}
