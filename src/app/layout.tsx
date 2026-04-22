import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "canswim2",
  description: "Next.js App Router + TS + Tailwind + React Query + Zustand",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-sky-200 text-zinc-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

