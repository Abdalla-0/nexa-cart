"use client";
import { XCircle, ShoppingBag, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
import { useTranslations } from "next-intl";
import FadeInUp from "@/components/application/Animation/FadeInUp";

const OrderCancelPage = () => {
  const t = useTranslations("checkoutPage.cancel");

  return (
    <FadeInUp>
      <div className="container min-h-[70vh] flex items-center justify-center section-margin">
        <div className="max-w-2xl w-full text-center space-y-8 p-8 bg-card border rounded-3xl shadow-sm">
          {/* Animated Icon - Red Theme */}
          <div className="flex justify-center">
            <div className="rounded-full bg-red-100 p-4 dark:bg-red-900/20">
              <XCircle className="w-16 h-16 text-red-600 dark:text-red-400" />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-red-600 dark:text-red-400">
              {t("title")}
            </h1>
            <p className="text-muted-foreground text-lg">{t("description")}</p>
          </div>

          {/* Help Notice Card */}
          <div className="bg-muted/50 rounded-2xl p-6 border border-muted-foreground/20">
            <p className="text-sm text-balance">{t("supportNotice")}</p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <Button asChild variant="secondary" size={"lg"}>
              <Link href={Routes.CART}>
                <ArrowLeft className="ml-2 w-5 h-5 rtl:rotate-180" />
                {t("actions.backToCart")}
              </Link>
            </Button>
            <Button asChild size={"lg"}>
              <Link href={Routes.SHOP}>
                <ShoppingBag className="ml-2 w-5 h-5" />
                {t("actions.continueShopping")}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </FadeInUp>
  );
};

export default OrderCancelPage;
