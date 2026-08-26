import Image from "next/image";
import AdsSrc from "@/assets/images/home/ads.png";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
import { THomePageSettings } from "@/lib/types";
type Props = {
  data: THomePageSettings["ads"];
  showAds?: boolean;
};
const Ads = ({ data, showAds }: Props) => {
  const t = useTranslations("homePage.ads");
  if (!showAds) return null;
  return (
    <section className="section-margin ">
      <div className="container">
        <div className="relative p-5 md:p-10 xl:p-20 rounded-lg overflow-hidden">
          <Image
            src={data.image || AdsSrc}
            alt="Ads Image"
            fill
            className="absolute bottom-0 left-0 size-full object-cover"
          />
          <div className="grid sm:grid-cols-9">
            <div className="max-sm:hidden sm:col-span-5" />
            <div className="col-span-5 sm:col-span-4 relative z-10">
              <div className="flex flex-col gap-3 text-white">
                <span className="uppercase text-lg">{t("subtitle")}</span>
                <div className="flex items-center gap-2 uppercase text-4xl font-bold mb-4">
                  <span className="text-accent">50%</span>
                  <span>OFF</span>
                </div>
              </div>
              <h2 className="text-xl text-white">{data.title || t("title")}</h2>
              <p className="text-md mt-1 mb-7 text-white">
                {data.description || t("description")}
              </p>
              <Button size="lg" asChild>
                <Link href={data.link || Routes.SHOP}>
                  {data.buttonText || t("action")}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ads;
