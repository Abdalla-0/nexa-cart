import { useTranslations } from "next-intl";

const MaintenancePage = () => {
  const t = useTranslations();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-center p-6">
      <div className="animate-bounce mb-6 text-6xl">🛠️</div>
      <h1 className="text-4xl font-bold mb-4">{t("maintenancePage.title")}</h1>
      <p className="text-muted-foreground max-w-md">
        {t("maintenancePage.description")}
      </p>
    </div>
  );
};

export default MaintenancePage;
