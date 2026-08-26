"use client";
import { useEffect, useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { ClearCart } from "@/store/cart/cartSlice";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ShoppingBag, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useRouter } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
import { useTranslations } from "next-intl";
import FadeInUp from "@/components/application/Animation/FadeInUp";
import LoadingComponent from "@/components/application/Feedback/Loading/LoadingComponent";

const OrderSuccessPage = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("orderNumber");
  const router = useRouter();
  const t = useTranslations("checkoutPage.success");
  const [isVerifying, setIsVerifying] = useState(true);

  useEffect(() => {
    if (!orderNumber) {
      router.replace(Routes.ROOT);
      return;
    }
    const verifyOrder = () => {
      setIsVerifying(false);
    };
    verifyOrder();
    dispatch(ClearCart());
  }, [orderNumber, router, dispatch]);

  if (isVerifying) {
    return <LoadingComponent />;
  }

  return (
    <FadeInUp>
      <div className="container min-h-[70vh] flex items-center justify-center section-margin">
        <div className="max-w-2xl w-full text-center space-y-8 p-8 bg-card border rounded-3xl shadow-sm">
          {/* Animated Icon */}
          <div className="flex justify-center">
            <div className="rounded-full bg-green-100 p-4 dark:bg-green-900/20">
              <CheckCircle2 className="w-16 h-16 text-green-600 dark:text-green-400" />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
            <p className="text-muted-foreground text-lg">{t("description")}</p>
          </div>

          {/* Order Details Card */}
          <div className="bg-muted/50 rounded-2xl p-6 border border-muted-foreground/20">
            <div className="flex flex-col items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {t("orderNumberLabel")}
              </span>
              <span className="text-xl font-mono font-bold text-primary">
                {orderNumber}
              </span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">{t("emailNotice")}</p>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <Button asChild size={"lg"}>
              <Link href={Routes.SHOP}>
                <ShoppingBag className="ml-2 w-5 h-5" />
                {t("actions.continueShopping")}
              </Link>
            </Button>
            <Button asChild variant="secondary" size={"lg"}>
              <Link href={Routes.PROFILE_ORDERS}>
                <Package className="ml-2 w-5 h-5" />
                {t("actions.trackOrder")}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </FadeInUp>
  );
};

export default OrderSuccessPage;
