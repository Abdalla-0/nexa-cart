export const dynamic = "force-dynamic";
import FadeInUp from "@/components/application/Animation/FadeInUp";
import {
  Ads,
  Categories,
  ContactUs,
  Features,
  Hero,
  Shop,
  Testimonials,
  Trend,
} from "./_components";
import { actionGetTestimonilasReviews } from "@/server/reviews/get";
import { actionGetProducts } from "@/server/produscts/get";
import { getLocale, getTranslations } from "next-intl/server";

import { getHomeSettings } from "@/server/settings/homePage";
import Blogs from "./_components/Blogs";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: {
      absolute: t("home.title"),
    },
    description: t("home.description"),
  };
}

export default async function Home() {
  const locale = await getLocale();

  const { products: trendProducts } = await actionGetProducts(locale, {
    limit: 5,
    category: "trend",
  });

  const { products } = await actionGetProducts(locale, { limit: 10 });
  const reviews = await actionGetTestimonilasReviews();
  const home = await getHomeSettings(locale);

  return (
    <div>
      <FadeInUp>
        <Hero data={home.hero} />
      </FadeInUp>
      <FadeInUp>
        <Features data={home.features} />
      </FadeInUp>
      <FadeInUp>
        <Categories />
      </FadeInUp>
      {trendProducts && trendProducts.length > 0 ? (
        <FadeInUp>
          <Trend
            products={trendProducts}
            showTrending={home.controls.showTrending}
          />
        </FadeInUp>
      ) : null}

      <FadeInUp>
        <Ads data={home.ads} showAds={home.controls.showAds} />
      </FadeInUp>

      {products && products.length > 0 ? (
        <FadeInUp>
          <Shop products={products} />
        </FadeInUp>
      ) : null}
      {reviews.data && reviews.data.length > 0 ? (
        <FadeInUp>
          <Testimonials
            reviews={reviews.data}
            data={home.testimonials}
            showTestimonials={home.controls.showTestimonials}
          />
        </FadeInUp>
      ) : null}

      {/* <FadeInUp>
        <Blogs />
      </FadeInUp> */}
      <FadeInUp>
        <ContactUs data={home.contact} />
      </FadeInUp>
    </div>
  );
}
