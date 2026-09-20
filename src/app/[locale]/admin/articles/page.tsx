import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { SortOption, TSort } from "@/lib/types";
import { actionGetArticles } from "@/server/articles/get";
import { PlusCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import ArticlesTableWrapper from "./_components/ArticlesTableWrapper";

type Props = {
  searchParams: Promise<{
    limit?: number;
    pageNumber?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
  }>;
};

const AdminArticlesPage = async ({ searchParams }: Props) => {
  // extract params
  const { pageNumber, search, sortField, sortOrder } = await searchParams;
  // get data from params
  const currentPage = Number(pageNumber) || 1;
  const currentSearch = search || "";
  const sortOption = {
    field: sortField || "createdAt",
    order: sortOrder || "desc",
  };
  const locale = await getLocale();

  // get articles list
  const { articles, totalCount } = await actionGetArticles(locale, {
    pageNumber: currentPage,
    search: currentSearch,
    sort: sortOption as TSort,
  });
  const t = await getTranslations();

  const sortOptions: SortOption[] = [
    {
      label: t("tables.articles.sort.newest"),
      field: "createdAt",
      order: "desc",
    },
    {
      label: t("tables.articles.sort.oldest"),
      field: "createdAt",
      order: "asc",
    },
  ];

  return (
    <div className="space-y-5">
      <Button asChild>
        <Link href={Routes.ADMIN_ARTICLES_ADD}>
          {t("admin.actions.addArticle")} <PlusCircle />
        </Link>
      </Button>
      <ArticlesTableWrapper
        data={articles || []}
        rowCount={totalCount || 0}
        pageNumber={currentPage}
        sortOptions={sortOptions}
      />
    </div>
  );
};

export default AdminArticlesPage;
