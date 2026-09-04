"use client";
import React, { memo, Suspense } from "react";
import { Calendar } from "@/_components/Calendar/Calendar";
import { DataTable } from "@/_components/DataTable/DataTable";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { COLUMNS, MOCK_ROWS } from "./_constants";
import { useQuery } from "@tanstack/react-query";
import { UserRow } from "./_types";
import { ClientPagination } from "@/_components/DataTable/ClientPagination";

type CompetitionsTableProps = {
  [key: string]: any;
};

export const CompetitionsTable = memo(({ page }: CompetitionsTableProps) => {
  console.log("CompetitionsTable");
  // const [page, setPage] = useState(1);
  const router = useRouter();
  // const pathname = usePathname();
  //  const searchParams = useSearchParams();
// console.log(searchParams, 'searchParams')
  // useEffect(() => {
  //   router.push(`?page=${page}`)
  // }, [])
const { data, isLoading } = useQuery({
    queryKey: ['competitionsPage', { page }],
    queryFn: async () => {
      const res = await fetch(`http://localhost:5000/competitions?page=${page}`)
      return res.json()
    },
  })
// const handleChangePage = (page: number) => {
//   console.log(page, ' handleChangePage')
//   router.push(`?page=${page}`)
//   // router.push(`${pathname}?page=${page}`);
//   // const params = new URLSearchParams(searchParams.toString());
//   //   params.set('page', page.toString());
    
//   //   // Мягко обновляем URL, Next.js переотправит серверный запрос для page.tsx
//   //   router.push(`${pathname}?${params.toString()}`);
// }

const handleClickRow = (row: UserRow) => {

            // eslint-disable-next-line no-alert
            //alert(`Клик по строке: ${row.place} (${row.id})`);
            router.push(
              `/competition/${row.id}?date=${row.date}&age=${row.age}&place=${row.place}`
            );

}

  if (isLoading) return <div>Загрузка...</div>
  return (
    <Suspense>
      <input type="date" />
      <Calendar />
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-medium">Список соревнований</h2>
        <p className="text-xs text-zinc-500">Компонент: `DataTable`</p>
      </div>
      <div className="mt-4 z-100">
        <DataTable
          columns={COLUMNS}
          rows={data.rows}
          // totalRows={data.total}
          // getRowKey={(r) => r.id}
          // pagination={{ page, offset: 3, onPageChange: handleChangePage }}
          onRowClick={handleClickRow}
        />
        <ClientPagination totalRows={data.total} page={Number(page)} offset={3} />
      </div>
    </Suspense>
  );
});
