import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { SortOption } from "@/lib/types";
import { actionGetCategories } from "@/server/categories/get";
import { PlusCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import CategoriesTableWrapper from "./_components/CategoriesTableWrapper";

type Props = {
  searchParams: Promise<{
    pageNumber?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
  }>;
};

const AdminCategoriesPage = async ({ searchParams }: Props) => {
  const { pageNumber, search, sortField, sortOrder } = await searchParams;

  const currentPage = Number(pageNumber) || 1;
  const currentSearch = search || "";
  const sortOption = {
    field: sortField || "createdAt",
    order: sortOrder || "desc",
  };

  const locale = await getLocale();
  const t = await getTranslations();

  const { categories, totalCount } = await actionGetCategories(locale, {
    pageNumber: currentPage,
    search: currentSearch,
    sort: sortOption as SortOption,
  });

  const sortOptions: SortOption[] = [
    {
      label: t("tables.categories.sort.newest"),
      field: "createdAt",
      order: "desc",
    },
    {
      label: t("tables.categories.sort.oldest"),
      field: "createdAt",
      order: "asc",
    },
  ];

  return (
    <div className="space-y-5">
      <Button asChild>
        <Link href={Routes.ADMIN_CATEGORIES_ADD}>
          {t("admin.actions.addCategory")} <PlusCircle />
        </Link>
      </Button>
      <CategoriesTableWrapper
        data={categories}
        rowCount={totalCount}
        pageNumber={currentPage}
        sortOptions={sortOptions}
      />
    </div>
  );
};

export default AdminCategoriesPage;
