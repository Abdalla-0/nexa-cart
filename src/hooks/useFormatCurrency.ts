import { useAppSelector } from "@/store/hooks";
import { formatCurrency } from "@/lib/utils";

export const useFormatCurrency = () => {
  const currency =
    useAppSelector((state) => state.settings.currencyCode) || "EGP";
  return (amount: number) => formatCurrency(amount, currency);
};
