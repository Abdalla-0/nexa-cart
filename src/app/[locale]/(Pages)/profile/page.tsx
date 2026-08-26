import { auth } from "@/auth";

import { getTranslations } from "next-intl/server";
import QuickActions from "./_components/QuickActions";
import Stats from "./_components/Stats";
import { getUserStats } from "@/server/profile";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("profile.main"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

const ProfilePage = async () => {
  const session = await auth();
  const t = await getTranslations();
  const { success, data } = await getUserStats();

  return (
    <div className="space-y-6">
      <div className="grid gap-1">
        <h6>
          {t("profile.profile.overview.title", {
            name: session?.user.name ?? "",
          })}
        </h6>
        <p>{t("profile.profile.overview.subtitle")}</p>
      </div>
      <Stats t={t} userStats={data} isError={!success} />
      <QuickActions t={t} />
    </div>
  );
};

export default ProfilePage;
