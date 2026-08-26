"use client";
import AddCartItemModal from "@/components/shared/Modals/AddCartItemModal";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { getProductData } from "@/lib/product";
import { TProduct } from "@/lib/types";
import Image from "next/image";
import ProductRate from "../ProductRate";
import AddWishlistItem from "./AddWishlistItem";
import ProductPrice from "./ProductPrice";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Props = {
  product: TProduct;
  className?: string;
};
const ProductCard = ({ product, className }: Props) => {
  const { basePrice, finalPrice, hasDiscount, discount } =
    getProductData(product);
  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-border hover:border-primary-hard hover:shadow-hover transition-all",
        className,
      )}
    >
      <div className="flex flex-col gap-1.5 absolute top-3 end-3 z-10">
        <AddWishlistItem
          product={product}
          initialIsLiked={product.isLiked ?? false}
        />
      </div>
      {hasDiscount ? (
        <Badge
          variant={"destructive"}
          className="absolute top-3 start-3 flex items-center gap-1 rounded-sm"
        >
          <span>Sale</span>
          {discount}%
        </Badge>
      ) : null}

      <Link href={`${Routes.SHOP}/${product.slug}`} className="">
        <div className="element-center p-4 h-57.5">
          <Image
            src={product?.image}
            alt={"Product Image"}
            width={254}
            height={230}
            className="size-full object-contain"
          />
        </div>
      </Link>
      <div className="flex justify-between items-center gap-4 p-3">
        <div className="flex flex-col gap-1">
          <Link href={`${Routes.SHOP}/${product.slug}`}>
            <h3 className="text-foreground h6 line-clamp-1">
              {product.translations[0]?.title}
            </h3>
          </Link>
          <ProductPrice
            basePrice={basePrice}
            finalPrice={finalPrice}
            hasDiscount={hasDiscount}
          />
          <ProductRate
            rating={product.averageRating}
            reviewsCount={product.reviewsCount}
          />
        </div>
        <AddCartItemModal
          product={product}
          buttonClassName="group-hover:bg-primary group-hover:text-white"
        />
      </div>
    </div>
  );
};

export default ProductCard;
