import { actionGetGeneralSettings } from "@/server/settings/general";
import GeneralForm from "../_components/GeneralForm";
import { getLocale, getTranslations } from "next-intl/server";

const GeneralPage = async () => {
  const t = await getTranslations("settings.general");
  const locale = await getLocale();
  const { data } = await actionGetGeneralSettings(locale);
  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("title")}</h1>
      <GeneralForm data={data} />
    </div>
  );
};

export default GeneralPage;
