"use client";
import React, { memo, useState } from "react";
import { Calendar } from "@/_components/Calendar/Calendar";
import { DataTable } from "@/_components/DataTable";
import { useRouter } from "next/navigation";
import { COLUMNS, MOCK_ROWS } from "./_constants";

type CompetitionsTableProps = {
  [key: string]: any;
};

export const CompetitionsTable = memo(() => {
  console.log("CompetitionsTable");
  const [page, setPage] = useState(1);
  const router = useRouter();

  return (
    <>
      <input type="date" />
      <Calendar />
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-medium">Список соревнований</h2>
        <p className="text-xs text-zinc-500">Компонент: `DataTable`</p>
      </div>
      <div className="mt-4 z-100">
        <DataTable
          columns={COLUMNS}
          rows={MOCK_ROWS}
          getRowKey={(r) => r.id}
          pagination={{ page, pageSize: 3, onPageChange: setPage }}
          onRowClick={(row) => {
            // eslint-disable-next-line no-alert
            //alert(`Клик по строке: ${row.place} (${row.id})`);
            router.push(
              `/competition/${row.id}?date=${row.date}&age=${row.age}&place=${row.place}`
            );
          }}
        />
      </div>
    </>
  );
});
