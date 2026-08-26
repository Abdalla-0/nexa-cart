"use client";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";

const SocialProviders = () => {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const t = useTranslations("auth");
  const socialLoginHandler = (provider: "google") => {
    signIn(provider, { redirectTo: callbackUrl || Routes.PROFILE });
  };
  return (
    <>
      <Button
        onClick={() => socialLoginHandler("google")}
        type="button"
        size={"lg"}
        variant={"secondary"}
        className="text-xl font-medium bg-muted/10 hover:bg-muted/15"
      >
        {t("loginPage.google")}
      </Button>
    </>
  );
};

export default SocialProviders;
