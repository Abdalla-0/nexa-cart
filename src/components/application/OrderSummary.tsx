"use client";
import { Routes } from "@/constants/enums";
import { useFormatCurrency } from "@/hooks/useFormatCurrency";
import { Link } from "@/i18n/navigation";
import { getProductData } from "@/lib/product";
import { TCartItem } from "@/lib/types";
import {
  getCartSubtotalSelector,
  getCartTotalDiscountSelector,
} from "@/store/cart/selectors";
import { useAppSelector } from "@/store/hooks";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import OrderSummarySkeleton from "./Feedback/Skeleton/OrderSummarySkeleton";
import ProductPrice from "./Product/ProductPrice";

type Props = {
  showProducts?: boolean;
  showButton?: boolean;
  products?: TCartItem[];
  financialConfig?: {
    deliveryFee: number;
    freeDeliveryLimit: number;
    taxPercentage: number;
    currencyCode: string;
  };
};

const OrderSummary = ({
  showProducts = false,
  showButton = false,
  products,
  financialConfig,
}: Props) => {
  const tOrder = useTranslations("shared.orderSummary");
  const tActions = useTranslations("shared.actions");
  const tProductProps = useTranslations("shared.productProps");

  const cartSubtotal = useAppSelector(getCartSubtotalSelector);
  const cartTotalDiscount = useAppSelector(getCartTotalDiscountSelector);

  const formatCurrency = useFormatCurrency();

  const isFreeDelivery =
    (financialConfig?.freeDeliveryLimit ?? 0) > 0 &&
    cartSubtotal >= (financialConfig?.freeDeliveryLimit ?? 0);

  const shippingFee = isFreeDelivery ? 0 : (financialConfig?.deliveryFee ?? 0);

  const taxAmount =
    (cartSubtotal * (financialConfig?.taxPercentage ?? 0)) / 100;

  const finalTotal = cartSubtotal - cartTotalDiscount + shippingFee + taxAmount;

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mountedHandler = () => setMounted(true);
    mountedHandler();
  }, []);

  if (!mounted) return <OrderSummarySkeleton />;

  return (
    <div>
      <div className="lg:col-span-1 border border-border rounded-2xl bg-card p-4 md:min-w-80 grid gap-6">
        <h2 className="h3">{tOrder("summary")}</h2>
        {showProducts && (
          <>
            <div>
              <h3 className="h5 mb-4">{tOrder("products")}</h3>
              <div className="grid gap-2">
                {products?.map((product) => {
                  const { finalPrice, basePrice, hasDiscount } =
                    getProductData(product);

                  return (
                    <div
                      key={product.variantId ?? product.productId}
                      className="flex gap-2 border-b border-muted/20 pb-2 last:border-0 last:pb-0"
                    >
                      <div className="relative border border-primary rounded-lg w-20 h-25 overflow-hidden">
                        <Image
                          src={product.image}
                          alt="Product Image"
                          fill
                          className="rounded-lg object-cover p-1"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        {/* title */}
                        <h3 className="h6 line-clamp-1">{product.title}</h3>
                        {/* size if exists  */}
                        {product.optionLabel && (
                          <span className="text-muted text-sm">
                            {product.optionLabel} {tProductProps("sizeUnit")}
                          </span>
                        )}
                        <span className="text-muted text-sm">
                          {product.quantity}x
                        </span>
                        {/* price  */}
                        <ProductPrice
                          finalPrice={finalPrice}
                          basePrice={basePrice}
                          hasDiscount={hasDiscount}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <hr className="border-muted/50" />
          </>
        )}
        <div>
          <h3 className="h5 mb-4">{tOrder("paymentSummary")}</h3>
          <div className="flex items-center justify-between">
            <span>{tOrder("subtotal")}</span>
            <span>{formatCurrency(cartSubtotal)}</span>
          </div>
          {cartTotalDiscount > 0 && (
            <div className="flex products-center justify-between">
              <span>{tOrder("discount")}</span>
              <span>{formatCurrency(cartTotalDiscount)}</span>
            </div>
          )}
          {(financialConfig?.deliveryFee ?? 0) > 0 && (
            <div className="flex items-center justify-between">
              <span>{tOrder("shipping")}</span>
              <span
                className={isFreeDelivery ? "text-green-600 font-bold" : ""}
              >
                {isFreeDelivery ? tOrder("free") : formatCurrency(shippingFee)}
              </span>
            </div>
          )}
          {(financialConfig?.taxPercentage ?? 0) > 0 && (
            <div className="flex items-center justify-between">
              <span>
                {tOrder("tax")} ({financialConfig?.taxPercentage}%)
              </span>
              <span>{formatCurrency(taxAmount)}</span>
            </div>
          )}
        </div>
        <hr className="border-muted/50" />
        <div className="flex products-center justify-between">
          <span className="h5">{tOrder("total")}</span>
          <span className="h5">{formatCurrency(finalTotal)}</span>
        </div>

        {showButton && (
          <Button
            asChild
            size={"lg"}
            type="submit"
            className="mt-6 text-xl font-medium"
          >
            <Link href={Routes.CHECKOUT}>{tActions("checkout")}</Link>
          </Button>
        )}
      </div>
    </div>
  );
};

export default OrderSummary;
