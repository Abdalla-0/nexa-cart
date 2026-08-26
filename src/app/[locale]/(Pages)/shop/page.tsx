import FadeInUp from "@/components/application/Animation/FadeInUp";
import ProductListSkeleton from "@/components/application/Feedback/Skeleton/ProductListSkeleton";
import ProductList from "@/components/application/Product/ProductList";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Accordion } from "@/components/ui/accordion";
import { Routes } from "@/constants/enums";
import { actionGetCategories } from "@/server/categories/get";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { CategoriesList, PriceList, RateList } from "./_components";
import Sidebar from "./_components/Sidebar";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("shop.title"),
    description: t("shop.description"),
  };
}

type Props = {
  searchParams: Promise<{
    category?: string;
    price?: string;
    rating?: string;
    limit?: string;
    pageNumber?: string;
  }>;
};

const ShopPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const queryString = JSON.stringify(params);
  const { category, price, rating, pageNumber } = params;
  const options = {
    category,
    priceRange: price,
    rating: Number(rating),
    limit: 6,
    pageNumber: Number(pageNumber),
  };

  //data
  const locale = await getLocale();
  const { categories } = await actionGetCategories(locale, {});

  //translations
  const t = await getTranslations("shopPage");
  const tShared = await getTranslations("shared");

  return (
    <FadeInUp>
      <section className="section-margin">
        <div className="container">
          <div className="grid gap-6">
            <SectionHeader
              tag="h1"
              title={t("title")}
              subtitle={t("subtitle")}
              containerClassName="mx-auto text-center"
              className="mb-0"
            />
            <BreadcrumbComponent
              href={Routes.ROOT}
              pagePrev={tShared("pages.home")}
              pageCurrent={tShared("pages.shop")}
            />
            <div className="flex flex-col md:flex-row gap-4">
              <Sidebar>
                <Accordion
                  type="multiple"
                  defaultValue={["categories", "price", "rate"]}
                  className="w-full"
                >
                  {categories && <CategoriesList categories={categories} />}

                  <PriceList />

                  <RateList />
                </Accordion>
              </Sidebar>
              <div className="md:pt-6 flex-5 space-y-8">
                <Suspense
                  key={queryString}
                  fallback={
                    <ProductListSkeleton
                      itemsCount={6}
                      className="md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4"
                    />
                  }
                >
                  <ProductList
                    className="md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4"
                    options={options}
                    paination
                  />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeInUp>
  );
};

export default ShopPage;
