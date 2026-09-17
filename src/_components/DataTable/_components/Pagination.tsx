import * as React from "react";

export type PaginationProps = {
  totalRows: number;
  page: number;
  pageCount: number;
  visibleRowsNumbers: string;
  isPagination: boolean;
  handlePrev: () => void;
  handleNext: () => void;
};

export function Pagination({
  page,
  pageCount,
  visibleRowsNumbers,
  totalRows,
  isPagination,
  handlePrev,
  handleNext,
}: PaginationProps) {
  return isPagination ? (
    <div className="flex flex-col gap-2 border-t border-zinc-200 bg-zinc-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-zinc-500">
        Показано <span className="text-zinc-800">{visibleRowsNumbers}</span> из{" "}
        <span className="text-zinc-800">{totalRows}</span>
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={handlePrev}
          disabled={page <= 0}
        >
          Prev
        </button>
        <span className="text-xs text-zinc-600">
          {page + 1} / {pageCount}
        </span>
        <button
          type="button"
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={handleNext}
          disabled={page + 1 >= pageCount}
        >
          Next
        </button>
      </div>
    </div>
  ) : null;
}
