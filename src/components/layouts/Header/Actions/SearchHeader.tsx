"use client";
import FadeInUp from "@/components/application/Animation/FadeInUp";
import SearchProductsSkeleton from "@/components/application/Feedback/Skeleton/SearchProductsSkeleton";
import ProductPrice from "@/components/application/Product/ProductPrice";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { SEARCH_DELAY } from "@/constants/variables";
import { Link } from "@/i18n/navigation";
import { getProductData } from "@/lib/product";
import { TProduct } from "@/lib/types";
import { getSearchProducts } from "@/server/produscts/get";
import { AnimatePresence, motion } from "framer-motion";
import { CircleX, Search } from "lucide-react";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";

const SearchHeader = () => {
  const [text, setText] = useState("");
  const [results, setResults] = useState<TProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const locale = useLocale();
  const t = useTranslations("shared");
  const tForms = useTranslations("forms.placeholders");

  useEffect(() => {
    if (!text.trim()) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const delay = setTimeout(async () => {
      try {
        const data = await getSearchProducts(locale, text);
        setResults(data);
      } catch (error) {
        console.error("Search Error:", error);
      } finally {
        setIsLoading(false);
      }
    }, SEARCH_DELAY);

    return () => clearTimeout(delay);
  }, [locale, text]);

  const showDropdown = isFocused && text.trim().length > 0;

  return (
    <div className="relative max-sm:order-1 w-full md:max-w-90 lg:max-w-125">
      <div className="relative flex items-center w-full border border-border rounded-lg overflow-hidden bg-background focus-within:ring-1 focus-within:ring-primary">
        <Search className="absolute start-3 text-muted-foreground" size={18} />
        {/* input */}
        <input
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setIsFocused(true)}
          value={text}
          type="text"
          placeholder={tForms("searchProducts")}
          className="w-full bg-transparent px-10 sm:py-2.5 text-sm text-foreground outline-none placeholder:text-sm"
        />

        {/* close button */}
        {text && (
          <button
            onClick={() => setText("")}
            className="absolute end-24"
          >
            <CircleX size={18} />
          </button>
        )}

        <Button className="self-stretch h-auto rounded-s-none rounded-e-lg">
          {t("actions.search") || "Search"}
        </Button>
      </div>

      {/* search results */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full start-0 end-0 mt-2 z-50 bg-background border border-border rounded-xl shadow-xl overflow-y-auto divide-y divide-border/50"
          >
            {isLoading ? (
              <div className="p-3 space-y-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <SearchProductsSkeleton key={i} />
                ))}
              </div>
            ) : results.length > 0 ? (
              <div className="p-2">
                {results.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    locale={locale}
                    handleClose={() => setIsFocused(false)}
                  />
                ))}
              </div>
            ) : (
              <p className="p-6 text-center text-sm text-muted-foreground italic">
                {t("messages.noResults")} &quot;{text}&quot;
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProductCard = ({
  product,
  locale,
  handleClose,
}: {
  product: TProduct;
  locale: string;
  handleClose?: () => void;
}) => {
  const { basePrice, finalPrice, hasDiscount } = getProductData(product);
  return (
    <FadeInUp>
      <div className="flex items-center gap-4 p-3 hover:bg-muted/10 transition-all cursor-pointer group rounded-lg">
        <Link
          href={`${Routes.SHOP}/${product.slug}`}
          className="relative size-20 shrink-0 rounded-lg overflow-hidden"
          onClick={handleClose}
        >
          <Image
            src={product.image}
            fill
            className="object-contain group-hover:scale-110 transition-transform duration-500"
            alt="Product Image"
          />
        </Link>
        <div className="flex-1">
          <Link
            href={`${Routes.SHOP}/${product.slug}`}
            className="h6 text-foreground font-medium group-hover:text-primary transition-colors line-clamp-1"
            onClick={handleClose}
          >
            {product.translations.find((t) => t.language === locale)?.title ||
              product.translations[0]?.title}
          </Link>
          <p className="text-muted-foreground text-xs mt-1 line-clamp-1">
            {product.translations?.[0]?.description}
          </p>
          <ProductPrice
            basePrice={basePrice}
            finalPrice={finalPrice}
            hasDiscount={hasDiscount}
          />
        </div>
      </div>
    </FadeInUp>
  );
};

export default SearchHeader;
