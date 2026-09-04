"use client"
import { useRouter } from "next/navigation";
import { memo, useCallback, useEffect, useMemo } from "react"
import { Pagination } from "./_components/Pagination";

type ClientPaginationProps = {
    offset: number;
    page: number;
    totalRows: number;
};

export const ClientPagination = memo(({ offset, page = 0, totalRows }: ClientPaginationProps) => {
      const router = useRouter();
      // const pathname = usePathname();
      //  const searchParams = useSearchParams();
    // console.log(searchParams, 'searchParams')
      useEffect(() => {
        router.push(`?page=${page}`)
      }, [router]);
      const pageCount = useMemo(() => offset > 0
      ? Math.max(1, Math.ceil(totalRows / offset))
      : 1, [totalRows, offset]);
//   const page = pagination
//     ? Math.min(Math.max(0, pagination.page), pageCount)
//     : 1;

  const startIndex = useMemo(() => page * offset || 0, [page, offset]);
  const endIndexExclusive = useMemo(() => startIndex + offset || totalRows, [startIndex, totalRows, offset]);
  // const visibleRows = pagination
  //   ? rows.slice(startIndex, endIndexExclusive)
  //   : rows;
// const visibleRows = rows
const visibleRowsNumbers = useMemo(() => `${totalRows === 0 ? 0 : startIndex + 1}–
             ${Math.min(endIndexExclusive, totalRows)}`, [totalRows, startIndex, endIndexExclusive])
const onPageChange = useCallback((page: number) => {
     console.log(page, ' handleChangePage')
  router.push(`?page=${page}`)
}, [router])
  const handlePrev = useCallback(() => onPageChange(Math.max(0, page - 1)), []);
  const handleNext = useCallback(() =>
    onPageChange(Math.min(pageCount, page + 1)), []);
    return (
<Pagination page={page}
pageCount={pageCount}
visibleRowsNumbers={visibleRowsNumbers}
  totalRows={totalRows}
  isPagination={true}
  handlePrev={handlePrev}
  handleNext={handleNext}/>
    )
})