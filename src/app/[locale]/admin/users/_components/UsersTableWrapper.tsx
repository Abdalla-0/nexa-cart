"use client";

import { DataTable } from "@/components/shared/DataTable/DataTable";
import { AdminUserTableData, SortOption } from "@/lib/types";
import { useState } from "react";
import { GetColumns } from "./columns";

interface Props {
  data: AdminUserTableData[];
  rowCount: number;
  pageNumber: number;
  sortOptions: SortOption[];
}

export default function UsersTableWrapper({
  data,
  rowCount,
  pageNumber,
  sortOptions,
}: Props) {
  const [rowSelection, setRowSelection] = useState({});

  return (
    <>
      <DataTable
        columns={() => GetColumns({ enableSelection: false })}
        translationKey="users"
        data={data}
        rowCount={rowCount}
        pageNumber={pageNumber}
        sortOptions={sortOptions}
        rowSelection={rowSelection}
        setRowSelection={setRowSelection}
        getRowId={(row) => row.id}
      />
    </>
  );
}
