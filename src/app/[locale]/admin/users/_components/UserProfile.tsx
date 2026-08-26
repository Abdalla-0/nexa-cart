"use client";
import UserStatus from "@/components/application/Statuses/UserStatus";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AdminUserTableData } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { User2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
type Props = {
  user: AdminUserTableData;
  locale: string;
};
const UserProfile = ({ user, locale }: Props) => {
  const t = useTranslations("admin.userProfile");
  return (
    <div className="space-y-6">
      {/* 🔹 Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="element-center relative size-15 rounded-full overflow-hidden border border-muted">
            {user.image ? (
              <Image
                alt="Profile Image"
                src={user.image || ""}
                fill
                className="w-16 h-16 rounded-full"
              />
            ) : (
              <User2 size={24} className="text-muted" />
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold">{user.name}</h1>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
          <UserStatus status={user.status} />
        </div>
      </div>

      {/* 🔹 Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard title={t("orders")} value={user._count.orders} />
        <StatCard title={t("reviews")} value={user._count.reviews} />
        <StatCard
          title={t("joined")}
          value={formatDate(user.createdAt, locale)}
        />
      </div>

      {/* 🔹 Info */}
      <Card className="bg-card/20">
        <CardHeader>{t("personalInfo")}</CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            <b>{t("email")}:</b> {user.email}
          </p>
          <p>
            {user.lastLoginAt ? (
              <>
                <b>{t("lastLogin")}: </b>
                {formatDate(user.lastLoginAt, locale)}
              </>
            ) : (
              <>
                <b>{t("firstLogin")}: </b>
                {formatDate(user.createdAt, locale)}
              </>
            )}
          </p>
          <p>
            <b>{t("phone")}:</b> {user.phone || t("noData")}
          </p>
          <p>
            <b>{t("role")}:</b> {user.role}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserProfile;

export function StatCard({
  title,
  value,
}: {
  title: string;
  value: number | string;
}) {
  return (
    <Card className="bg-card/20">
      <CardContent className="p-4">
        <p className="text-xs text-muted-foreground">{title}</p>
        <p className="text-lg font-bold">{value}</p>
      </CardContent>
    </Card>
  );
}
