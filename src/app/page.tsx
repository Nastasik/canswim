import React from "react";
import { CustomSection } from "@/_layouts/CustomSection";
import { ConnectedCompRegForm } from "./_components/CompetitionRegistrationForm/ConnectedCompRegForm";
import { TitleSection } from "./_components/TitleSection/TitleSection";
import { Header } from "@/_components/Header/Header";
import { InfoList } from "./_components/InfoList/InfoList";
import ConnectedCompTable from "./_components/CompetitionsTable/ConnectedCompTable";

function HomePage({ searchParams }: any) {
  console.log("HomePage");
  return (
    <div className="bg-custom-grey min-w-[500px] z-[-1]">
      <Header />
      <TitleSection />
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-12">
        <CustomSection background="border">
          <ConnectedCompRegForm />
        </CustomSection>
        <CustomSection background="border">
          <ConnectedCompTable searchParams={searchParams} />
        </CustomSection>
        <CustomSection background="border">
          <InfoList />
        </CustomSection>
        <section className="rounded-2xl border border-zinc-200 bg-white p-5">
          <h2 className="text-lg font-medium">TanStack Query</h2>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
