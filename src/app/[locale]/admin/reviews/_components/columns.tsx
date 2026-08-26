"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { TAdminReviews } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { Eye, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

type Props = {
  onView: (row: TAdminReviews) => void;
  onDelete: (row: TAdminReviews) => void;
};
export const GetColumns = ({
  onView,
  onDelete,
}: Props): ColumnDef<TAdminReviews>[] => {
  const t = useTranslations();
  const locale = useLocale();

  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => {
        return <span>{row.index + 1}</span>;
      },
    },
    {
      accessorKey: "userName",
      header: t("tables.reviews.columns.userName"),
      cell: ({ row }) => {
        return <span>{row.original?.user.name}</span>;
      },
    },
    {
      accessorKey: "email",
      header: t("tables.reviews.columns.email"),
      cell: ({ row }) => {
        return <span>{row?.original?.user.email}</span>;
      },
    },
    {
      accessorKey: "productName",
      header: t("tables.reviews.columns.productName"),
      cell: ({ row }) => {
        return (
          <span>
            {row?.original?.product.translations[0].title.slice(0, 20) + "..."}
          </span>
        );
      },
    },
    {
      accessorKey: "comment",
      header: t("tables.reviews.columns.comment"),
      cell: ({ row }) => {
        return (
          <span className="line-clamp-1">
            {row?.original?.comment?.slice(0, 20) + "..."}
          </span>
        );
      },
    },
    {
      accessorKey: "date",
      header: t("tables.reviews.columns.date"),
      cell: ({ row }) => {
        return <span> {formatDate(row.original.createdAt, locale)}</span>;
      },
    },
    {
      accessorKey: "actions",
      header: t("tables.reviews.columns.actions"),
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            size={"icon-sm"}
            variant={"outline"}
            onClick={() => onView(row.original)}
          >
            <Eye />
          </Button>
          <Button
            size={"icon-sm"}
            variant={"destructive"}
            onClick={() => onDelete(row.original)}
          >
            <Trash2 />
          </Button>
        </div>
      ),
    },
  ];
};
