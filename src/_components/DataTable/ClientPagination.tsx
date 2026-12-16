"use client";
import React, { useState } from "react";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { memo, useCallback, useEffect, useMemo } from "react";
import { Pagination } from "./_components/Pagination";
// import { useRouter } from "next/router";

type ClientPaginationProps = {
  offset: number;
  page: number;
  totalRows: number;
  setPage?: (page: number) => void;
};

export const ClientPagination = memo(
  ({ offset, page = 0, totalRows, setPage }: ClientPaginationProps) => {
    const [numPage, setNumPage] = useState(Number(page));
    const pathname = usePathname();
    const params = useParams<{ page: string }>();
    const router = useRouter();

    useEffect(() => {
      const query = params.page || 0;
      console.log(query, "query");
      if (Number(query) !== numPage) {
        // window.history.pushState(null, "", `${pathname}?page=${numPage}`);
        router.push(`/${numPage}`, { scroll: false });
      }
    }, []);

    const pageCount = useMemo(
      () => (offset > 0 ? Math.max(1, Math.ceil(totalRows / offset)) : 1),
      [totalRows, offset]
    );
    const startIndex = useMemo(() => numPage * offset || 0, [numPage, offset]);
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
        // window.history.pushState(null, "", `${pathname}?page=${page}`);
        router.push(`/${page}`, { scroll: false });
        setNumPage(page);
      },
      [page, pathname]
    );
    const handlePrev = useCallback(
      () => onPageChange(Math.max(0, numPage - 1)),
      [numPage]
    );
    const handleNext = useCallback(
      () => onPageChange(Math.min(pageCount - 1, numPage + 1)),
      [numPage]
    );

    return (
      <Pagination
        page={numPage}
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
