import { SortOption } from "@/lib/types";
import { actionGetAdminReviews } from "@/server/reviews/get";
import { getTranslations } from "next-intl/server";
import ReviewsTableWrapper from "./_components/ReviewsTableWrapper";

type Props = {
  searchParams: Promise<{ pageNumber?: string; searchText?: string }>;
};

const AdminReviewsPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const pageNumber = Math.max(1, Number(params.pageNumber) || 1);

  const { data, totalCount } = await actionGetAdminReviews({
    pageNumber,
  });

  const t = await getTranslations();
  const sortOptions: SortOption[] = [
    {
      label: t("tables.reviews.sort.newest"),
      field: "createdAt",
      order: "desc",
    },
    {
      label: t("tables.reviews.sort.oldest"),
      field: "createdAt",
      order: "asc",
    },
    {
      label: t("tables.reviews.sort.rating"),
      field: "rating",
      order: "desc",
    },
  ];

  return (
    <div className="space-y-5">
      <ReviewsTableWrapper
        data={data || []}
        rowCount={totalCount || 0}
        pageNumber={pageNumber}
        sortOptions={sortOptions}
      />
    </div>
  );
};

export default AdminReviewsPage;
