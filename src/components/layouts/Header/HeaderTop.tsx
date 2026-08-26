import LocaleSwitcher from "@/components/shared/Togglers/LocaleSwitcher";
import { ThemeToggler } from "@/components/shared/Togglers/ThemeToggler";
import { Separator } from "@/components/ui/separator";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import UserActions from "./Actions/UserActions";

const HeaderTop = () => {
  const t = useTranslations("navbar");
  return (
    <div className="max-sm:hidden py-1 border-b text-muted text-xs">
      <div className="container">
        <div className="flex items-center justify-between gap-4">
          {/* location  */}
          <div className="flex items-center gap-1">
            <MapPin className="size-4" />
            <span>{t("location")}</span>
          </div>
          {/* actions  */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3">
              <LocaleSwitcher />
              <ThemeToggler />
            </div>
            <Separator orientation="vertical" className="h-5!"/>
            <div>
              <UserActions />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
