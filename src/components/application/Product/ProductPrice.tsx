import { useFormatCurrency } from "@/hooks/useFormatCurrency";

type Props = {
  basePrice: number;
  finalPrice: number;
  hasDiscount: boolean;
};
const ProductPrice = ({ basePrice, finalPrice, hasDiscount }: Props) => {
  const formatCurrency = useFormatCurrency();
  return (
    <div className="flex items-center gap-2">
      <span className="font-bold text-lg flex items-center gap-1">
        {formatCurrency(finalPrice)}
      </span>
      {hasDiscount && (
        <del className="text-muted line-through">
          {formatCurrency(basePrice)}
        </del>
      )}
    </div>
  );
};

export default ProductPrice;
