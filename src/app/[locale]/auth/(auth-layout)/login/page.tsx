"use client";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import LoginForm from "./_components/LoginForm";

const LoginPage = () => {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const t = useTranslations("auth");
  return (
    <>
      <SectionHeader
        className="justify-center! text-center"
        title={t("loginPage.title")}
        description={t("loginPage.description")}
        descriptionClassName="text-base"
      />
      <LoginForm callbackUrl={callbackUrl} />
    </>
  );
};

export default LoginPage;
