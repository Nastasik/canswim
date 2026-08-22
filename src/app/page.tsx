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
import { CustomSection } from "@/_layouts/CustomSection";
import { CompetitionRegistrationForm } from "./_components/CompetitionRegistrationForm/CompetitionRegistrationForm";
import { ConnectedCompRegForm } from "./_components/CompetitionRegistrationForm/ConnectedCompRegForm";
import { TitleSection } from "./_components/TitleSection/TitleSection";
import { CompetitionsTable } from "./_components/CompetitionsTable/CompetitionsTable";
import { Header } from "@/_components/Header/Header";
import { InfoList } from "./_components/InfoList/InfoList";

async function fakeFetchGreeting() {
  await new Promise((r) => setTimeout(r, 350));
  return { message: "Привет! React Query работает." };
}

const HomePage = memo(() => {
  console.log("HomePage");
  // const { count, inc, dec, reset } = useCounterStore();
  // const greeting = useQuery({
  //   queryKey: ["greeting"],
  //   queryFn: fakeFetchGreeting,
  // });

  return (
    <div className="bg-custom-grey min-w-[500px] z-[-1]">
      <Header />
      <TitleSection />
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-12">
        <CustomSection background="border">
          <ConnectedCompRegForm />
        </CustomSection>
        <CustomSection background="border">
          <CompetitionsTable />
        </CustomSection>
        <CustomSection direction="wrap">
          <InfoList />
        </CustomSection>
        <section className="rounded-2xl border border-zinc-200 bg-white p-5">
          <h2 className="text-lg font-medium">TanStack Query</h2>
          {/* <div className="mt-3 text-zinc-700">
            {greeting.isLoading && <p>Загрузка…</p>}
            {greeting.isError && (
              <p className="text-red-600">
                Ошибка: {String(greeting.error?.message ?? greeting.error)}
              </p>
            )}
            {greeting.data && <p>{greeting.data.message}</p>}
          </div> */}
        </section>
      </main>
    </div>
  );
});

export default HomePage;
