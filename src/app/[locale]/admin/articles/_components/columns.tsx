"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { TArticle } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

type Props = {
  onDelete: (row: TArticle) => void;
};
export const GetColumns = ({ onDelete }: Props): ColumnDef<TArticle>[] => {
  const t = useTranslations();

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
      accessorKey: "image",
      header: t("tables.articles.columns.image"),
      cell: ({ row }) => {
        return (
          <div className="relative size-15 rounded-full overflow-hidden border border-muted">
            <Image src={row.original?.image || ""} fill alt="Article Image" />
          </div>
        );
      },
    },
    {
      accessorKey: "title",
      header: t("tables.articles.columns.title"),
      cell: ({ row }) => {
        const title = row.original?.articleTranslations[0]?.title;
        return <span>{title}</span>;
      },
    },
    {
      accessorKey: "category",
      header: t("tables.articles.columns.category"),
      cell: ({ row }) => {
        const category = row.original.category;

        if (!category) return <span className="text-muted-foreground">-</span>;

        return (
          <Badge variant={"outline"}>{category.translations[0]?.title}</Badge>
        );
      },
    },
    {
      accessorKey: "status",
      header: t("tables.articles.columns.status"),
      cell: ({ row }) => {
        const { isPublished, isFeatured } = row.original;
        return (
          <div className="flex flex-wrap gap-1">
            <Badge variant={isPublished ? "default" : "outline"}>
              {t(
                isPublished
                  ? "tables.articles.published"
                  : "tables.articles.draft",
              )}
            </Badge>
            {isFeatured && (
              <Badge variant={"secondary"}>
                {t("tables.articles.featured")}
              </Badge>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "actions",
      header: t("tables.articles.columns.actions"),
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button asChild size={"icon-sm"} variant={"outline"}>
            <Link href={`${Routes.ADMIN_ARTICLES_UPDATE}/${row.original.slug}`}>
              <Edit />
            </Link>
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
