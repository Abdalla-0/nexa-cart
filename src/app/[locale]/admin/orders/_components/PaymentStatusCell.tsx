"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { TPaymentStatus } from "@/lib/types";
import { PAYMENT_STATUS_TRANSITIONS } from "@/constants/data";
import PaymentStatus from "@/components/application/Statuses/PaymentStatus";
import { actionUpdatePaymentStatus } from "@/server/order/update";

export const PaymentStatusCell = ({
  orderId,
  initialStatus,
}: {
  orderId: string;
  initialStatus: TPaymentStatus;
}) => {
  const t = useTranslations();
  const [status, setStatus] = useState<TPaymentStatus>(initialStatus);
  const [isPending, startTransition] = useTransition();

  const nextOptions = PAYMENT_STATUS_TRANSITIONS[status];

  const onStatusChange = (newStatus: TPaymentStatus) => {
    startTransition(async () => {
      try {
        const result = await actionUpdatePaymentStatus(orderId, newStatus);
        if (result?.success) {
          setStatus(newStatus);
          toast.success(t("shared.messages.statusUpdated"));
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
    return <PaymentStatus variant={status} />;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger disabled={isPending} className="outline-none group">
        <PaymentStatus variant={status} isLoading={isPending} hasArrow />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {nextOptions.map((opt) => (
          <DropdownMenuItem key={opt} onClick={() => onStatusChange(opt)}>
            {t(`tables.orders.statuses.${opt.toLowerCase()}`)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
