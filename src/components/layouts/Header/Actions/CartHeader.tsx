"use client";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { getCartQuantitySelector } from "@/store/cart/selectors";

import { useAppSelector } from "@/store/hooks";
import { AnimatePresence, motion } from "framer-motion";
import { Handbag } from "lucide-react";
import { useTranslations } from "next-intl";
const Cart = () => {
  const totalQuantity = useAppSelector(getCartQuantitySelector);
  const t = useTranslations("navbar");

  return (
    <Link href={Routes.CART} className="element-center gap-3">
      <div className="relative">
        <Handbag className="icon-nav" />
        <AnimatePresence>
          <motion.span
            key={totalQuantity}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 0.8, 1.1, 1.7, 1] }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="absolute -top-1 -end-1 size-4.5 rounded-full element-center bg-primary-hard text-background text-xs"
          >
            {totalQuantity}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="hidden sm:flex flex-col">
        <span>{t("cart")}:</span>
        <span className="font-bold">$57.00</span>
      </div>
    </Link>
  );
};

export default Cart;
