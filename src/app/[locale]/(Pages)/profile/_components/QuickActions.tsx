import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { Ttranslations } from "@/lib/types";
import {
  ChevronRight,
  Heart,
  LayoutGrid,
  Settings,
  ShoppingBag,
} from "lucide-react";

const QuickActions = ({ t }: { t: Ttranslations }) => {
  const actions = [
    {
      id: 1,
      label: t("profile.profile.quickActions.viewOrders"),
      icon: <ShoppingBag size={20} />,
      href: Routes.PROFILE_ORDERS,
    },
    {
      id: 2,
      label: t("profile.profile.quickActions.myWishlist"),
      icon: <Heart size={20} />,
      href: Routes.WISHLIST,
    },
    {
      id: 3,
      label: t("profile.profile.quickActions.accountSettings"),
      icon: <Settings size={20} />,
      href: Routes.PROFILE_SETTINGS,
    },
    {
      id: 4,
      label: t("profile.profile.quickActions.browseProducts"),
      icon: <LayoutGrid size={20} />,
      href: Routes.SHOP,
    },
  ];

  return (
    <div className="grid gap-3">
      <h3 className="text-lg font-semibold mb-2 uppercase tracking-wider">
        {t("profile.profile.quickActions.title")}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {actions.map((action) => (
          <Link
            key={action.id}
            href={action.href}
            className="group flex items-center justify-between p-4 rounded-xl border border-primary/30 bg-card/50 transition-all hover:bg-card hover:border-primary hover:shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="text-primary group-hover:scale-110 transition-transform">
                {action.icon}
              </span>
              <span className="font-medium">{action.label}</span>
            </div>

            <ChevronRight
              size={18}
              className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all rtl:rotate-180"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
