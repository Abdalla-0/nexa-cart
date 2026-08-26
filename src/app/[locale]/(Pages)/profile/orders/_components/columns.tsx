"use client";

import OrderStatusDisplay from "@/components/application/Statuses/OrderStatusDisplay";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { TUserOrder } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { Eye, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

type Props = {
  onDelete: (row: TUserOrder) => void;
  enableSelection?: boolean;
};

export const GetColumns = ({
  onDelete,
  enableSelection,
}: Props): ColumnDef<TUserOrder>[] => {
  const t = useTranslations();
  const locale = useLocale();

  const selectionColumn: ColumnDef<TUserOrder> = {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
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
  };

  return [
    ...(enableSelection ? [selectionColumn] : []),
    {
      accessorKey: "id",
      header: t("tables.orders.columns.id"),
      cell: ({ row }) => {
        return <span>{row.original?.orderNumber}</span>;
      },
    },
    {
      accessorKey: "items",
      header: t("tables.orders.columns.items"),
      cell: ({ row }) => {
        return (
          <span>
            {row.original?._count.products} {t("tables.orders.cells.items")}
          </span>
        );
      },
    },
    {
      accessorKey: "date",
      header: t("tables.orders.columns.date"),
      cell: ({ row }) => {
        return <span> {formatDate(row.original?.createdAt, locale)}</span>;
      },
    },
    {
      accessorKey: "totalPrice",
      header: t("tables.orders.columns.price"),
      cell: ({ row }) => <span>{formatCurrency(row.original.totalPrice)}</span>,
    },
    {
      accessorKey: "status",
      header: t("tables.orders.columns.status"),
      cell: ({ row }) => <OrderStatusDisplay variant={row.original.status} />,
    },
    {
      accessorKey: "actions",
      header: t("tables.orders.columns.actions"),
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button asChild size={"icon-sm"} variant={"outline"}>
            <Link href={`${Routes.PROFILE_ORDERS}/${row.original.id}`}>
              <Eye />
            </Link>
          </Button>
          {row.original.paymentStatus === "UNPAID" &&
            (row.original.status === "PENDING" ||
              row.original.status === "PROCESSING") && (
              <Button
                size={"icon-sm"}
                variant={"destructive"}
                onClick={() => onDelete(row.original)}
              >
                <Trash2 />
              </Button>
            )}
        </div>
      ),
    },
  ];
};
