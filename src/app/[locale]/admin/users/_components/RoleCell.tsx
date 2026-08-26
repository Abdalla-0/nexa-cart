"use client";
import RoleStatus from "@/components/application/Statuses/RoleStatus";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserRole } from "@/generated/prisma/enums";
import { actionUpdateUserRole } from "@/server/users/update";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";

export const RoleCell = ({
  userId,
  initialRole,
}: {
  userId: string;
  initialRole: UserRole;
}) => {
  const t = useTranslations();
  const [role, setRole] = useState(initialRole);
  const [isPending, startTransition] = useTransition();

  const onRoleChange = (newRole: UserRole) => {
    if (newRole === role) return;
    startTransition(async () => {
      try {
        const result = await actionUpdateUserRole(userId, newRole);

        if (result.success) {
          setRole(newRole);
          toast.success(t(result.message));
        } else {
          toast.error(t(result.message));
        }
      } catch (error) {
        console.log(error);
        toast.error(t("shared.messages.error"));
      }
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="cursor-pointer outline-none">
        <RoleStatus role={role} isLoading={isPending} hasArrow />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => onRoleChange(UserRole.USER)}
          disabled={isPending}
        >
          USER
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onRoleChange(UserRole.ADMIN)}
          disabled={isPending}
        >
          ADMIN
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
