"use client";
import React, { memo, Suspense, useState } from "react";
import { Calendar } from "@/_components/Calendar/Calendar";
import { DataTable } from "@/_components/DataTable/DataTable";
import { useRouter } from "next/navigation";
import { COLUMNS } from "./_constants";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { UserRow } from "./_types";
import { ClientPagination } from "@/_components/DataTable/ClientPagination";
import { TableParams, tableQueries } from "./tableQueries";

type CompetitionsTableProps = {
  page?: any;
  initialParams: TableParams;
  [key: string]: any;
};

export const CompetitionsTable = memo(
  ({ initialParams }: CompetitionsTableProps) => {
    console.log("CompetitionsTable");

    const router = useRouter();
    const [params, setParams] = useState<TableParams>(initialParams);

    const { data, isFetching } = useQuery({
      ...tableQueries.list(params),
      placeholderData: keepPreviousData, // Плавное переключение страниц без мигания таблицы
    });

    const handleClickRow = ({ id, date, age, place }: UserRow) => {
      router.push(`/competition/${id}?date=${date}&age=${age}&place=${place}`);
    };

    // if (isLoading) return <div>Загрузка...</div>;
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
              page={params.page}
              params={params}
              setPage={setParams}
              offset={3}
            />
          </div>
        )}
      </Suspense>
    );
  }
);
