import { actionGetAdminOrders } from "@/server/order/get";

import { SortOption, TSort } from "@/lib/types";
import { getTranslations } from "next-intl/server";
import OrdersTableWrapper from "./_components/OrdersTableWrapper";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("profile.orders"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

type Props = {
  searchParams: Promise<{
    limit?: number;
    pageNumber?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
  }>;
};

const page = async ({ searchParams }: Props) => {
  // extract params
  const { pageNumber, search, sortField, sortOrder } = await searchParams;
  // get data from params
  const currentPage = Number(pageNumber) || 1;
  const currentSearch = search || "";

  // get user orders
  const { data, totalCount } = await actionGetAdminOrders({
    pageNumber: currentPage,
    search: currentSearch,
    sort: {
      field: sortField || "createdAt",
      order: sortOrder || "desc",
    } as TSort,
  });

  // translations
  const t = await getTranslations();

  const sortOptions: SortOption[] = [
    {
      label: t("tables.orders.sort.newest"),
      field: "createdAt",
      order: "desc",
    },
    {
      label: t("tables.orders.sort.oldest"),
      field: "createdAt",
      order: "asc",
    },
    {
      label: t("tables.orders.sort.priceHighToLow"),
      field: "price",
      order: "desc",
    },
    {
      label: t("tables.orders.sort.priceLowToHigh"),
      field: "price",
      order: "asc",
    },
  ];

  return (
    <OrdersTableWrapper
      data={data || []}
      rowCount={totalCount || 0}
      pageNumber={currentPage || 1}
      sortOptions={sortOptions}
    />
  );
};

export default page;
