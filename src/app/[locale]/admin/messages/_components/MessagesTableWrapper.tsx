"use client";

import { DataTable } from "@/components/shared/DataTable/DataTable";
import { ConfirmModal } from "@/components/shared/Modals/ConfirmModal";
import CustomModal from "@/components/shared/Modals/CustomModal";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { SortOption, TAdminMessages } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { actionDeleteContactMessages } from "@/server/contact/delete";
import { actionMarkAsRead } from "@/server/contact/get";
import { Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { GetColumns } from "./columns";

interface Props {
  data: TAdminMessages[];
  rowCount: number;
  pageNumber: number;
  sortOptions: SortOption[];
}

export default function MessagesTableWrapper({
  data,
  rowCount,
  pageNumber,
  sortOptions,
}: Props) {
  const [activeRow, setActiveRow] = useState<TAdminMessages | null>(null);
  const [openViewModal, setOpenViewModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteMode, setDeleteMode] = useState<"bulk" | "single">("single");
  const [isPending, startTransition] = useTransition();
  const [rowSelection, setRowSelection] = useState({});

  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();
  const selectedIds = Object.keys(rowSelection);

  const handleView = (message: TAdminMessages) => {
    setActiveRow(message);
    setOpenViewModal(true);
    if (!message.isRead) {
      startTransition(async () => {
        await actionMarkAsRead(message.id);
        router.refresh();
      });
    }
  };

  const handleDeleteClick = (row: TAdminMessages) => {
    setActiveRow(row);
    setDeleteMode("single");
    setOpenDeleteModal(true);
  };

  const handleDelete = () => {
    const idsToDelete =
      deleteMode === "bulk" ? selectedIds : activeRow ? [activeRow.id] : [];
    startTransition(async () => {
      try {
        const result = await actionDeleteContactMessages(idsToDelete);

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
        translationKey="messages"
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
          <div className="grid gap-3 text-sm font-medium">
            <h2 className="text-lg font-bold border-b pb-2">
              {t("admin.contact.dialogTitle")}
            </h2>
            <div className="space-y-1">
              <p>
                {t("admin.contact.columns.name")}: {activeRow.name}
              </p>
              <p>
                {t("admin.contact.columns.email")}: {activeRow.email}
              </p>
              <p>
                {t("admin.contact.columns.date")}:{" "}
                {formatDate(activeRow.createdAt, locale)}
              </p>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-muted-foreground mb-1">
                {t("admin.contact.fullMessage")}
              </p>
              <p className="whitespace-pre-wrap wrap-break-word bg-muted/10 p-3 rounded-md">
                {activeRow.message}
              </p>
            </div>
            <Button
              variant={"secondary"}
              onClick={() => setOpenViewModal(false)}
              className="mt-2"
            >
              {t("admin.contact.close")}
            </Button>
          </div>
        </CustomModal>
      )}
      <ConfirmModal
        variant="destructive"
        title={t("modals.delete.title")}
        description={t("modals.delete.description", {
          item: t(
            `modals.delete.items.${deleteMode === "bulk" ? "messages" : "message"}`,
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
