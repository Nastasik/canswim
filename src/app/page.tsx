"use client";

import { useQuery } from "@tanstack/react-query";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { useCounterStore } from "@/store/counter";
import { useState } from "react";

async function fakeFetchGreeting() {
  await new Promise((r) => setTimeout(r, 350));
  return { message: "Привет! React Query работает." };
}

type UserRow = {
  id: string;
  name: string;
  role: "admin" | "member";
  status: "active" | "invited";
};

export default function HomePage() {
  const { count, inc, dec, reset } = useCounterStore();
  const greeting = useQuery({
    queryKey: ["greeting"],
    queryFn: fakeFetchGreeting,
  });

  const [page, setPage] = useState(1);

  const columns: Array<DataTableColumn<UserRow>> = [
    {
      key: "name",
      header: "Пользователь",
      cell: (r) => <span className="font-medium">{r.name}</span>,
    },
    {
      key: "role",
      header: "Роль",
      cell: (r) => (
        <span className="rounded-md border border-zinc-800 bg-zinc-900/60 px-2 py-1 text-xs text-zinc-200">
          {r.role}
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
              ? "bg-emerald-500/15 text-emerald-200"
              : "bg-amber-500/15 text-amber-200",
          ].join(" ")}
        >
          {r.status}
        </span>
      ),
      className: "w-32",
    },
  ];

  const rows: UserRow[] = [
    { id: "u1", name: "Nastia", role: "admin", status: "active" },
    { id: "u2", name: "Alex", role: "member", status: "invited" },
    { id: "u3", name: "Masha", role: "member", status: "active" },
    { id: "u4", name: "Ira", role: "member", status: "active" },
    { id: "u5", name: "Denis", role: "member", status: "invited" },
    { id: "u6", name: "Sasha", role: "admin", status: "active" },
    { id: "u7", name: "Oleg", role: "member", status: "active" },
  ];

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-12 ">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Next.js App Router + TS + Tailwind + React Query + Zustand
        </h1>
        <p className="text-zinc-300">
          Демо страница: Zustand счётчик + React Query запрос.
        </p>
      </header>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
        <h2 className="text-lg font-medium">Zustand</h2>
        <div className="mt-3 flex items-center gap-3">
          <span className="w-20 text-2xl tabular-nums">{count}</span>
          <button
            className="rounded-lg bg-zinc-100 px-3 py-2 text-sm font-medium text-zinc-900 hover:bg-white"
            onClick={inc}
          >
            +1
          </button>
          <button
            className="rounded-lg border border-zinc-700 px-3 py-2 text-sm font-medium text-zinc-50 hover:bg-zinc-800"
            onClick={dec}
          >
            -1
          </button>
          <button
            className="rounded-lg border border-zinc-700 px-3 py-2 text-sm font-medium text-zinc-50 hover:bg-zinc-800"
            onClick={reset}
          >
            reset
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-lg font-medium">Таблица</h2>
          <p className="text-xs text-zinc-400">Компонент: `DataTable`</p>
        </div>
        <div className="mt-4">
          <DataTable
            columns={columns}
            rows={rows}
            getRowKey={(r) => r.id}
            pagination={{ page, pageSize: 3, onPageChange: setPage }}
            onRowClick={(row) => {
              // eslint-disable-next-line no-alert
              alert(`Клик по строке: ${row.name} (${row.id})`);
            }}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
        <h2 className="text-lg font-medium">TanStack Query</h2>
        <div className="mt-3 text-zinc-200">
          {greeting.isLoading && <p>Загрузка…</p>}
          {greeting.isError && (
            <p className="text-red-300">
              Ошибка: {String(greeting.error?.message ?? greeting.error)}
            </p>
          )}
          {greeting.data && <p>{greeting.data.message}</p>}
        </div>
      </section>
    </main>
  );
}

