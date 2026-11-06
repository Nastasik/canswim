"use client";
import React, { memo, Suspense, useState } from "react";
import { Calendar } from "@/_components/Calendar/Calendar";
import { DataTable } from "@/_components/DataTable/DataTable";
import { useRouter } from "next/navigation";
import { COLUMNS } from "./_constants";
import { useQuery } from "@tanstack/react-query";
import { UserRow } from "./_types";
import { ClientPagination } from "@/_components/DataTable/ClientPagination";

type CompetitionsTableProps = {
  page: any;
  [key: string]: any;
};

export const CompetitionsTable = memo(({ page }: CompetitionsTableProps) => {
  console.log("CompetitionsTable");
  const [numPage, setNumPage] = useState(Number(page));
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ["competitionsPage", { page: numPage }],
    queryFn: async () => {
      const res = await fetch(
        `http://localhost:5000/competitions?page=${numPage}`
      );
      return res.json();
    },
  });

  const handleClickRow = ({ id, date, age, place }: UserRow) => {
    router.push(`/competition/${id}?date=${date}&age=${age}&place=${place}`);
  };

  if (isLoading) return <div>Загрузка...</div>;
  return (
    <Suspense fallback={<div>Загрузка...</div>}>
      <input type="date" />
      <Calendar />
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-medium">Список соревнований</h2>
        <p className="text-xs text-zinc-500">Компонент: `DataTable`</p>
      </div>
      {data && (
        <div className="mt-4 z-100">
          <DataTable
            columns={COLUMNS}
            rows={data.rows}
            onRowClick={handleClickRow}
          />
          <ClientPagination
            totalRows={data.total}
            page={numPage}
            setPage={setNumPage}
            offset={3}
          />
        </div>
      )}
    </Suspense>
  );
});
