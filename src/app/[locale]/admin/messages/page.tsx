import { SortOption } from "@/lib/types";
import { actionGetContactMessage } from "@/server/contact/get";
import { getTranslations } from "next-intl/server";
import MessagesTableWrapper from "./_components/MessagesTableWrapper";

type Props = {
  searchParams: Promise<{ pageNumber?: string; searchText?: string }>;
};

const AdminMessagesPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const pageNumber = Math.max(1, Number(params.pageNumber) || 1);

  const { data, totalCount } = await actionGetContactMessage({
    pageNumber,
    limit: 10,
  });

  const messages = data?.map((item) => ({
    ...item,
    createdAt: item.createdAt.toISOString(),
  }));
  const t = await getTranslations();
  const sortOptions: SortOption[] = [
    {
      label: t("tables.messages.sort.newest"),
      field: "createdAt",
      order: "desc",
    },
    {
      label: t("tables.messages.sort.oldest"),
      field: "createdAt",
      order: "asc",
    },
  ];

  return (
    <div className="space-y-5">
      <MessagesTableWrapper
        data={messages || []}
        rowCount={totalCount || 0}
        pageNumber={pageNumber}
        sortOptions={sortOptions}
      />
    </div>
  );
};

export default AdminMessagesPage;
