"use client";

import { ConfirmModal } from "@/components/shared/Modals/ConfirmModal";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { TUserReview } from "@/lib/types";
import { actionUserDeleteReview } from "@/server/reviews/delete";
import { actionReviewHandler } from "@/server/reviews/upsert";
import { reviewSchema, TReview } from "@/validation/review";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import AddRating from "./AddRating";

type Props = {
  review?: TUserReview;
  productId: string;
  productSlug: string;
  type: "add" | "update";
};
const AddReviewForm = ({ review, productId, productSlug, type }: Props) => {
  // Form definition
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TReview>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: review?.rating ?? 0,
      comment: review?.comment ?? "",
    },
  });

  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations();

  // Submit review
  const onSubmit = (data: TReview) => {
    startTransition(async () => {
      try {
        const result = await actionReviewHandler(data, productId, productSlug);
        if (result.success) {
          if (type === "add") {
            setIsOpen(false);
            toast.success(t("shared.messages.reviewAdded"));
          } else toast.success(t("shared.messages.reviewUpdated"));
        } else {
          toast.error(t(result.message || "shared.messages.error"));
        }
      } catch (error) {
        console.log(error);
        toast.error(t("shared.messages.error"));
      }
    });
  };

  // Delete review
  const handleDelete = async () => {
    startTransition(async () => {
      try {
        const result = await actionUserDeleteReview(productId, productSlug);
        if (result.success) {
          reset({ rating: 0, comment: "" });
          setIsOpen(false);
          toast.success(t(result.message || "shared.messages.reviewDeleted"));
        } else {
          toast.error(t(result.message || "shared.messages.error"));
        }
      } catch (error) {
        console.log(error);
        toast.error(t("shared.messages.error"));
      }
    });
  };

  return (
    <form
      id="userReview"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 pt-6"
    >
      <h3 className="text-2xl font-bold tracking-tight">
        {t(
          type === "add" ? "productPage.writeReview" : "productPage.editReview",
        )}
      </h3>

      <div className="space-y-5">
        <div>
          <label className="text-sm font-medium block mb-2 opacity-80">
            {t("forms.labels.rating")}
          </label>
          <Controller
            name="rating"
            control={control}
            render={({ field }) => (
              <AddRating value={field.value} onChange={field.onChange} />
            )}
          />
          {errors.rating && (
            <p className="text-destructive text-xs mt-1">
              {t(errors.rating.message!)}
            </p>
          )}
        </div>

        {/* Comment section */}
        <div className="space-y-2">
          <label className="text-sm font-medium block opacity-80">
            {t("forms.labels.comment")}
          </label>
          <Controller
            name="comment"
            control={control}
            render={({ field }) => (
              <Textarea
                {...field}
                placeholder={t("forms.placeholders.comment")}
                className="min-h-37.5 bg-transparent border-primary/50 focus-visible:ring-primary rounded-2xl p-4 resize-none transition-all focus:border-primary placeholder:text-muted"
              />
            )}
          />
          {errors.comment && (
            <p className="text-destructive text-xs mt-1">
              {t(errors.comment.message!)}
            </p>
          )}
        </div>

        <div className="flex justify-between">
          <Button type="submit" disabled={isPending}>
            {isPending
              ? t("shared.actions.loading")
              : type === "update"
                ? t("forms.actions.updateReview")
                : t("forms.actions.addReview")}
          </Button>

          {type === "update" && (
            <>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={() => setIsOpen(true)}
              >
                <Trash size={16} className="mr-1" />
                {t("forms.actions.deleteReview")}
              </Button>
              <ConfirmModal
                open={isOpen}
                setOpen={setIsOpen}
                onConfirm={handleDelete}
                isPending={isPending}
                title={t("modals.delete.title")}
                description={t("modals.delete.description", {
                  item: t("modals.delete.items.review"),
                })}
              />
            </>
          )}
        </div>
      </div>
    </form>
  );
};

export default AddReviewForm;
