import LottieHandler from "@/components/application/Feedback/LottieHandler/LottieHandler";
import ProductListSkeleton from "@/components/application/Feedback/Skeleton/ProductListSkeleton";
import ProductGridList from "@/components/application/Product/ProductGridList";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { redirect } from "@/i18n/navigation";
import { actionGetUserWishlist } from "@/server/wishlist/get";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
type Props = {
  searchParams: Promise<{
    pageNumber?: string;
  }>;
};
const WhishlistPage = async ({ searchParams }: Props) => {
  // get page number
  const params = await searchParams;
  const pageNumber = Number(params.pageNumber) || 1;

  //locale
  const locale = await getLocale();

  // data from server
  const { products, totalPages } = await actionGetUserWishlist(
    locale,
    pageNumber,
    4,
  );

  if (products.length === 0 && pageNumber > 1) {
    redirect({
      href: `/wishlist?pageNumber=${pageNumber - 1}`,
      locale,
    });
  }

  //translations
  const t = await getTranslations("wishlistPage");
  const tShared = await getTranslations("shared");

  if (!products)
    return (
      <LottieHandler
        type="empty"
        title={t("emptyTitle")}
        description={t("emptyDescription")}
        actionText={t("callToAction")}
      />
    );

  return (
    <>
      {products.length > 0 ? (
        <section className="section-margin">
          <div className="container">
            <div className="grid gap-6">
              <SectionHeader
                tag="h1"
                title={t("title")}
                containerClassName="mx-auto text-center"
              />
              <BreadcrumbComponent
                href={Routes.ROOT}
                pagePrev={tShared("pages.home")}
                pageCurrent={tShared("pages.wishlist")}
              />
              <Suspense fallback={<ProductListSkeleton itemsCount={4}/>}>
                <ProductGridList
                  items={products}
                  pagination={{
                    totalPages: totalPages,
                    currentPage: pageNumber,
                    route: Routes.WISHLIST,
                  }}
                />
              </Suspense>
            </div>
          </div>
        </section>
      ) : (
        <LottieHandler
          type="empty"
          title={t("emptyTitle")}
          description={t("emptyDescription")}
          actionText={t("callToAction")}
        />
      )}
    </>
  );
};

export default WhishlistPage;
