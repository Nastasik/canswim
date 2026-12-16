import { queryOptions } from "@tanstack/react-query";

export interface TableParams {
  page: number;
  limit: number;
  sort?: string;
}

export const tableQueries = {
  list: (params: TableParams) =>
    queryOptions({
      queryKey: ["competitionsPage", params],
      queryFn: async () => {
        const searchParams = new URLSearchParams({
          page: String(params.page),
          limit: String(params.limit),
          ...(params.sort && { sort: params.sort }),
        });
        console.log(searchParams, "searchParams");
        const res = await fetch(
          `http://localhost:5000/competitions?${searchParams}`,
          { next: { revalidate: 60 } }
        );
        if (!res.ok) throw new Error("Ошибка загрузки данных");
        return res.json();
      },
      //   staleTime: 60 * 1000, // 1 минута — предотвращает мгновенный рефетч на клиенте
      // Данные считаются свежими 5 секунд (защита от лишних запросов при ререндере)
      //   staleTime: 50 * 1000,
      // Автоматический перезапрос каждые 10 секунд
      //   refetchInterval: 60 * 1000,
      // Останавливать таймер, если вкладка неактивна (экономия ресурсов)
      //   refetchIntervalInBackground: false,
    }),
};
