import React from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { CompetitionsTable } from "./CompetitionsTable";
import { tableQueries } from "./tableQueries";

type PageProps = {
  searchParams: Promise<{ page?: number }>;
};
//при загрузке из searchParams isr переключается на динамический рендеринг (ssr)
export default async function ConnectedCompTable() {
  const queryClient = new QueryClient();

  const initialParams = { page: 1, limit: 10 };

  // Предзагрузка данных на сервере
  await queryClient.prefetchQuery(tableQueries.list(initialParams));

  return (
    // Передаем дегидрированный кэш на клиент
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CompetitionsTable initialParams={initialParams} />
    </HydrationBoundary>
  );
}
