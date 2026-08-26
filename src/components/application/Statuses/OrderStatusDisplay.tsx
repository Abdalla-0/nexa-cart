import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "./StatusBadge";
import { TOrderStatus } from "@/lib/types";

type Props = {
  variant: TOrderStatus;
  isLoading?: boolean;
  hasArrow?: boolean;
};

const OrderStatusDisplay = ({ variant, isLoading, hasArrow }: Props) => {
  const t = useTranslations("tables.orders.statuses");

  const map = {
    PENDING: {
      label: t("pending"),
      icon: <Clock size={14} />,
      className: "bg-yellow-500/10 text-yellow-600",
    },
    PROCESSING: {
      label: t("processing"),
      icon: <Clock size={14} />,
      className: "bg-blue-500/10 text-blue-600",
    },
    SHIPPED: {
      label: t("shipped"),
      icon: <Clock size={14} />,
      className: "bg-indigo-500/10 text-indigo-600",
    },
    DELIVERED: {
      label: t("delivered"),
      icon: <CheckCircle2 size={14} />,
      className: "bg-emerald-500/10 text-emerald-500",
    },
    CANCELLED: {
      label: t("cancelled"),
      icon: <XCircle size={14} />,
      className: "bg-red-500/10 text-red-500",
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

export default OrderStatusDisplay;
