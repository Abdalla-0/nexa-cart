export const dynamic = "force-dynamic";
import LottieHandler from "@/components/application/Feedback/LottieHandler/LottieHandler";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/utils";
import { actionGetUserReviews } from "@/server/profile/get";
import { ArrowRight, Star } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("profile.reviews"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

const reviewsPage = async () => {
  const { data: reviews } = await actionGetUserReviews();
  const locale = await getLocale();
  const t = await getTranslations("profile.reviewsPage");

  return reviews.length > 0 ? (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="group block p-4 rounded-2xl border border-border bg-muted/10 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
        >
          <div className="flex gap-4">
            {/* product image */}
            <div className="relative size-16 rounded-lg overflow-hidden border border-border shrink-0">
              <Image
                src={review.product.image}
                alt="Product Image"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* review details */}
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                  {formatDate(review.createdAt, locale)}
                </span>
              </div>

              {/* stars */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>

              {/* comment */}
              {review.comment && (
                <p className="text-xs text-muted-foreground line-clamp-2 italic pt-1 min-h-9">
                  &quot;{review.comment}&quot;
                </p>
              )}
            </div>
          </div>
          <Button variant={"link"} asChild className="w-full items-center">
            <Link href={`${Routes.SHOP}/${review.product.slug}#userReview`}>
              {t("viewRating")}
              <ArrowRight className="rtl:rotate-180 mt-1" />
            </Link>
          </Button>
        </div>
      ))}
    </div>
  ) : (
    <LottieHandler
      type="empty"
      title={t("noReviewsTitle")}
      description={t("noReviewsDescription")}
      actionText={t("callToAction")}
    />
  );
};

export default reviewsPage;
