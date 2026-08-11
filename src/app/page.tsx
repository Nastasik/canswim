"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/_components/Button";
import { DataTable, type DataTableColumn } from "@/_components/DataTable";
import { Text } from "@/_components/Text";
import { useCounterStore } from "@/store/counter";
import { useState, Fragment, useEffect, memo } from "react";
import { useRouter } from "next/navigation";
import HeaderBackground from "../../public/icons/header.svg";
import BigHeaderBackground from "../../public/icons/header-big.svg";
import { Calendar } from "@/_components/Calendar/Calendar";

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

const HomePage = memo(() => {
  console.log("HomePage");
  const { count, inc, dec, reset } = useCounterStore();
  const router = useRouter();
  const greeting = useQuery({
    queryKey: ["greeting"],
    queryFn: fakeFetchGreeting,
  });

  const [page, setPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const resizeHandler = () => {
      //if (window.matchMedia("(max-width: 768px)").matches) {
      if (window.innerWidth < 768) {
        // Экраны уже 768 пикселей (смартфоны и планшеты)
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };
    window.addEventListener("resize", resizeHandler);
    return () => window.removeEventListener("resize", resizeHandler);
  }, []);

  return (
    <div className="bg-custom-grey min-w-[500px] z-[-1]">
      <header className="relative p-8 flex items-center justify-between">
        <img src="/assets/logo.png" className="h-[72px]" />
        <div>
          <Button variant="link" size="sm">
            О нас
          </Button>
        </div>
        <Button variant="orange">Контакты</Button>
      </header>
      {isMobile ? (
        <section className="m-auto relative p-20 flex items-center w-full h-[64rem] flex-col max-w-5xl">
          <div className={`absolute top-0 left-0 right-0 bottom-0 flex z-[1]`}>
            <HeaderBackground
              preserveAspectRatio="none"
              className={`flex rounded-2xl w-full h-full`}
            />
          </div>
          <Text
            size="xls"
            font="alumnisans"
            weight="semibold"
            className="text-white text-center tracking-tight  m-16 mt-6"
          >
            Соревнования по плаванию для детей
          </Text>
          <Text size="sm" font="montserrat" className="text-white">
            Плавание это по-любви
          </Text>
          <div className="absolute bottom-[70px]">
            <Button className="mr-6" variant="primary" onClick={inc}>
              Участвовать
            </Button>
            <Button variant="primary" onClick={inc} className="mt-6">
              Регламент
            </Button>
          </div>
        </section>
      ) : (
        <section className="m-auto relative py-20 flex items-between w-full h-auto">
          <div className={`absolute top-0 left-0 right-0 bottom-0 flex z-[1]`}>
            <BigHeaderBackground
              preserveAspectRatio="none"
              className={`flex rounded-2xl w-full h-full`}
            />
          </div>
          <div className="flex flex-col items-center justify-center">
            <Text
              size="xls"
              font="alumnisans"
              weight="semibold"
              className="text-white text-center tracking-tight  m-16 mt-6"
            >
              Соревнования по плаванию для детей
            </Text>
            <Text size="sm" font="montserrat" className="text-white">
              Плавание это по-любви
            </Text>
          </div>
          <div className="flex flex-col items-baseline justify-end p-5 mt-[250px]">
            <Button className="mr-6" variant="primary" onClick={inc}>
              Участвовать
            </Button>
            <Button variant="primary" onClick={inc} className="mt-6">
              Регламент
            </Button>
          </div>
        </section>
      )}
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-12">
        <section className="relative rounded-2xl border border-zinc-200 bg-white p-5">
          {/* <img src="/assets/prizers2.png" className="absolute z-10 w-[500px] top-[-300px] right-[-170px]"/> */}
          <input type="date" />
          <Calendar />
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-lg font-medium">Список соревнований</h2>
            <p className="text-xs text-zinc-500">Компонент: `DataTable`</p>
          </div>
          <div className="mt-4 z-100">
            <DataTable
              columns={columns}
              rows={rows}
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
        </section>
        <section className="flex flex-wrap gap-3 mt-6">
          <Button variant="orange" onClick={dec}>
            Что нужно из документов?
          </Button>
          <Button variant="orange" onClick={dec}>
            Какие дистанции?
          </Button>
          <Button variant="orange" onClick={dec}>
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
    </div>
  );
});

export default HomePage;
