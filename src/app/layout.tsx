import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
// import HeaderBackground from "/Users/nastia/CODE/canswim2/public/icons/header.svg";
export const metadata: Metadata = {
  title: "canswim2",
  description: "Next.js App Router + TS + Tailwind + React Query + Zustand",
};
//bg-sky-200 bg-zinc-950 bg-gradient-to-b from-sky-600 via-sky-200 to-cyan-100
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      {/* //bg-gradient-to-b from-sky-200 via-sky-200 to-cyan-100 text-zinc-900"> */}
      <body className="min-h-screen">
        {/* <HeaderBackground /> */}
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
