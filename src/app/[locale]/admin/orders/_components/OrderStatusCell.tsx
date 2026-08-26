"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import OrderStatusDisplay from "@/components/application/Statuses/OrderStatusDisplay";
import { ORDER_STATUS_TRANSITIONS } from "@/constants/data";
import { TOrderStatus } from "@/lib/types";
import { actionUpdateOrderStatus } from "@/server/order/update";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";

export const OrderStatusCell = ({
  orderId,
  initialStatus,
}: {
  orderId: string;
  initialStatus: TOrderStatus;
}) => {
  const t = useTranslations();
  const [status, setStatus] = useState<TOrderStatus>(initialStatus);
  const [isPending, startTransition] = useTransition();

  const nextOptions = ORDER_STATUS_TRANSITIONS[status];

  const onStatusChange = (newStatus: TOrderStatus) => {
    if (newStatus === status) return;

    startTransition(async () => {
      try {
        const result = await actionUpdateOrderStatus(orderId, newStatus);
        if (result?.success) {
          setStatus(newStatus);
          toast.success(t(result.message || "shared.messages.statusUpdated"));
        } else {
          toast.error(t(result?.message || "shared.messages.error"));
        }
      } catch (error) {
        console.error(error);
        toast.error(t("shared.messages.error"));
      }
    });
  };

  if (nextOptions.length === 0) {
    return <OrderStatusDisplay variant={status} />;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={isPending}
        className="cursor-pointer outline-none disabled:opacity-50 group"
      >
        <OrderStatusDisplay isLoading={isPending} variant={status} hasArrow />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-37.5">
        {nextOptions.map((option) => (
          <DropdownMenuItem
            key={option}
            onClick={() => onStatusChange(option)}
            className="cursor-pointer capitalize"
          >
            {t(`tables.orders.statuses.${option.toLowerCase()}`)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
