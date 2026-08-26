"use client";

import BtnAddCartItem from "@/components/application/BtnAddCartItem";
import AddWishlistItem from "@/components/application/Product/AddWishlistItem";
import ProductGallery from "@/components/application/Product/ProductGallery";
import ProductPrice from "@/components/application/Product/ProductPrice";
import ProductVarients from "@/components/application/Product/ProductVarients";
import ProductRate from "@/components/application/ProductRate";
import { Badge } from "@/components/ui/badge";
import { useFormatCurrency } from "@/hooks/useFormatCurrency";
import { useProduct } from "@/hooks/useProduct";
import { TProduct } from "@/lib/types";
import { mapProductToCartItem } from "@/lib/utils";
import { getItemTotalPriceSelector } from "@/store/cart/selectors";
import { useAppSelector } from "@/store/hooks";
import { useTranslations } from "next-intl";

type Props = {
  product: TProduct;
};

const ProductDetails = ({ product }: Props) => {
  const t = useTranslations("shared.productProps");
  const formatCurrency = useFormatCurrency();

  const {
    selectedVariant,
    setSelectedVariant,
    basePrice,
    finalPrice,
    hasDiscount,
    discount,
    hasStock,
  } = useProduct(product);

  const cartItem = mapProductToCartItem(product, selectedVariant?.id);
  const productTotalPrice = useAppSelector(
    getItemTotalPriceSelector(product.id),
  );

  const galleryImages = [product.image, ...(product.gallery ?? [])].filter(
    Boolean,
  ) as string[];

  return (
    <section className="grid md:grid-cols-2 xl:grid-cols-5 gap-4 lg:gap-10">
      {/* product image  */}
      <div className="xl:col-span-2 h-100 rounded-lg overflow-visible">
        <ProductGallery
          images={galleryImages}
          productName={product?.translations[0]?.title || "Product"}
        />
      </div>
      <div className="xl:col-span-3 flex flex-col gap-4">
        {/* title and price  */}
        <div className="space-y-3">
          <h1 className="text-3xl">{product.translations[0].title}</h1>
          <ProductRate
            rating={product.averageRating}
            reviewsCount={product.reviewsCount}
          />
          <div className="flex items-center gap-4 relative">
            <span
              className={`rounded px-2 py-1 text-sm ${hasStock ? "bg-[#20B526]/20 text-[#20B526]" : "text-destructive"}`}
            >
              {hasStock ? t("inStock") : t("stockOut")}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <ProductPrice
              basePrice={basePrice}
              finalPrice={finalPrice}
              hasDiscount={hasDiscount}
            />
            {hasDiscount ? (
              <Badge
                variant={"destructive"}
                className="flex items-center gap-1 rounded-sm bg-destructive/10 text-destructive"
              >
                <span>{t("sale")}</span>
                {discount}%
              </Badge>
            ) : null}
          </div>
        </div>
        {/* description */}
        <hr />
        <p className="text-muted-foreground">
          {product.translations[0].description}
        </p>
        {/* categories & sizes $ colors  */}
        <hr />
        <div className="space-y-4">
          <div className="flex items-center gap-1">
            <span className="font-bold">{t("category")}:</span>
            <span className="text-muted text-sm">
              {product.categories
                .map((cat) => cat.category.translations[0]?.title)
                .join(", ")}
            </span>
          </div>
          <ProductVarients
            variants={product.variants}
            selectedVariant={selectedVariant}
            setSelectedVariant={setSelectedVariant}
            t={t}
          />
        </div>
        {/* quantity and actions  */}
        <hr />
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <BtnAddCartItem product={cartItem} />
          </div>
          <AddWishlistItem
            product={product}
            initialIsLiked={product.isLiked ?? false}
          />
        </div>
        {/* subtotal */}
        <hr />
        <div className="flex justify-between gap-10">
          <span className="h6 font-bold text-lg">{t("subtotal")}</span>
          <span className="h6 font-bold text-lg text-primary">
            {formatCurrency(productTotalPrice || finalPrice)}
          </span>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
