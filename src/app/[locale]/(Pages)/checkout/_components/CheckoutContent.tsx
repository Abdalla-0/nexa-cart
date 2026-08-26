"use client";
import FadeInUp from "@/components/application/Animation/FadeInUp";
import LoadingComponent from "@/components/application/Feedback/Loading/LoadingComponent";
import LottieHandler from "@/components/application/Feedback/LottieHandler/LottieHandler";
import OrderSummary from "@/components/application/OrderSummary";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { useAppSelector } from "@/store/hooks";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import CheckoutForm from "./CheckoutForm";
type Props = {
  financialConfig: {
    deliveryFee: number;
    freeDeliveryLimit: number;
    taxPercentage: number;
    currencyCode: string;
  };
};
const CheckoutContent = ({ financialConfig }: Props) => {
  const t = useTranslations();
  const cart = useAppSelector((state) => state.cart.cartItems);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading ? (
        <LoadingComponent />
      ) : cart.length > 0 ? (
        <FadeInUp>
          <div className="section-margin">
            <div className="container">
              <div className="grid gap-6">
                <section>
                  <SectionHeader
                    tag="h1"
                    title={t("checkoutPage.title")}
                    containerClassName="mx-auto text-center"
                  />
                  <BreadcrumbComponent
                    href={Routes.ROOT}
                    pagePrev={t("shared.pages.home")}
                    pageCurrent={t("shared.pages.checkout")}
                  />
                </section>
                <section className="grid lg:grid-cols-3 gap-6 md:gap-8">
                  {/* Checkout Form */}
                  <CheckoutForm cartItems={cart} />
                  {/* Order Summary */}
                  <OrderSummary
                    products={cart}
                    showProducts
                    financialConfig={financialConfig}
                  />
                </section>
              </div>
            </div>
          </div>
        </FadeInUp>
      ) : (
        <LottieHandler
          type="empty"
          title={t("cartPage.emptyTitle")}
          description={t("cartPage.emptyDescription")}
          actionText={t("cartPage.callToAction")}
        />
      )}
    </>
  );
};

export default CheckoutContent;
