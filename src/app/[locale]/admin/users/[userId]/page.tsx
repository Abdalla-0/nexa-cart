import { actionGetUserById } from "@/server/users/get";
import UserProfile from "../_components/UserProfile";
import { getTranslations } from "next-intl/server";

type Props = { params: Promise<{ userId: string; locale: string }> };
export default async function UserProfilePage({ params }: Props) {
  const { userId, locale } = await params;
  const result = await actionGetUserById(userId);
  const t = await getTranslations();

  if (!result.success || !result.user) {
    return (
      <div className="text-center">{t("shared.messages.userNotFound")}</div>
    );
  }

  const user = result.user;

  return <UserProfile user={user} locale={locale} />;
}
