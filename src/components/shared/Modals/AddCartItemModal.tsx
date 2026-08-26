"use client";
import BtnAddCartItem from "@/components/application/BtnAddCartItem";
import ProductPrice from "@/components/application/Product/ProductPrice";
import ProductVarients from "@/components/application/Product/ProductVarients";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { useProduct } from "@/hooks/useProduct";
import { Link } from "@/i18n/navigation";
import { TProduct } from "@/lib/types";
import { cn, mapProductToCartItem } from "@/lib/utils";
import { Handbag, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import CustomModal from "./CustomModal";
import { useAppSelector } from "@/store/hooks";

type Props = {
  product: TProduct;
  buttonClassName?: string;
};

const AddCartItemModal = ({ product, buttonClassName }: Props) => {
  const t = useTranslations("shared.productProps");
  const [open, setOpen] = useState(false);
  const cartItems = useAppSelector((state) => state.cart.cartItems); // 👈 عدل اسم ה-slice حسب مشروعك
  const {
    selectedVariant,
    setSelectedVariant,
    finalPrice,
    basePrice,
    stock,
    hasDiscount,
    hasStock,
  } = useProduct(product);

  const currentProductToAddToCart = {
    ...product,
    variantId: selectedVariant?.id,
    optionLabel: selectedVariant?.optionLabel,
    price: basePrice,
    stock: stock,
  };
  const cartItem = mapProductToCartItem(
    currentProductToAddToCart,
    selectedVariant?.id,
  );

  const isInCart = cartItems?.some(
    (item) =>
      item.productId === product.id &&
      (!selectedVariant || item.variantId === selectedVariant.id),
  );
  return (
    <CustomModal
      open={open}
      setOpen={setOpen}
      trigger={
        <Button
          variant={"secondary"}
          size={"icon-xl"}
          className={cn(
            isInCart
              ? "bg-primary text-white hover:text-white hover:bg-primary-hard"
              : "hover:bg-primary hover:text-white",
            buttonClassName,
          )}
          disabled={!hasStock}
        >
          <Handbag className="size-5" />
        </Button>
      }
    >
      <div className="flex flex-col items-center gap-2 text-center min-w-0">
        <Image
          src={product?.image}
          alt="Product Image"
          width={240}
          height={240}
          className="object-contain col-auto rounded-lg border border-border size-60"
        />
        <h1 className="h5">{product.translations[0].title}</h1>
        <p className="text-sm">{product.translations[0].description}</p>
        <ProductVarients
          variants={product.variants || []}
          selectedVariant={selectedVariant}
          setSelectedVariant={setSelectedVariant}
          t={t}
        />
        <div className="flex justify-between gap-4 items-center mt-4 text-sm max-sm:w-full">
          <ProductPrice
            basePrice={basePrice}
            finalPrice={finalPrice}
            hasDiscount={hasDiscount}
          />
          <BtnAddCartItem product={cartItem} />
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4 border-t border-muted/20 pt-4 w-full">
          <Button
            asChild
            variant={"outline"}
            className="bg-surface hover:bg-surface/50"
          >
            <Link href={Routes.CART}>
              {t("viewCart")} <ShoppingBag />
            </Link>
          </Button>
          <Button variant={"secondary"} onClick={() => setOpen(false)}>
            {t("countinueShopping")}
          </Button>
        </div>
      </div>
    </CustomModal>
  );
};

export default AddCartItemModal;
