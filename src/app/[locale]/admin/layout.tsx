import { auth } from "@/auth";
import { Routes } from "@/constants/enums";
import { redirect } from "@/i18n/navigation";
import { actionGetAdminNavCounts } from "@/server/server-utils";
import { getLocale, getTranslations } from "next-intl/server";
import NavTabs from "./_components/NavTabs";
import { canAccessAdminDashboard, isDemoAccount } from "@/demo.config";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";

const AdminDashboardLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = await auth();
  const locale = await getLocale();
  const t = await getTranslations("demo");
  const isDemo = isDemoAccount(session?.user?.email);

  const { data: unreadCounts } = await actionGetAdminNavCounts();

  if (!canAccessAdminDashboard(session?.user)) {
    redirect({ href: Routes.ROOT, locale });
  }

  return (
    <div className="section-margin">
      <div className="container max-w-250">
        {isDemo && (
          <Alert className="mb-4 border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50">
            <InfoIcon />
            <AlertTitle>{t("banner")}</AlertTitle>
          </Alert>
        )}
        <NavTabs unreadCounts={unreadCounts} email={session?.user?.email} />
        <section className="mt-10 mx-auto">{children}</section>
      </div>
    </div>
  );
};

export default AdminDashboardLayout;
