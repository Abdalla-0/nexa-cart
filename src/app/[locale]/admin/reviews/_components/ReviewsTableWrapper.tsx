"use client";

import ProductRate from "@/components/application/ProductRate";
import { DataTable } from "@/components/shared/DataTable/DataTable";
import { ConfirmModal } from "@/components/shared/Modals/ConfirmModal";
import CustomModal from "@/components/shared/Modals/CustomModal";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { SortOption, TAdminReviews } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { actionMarkAsRead } from "@/server/reviews/get";
import { actionAdminDeleteReviews } from "@/server/reviews/delete";
import { Trash2, User2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { GetColumns } from "./columns";

interface Props {
  data: TAdminReviews[];
  rowCount: number;
  pageNumber: number;
  sortOptions: SortOption[];
}

export default function ReviewsTableWrapper({
  data,
  rowCount,
  pageNumber,
  sortOptions,
}: Props) {
  const [activeRow, setActiveRow] = useState<TAdminReviews | null>(null);
  const [openViewModal, setOpenViewModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteMode, setDeleteMode] = useState<"bulk" | "single">("single");
  const [isPending, startTransition] = useTransition();
  const [rowSelection, setRowSelection] = useState({});

  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();
  const selectedIds = Object.keys(rowSelection);

  const handleView = (review: TAdminReviews) => {
    setActiveRow(review);
    setOpenViewModal(true);
    if (!review.isRead) {
      startTransition(async () => {
        try {
          const result = await actionMarkAsRead(review.id);
          if (result.success) router.refresh();
        } catch (error) {
          console.error("Error fetching review:", error);
        }
      });
    }
  };

  const handleDeleteClick = (row: TAdminReviews) => {
    setActiveRow(row);
    setDeleteMode("single");
    setOpenDeleteModal(true);
  };

  const handleDelete = () => {
    const idsToDelete =
      deleteMode === "bulk" ? selectedIds : activeRow ? [activeRow.id] : [];
    startTransition(async () => {
      try {
        const result = await actionAdminDeleteReviews(idsToDelete);

        if (result?.success) {
          toast.success(t(result.message));
          setRowSelection({});
          setOpenDeleteModal(false);
          setActiveRow(null);
          router.refresh();
        } else {
          toast.error(t(result?.message || "shared.messages.error"));
        }
      } catch (error) {
        console.log(error);
        toast.error(t("shared.messages.error"));
      }
    });
  };

  return (
    <>
      {selectedIds.length > 1 && (
        <div className="flex items-center justify-between p-2 bg-destructive/10 border border-destructive/20 rounded-lg">
          <p className="text-sm font-medium text-destructive">
            {t("tables.selectedRows")} {selectedIds.length}
          </p>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => {
              setDeleteMode("bulk");
              setOpenDeleteModal(true);
            }}
          >
            <Trash2 />
          </Button>
        </div>
      )}
      <DataTable
        columns={() =>
          GetColumns({
            onView: handleView,
            onDelete: handleDeleteClick,
          })
        }
        translationKey="reviews"
        data={data}
        rowCount={rowCount}
        pageNumber={pageNumber}
        sortOptions={sortOptions}
        getRowClassName={(row) =>
          !row.isRead ? "bg-muted/50 font-semibold" : ""
        }
        rowSelection={rowSelection}
        setRowSelection={setRowSelection}
        getRowId={(row) => row.id}
      />

      {activeRow && (
        <CustomModal
          open={openViewModal}
          setOpen={setOpenViewModal}
          trigger={null}
        >
          <div className="space-y-5 text-sm">
            {/* Product Info */}
            <div className="flex items-center gap-3 border-b pb-3">
              <div className="relative size-14 rounded-full border overflow-hidden">
                <Image
                  src={activeRow.product.image}
                  alt="product image"
                  width={56}
                  height={56}
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-base font-semibold">
                  {
                    activeRow.product.translations.find(
                      (t) => t.language === locale,
                    )?.title
                  }
                </h2>
                <p className="text-xs text-muted-foreground">
                  {t("admin.reviews.product")}
                </p>
              </div>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-3">
              {activeRow.user.image ? (
                <div className="relative size-14 rounded-full border overflow-hidden">
                  <Image
                    src={activeRow.user.image}
                    alt="user avatar"
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <User2 size={40} />
              )}

              <div>
                <p className="font-medium">{activeRow.user.name}</p>
                <p className="text-xs text-muted-foreground">
                  {activeRow.user.email}
                </p>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1">
              <ProductRate rating={activeRow.rating} />
              <span className="ml-2 text-xs text-muted-foreground">
                ({activeRow.rating}/5)
              </span>
            </div>

            {/* Comment */}
            <div className="space-y-0.5">
              <div className="flex items-center justify-between">
                <p className="text-muted-foreground mb-1 text-xs">
                  {t("admin.reviews.comment")}
                </p>
              </div>
              <div className="bg-muted/10 p-3 rounded-md">
                <p className="whitespace-pre-wrap wrap-break-word">
                  {activeRow.comment || t("admin.reviews.noComment")}
                </p>
              </div>
            </div>

            {/* Meta */}
            <div className="flex justify-between text-xs text-muted-foreground border-t pt-2">
              <span className="bg-muted/20 px-2 py-1 rounded">
                {formatDate(activeRow.createdAt, locale)}
              </span>
              <span>
                {activeRow.isRead
                  ? t("admin.reviews.read")
                  : t("admin.reviews.unread")}
              </span>
            </div>

            {/* Close */}
            <Button
              variant="secondary"
              onClick={() => setOpenViewModal(false)}
              className="w-full"
            >
              {t("admin.reviews.close")}
            </Button>
          </div>
        </CustomModal>
      )}
      <ConfirmModal
        variant="destructive"
        title={t("modals.delete.title")}
        description={t("modals.delete.description", {
          item: t(
            `modals.delete.items.${deleteMode === "bulk" ? "reviews" : "review"}`,
          ),
        })}
        isPending={isPending}
        open={openDeleteModal}
        setOpen={setOpenDeleteModal}
        onConfirm={handleDelete}
      />
    </>
  );
}
