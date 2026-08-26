import { auth } from "@/auth";
import { Routes } from "@/constants/enums";
import { redirect } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";
import NavTabs from "./_components/NavTabs";

const SettingsDashboardLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = await auth();
  const locale = await getLocale();
  if (session?.user?.role !== "ADMIN") redirect({ href: Routes.ROOT, locale });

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
