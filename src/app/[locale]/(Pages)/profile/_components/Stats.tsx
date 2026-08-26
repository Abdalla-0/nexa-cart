import { Ttranslations } from "@/lib/types";
import { AlertCircle, Heart, Package, ShoppingBag } from "lucide-react";

type Props = {
  userStats: {
    activeCount: number;
    wishlistCount: number;
    totalCount: number;
  };
  t: Ttranslations;
  isError?: boolean;
};
const Stats = ({ t, userStats, isError }: Props) => {
  const stats = [
    {
      id: 1,
      value: userStats.totalCount,
      label: t("profile.profile.overview.stats.totalOrders"),
      icon: <Package size={32} className="text-primary" />,
    },
    {
      id: 2,
      value: userStats.wishlistCount,
      label: t("profile.profile.overview.stats.wishlistItems"),
      icon: <Heart size={32} className="text-primary" />,
    },
    {
      id: 3,
      value: userStats.activeCount,
      label: t("profile.profile.overview.stats.activeOrders"),
      icon: <ShoppingBag size={32} className="text-primary" />,
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="relative border border-primary rounded-2xl bg-card p-5 transition-all hover:shadow-md"
        >
          {isError && (
            <div
              className="absolute top-2 right-2 text-destructive"
              title={t("shared.messages.error")}
            >
              <AlertCircle size={16} />
            </div>
          )}
          <div className="flex items-center justify-between">
            <div className="grid gap-1">
              <span className="text-2xl font-bold text-primary">
                {stat.value}
              </span>
              <span className="text-muted-foreground text-sm">
                {stat.label}
              </span>
            </div>
            <span>{stat.icon}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stats;
