"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import RadioGroupComponent from "@/components/shared/FormComponents/RadioGroupComponent";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useRouter } from "@/i18n/navigation";
import { TCartItem } from "@/lib/types";
import { actionCreateOrder } from "@/server/order";
import { ClearCart } from "@/store/cart/cartSlice";
import { useAppDispatch } from "@/store/hooks";
import { checkoutSchema, TCheckoutSchema } from "@/validation/checkout";
import { zodResolver } from "@hookform/resolvers/zod";
import { Banknote, CreditCard } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const CheckoutForm = ({ cartItems }: { cartItems: TCartItem[] }) => {
  const t = useTranslations();
  const [isPending, startTransition] = useTransition();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const locale = useLocale();
  const form = useForm<TCheckoutSchema>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      phone: "",
      paymentMethod: "CASH",
    },
  });

  const methods = [
    {
      id: "CASH",
      label: t("checkoutPage.cashOnDelivery"),
      icon: <Banknote size={20} />,
    },
    {
      id: "CARD",
      label: t("checkoutPage.creditCard"),
      icon: <CreditCard size={20} />,
    },
  ];

  const onSubmit = async (values: TCheckoutSchema) => {
    const cartData = cartItems.map((item) => ({
      productId: item.productId,
      variantId: item.variantId || null,
      quantity: item.quantity,
      locale,
    }));
    startTransition(async () => {
      const result = await actionCreateOrder(values, cartData);

      if (result.success) {
        if (values.paymentMethod === "CASH") {
          toast.success(t(result.message || "checkoutPage.messages.success"));
          form.reset();
          router.push(`/checkout/success?orderNumber=${result.orderNumber}`);
          dispatch(ClearCart());
        } else {
          if (result.url) {
            window.location.href = result.url;
          } else {
            toast.error(t("checkoutPage.messages.error"));
          }
        }
      } else {
        toast.error(t(result.message || "shared.messages.error"));
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="lg:col-span-2">
        {/* Contact Information */}
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h3 className="h5">{t("checkoutPage.contactInfo")}</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <InputComponent
                control={form.control}
                name="firstName"
                label={t("forms.labels.firstName")}
              />
              <InputComponent
                control={form.control}
                name="lastName"
                label={t("forms.labels.lastName")}
              />
              <InputComponent
                control={form.control}
                name="phone"
                label={t("forms.labels.phone")}
                type="tel"
              />
            </div>
          </section>
          <hr className="border-muted/30" />
          {/* Billing Address */}
          <section className="space-y-4">
            <h3 className="h5">{t("checkoutPage.shippingAddress")}</h3>

            <InputComponent
              control={form.control}
              name="address"
              label={t("forms.labels.address")}
            />
            <div className="grid md:grid-cols-3 gap-4">
              <InputComponent
                control={form.control}
                name="city"
                label={t("forms.labels.city")}
              />
              <InputComponent
                control={form.control}
                name="state"
                label={t("forms.labels.state")}
              />
              <InputComponent
                control={form.control}
                name="zipCode"
                label={t("forms.labels.zipCode")}
              />
            </div>
          </section>
          <hr className="border-muted/30" />
          {/* Payment Methods */}
          <section className="space-y-4">
            <h3 className="h5">{t("checkoutPage.paymentMethods")}</h3>
            <RadioGroupComponent
              control={form.control}
              name="paymentMethod"
              options={methods}
              labelClassName="py-3"
            />
          </section>
          {/* Actions Buttons */}
          <div className="flex gap-4">
            <Button type="submit" disabled={isPending} className="flex-1">
              {t("shared.actions.placeOrder")}
            </Button>
            <Button
              variant={"outline"}
              type="button"
              disabled={isPending}
              className="flex-1"
              onClick={() => form.reset()}
            >
              {t("shared.actions.cancel")}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default CheckoutForm;
