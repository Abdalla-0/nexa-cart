import { getFinancialSettings } from "@/server/server-utils";
import CartContent from "./_components/CartContent";

export default async function CartPage() {
  const financial = await getFinancialSettings();

  return (
    <CartContent
      financialConfig={{
        deliveryFee: financial?.deliveryFee,
        freeDeliveryLimit: financial?.freeDeliveryLimit,
        taxPercentage: financial?.taxPercentage,
        currencyCode: financial?.currencyCode,
      }}
    />
  );
}
