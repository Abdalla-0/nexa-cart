"use client";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useRouter } from "@/i18n/navigation";
import { TCategory } from "@/lib/types";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";

type Props = {
  categories: TCategory[];
};

const CategoriesList = ({ categories }: Props) => {
  const t = useTranslations("shopPage.filter-items");
  const router = useRouter();
  const searchParams = useSearchParams();

  const selected = searchParams.get("category");
  const [isPending, startTransition] = useTransition();

  const handleChange = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (slug) {
      params.set("category", slug);
      params.set("pageNumber", "1");
    } else {
      params.delete("category");
    }

    startTransition(() => {
      router.push(`?${params.toString()}`);
    });
  };

  return (
    <AccordionItem value="categories">
      <AccordionTrigger className="text-xl hover:no-underline">
        {t("categories.title")}
      </AccordionTrigger>

      <AccordionContent>
        <div className={`grid gap-4 pb-2 ${isPending ? "opacity-50" : ""}`}>
          <RadioGroup
            value={selected ?? ""}
            onValueChange={handleChange}
            disabled={isPending}
          >
            {/* All Categories */}
            <div className="flex items-center gap-3">
              <RadioGroupItem id="all" value="" />

              <Label htmlFor="all" className="cursor-pointer font-bold">
                {t("all")}
              </Label>
            </div>

            {/* Categories */}
            {categories?.map((item) => (
              <div key={item.slug} className="flex items-center gap-3">
                <RadioGroupItem id={item.slug} value={item.slug} />

                <Label htmlFor={item.slug} className="cursor-pointer">
                  {item.translations[0]?.title}
                </Label>
              </div>
            ))}
          </RadioGroup>

          {/* Reset */}
          {selected && (
            <Button
              variant="ghost"
              onClick={() => handleChange("")}
              className="w-fit p-0 text-xs underline"
              disabled={isPending}
            >
              {t("reset")}
            </Button>
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

export default CategoriesList;
