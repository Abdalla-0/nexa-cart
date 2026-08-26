import { getProductData } from "@/lib/product";
import { TCartItem, TProduct } from "@/lib/types";
import { useState } from "react";

export const useProduct = (product: TProduct | TCartItem) => {
  // selected variant
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0] || null,
  );
  const { basePrice, finalPrice, discount, hasStock, hasDiscount, stock } =
    getProductData(product, selectedVariant?.id);

  // cart item
  const cartItemPayload = {
    ...product,
    variantId: selectedVariant?.id,
    optionLabel: selectedVariant?.optionLabel,
    price: finalPrice,
    stock: stock,
  };

  return {
    selectedVariant,
    setSelectedVariant,
    basePrice,
    discount,
    finalPrice,
    stock,
    hasDiscount,
    hasStock,
    cartItemPayload,
  };
};
