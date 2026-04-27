import * as React from "react";

export type DataTableColumn<T> = {
  key: string;
  header: React.ReactNode;
  cell: (row: T) => React.ReactNode;
  className?: string;
};

export type DataTableProps<T> = {
  columns: Array<DataTableColumn<T>>;
  rows: T[];
  getRowKey?: (row: T, index: number) => string;
  emptyState?: React.ReactNode;
  onRowClick?: (row: T) => void;
  pagination?: {
    page: number;
    pageSize: number;
    onPageChange: (page: number) => void;
  };
};

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  emptyState = "Нет данных",
  onRowClick,
  pagination,
}: DataTableProps<T>) {
  const totalRows = rows.length;
  const pageSize = pagination?.pageSize ?? totalRows;
  const pageCount =
    pagination && pageSize > 0 ? Math.max(1, Math.ceil(totalRows / pageSize)) : 1;
  const page = pagination
    ? Math.min(Math.max(1, pagination.page), pageCount)
    : 1;
  const startIndex = pagination ? (page - 1) * pageSize : 0;
  const endIndexExclusive = pagination ? startIndex + pageSize : totalRows;
  const visibleRows = pagination ? rows.slice(startIndex, endIndexExclusive) : rows;

  const handlePrev = () => pagination?.onPageChange(Math.max(1, page - 1));
  const handleNext = () => pagination?.onPageChange(Math.min(pageCount, page + 1));

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-0 text-sm">
          <thead className="bg-zinc-50 text-zinc-700">
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  scope="col"
                  className={[
                    "whitespace-nowrap border-b border-zinc-200 px-4 py-3 text-left font-medium",
                    c.className ?? "",
                  ].join(" ")}
                >
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {visibleRows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-zinc-500"
                >
                  {emptyState}
                </td>
              </tr>
            ) : (
              visibleRows.map((row, idx) => (
                <tr
                  key={
                    getRowKey?.(
                      row,
                      pagination ? startIndex + idx : idx,
                    ) ?? String(pagination ? startIndex + idx : idx)
                  }
                  className={[
                    "text-zinc-800 hover:bg-zinc-50",
                    onRowClick ? "cursor-pointer" : "",
                  ].join(" ")}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                >
                  {columns.map((c) => (
                    <td
                      key={c.key}
                      className={[
                        "border-b border-zinc-100 px-4 py-3 align-middle",
                        c.className ?? "",
                      ].join(" ")}
                    >
                      {c.cell(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className="flex flex-col gap-2 border-t border-zinc-200 bg-zinc-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-500">
            Показано{" "}
            <span className="text-zinc-800">
              {totalRows === 0 ? 0 : startIndex + 1}–{Math.min(endIndexExclusive, totalRows)}
            </span>{" "}
            из <span className="text-zinc-800">{totalRows}</span>
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handlePrev}
              disabled={page <= 1}
            >
              Prev
            </button>
            <span className="text-xs text-zinc-600">
              {page} / {pageCount}
            </span>
            <button
              type="button"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleNext}
              disabled={page >= pageCount}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

