import { THomePageSettings } from "@/lib/types";
import {
  Headphones,
  Package,
  ShoppingBag,
  TruckElectric
} from "lucide-react";
import { useTranslations } from "next-intl";
type Props = {
  data: THomePageSettings["features"];
};

const Features = ({ data }: Props) => {
  const t = useTranslations("homePage.features");
  const featuresData = [
    {
      id: 1,
      icon: <TruckElectric size={40} className="text-primary" />,
      tKey: "card-1",
    },
    {
      id: 2,
      icon: <Headphones size={40} className="text-primary" />,
      tKey: "card-2",
    },
    {
      id: 3,
      icon: <ShoppingBag size={40} className="text-primary" />,
      tKey: "card-3",
    },
    {
      id: 4,
      icon: <Package size={40} className="text-primary" />,
      tKey: "card-4",
    },
  ];
  return (
    <section className="mt-6">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-6 p-10 shadow-[0_8px_40px_0_rgba(0,38,3,0.08)] dark:shadow-[0_8px_40px_0_rgba(206,206,206,0.1)] rounded-xl">
          {featuresData.map((item, index) => {
            const card = data.cards?.[index];
            return (
              <div key={item.id} className="flex items-center gap-4">
                {item.icon}

                <div className="flex flex-col">
                  <h3 className="text-base line-clamp-1">
                    {card?.title || t(`${item.tKey}.title`)}
                  </h3>
                  <p className="text-muted text-sm line-clamp-1">
                    {card?.description || t(`${item.tKey}.description`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
