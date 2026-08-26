"use client";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";

import FadeInUp from "@/components/application/Animation/FadeInUp";
import LoadingComponent from "@/components/application/Feedback/Loading/LoadingComponent";
import LottieHandler from "@/components/application/Feedback/LottieHandler/LottieHandler";
import OrderSummary from "@/components/application/OrderSummary";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import CartItems from "./CartItems";

type Props = {
  financialConfig: {
    deliveryFee: number;
    freeDeliveryLimit: number;
    taxPercentage: number;
    currencyCode: string;
  };
};
const CartContent = ({ financialConfig }: Props) => {
  const cart = useAppSelector((state) => state.cart.cartItems);

  const t = useTranslations("cartPage");
  const tShared = useTranslations("shared");
  const dispatch = useAppDispatch();
  const [isloading, setIsloading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsloading(false);
    }, 500);
  }, [dispatch]);

  return (
    <>
      {isloading ? (
        <LoadingComponent />
      ) : cart.length > 0 ? (
        <FadeInUp>
          <div className="section-margin">
            <div className="container">
              <div className="grid gap-6">
                <section>
                  <SectionHeader
                    tag="h1"
                    title={t("title")}
                    containerClassName="mx-auto text-center"
                  />
                  <BreadcrumbComponent
                    href={Routes.ROOT}
                    pagePrev={tShared("pages.home")}
                    pageCurrent={tShared("pages.cart")}
                  />
                </section>
                <section className="grid lg:grid-cols-3 gap-6 md:gap-8">
                  {/* Cart Items */}
                  <CartItems cart={cart} />
                  {/* Cart Totals */}
                  <OrderSummary showButton financialConfig={financialConfig} />
                </section>
              </div>
            </div>
          </div>
        </FadeInUp>
      ) : (
        <LottieHandler
          type="empty"
          title={t("emptyTitle")}
          description={t("emptyDescription")}
          actionText={t("callToAction")}
        />
      )}
    </>
  );
};

export default CartContent;
