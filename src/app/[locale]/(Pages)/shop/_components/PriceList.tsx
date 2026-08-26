"use client";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFormatCurrency } from "@/hooks/useFormatCurrency";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";

const PriceList = () => {
  const t = useTranslations("shopPage.filter-items");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const selectedPrice = searchParams.get("price") || "";
  const formatCurrency = useFormatCurrency();
  const prices = [
    { min: 0, max: 1000 },
    { min: 1000, max: 2000 },
    { min: 2000, max: 3000 },
    { min: 3000, max: 5000 },
    { min: 5000, max: null },
  ];

  const handlePriceChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("price", value);
      params.set("pageNumber", "1");
    } else {
      params.delete("price");
    }

    startTransition(() => {
      router.push(`?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <AccordionItem value="price">
      <AccordionTrigger className="text-xl hover:no-underline">
        {t("price.title")}
      </AccordionTrigger>
      <AccordionContent>
        <div className={`grid gap-4 pb-2 ${isPending ? "opacity-50" : ""}`}>
          <RadioGroup
            value={selectedPrice}
            onValueChange={handlePriceChange}
            disabled={isPending}
          >
            {prices.map((item, index) => {
              const label =
                item.max === null
                  ? `${t("price.over")} ${formatCurrency(item.min)}`
                  : item.min === 0
                    ? `${t("price.under")} ${formatCurrency(item.max)}`
                    : `${item.min} - ${formatCurrency(item.max)}`;

              return (
                <div key={index} className="flex items-center gap-3">
                  <RadioGroupItem
                    id={`price-${index}`}
                    value={`${item.min}-${item.max ?? ""}`}
                  />

                  <Label htmlFor={`price-${index}`} className="cursor-pointer">
                    {label}
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
          {selectedPrice && (
            <Button
              variant={"ghost"}
              onClick={() => handlePriceChange("")}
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

export default PriceList;
