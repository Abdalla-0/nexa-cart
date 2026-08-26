import { ShieldCheck, User } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { UserRole } from "@/generated/prisma/enums";

type Props = {
  role: UserRole;
  isLoading?: boolean;
  hasArrow?: boolean;
};
const RoleStatus = ({ role, isLoading, hasArrow }: Props) => {
  const map = {
    USER: {
      label: UserRole.USER,
      icon: <User size={14} />,
      variant: "outline" as const,
      isLoading,
      hasArrow,
    },
    ADMIN: {
      label: UserRole.ADMIN,
      icon: <ShieldCheck size={14} />,
      variant: "default" as const,
      isLoading,
      hasArrow,
    },
  };

  return <StatusBadge {...map[role]} />;
};

export default RoleStatus;
