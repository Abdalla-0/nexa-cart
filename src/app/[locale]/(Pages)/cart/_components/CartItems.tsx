import BtnAddCartItem from "@/components/application/BtnAddCartItem";
import ProductPrice from "@/components/application/Product/ProductPrice";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { getProductPricing } from "@/lib/product";
import { TCartItem } from "@/lib/types";
import { removeCartItem } from "@/store/cart/cartSlice";
import { useAppDispatch } from "@/store/hooks";
import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { toast } from "sonner";
const CartItems = ({ cart }: { cart: TCartItem[] }) => {
  const tMessages = useTranslations("shared.messages");
  const dispatch = useAppDispatch();

  const removeCartItemHandler = (item: TCartItem) => {
    dispatch(
      removeCartItem({
        productId: item.productId,
        variantId: item.variantId,
      }),
    );
    toast.success(tMessages("removedFromCart"));
  };

  return (
    <div className="lg:col-span-2">
      <div className=" border border-border rounded-2xl bg-card flex-1 divide-y divide-dashed divide-primary">
        {cart.map((item) => {
          const { finalPrice, basePrice, hasDiscount } =
            getProductPricing(item);
          return (
            <div
              key={`${item.productId}-${item.variantId}`}
              className="flex gap-4 justify-between py-4 px-2 md:px-4"
            >
              <Link
                href={`${Routes.SHOP}/${item.slug}`}
                className="relative border border-border rounded-lg w-36 h-40 overflow-hidden"
              >
                <Image
                  src={item.image}
                  alt="Product Image"
                  fill
                  className="rounded-lg object-cover p-1 md:p-2"
                />
              </Link>
              <div className="flex flex-col justify-between gap-4 flex-1">
                <div className="flex flex-col gap-2">
                  {/* title */}
                  <h3 className="h6 line-clamp-1">{item.title}</h3>
                  {/* category  */}
                  <div className="text-muted text-sm">
                    {item.categories?.join(", ")}
                  </div>
                  {/* size if exists  */}
                  {item.optionLabel && (
                    <span className="text-muted text-sm">
                      {item.optionLabel}
                    </span>
                  )}
                  {/* price  */}
                  <ProductPrice
                    finalPrice={finalPrice}
                    basePrice={basePrice}
                    hasDiscount={hasDiscount}
                  />
                </div>
                {/* actions  */}
                <div className="flex gap-6 items-center justify-between">
                  <BtnAddCartItem product={item} page="cart" />
                  <button>
                    <Trash2
                      className="text-destructive size-5"
                      onClick={() => removeCartItemHandler(item)}
                    />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CartItems;
