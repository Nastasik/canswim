import React from "react";
import { Header } from "@/_components/Header/Header";
import { TitleSection } from "@/app/_components/TitleSection/TitleSection";
import { CustomSection } from "./CustomSection";
import { ConnectedCompRegForm } from "@/app/_components/CompetitionRegistrationForm/ConnectedCompRegForm";
import { InfoList } from "@/app/_components/InfoList/InfoList";

export default function MainPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-custom-grey min-w-[500px] z-[-1]">
      <Header />
      <TitleSection />
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-6 py-12">
        <CustomSection background="border">
          <ConnectedCompRegForm />
        </CustomSection>
        <CustomSection background="border">{children}</CustomSection>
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
