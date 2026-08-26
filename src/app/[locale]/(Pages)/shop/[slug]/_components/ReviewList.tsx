"use client";
import { Button } from "@/components/ui/button";

import ProductRate from "@/components/application/ProductRate";
import { TProductReview } from "@/lib/types";
import { actionGetProductReviews } from "@/server/reviews/get";
import { useState } from "react";
import { useTranslations } from "next-intl";

interface Props {
  productId: string;
  userId?: string;
  initialReviews: TProductReview[];
  totalCount: number;
}

const ReviewList = ({ initialReviews, totalCount, productId }: Props) => {
  const [reviews, setReviews] = useState(initialReviews);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const t = useTranslations();
  const loadMore = async () => {
    if (loading) return;
    setLoading(true);

    const result = await actionGetProductReviews(productId, {
      skip: reviews.length,
      take: 5,
    });

    if (result.success) {
      setReviews((prev) => [
        ...prev,
        ...(result.data as typeof initialReviews),
      ]);
    }
    setLoading(false);
  };

  const handleToggle = async () => {
    if (expanded) {
      setReviews(initialReviews);
      setExpanded(false);
    } else {
      await loadMore();
      setExpanded(true);
    }
  };
  return (
    <div className="space-y-2">
      {reviews.map((review) => (
        <div key={review.id} className="py-6 border-b last:border-0">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex flex-col gap-2">
              <span className="title-font text-sm">{review.user.name}</span>
              <ProductRate rating={review.rating} />
            </div>
            <span className="text-muted">
              {new Date(review.createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-foreground/80">
            {review.comment}
          </p>
        </div>
      ))}
      {totalCount > 2 && (
        <Button
          variant="link"
          className="w-full mt-6"
          onClick={handleToggle}
          disabled={loading}
        >
          {loading
            ? t("shared.actions.loading")
            : expanded
              ? t("shared.actions.less")
              : t("shared.actions.readMore")}
        </Button>
      )}
    </div>
  );
};

export default ReviewList;
