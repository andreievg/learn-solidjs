import { createSignal, For, Show } from "solid-js";
import {
  createSolidTable,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  createColumnHelper,
  type SortingState,
  type ColumnFiltersState,
} from "@tanstack/solid-table";
import { useMedicines, type Medicine } from "./useMedicines";

const col = createColumnHelper<Medicine>();
const columns = [
  col.accessor("name", { header: "Name" }),
  col.accessor("category", { header: "Category" }),
  col.accessor("supplier", { header: "Supplier" }),
  col.accessor("price", { header: "Price", cell: (c) => `$${c.getValue().toFixed(2)}` }),
  col.accessor("quantity", { header: "Qty" }),
  col.accessor("expiryYear", { header: "Expiry" }),
];

// Core table: sorting + global filter + pagination. The Solid adapter needs
// state passed REACTIVELY — hold each slice in a signal and wire it via getters
// on `state` plus the on*Change callbacks.
export default function TableCore() {
  const medicines = useMedicines();
  const [sorting, setSorting] = createSignal<SortingState>([]);
  const [filter, setFilter] = createSignal("");
  const [colFilters, setColFilters] = createSignal<ColumnFiltersState>([]);

  const table = createSolidTable({
    // getters so the table re-reads reactively
    get data() {
      return medicines();
    },
    columns,
    state: {
      get sorting() {
        return sorting();
      },
      get globalFilter() {
        return filter();
      },
      get columnFilters() {
        return colFilters();
      },
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFilter,
    onColumnFiltersChange: setColFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 8 } },
  });

  return (
    <div>
      <div style={{ display: "flex", gap: "0.75rem", "align-items": "center", "margin-bottom": "0.5rem" }}>
        <input
          placeholder="global filter…"
          value={filter()}
          onInput={(e) => setFilter(e.currentTarget.value)}
          style={{ padding: "0.3rem 0.5rem" }}
        />
        <span style={{ color: "#64748b", "font-size": "0.85rem" }}>
          {table.getFilteredRowModel().rows.length} of {medicines().length} rows
        </span>
      </div>

      <table style={{ "border-collapse": "collapse", width: "100%", "font-size": "0.88rem" }}>
        <thead>
          <For each={table.getHeaderGroups()}>
            {(hg) => (
              <tr>
                <For each={hg.headers}>
                  {(header) => (
                    <th
                      style={{ ...th, cursor: header.column.getCanSort() ? "pointer" : "default" }}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {{ asc: " ▲", desc: " ▼" }[header.column.getIsSorted() as string] ?? ""}
                    </th>
                  )}
                </For>
              </tr>
            )}
          </For>
        </thead>
        <tbody>
          <For each={table.getRowModel().rows}>
            {(row) => (
              <tr>
                <For each={row.getVisibleCells()}>
                  {(cell) => <td style={td}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>}
                </For>
              </tr>
            )}
          </For>
        </tbody>
      </table>

      <div style={{ display: "flex", gap: "0.5rem", "align-items": "center", "margin-top": "0.5rem" }}>
        <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>‹ prev</button>
        <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>next ›</button>
        <span style={{ color: "#64748b", "font-size": "0.85rem" }}>
          page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </span>
        <Show when={sorting().length > 0}>
          <button onClick={() => setSorting([])} style={{ "margin-left": "auto" }}>clear sort</button>
        </Show>
      </div>
    </div>
  );
}

const th = { border: "1px solid #e2e8f0", padding: "0.4rem 0.6rem", "text-align": "left", background: "#f8fafc", "user-select": "none" } as const;
const td = { border: "1px solid #e2e8f0", padding: "0.4rem 0.6rem" } as const;
