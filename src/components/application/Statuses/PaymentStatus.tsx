import { TPaymentStatus } from "@/lib/types";
import {
    AlertCircle,
    CreditCard
} from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "./StatusBadge";

type StatusVariant = TPaymentStatus;

type Props = {
  variant: StatusVariant;
  isLoading?: boolean;
  hasArrow?: boolean;
};

const PaymentStatus = ({ variant, isLoading, hasArrow }: Props) => {
  const t = useTranslations("tables.orders.statuses");

  const map = {
    UNPAID: {
      label: t("unpaid"),
      icon: <AlertCircle size={14} />,
      className: "bg-gray-500/10 text-gray-500",
    },
    PAID: {
      label: t("paid"),
      icon: <CreditCard size={14} />,
      className: "bg-emerald-500/15 text-emerald-600",
    },
  };

  const config = map[variant];
  if (!config) return null;

  return (
    <StatusBadge
      label={config.label}
      icon={config.icon}
      className={config.className}
      isLoading={isLoading}
      hasArrow={hasArrow}
    />
  );
};

export default PaymentStatus;
