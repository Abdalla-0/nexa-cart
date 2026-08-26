"use client";

import { useRouter } from "@/i18n/navigation";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Routes } from "@/constants/enums";
import { useTranslations } from "next-intl";
import { Session } from "next-auth";
import { signOut } from "next-auth/react";
import { Box, LogOut, User } from "lucide-react";

const UserDropdown = ({ user }: { user: Session["user"] | null }) => {
  const t = useTranslations("navbar");
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({
      redirect: true,
    });
    router.refresh();
  };

  return (
    <>
      {user ? (
        <>
          <DropdownMenuItem
            onClick={() => router.push(Routes.PROFILE)}
            className="group flex items-center gap-1 w-full rtl:justify-end"
          >
            <User className="group-hover:text-accent-foreground" />
            {t("profile")}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => router.push(Routes.PROFILE_ORDERS)}
            className="group flex items-center gap-1 w-full rtl:justify-end"
          >
            <Box className="group-hover:text-accent-foreground" />
            {t("orders")}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={handleLogout}
            className="group flex items-center gap-1 w-full rtl:justify-end"
          >
            <LogOut className="group-hover:text-accent-foreground" />
            {t("logout")}
          </DropdownMenuItem>
        </>
      ) : (
        <>
          <DropdownMenuItem
            onClick={() => router.push(Routes.LOGIN)}
            className="w-full rtl:justify-end"
          >
            {t("login")}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => router.push(Routes.REGISTER)}
            className="w-full rtl:justify-end"
          >
            {t("register")}
          </DropdownMenuItem>
        </>
      )}
    </>
  );
};

export default UserDropdown;
