import React from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { CompetitionsTable } from "./CompetitionsTable";

// export const revalidate = 60

type PageProps = {
  searchParams: Promise<{ page?: number }>;
};
//при загрузке из searchParams isr переключается на динамический рендеринг (ssr)
export default async function ConnectedCompTable({ searchParams }: PageProps) {
  const queryClient = new QueryClient();
  const { page = 0 } = await searchParams;

  // Формируем уникальный ключ, зависящий от query-параметров
  const queryKey = ["competitionsPage", { page }];

  // Предварительно загружаем данные на сервере (Prefetch)
  await queryClient.prefetchQuery({
    queryKey,
    queryFn: async () => {
      const res = await fetch(
        `http://localhost:5000/competitions?page=${page}`,
        {
          next: {
            revalidate: 60, // Время в секундах (аналог revalidate в getStaticProps)
          },
        }
      );

      return res.json();
    },
  });

  return (
    // Передаем дегидрированный кэш на клиент
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CompetitionsTable page={page} />
    </HydrationBoundary>
  );
}
