import { actionGetFinancialSettings } from "@/server/settings/financial";
import { getTranslations } from "next-intl/server";
import FinancialForm from "../_components/FinancialForm";

const ShippingPage = async () => {
  const t = await getTranslations("settings.financial");
  const { data } = await actionGetFinancialSettings();
  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("title")}</h1>
      <FinancialForm data={data} />
    </div>
  );
};

export default ShippingPage;
