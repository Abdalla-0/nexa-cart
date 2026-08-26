"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  OnChangeFn,
  RowSelectionState,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SortOption } from "@/lib/types";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import PaginationComponent from "../PaginationComponent";
import DataTableSearch from "./DataTableSearch";
import { DataTableSkeleton } from "./DataTableSkeleton";
import { DataTableSort } from "./DataTableSort";

interface DataTableProps<TData, TValue> {
  columns: () => ColumnDef<TData, TValue>[];
  data: TData[];
  rowCount: number;
  pageNumber: number;
  pageSize?: number;
  translationKey: string;
  sortOptions: SortOption[];
  getRowClassName?: (row: TData) => string;
  rowSelection?: RowSelectionState;
  setRowSelection?: OnChangeFn<RowSelectionState>;
  getRowId?: (row: TData) => string;
}

export function DataTable<TData, TValue>({
  columns: GetColumns,
  data,
  rowCount,
  pageNumber,
  pageSize = 10,
  translationKey,
  sortOptions,
  getRowClassName,
  rowSelection,
  setRowSelection,
  getRowId,
}: DataTableProps<TData, TValue>) {
  const t = useTranslations(`tables.${translationKey}`);
  const columns = GetColumns();
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    rowCount,
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
    getRowId: getRowId,
    state: {
      rowSelection,
    },
  });

  const totalPages = Math.ceil(rowCount / pageSize);

  const [isPending, startTransition] = useTransition();
  if (isPending) {
    return <DataTableSkeleton />;
  }

  return (
    <div className="relative">
      <div className="grid md:grid-cols-3 items-center gap-4 py-4">
        <DataTableSearch startTransition={startTransition} t={t} />
        <DataTableSort
          sortOptions={sortOptions}
          startTransition={startTransition}
          t={t}
        />
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className="text-start">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className={getRowClassName?.(row?.original) || ""}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  {t("empty")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="basis-1/2 text-sm text-muted">
          {t("rowsSelection", {
            selected: table.getFilteredSelectedRowModel().rows.length,
            total: rowCount,
          })}
        </div>
        <PaginationComponent
          pageNumber={pageNumber}
          totalPages={totalPages}
          variant="table"
          className="justify-end"
        />
      </div>
    </div>
  );
}
