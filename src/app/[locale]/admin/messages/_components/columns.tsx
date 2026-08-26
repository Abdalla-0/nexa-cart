"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { TAdminMessages } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { Eye, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

type Props = {
  onView: (row: TAdminMessages) => void;
  onDelete: (row: TAdminMessages) => void;
};
export const GetColumns = ({
  onView,
  onDelete,
}: Props): ColumnDef<TAdminMessages>[] => {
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
      accessorKey: "name",
      header: t("tables.messages.columns.name"),
      cell: ({ row }) => {
        return <span>{row.original?.name}</span>;
      },
    },
    {
      accessorKey: "email",
      header: t("tables.messages.columns.email"),
      cell: ({ row }) => {
        return <span>{row?.original?.email}</span>;
      },
    },
    {
      accessorKey: "preview",
      header: t("tables.messages.columns.preview"),
      cell: ({ row }) => {
        return <span className="line-clamp-1">{row?.original?.message}</span>;
      },
    },
    {
      accessorKey: "date",
      header: t("tables.messages.columns.date"),
      cell: ({ row }) => {
        return <span> {formatDate(row.original.createdAt, locale)}</span>;
      },
    },
    {
      accessorKey: "actions",
      header: t("tables.messages.columns.actions"),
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
