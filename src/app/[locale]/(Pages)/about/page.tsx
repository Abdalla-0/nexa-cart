import FadeInUp from "@/components/application/Animation/FadeInUp";
import Testimonials from "@/components/application/Sections/Testimonials";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { actionGetTestimonilasReviews } from "@/server/reviews/get";
import { getTestimonialsSettings } from "@/server/settings/homePage";
import { getLocale, getTranslations } from "next-intl/server";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("about.title"),
    description: t("about.description"),
  };
}

const AboutPage = async () => {
  const t = await getTranslations();

  const reviews = await actionGetTestimonilasReviews();
  const locale = await getLocale();
  const testimonials = await getTestimonialsSettings(locale);
  const cards = [
    {
      title: t("aboutPage.cards.vision.title"),
      description: t("aboutPage.cards.vision.description"),
    },
    {
      title: t("aboutPage.cards.goal.title"),
      description: t("aboutPage.cards.goal.description"),
    },
    {
      title: t("aboutPage.cards.challenges.title"),
      description: t("aboutPage.cards.challenges.description"),
    },
  ];
  return (
    <FadeInUp>
      <div className="section-margin">
        <div className="container">
          <div className="grid gap-6">
            <BreadcrumbComponent
              href={Routes.ROOT}
              pagePrev={t("shared.pages.home")}
              pageCurrent={t("shared.pages.about")}
            />
            <SectionHeader
              tag="h1"
              title={t("aboutPage.title")}
              containerClassName="mx-auto text-center"
            />
            <div>
              <section>
                <SectionHeader
                  title={t("aboutPage.story.title")}
                  description={t("aboutPage.story.description")}
                  titleClassName="text-5xl!"
                />
              </section>
              <section className="mb-10">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cards.map((card, i) => (
                    <div
                      key={i}
                      className="element-center flex-col gap-2 text-center border border-border p-10 rounded-2xl"
                    >
                      <h3>{card.title}</h3>
                      <p className="text-xl">{card.description}</p>
                    </div>
                  ))}
                </div>
              </section>
              <section>
                <SectionHeader
                  title={t("aboutPage.offer.title")}
                  description={t("aboutPage.offer.description")}
                  titleClassName="text-5xl!"
                />
              </section>
            </div>
          </div>
        </div>
        <Testimonials
          className="mt-8!"
          titleClassName="text-5xl!"
          reviews={reviews.data}
          data={testimonials}
        />
      </div>
    </FadeInUp>
  );
};

export default AboutPage;
