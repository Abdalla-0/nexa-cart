import { Ban, CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "./StatusBadge";
import { UserStatus as UserStatusType } from "@/generated/prisma/enums";

type Props = {
  status: UserStatusType;
  isLoading?: boolean;
  hasArrow?: boolean;
};
const UserStatus = ({ status, isLoading, hasArrow }: Props) => {
  const t = useTranslations("tables.users.statuses");

  const map = {
    ACTIVE: {
      label: t("active"),
      icon: <CheckCircle2 size={14} />,
      isLoading,
      className: "bg-emerald-500/15 text-emerald-500",
      hasArrow,
    },
    BANNED: {
      label: t("banned"),
      icon: <Ban size={14} />,
      isLoading,
      className: "bg-red-500/15 text-red-500",
      hasArrow,
    },
  };

  return <StatusBadge {...map[status]} />;
};

export default UserStatus;
