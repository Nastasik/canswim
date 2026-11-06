"use client";
import React from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { memo, useCallback, useEffect, useMemo } from "react";
import { Pagination } from "./_components/Pagination";

type ClientPaginationProps = {
  offset: number;
  page: number;
  totalRows: number;
  setPage: (page: number) => void;
};

export const ClientPagination = memo(
  ({ offset, page = 0, totalRows, setPage }: ClientPaginationProps) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
      const query = searchParams.get("page") || 0;
      console.log(query, "query");
      if (Number(query) !== page) {
        window.history.pushState(null, "", `${pathname}?page=${page}`);
      }
    }, []);

    const pageCount = useMemo(
      () => (offset > 0 ? Math.max(1, Math.ceil(totalRows / offset)) : 1),
      [totalRows, offset]
    );
    const startIndex = useMemo(() => page * offset || 0, [page, offset]);
    const endIndexExclusive = useMemo(
      () => startIndex + offset || totalRows,
      [startIndex, totalRows, offset]
    );
    const visibleRowsNumbers = useMemo(
      () => `${totalRows === 0 ? 0 : startIndex + 1}–
             ${Math.min(endIndexExclusive, totalRows)}`,
      [totalRows, startIndex, endIndexExclusive]
    );

    const onPageChange = useCallback(
      (page: number) => {
        //чтобы не было повторного перерендеринга всей страницы пишем так:
        window.history.pushState(null, "", `${pathname}?page=${page}`);
        setPage(page);
      },
      [page, pathname]
    );
    const handlePrev = useCallback(
      () => onPageChange(Math.max(0, page - 1)),
      [page]
    );
    const handleNext = useCallback(
      () => onPageChange(Math.min(pageCount - 1, page + 1)),
      [page]
    );

    return (
      <Pagination
        page={page}
        pageCount={pageCount}
        visibleRowsNumbers={visibleRowsNumbers}
        totalRows={totalRows}
        isPagination={true}
        handlePrev={handlePrev}
        handleNext={handleNext}
      />
    );
  }
);
