import SectionHeader from "@/components/shared/Text/SectionHeader";
import React from "react";
import ForgotPasswordForm from "./_components/ForgotPasswordForm";
import { useTranslations } from "next-intl";

const ForgotPasswordPage = () => {
  const t = useTranslations("auth");
  return (
    <div className="container section-margin">
      <div className="mx-auto max-w-200 py-10 px-4 md:px-10 rounded-2xl md:rounded-3xl bg-gradient">
        <div className="mt-10 element-center mx-auto">
          <section className="w-full max-w-120">
            <SectionHeader
              className="justify-center! text-center"
              title={t("forgotPasswordPage.title")}
              description={t("forgotPasswordPage.description")}
              descriptionClassName="text-base"
            />
            <ForgotPasswordForm />
          </section>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
