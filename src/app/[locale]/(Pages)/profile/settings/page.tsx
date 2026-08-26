import { auth } from "@/auth";
import { RotateCcwKey, UserPen } from "lucide-react";
import ChangePasswordForm from "./ChangePasswordForm";
import UpdateProfileInfoForm from "./UpdateProfileInfoForm";
import { getTranslations } from "next-intl/server";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("profile.settings"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

const ProfileSettingsPage = async () => {
  const t = await getTranslations("profile.settingsPage");
  const session = await auth();

  const data = [
    {
      title: t("infoCard.title"),
      description: t("infoCard.description"),
      icon: UserPen,
      form: UpdateProfileInfoForm,
    },
    {
      title: t("passwordCard.title"),
      description: t("passwordCard.description"),
      icon: RotateCcwKey,
      form: ChangePasswordForm,
    },
  ];
  return (
    <div className="space-y-6">
      <div className="grid gap-1">
        <h6>{t("title")}</h6>
        <p className="text-muted">{t("description")}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="grid gap-4 p-4 md:p-5 bg-card rounded-xl border shadow-sm"
          >
            <div className="grid gap-1">
              <h2 className="flex items-center gap-1 h6 font-normal!">
                {<item.icon size={20} />} {item.title}
              </h2>
              <p className="text-muted/60 text-sm">{item.description}</p>
            </div>
            {item.form && session?.user && <item.form user={session.user} />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfileSettingsPage;
