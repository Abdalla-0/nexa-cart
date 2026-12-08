import { auth } from "@/auth";
import { Routes } from "@/constants/enums";
import { redirect } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";
import NavTabs from "./_components/NavTabs";
import { canAccessAdminDashboard } from "@/demo.config";

const SettingsDashboardLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = await auth();
  const locale = await getLocale();

  if (!canAccessAdminDashboard(session?.user)) {
    redirect({ href: Routes.ROOT, locale });
  }

  return (
    <div className="section-margin">
      <div className="container max-w-250">
        <NavTabs />
        <section className="mt-10 mx-auto">{children}</section>
      </div>
    </div>
  );
};

export default SettingsDashboardLayout;
