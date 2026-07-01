import { createSignal, For, Show } from "solid-js";
import {
  createSolidTable,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  createColumnHelper,
  type RowSelectionState,
  type ExpandedState,
} from "@tanstack/solid-table";
import { useMedicines, type Medicine } from "./useMedicines";

const col = createColumnHelper<Medicine>();
const columns = [
  // a checkbox column: header selects the page, cell selects the row
  col.display({
    id: "select",
    header: (h) => (
      <input
        type="checkbox"
        checked={h.table.getIsAllPageRowsSelected()}
        // indeterminate is a DOM property, not an attribute — set it via ref
        ref={(el) => (el.indeterminate = h.table.getIsSomePageRowsSelected())}
        onChange={h.table.getToggleAllPageRowsSelectedHandler()}
      />
    ),
    cell: (c) => (
      <input type="checkbox" checked={c.row.getIsSelected()} onChange={c.row.getToggleSelectedHandler()} />
    ),
  }),
  // an expander column
  col.display({
    id: "expander",
    header: () => null,
    cell: (c) => (
      <button
        onClick={c.row.getToggleExpandedHandler()}
        style={{ border: "none", background: "none", cursor: "pointer" }}
      >
        {c.row.getIsExpanded() ? "▼" : "▶"}
      </button>
    ),
  }),
  col.accessor("name", { header: "Name" }),
  col.accessor("category", { header: "Category" }),
  col.accessor("price", { header: "Price", cell: (c) => `$${c.getValue().toFixed(2)}` }),
];

// Row selection (checkboxes, select-all-on-page) + row expansion (a detail panel
// under each row).
export default function TableSelection() {
  const medicines = useMedicines();
  const [selection, setSelection] = createSignal<RowSelectionState>({});
  const [expanded, setExpanded] = createSignal<ExpandedState>({});

  const table = createSolidTable({
    get data() {
      return medicines();
    },
    columns,
    state: {
      get rowSelection() {
        return selection();
      },
      get expanded() {
        return expanded();
      },
    },
    onRowSelectionChange: setSelection,
    onExpandedChange: setExpanded,
    getRowCanExpand: () => true,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 6 } },
  });

  return (
    <div>
      <p style={{ color: "#64748b", "font-size": "0.85rem", margin: "0 0 0.5rem" }}>
        Selected: <strong>{Object.keys(selection()).length}</strong> row(s). Check
        rows or the header box; click ▶ to expand a detail panel.
      </p>
      <table style={{ "border-collapse": "collapse", width: "100%", "font-size": "0.88rem" }}>
        <thead>
          <For each={table.getHeaderGroups()}>
            {(hg) => (
              <tr>
                <For each={hg.headers}>
                  {(header) => <th style={th}>{flexRender(header.column.columnDef.header, header.getContext())}</th>}
                </For>
              </tr>
            )}
          </For>
        </thead>
        <tbody>
          <For each={table.getRowModel().rows}>
            {(row) => (
              <>
                <tr style={{ background: row.getIsSelected() ? "#eff6ff" : "white" }}>
                  <For each={row.getVisibleCells()}>
                    {(cell) => <td style={td}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>}
                  </For>
                </tr>
                <Show when={row.getIsExpanded()}>
                  <tr>
                    <td style={{ ...td, background: "#f8fafc" }} colSpan={columns.length}>
                      <div style={{ padding: "0.25rem 0.5rem", "font-size": "0.85rem", color: "#475569" }}>
                        <strong>{row.original.name}</strong> — supplier {row.original.supplier},{" "}
                        {row.original.quantity} in stock, expires {row.original.expiryYear}.
                      </div>
                    </td>
                  </tr>
                </Show>
              </>
            )}
          </For>
        </tbody>
      </table>
      <div style={{ display: "flex", gap: "0.5rem", "margin-top": "0.5rem" }}>
        <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>‹ prev</button>
        <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>next ›</button>
      </div>
    </div>
  );
}

const th = { border: "1px solid #e2e8f0", padding: "0.4rem 0.6rem", "text-align": "left", background: "#f8fafc" } as const;
const td = { border: "1px solid #e2e8f0", padding: "0.4rem 0.6rem" } as const;
