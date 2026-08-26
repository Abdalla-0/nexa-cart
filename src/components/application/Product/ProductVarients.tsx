import { TProductVariant } from "@/lib/types";
import { cn } from "@/lib/utils";
import { _Translator } from "next-intl";

type Props = {
  variants: TProductVariant[];
  selectedVariant: TProductVariant | null;
  setSelectedVariant: (v: TProductVariant) => void;
  t: _Translator;
};

const ProductVarients = ({
  variants,
  selectedVariant,
  setSelectedVariant,
  t,
}: Props) => {
  if (!variants || variants.length === 0) return null;
  return (
    <div className="flex items-center gap-1 mt-4">
      <span className="font-bold">{t("size")}:</span>
      <div className="col-span-3 flex flex-wrap gap-3">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => setSelectedVariant(variant)}
            className={cn(
              "element-center text-xs w-14 h-6 rounded border",
              selectedVariant?.id === variant.id
                ? "border-primary bg-primary/10 text-primary"
                : "border-border",
            )}
          >
            {variant.optionLabel}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductVarients;
