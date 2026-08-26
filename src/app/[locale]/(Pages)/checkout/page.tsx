import { getFinancialSettings } from "@/server/server-utils";
import CheckoutContent from "./_components/CheckoutContent";

export default async function CheckoutPage() {
  const financial = await getFinancialSettings();

  return (
    <CheckoutContent
      financialConfig={{
        deliveryFee: financial?.deliveryFee,
        freeDeliveryLimit: financial?.freeDeliveryLimit,
        taxPercentage: financial?.taxPercentage,
        currencyCode: financial?.currencyCode,
      }}
    />
  );
}
