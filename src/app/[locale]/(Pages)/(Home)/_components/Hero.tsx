import HeroImg_2 from "@/assets/images/home/hero-2.png";
import HeroImg_1 from "@/assets/images/home/hero.png";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { THomePageSettings } from "@/lib/types";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
type Props = {
  data: THomePageSettings["hero"];
};

const Hero = ({ data }: Props) => {
  const t = useTranslations("homePage.hero");

  return (
    <section className="mt-6">
      <div className="container">
        <div className="grid grid-cols-12 gap-6">
          {/* col 1 / card 1  */}
          <div className="col-span-12 xl:col-span-8 relative overflow-hidden rounded-lg bg-(image:--primary-gradient) max-md:pb-4">
            <div className="grid md:grid-cols-9 items-center gap-y-4 px-8 lg:px-12 py-4 lg:py-6">
              <div className="col-span-1 md:col-span-4 flex flex-col gap-6">
                <h1 className="text-3xl lg:text-[40px] xl:text-4xl text-white">
                  {data.title || t("card-1.title")}
                </h1>
                <div className="flex gap-3">
                  <div>
                    <Separator
                      orientation="vertical"
                      className="w-0.5! bg-primary-soft"
                    />
                  </div>
                  <div className="flex flex-col gap-2 text-xl text-white">
                    <div className="flex items-center gap-2">
                      <span>{t("card-1.offerLabel")}</span>
                      <span className="font-bold bg-accent text-accent-foreground py-1 px-3 rounded-md">
                        {t("card-1.offerValue")}
                      </span>
                    </div>
                    <span>{data.description || t("card-1.description")}</span>
                  </div>
                </div>
                <Button
                  variant={"secondary"}
                  asChild
                  size="lg"
                  className="max-w-50 text-primary font-bold bg-white hover:bg-white/90"
                >
                  <Link href={Routes.SHOP}>
                    {data.button1Text || t("btn-shop")}
                    <ArrowRight className="rtl:rotate-180 size-4.5" />
                  </Link>
                </Button>
              </div>
              <div className="col-span-1 md:col-span-5 order-first md:order-0 max-w-80 lg:max-w-100 mx-auto rtl:rotate-y-180">
                <Image
                  src={data.image || HeroImg_1}
                  alt="Hero Image"
                  width={480}
                  height={480}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          {/* col 2 */}
          <div className="col-span-12 xl:col-span-4 hidden xl:grid grid-rows-2 gap-6 overflow-hidden">
            {/* card 2  */}
            <div className="relative bg-linear-to-br from-gray-100 to-gray-200 p-8 rounded-lg">
              <div className="flex flex-col relative z-10">
                <span className="uppercase font-semibold text-sm">
                  {t("card-2.offerLabel")}
                </span>
                <span className="text-3xl font-bold mt-2 mb-3">
                  {t("card-2.offerValue")}
                </span>
                <span className="text-muted">{t("card-2.description")}</span>
                <Button
                  variant={"ghost"}
                  asChild
                  size="lg"
                  className="w-fit text-primary font-bold p-0!"
                >
                  <Link href={Routes.SHOP}>
                    {data.button1Text || t("btn-shop")}
                    <ArrowRight className="rtl:rotate-180 size-4.5" />
                  </Link>
                </Button>
              </div>
              <div className="absolute w-50 bottom-0 end-0 z-0 rtl:rotate-y-180">
                <Image
                  src={HeroImg_2}
                  alt="Hero Image"
                  width={480}
                  height={480}
                  className="object-contain w-full"
                />
              </div>
            </div>
            {/* card 3  */}
            <div className="relative flex flex-col items-center text-foreground text-center p-8 rounded-lg bg-radial-[at_center] from-accent/5 to-accent/15">
              <div className="relative z-10">
                <span className="uppercase font-semibold text-sm">
                  {t("card-3.title")}
                </span>
                <span className="mt-2 mb-8 text-3xl font-bold leading-[1.1]">
                  {t("card-3.description")}
                </span>
                <Button
                  variant={"ghost"}
                  asChild
                  size="lg"
                  className="w-fit h-auto text-accent font-bold p-0! hover:text-accent/70"
                >
                  <Link href={Routes.SHOP}>
                    {data.button1Text || t("btn-shop")}
                    <ArrowRight className="rtl:rotate-180 size-4.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
