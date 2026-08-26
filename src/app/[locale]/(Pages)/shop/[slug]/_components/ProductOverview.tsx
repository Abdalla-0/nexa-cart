"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { TProduct, TProductReview, TUserReview } from "@/lib/types";
import { useTranslations } from "next-intl";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";
import { useEffect, useState } from "react";
type Props = {
  product: TProduct;
  userReview?: TUserReview;
  initialReviews: TProductReview[];
  totalCount: number;
};
const ProductOverview = ({
  product,
  userReview,
  initialReviews,
  totalCount,
}: Props) => {
  const t = useTranslations("productPage");
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    if (window.location.hash === "#userReview") {
      const reviewsHandler = () => {
        setActiveTab("reviews");
      };
      reviewsHandler();
      setTimeout(() => {
        const element = document.getElementById("userReview");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, []);

  const tabTriggerData = [
    {
      value: "description",
      title: t("description"),
    },
    {
      value: "reviews",
      title: t("reviews"),
    },
  ];

  return (
    <section className="mt-4 w-full max-w-2xl">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="p-2 gap-2 md:gap-4 rounded-full flex-wrap">
          {tabTriggerData.map((item, index) => (
            <TabsTrigger
              key={index}
              value={item.value}
              className={
                "text-base md:px-14! px-4 py-2 hover:bg-black/10 transition-all duration-300 flex-1"
              }
            >
              {item.title}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="description">
          {
            <p>
              {product.translations[0].longDescription
                ? product.translations[0].longDescription
                : t("noDescription")}
            </p>
          }
        </TabsContent>
        <TabsContent value="reviews">
          <div className="max-w-3xl space-y-8">
            {/* Reviews List */}
            {initialReviews && initialReviews.length > 0 ? (
              <ReviewList
                initialReviews={initialReviews}
                totalCount={totalCount}
                productId={product.id}
              />
            ) : (
              <p>{t("noReviews")}</p>
            )}
            {/* Write a Review Form */}
            <ReviewForm
              review={userReview ?? undefined}
              productId={product.id}
              productSlug={product.slug}
              type={userReview ? "update" : "add"}
            />
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default ProductOverview;
