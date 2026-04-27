"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/Button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { useCounterStore } from "@/store/counter";
import { useState, Fragment } from "react";
import { useRouter } from "next/navigation";

async function fakeFetchGreeting() {
  await new Promise((r) => setTimeout(r, 350));
  return { message: "Привет! React Query работает." };
}

type UserRow = {
  id: string;
  place: string;
  date: string;
  age: string;
  status: "active" | "invited";
};

export default function HomePage() {
  const { count, inc, dec, reset } = useCounterStore();
    const router = useRouter();
  const greeting = useQuery({
    queryKey: ["greeting"],
    queryFn: fakeFetchGreeting,
  });

  const [page, setPage] = useState(1);

  const columns: Array<DataTableColumn<UserRow>> = [
    {
      key: "place",
      header: "Место проведения",
      cell: (r) => <span className="font-medium">{r.place}</span>,
    },
    {
      key: "date",
      header: "Дата проведения",
      cell: (r) => (
        <span className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-1 text-xs text-zinc-700">
          {r.date}
        </span>
      ),
      className: "w-32",
    },
    {
      key: "age",
      header: "Возраст участников",
      cell: (r) => (
        <span className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-1 text-xs text-zinc-700">
          {r.age}
        </span>
      ),
      className: "w-32",
    },
    {
      key: "status",
      header: "Статус",
      cell: (r) => (
        <span
          className={[
            "rounded-md px-2 py-1 text-xs font-medium",
            r.status === "active"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700",
          ].join(" ")}
        >
          {r.status}
        </span>
      ),
      className: "w-32",
    },
  ];

  const rows: UserRow[] = [
    { id: "u1", place: "спортивный комплекс Родина Химки, Московская область, ул. Чкалова, 4а", date: "1 февраля 2026", age: "6 - 14 лет", status: "active" },
    { id: "u2", place: "спортивный комплекс Родина Химки, Московская область, ул. Чкалова, 4а", date: "1 февраля 2026", age: "6 - 14 лет", status: "active" },
    { id: "u3", place: "спортивный комплекс Родина Химки, Московская область, ул. Чкалова, 4а", date: "1 февраля 2026", age: "6 - 14 лет", status: "active" },
    { id: "u4", place: "спортивный комплекс Родина Химки, Московская область, ул. Чкалова, 4а", date: "1 февраля 2026", age: "6 - 14 лет", status: "active" },
    { id: "u5", place: "спортивный комплекс Родина Химки, Московская область, ул. Чкалова, 4а", date: "1 февраля 2026", age: "6 - 14 лет", status: "active" },
  ];

  return (
    <Fragment>
    <header className="p-20 flex justify-center flex-col space-y-2 bg-[url('../../public/assets/pool_header.png')] bg-cover h-1/2 ">
        <h1 className="text-5xl font-semibold tracking-tight w-1/2">
          Соревнования по плаванию для детей
        </h1>
        <p className="text-zinc-600">
          Плавание это по-любви
        </p>
        {/* <div className="absolute bottom-0 left-0 rounded-2xl border border-zinc-200 bg-white p-14"></div> */}
    </header>
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-12">
      

      <section className="flex items-baseline justify-end rounded-2xl border border-zinc-200 bg-white p-5">
        {/* <h2 className="text-lg font-medium">Zustand</h2>
        <div className="mt-3 flex items-center gap-3">
          <span className="w-20 text-2xl tabular-nums">{count}</span>
          <Button variant="primary" onClick={inc}>
            +1
          </Button>
          <Button variant="outline" onClick={dec}>
            -1
          </Button>
          <Button variant="outline" onClick={reset}>
            reset
          </Button>
        </div> */}
        <Button className="mr-6" variant="primary" onClick={inc}>
            Участвовать
          </Button>
        <Button variant="primary" onClick={inc}>
            Регламент
          </Button>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-lg font-medium">Список соревнований</h2>
          <p className="text-xs text-zinc-500">Компонент: `DataTable`</p>
        </div>
        <div className="mt-4">
          <DataTable
            columns={columns}
            rows={rows}
            getRowKey={(r) => r.id}
            pagination={{ page, pageSize: 3, onPageChange: setPage }}
            onRowClick={(row) => {
              // eslint-disable-next-line no-alert
              //alert(`Клик по строке: ${row.place} (${row.id})`);
              router.push(`/competition_page/${row.id}?date=${row.date}&age=${row.age}&place=${row.place}`)
            }}
          />
        </div>
      </section>
      <section className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={dec}>
            Что нужно из документов?
        </Button>
        <Button variant="outline" onClick={dec}>
            Какие дистанции?
        </Button>
        <Button variant="outline" onClick={dec}>
            Это безопасно?
        </Button>
      </section>
      <section className="rounded-2xl border border-zinc-200 bg-white p-5">
        <h2 className="text-lg font-medium">TanStack Query</h2>
        <div className="mt-3 text-zinc-700">
          {greeting.isLoading && <p>Загрузка…</p>}
          {greeting.isError && (
            <p className="text-red-600">
              Ошибка: {String(greeting.error?.message ?? greeting.error)}
            </p>
          )}
          {greeting.data && <p>{greeting.data.message}</p>}
        </div>
      </section>
    </main> 
   </Fragment>
  );
}

