"use client";
import { TProduct } from "@/lib/types";
import { actionToggleUserWishlist } from "@/server/wishlist/toggle";
import { Heart, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";

type Props = {
  product: TProduct;
  initialIsLiked: boolean;
};
const AddWishlistItem = ({ product, initialIsLiked }: Props) => {
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [isPending, startTransition] = useTransition();
  const t = useTranslations("shared.messages");

  const handleClick = () => {
    startTransition(async () => {
      try {
        const res = await actionToggleUserWishlist(product.id);
        if (res.success) {
          setIsLiked(res.isLiked ?? false);
          toast.success(t(res.message));
        } else {
          toast.error(t(res.message));
        }
      } catch (error) {
        console.log(error);
        toast.error(t("error"));
      }
    });
  };

  return (
    <button
      className="element-center size-8 rounded-full bg-white border border-border cursor-pointer transition-all text-muted/60 hover:text-primary"
      onClick={handleClick}
      disabled={isPending}
    >
      {isPending ? (
        <Loader2 className="text-primary animate-spin" />
      ) : (
        <Heart
        size={18}
          className={`transition-all ${isLiked && "fill-primary"}`}
        />
      )}
    </button>
  );
};

export default AddWishlistItem;
