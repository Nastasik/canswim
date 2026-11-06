import React from "react";
import { UserRow } from "./_types";
import { type DataTableColumn } from "@/_components/DataTable/DataTable";

export const COLUMNS: Array<DataTableColumn<UserRow>> = [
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
            ? "bg-custom-green-light text-emerald-700"
            : "bg-amber-100 text-amber-700",
        ].join(" ")}
      >
        {r.status}
      </span>
    ),
    className: "w-32",
  },
];

export const MOCK_ROWS: UserRow[] = [
  {
    id: "u1",
    place: "Химки CК Родина",
    date: "1 февраля 2026",
    age: "6 - 14 лет",
    status: "active",
  },
  {
    id: "u2",
    place: "Химки CК Родина",
    date: "1 февраля 2026",
    age: "6 - 14 лет",
    status: "active",
  },
  {
    id: "u3",
    place: "Химки CК Родина",
    date: "1 февраля 2026",
    age: "6 - 14 лет",
    status: "active",
  },
];
