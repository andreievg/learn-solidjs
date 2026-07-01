import { createSignal, For } from "solid-js";
import {
  createSolidTable,
  flexRender,
  getCoreRowModel,
  createColumnHelper,
  type VisibilityState,
  type ColumnPinningState,
} from "@tanstack/solid-table";
import { useMedicines, type Medicine } from "./useMedicines";

const col = createColumnHelper<Medicine>();
const columns = [
  col.accessor("name", { header: "Name", size: 200 }),
  col.accessor("category", { header: "Category", size: 140 }),
  col.accessor("supplier", { header: "Supplier", size: 140 }),
  col.accessor("price", { header: "Price", size: 90, cell: (c) => `$${c.getValue().toFixed(2)}` }),
  col.accessor("quantity", { header: "Qty", size: 80 }),
  col.accessor("expiryYear", { header: "Expiry", size: 90 }),
];

// Column features: visibility toggling, pinning (freeze a column left), and
// resizing (drag the header edge). All are just table state.
export default function TableColumns() {
  const medicines = useMedicines();
  const [visibility, setVisibility] = createSignal<VisibilityState>({});
  const [pinning, setPinning] = createSignal<ColumnPinningState>({ left: ["name"], right: [] });

  const table = createSolidTable({
    get data() {
      return medicines().slice(0, 6); // few rows; the point here is columns
    },
    columns,
    state: {
      get columnVisibility() {
        return visibility();
      },
      get columnPinning() {
        return pinning();
      },
    },
    onColumnVisibilityChange: setVisibility,
    onColumnPinningChange: setPinning,
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode: "onChange",
  });

  return (
    <div>
      {/* visibility toggles */}
      <div style={{ display: "flex", gap: "0.75rem", "flex-wrap": "wrap", "margin-bottom": "0.5rem", "font-size": "0.85rem" }}>
        <For each={table.getAllLeafColumns()}>
          {(column) => (
            <label style={{ display: "flex", gap: "0.25rem", "align-items": "center" }}>
              <input
                type="checkbox"
                checked={column.getIsVisible()}
                onChange={column.getToggleVisibilityHandler()}
              />
              {column.id}
            </label>
          )}
        </For>
      </div>

      <div style={{ "overflow-x": "auto" }}>
        <table style={{ "border-collapse": "collapse", "font-size": "0.88rem", width: table.getTotalSize() + "px" }}>
          <thead>
            <For each={table.getHeaderGroups()}>
              {(hg) => (
                <tr>
                  <For each={hg.headers}>
                    {(header) => {
                      const pinned = header.column.getIsPinned();
                      return (
                        <th
                          style={{
                            ...th,
                            width: header.getSize() + "px",
                            position: pinned ? "sticky" : "static",
                            left: pinned === "left" ? "0" : undefined,
                            background: pinned ? "#e0e7ff" : "#f8fafc",
                            "z-index": pinned ? 1 : 0,
                          }}
                        >
                          <div style={{ display: "flex", "align-items": "center", gap: "0.25rem" }}>
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            <button
                              title="pin/unpin left"
                              onClick={() => header.column.pin(pinned === "left" ? false : "left")}
                              style={{ border: "none", background: "none", cursor: "pointer", "font-size": "0.7rem" }}
                            >
                              {pinned === "left" ? "📌" : "📍"}
                            </button>
                          </div>
                          {/* resize handle */}
                          <div
                            onMouseDown={header.getResizeHandler()}
                            style={{
                              position: "absolute",
                              right: 0,
                              top: 0,
                              height: "100%",
                              width: "5px",
                              cursor: "col-resize",
                              "user-select": "none",
                              background: header.column.getIsResizing() ? "#2c5fd1" : "transparent",
                            }}
                          />
                        </th>
                      );
                    }}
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
                    {(cell) => {
                      const pinned = cell.column.getIsPinned();
                      return (
                        <td
                          style={{
                            ...td,
                            width: cell.column.getSize() + "px",
                            position: pinned ? "sticky" : "static",
                            left: pinned === "left" ? "0" : undefined,
                            background: pinned ? "#eef2ff" : "white",
                          }}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      );
                    }}
                  </For>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>
      <p style={{ color: "#64748b", "font-size": "0.85rem", "margin-top": "0.5rem" }}>
        Toggle checkboxes to hide/show columns · 📍/📌 pins a column left (frozen
        while scrolling) · drag a header's right edge to resize.
      </p>
    </div>
  );
}

const th = { border: "1px solid #e2e8f0", padding: "0.4rem 0.6rem", "text-align": "left", position: "relative" } as const;
const td = { border: "1px solid #e2e8f0", padding: "0.4rem 0.6rem" } as const;
