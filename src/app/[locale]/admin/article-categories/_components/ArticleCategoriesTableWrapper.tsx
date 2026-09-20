"use client";

import { DataTable } from "@/components/shared/DataTable/DataTable";
import { ConfirmModal } from "@/components/shared/Modals/ConfirmModal";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { SortOption, TArticleCategory } from "@/lib/types";
import { actionDeleteCategories } from "@/server/categories/delete";
import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { GetColumns } from "./columns";

interface Props {
  data: TArticleCategory[];
  rowCount: number;
  pageNumber: number;
  sortOptions: SortOption[];
}

export default function ArticleCategoriesTableWrapper({
  data,
  rowCount,
  pageNumber,
  sortOptions,
}: Props) {
  const [activeRow, setActiveRow] = useState<TArticleCategory | null>(null);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteMode, setDeleteMode] = useState<"bulk" | "single">("single");
  const [isPending, startTransition] = useTransition();
  const [rowSelection, setRowSelection] = useState({});

  const router = useRouter();
  const t = useTranslations();
  const selectedIds = Object.keys(rowSelection);

  const handleDeleteClick = (row: TArticleCategory) => {
    setActiveRow(row);
    setDeleteMode("single");
    setOpenDeleteModal(true);
  };

  const handleDelete = () => {
    const idsToDelete =
      deleteMode === "bulk" ? selectedIds : activeRow ? [activeRow.id] : [];
    startTransition(async () => {
      try {
        const result = await actionDeleteCategories(idsToDelete);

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
            onDelete: handleDeleteClick,
          })
        }
        translationKey="categories"
        data={data}
        rowCount={rowCount}
        pageNumber={pageNumber}
        sortOptions={sortOptions}
        rowSelection={rowSelection}
        setRowSelection={setRowSelection}
        getRowId={(row) => row.id}
      />
      <ConfirmModal
        variant="destructive"
        title={t("modals.delete.title")}
        description={t("modals.delete.description", {
          item: t(
            `modals.delete.items.${deleteMode === "bulk" ? "categories" : "category"}`,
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
