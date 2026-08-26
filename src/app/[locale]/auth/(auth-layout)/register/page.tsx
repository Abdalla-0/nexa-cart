import SectionHeader from "@/components/shared/Text/SectionHeader";
import { useTranslations } from "next-intl";
import RegisterForm from "./_components/RegisterForm";

const RegisterPage = () => {
  const t = useTranslations("auth");
  return (
    <>
      <SectionHeader
        className="text-center! justify-center!"
        title={t("registerPage.title")}
        description={t("registerPage.description")}
        descriptionClassName="text-base"
      />
      <RegisterForm />
    </>
  );
};

export default RegisterPage;
