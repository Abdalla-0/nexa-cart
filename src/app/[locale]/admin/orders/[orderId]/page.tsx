import OrderStatusDisplay from "@/components/application/Statuses/OrderStatusDisplay";
import PaymentStatus from "@/components/application/Statuses/PaymentStatus";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { formatCurrency, formatDate } from "@/lib/utils";
import { actionGetAdminOrder } from "@/server/order/get";
import { ArrowLeft } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";

type Props = { params: Promise<{ orderId: string }> };
const OrderPage = async ({ params }: Props) => {
  const { orderId } = await params;
  const { data: order } = await actionGetAdminOrder(orderId);
  const t = await getTranslations("profile.orderPage");
  if (!order) return <div>Order not found</div>;
  const locale = await getLocale();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-xl bg-card shadow-sm space-y-4">
        <Button asChild variant={"secondary"}>
          <Link href={Routes.ADMIN_ORDERS} className="items-center gap-1">
            <ArrowLeft className="rtl:rotate-180" /> {t("back")}
          </Link>
        </Button>

        <div className="flex flex-col gap-2">
          <h3 className="flex gap-2 text-sm font-semibold">
            <span>{t("orderId")} </span>
            <span className="text-muted flex-1">{order.orderNumber}</span>
          </h3>
          <p className="text-sm text-muted-foreground">
            {t("placedOn")} {formatDate(order.createdAt, locale)}
          </p>

          <div className="flex items-center gap-2 p-2 bg-accent/30 rounded-lg">
            <OrderStatusDisplay variant={order.status} />
            <span className="text-muted">{order.paymentMethod}</span>
            <PaymentStatus variant={order.paymentStatus} />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">{t("totalAmount")}</p>
            <p className="font-semibold">{formatCurrency(order.totalPrice)}</p>
          </div>

          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">{t("items")}</p>
            <p className="font-semibold">{order._count.products}</p>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="p-6 rounded-xl bg-card shadow-sm space-y-4">
        <h4 className="font-semibold">{t("orderItems")}</h4>

        {order.products.map((item) => (
          <div
            key={item.productId}
            className="flex flex-col md:flex-row md:items-center gap-4 p-3 rounded-lg bg-muted/20"
          >
            <div className="flex-1 space-y-1">
              <div className="relative h-30 sm:w-30">
                <Image
                  src={item.productImage || ""}
                  fill
                  alt="Product Image"
                  className="rounded-md object-cover"
                />
              </div>
              <p className="text-sm font-medium">{item.productName}</p>

              <p className="text-xs text-muted-foreground">
                {t("quantity")}: {item.quantity}
              </p>

              <p className="text-xs text-muted-foreground">
                {formatCurrency(item.priceAtPurchase)} / {t("each")}
              </p>

              <p className="text-xs text-muted-foreground">
                {formatCurrency(item.discountPerUnit)} / {t("discountPerUnit")}
              </p>
            </div>

            <p className="font-semibold text-primary">
              {formatCurrency(item.priceAtPurchase * item.quantity)}
            </p>
          </div>
        ))}
      </div>

      {/* Address */}
      <div className="p-6 rounded-xl bg-card shadow-sm space-y-4">
        <h4 className="font-semibold">{t("deliveryAddress")}</h4>

        <div className="bg-muted/30 p-4 rounded-lg text-sm space-y-1">
          <p>{order.userEmail}</p>
          <p>
            {order.city}, {order.country}
          </p>
          <p>{order.street}</p>
          <p>{order.phone}</p>
        </div>
      </div>

      {/* Summary */}
      <div className="p-6 rounded-xl bg-card shadow-sm space-y-4">
        <h4 className="font-semibold">{t("orderSummary")}</h4>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>{t("subtotal")}</span>
            <span>{formatCurrency(order.subTotal)}</span>
          </div>

          <div className="flex justify-between">
            <span>{t("shipping")}</span>
            <span>{formatCurrency(order.deliveryFee)}</span>
          </div>

          <div className="flex justify-between">
            <span>{t("tax")}</span>
            <span>
              {formatCurrency(order.tax)} ({order.taxPercentage}%)
            </span>
          </div>

          <div className="flex justify-between">
            <span>{t("discount")}</span>
            <span>{formatCurrency(order.discount)}</span>
          </div>

          <div className="flex justify-between font-semibold pt-2 border-t">
            <span>{t("total")}</span>
            <span className="text-primary">
              {formatCurrency(order.totalPrice)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
