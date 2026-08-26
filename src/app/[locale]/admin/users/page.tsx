import { SortOption, TSort } from "@/lib/types";
import { actionGetUsers } from "@/server/users/get";
import { getTranslations } from "next-intl/server";
import UsersTableWrapper from "./_components/UsersTableWrapper";

type Props = {
  searchParams: Promise<{
    limit?: number;
    pageNumber?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
  }>;
};

const AdminUsersPage = async ({ searchParams }: Props) => {
  // extract params
  const { pageNumber, search, sortField, sortOrder } = await searchParams;
  // get data from params
  const currentPage = Number(pageNumber) || 1;
  const currentSearch = search || "";

  // get users list
  const { users, totalCount } = await actionGetUsers({
    pageNumber: currentPage,
    search: currentSearch,
    sort: {
      field: sortField || "createdAt",
      order: sortOrder || "desc",
    } as TSort,
  });
  const t = await getTranslations();

  const sortOptions: SortOption[] = [
    {
      label: t("tables.users.sort.newest"),
      field: "createdAt",
      order: "desc",
    },
    {
      label: t("tables.users.sort.oldest"),
      field: "createdAt",
      order: "asc",
    },
    {
      label: t("tables.users.sort.name"),
      field: "name",
      order: "desc",
    },
    {
      label: t("tables.users.sort.admin"),
      field: "role",
      order: "desc",
    },
    {
      label: t("tables.users.sort.user"),
      field: "role",
      order: "asc",
    },
  ];

  return (
    <UsersTableWrapper
      data={users || []}
      rowCount={totalCount || 0}
      pageNumber={currentPage}
      sortOptions={sortOptions}
    />
  );
};

export default AdminUsersPage;
