import ProductRate from "@/components/application/ProductRate";
import { SwiperComponent } from "@/components/shared/SwiperComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { THomePageSettings, TTestiomnialsReviews } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Quote, User2 } from "lucide-react";
import { useTranslations } from "next-intl";

type Props = {
  reviews: TTestiomnialsReviews[];
  className?: string;
  titleClassName?: string;
  data: THomePageSettings["testimonials"];
  showTestimonials?: boolean;
};
const Testimonials = ({
  className,
  reviews,
  data,
  showTestimonials = true,
}: Props) => {
  const t = useTranslations("shared.testimonials");
  if (!showTestimonials) return null;
  return (
    <section
      className={cn("section-margin bg-surface py-10 md:py-15", className)}
    >
      <div className="container">
        <SwiperComponent
          swiperItemClass="basis-full md:basis-1/2 lg:basis-1/3"
          header={
            <SectionHeader title={data?.title || t("title")} className="mb-0" />
          }
        >
          {reviews &&
            reviews.length > 0 &&
            reviews.map((item, index) => (
              <div
                key={index}
                className="relative flex flex-col gap-4 bg-white p-6 rounded-xl"
              >
                <Quote className="text-primary-soft" />
                <p className="line-clamp-3 min-h-18">{item.comment}</p>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="element-center size-14 rounded-full bg-muted/20">
                      <User2 size={24} />
                    </span>

                    <div className="flex-1">
                      <span>{item.user.name}</span>

                      <p className="line-clamp-2 text-muted text-xs">
                        {item.product.translations[0]?.title}
                      </p>
                    </div>
                  </div>
                  <ProductRate rating={item.rating} />
                </div>
              </div>
            ))}
        </SwiperComponent>
      </div>
    </section>
  );
};

export default Testimonials;
