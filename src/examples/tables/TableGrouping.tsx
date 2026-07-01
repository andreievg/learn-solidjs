import { createSignal, For } from "solid-js";
import {
  createSolidTable,
  flexRender,
  getCoreRowModel,
  getGroupedRowModel,
  getExpandedRowModel,
  createColumnHelper,
  type GroupingState,
  type ExpandedState,
} from "@tanstack/solid-table";
import { useMedicines, type Medicine } from "./useMedicines";

const col = createColumnHelper<Medicine>();
const columns = [
  col.accessor("category", { header: "Category" }),
  col.accessor("name", {
    header: "Name",
    // aggregate: how many items are in the group
    aggregationFn: "count",
    aggregatedCell: (c) => <em style={{ color: "#64748b" }}>{c.getValue<number>()} items</em>,
  }),
  col.accessor("price", {
    header: "Avg price",
    aggregationFn: "mean",
    cell: (c) => `$${c.getValue().toFixed(2)}`,
    aggregatedCell: (c) => <strong>${(c.getValue<number>()).toFixed(2)} avg</strong>,
  }),
  col.accessor("quantity", {
    header: "Total qty",
    aggregationFn: "sum",
    aggregatedCell: (c) => <strong>{c.getValue<number>()}</strong>,
  }),
];

// Grouping + aggregation: group rows by a column and roll up the others
// (count / mean / sum). Expand a group to see its rows.
export default function TableGrouping() {
  const medicines = useMedicines();
  const [grouping, setGrouping] = createSignal<GroupingState>(["category"]);
  const [expanded, setExpanded] = createSignal<ExpandedState>({});

  const table = createSolidTable({
    get data() {
      return medicines();
    },
    columns,
    state: {
      get grouping() {
        return grouping();
      },
      get expanded() {
        return expanded();
      },
    },
    onGroupingChange: setGrouping,
    onExpandedChange: setExpanded,
    getCoreRowModel: getCoreRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  });

  return (
    <div>
      <p style={{ color: "#64748b", "font-size": "0.85rem", margin: "0 0 0.5rem" }}>
        Grouped by <code>category</code>. Click a group row to expand it. Name shows
        a <code>count</code>, price a <code>mean</code>, quantity a <code>sum</code>.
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
              <tr style={{ background: row.getIsGrouped() ? "#f1f5f9" : "white" }}>
                <For each={row.getVisibleCells()}>
                  {(cell) => (
                    <td style={td}>
                      {cell.getIsGrouped() ? (
                        <button
                          onClick={row.getToggleExpandedHandler()}
                          style={{ border: "none", background: "none", cursor: "pointer", "font-weight": 600 }}
                        >
                          {row.getIsExpanded() ? "▼" : "▶"}{" "}
                          {flexRender(cell.column.columnDef.cell, cell.getContext())} ({row.subRows.length})
                        </button>
                      ) : cell.getIsAggregated() ? (
                        flexRender(cell.column.columnDef.aggregatedCell ?? cell.column.columnDef.cell, cell.getContext())
                      ) : cell.getIsPlaceholder() ? null : (
                        flexRender(cell.column.columnDef.cell, cell.getContext())
                      )}
                    </td>
                  )}
                </For>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
}

const th = { border: "1px solid #e2e8f0", padding: "0.4rem 0.6rem", "text-align": "left", background: "#f8fafc" } as const;
const td = { border: "1px solid #e2e8f0", padding: "0.4rem 0.6rem" } as const;
