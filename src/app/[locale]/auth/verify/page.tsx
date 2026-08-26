import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { actionVerifyEmail } from "@/server/auth/verification";
import { CircleX, Verified } from "lucide-react";
import { getTranslations } from "next-intl/server";

interface Props {
  searchParams: Promise<{ token: string }>;
}

const VerifyPage = async ({ searchParams }: Props) => {
  const t = await getTranslations();
  const { token } = await searchParams;
  const res = await actionVerifyEmail(token);

  return (
    <section className="section-margin element-center flex-col gap-10">
      {res.success ? (
        <div className="element-center flex-col gap-2">
          <Verified className="text-green-700 size-25" />
          <h1 className="text-green-700">{t("auth.VerifyPage.success.title")}</h1>

          <p className="text-green-600 text-xl">{t("auth.VerifyPage.success.message")}</p>
        </div>
      ) : (
        <div className="element-center flex-col gap-2">
          <CircleX className="text-red-700 size-25" />

          <h1 className="text-red-700">{t("auth.VerifyPage.error.title")}</h1>

          <p className="text-red-600 text-xl">{t(res.message)}</p>
        </div>
      )}

      <Button asChild>
        <Link href={Routes.LOGIN}>{t("auth.VerifyPage.action")}</Link>
      </Button>
    </section>
  );
};

export default VerifyPage;
