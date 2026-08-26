import { actionGetHomeSettings } from "@/server/settings/homePage";
import { getLocale, getTranslations } from "next-intl/server";
import HomePageForm from "../_components/HomePageForm";

const HomePageSettings = async () => {
  const t = await getTranslations("settings.homePage");
  const locale = await getLocale();
  const { data } = await actionGetHomeSettings(locale);
  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("title")}</h1>
      <HomePageForm data={data} />
    </div>
  );
};

export default HomePageSettings;
