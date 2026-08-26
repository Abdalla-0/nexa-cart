import SectionHeader from "@/components/shared/Text/SectionHeader";
import { useTranslations } from "next-intl";
import ResetPasswordForm from "./_components/ResetPasswordForm";

const ResetPasswordPage = () => {
  const t = useTranslations("auth");
  return (
    <div className="container section-margin">
      <div className="mx-auto max-w-200 py-10 px-4 md:px-10 rounded-2xl md:rounded-3xl bg-gradient">
        <div className="mt-10 element-center mx-auto">
          <section className="w-full max-w-120">
            <SectionHeader
              className="justify-center! text-center"
              title={t("resetPasswordPage.title")}
              description={t("resetPasswordPage.description")}
              descriptionClassName="text-base"
            />
            <ResetPasswordForm />
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
