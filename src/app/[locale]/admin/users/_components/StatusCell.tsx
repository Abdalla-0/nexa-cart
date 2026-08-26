"use client";

import UserStatus from "@/components/application/Statuses/UserStatus";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserStatus as UserStatusType } from "@/constants/enums";
import { actionUpdateUserStatus } from "@/server/users/update";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";

export const StatusCell = ({
  userId,
  initialStatus,
}: {
  userId: string;
  initialStatus: string;
}) => {
  const t = useTranslations();
  const [status, setStatus] = useState(initialStatus);
  const [isPending, startTransition] = useTransition();

  const onStatusChange = (newStatus: UserStatusType) => {
    if (newStatus === initialStatus) return;
    startTransition(async () => {
      try {
        const result = await actionUpdateUserStatus(userId, newStatus);
        if (result?.success) {
          setStatus(newStatus);
          toast.success(t(result.message));
        } else {
          toast.error(t(result.message || "shared.messages.error"));
        }
      } catch (error) {
        console.log(error);
        toast.error(t("shared.messages.error"));
      }
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={isPending}
        className="cursor-pointer outline-none disabled:opacity-50"
      >
        <UserStatus
          isLoading={isPending}
          status={status as UserStatusType}
          hasArrow
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => onStatusChange(UserStatusType.ACTIVE)}
          className="text-green-600"
        >
          {t("tables.users.statuses.active")}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onStatusChange(UserStatusType.BANNED)}
          className="text-red-600"
        >
          {t("tables.users.statuses.banned")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
