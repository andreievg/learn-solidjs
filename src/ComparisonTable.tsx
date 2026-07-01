import { For, type JSX } from "solid-js";

/**
 * A small, consistent comparison table.
 *
 *   <ComparisonTable
 *     columns={["", "<For>", "<Index>"]}
 *     rows={[
 *       ["Keyed by", "item reference", "array index"],
 *       ["Best when", "add/remove/reorder", "fixed slots, values mutate"],
 *     ]}
 *   />
 *
 * Cells may be strings or JSX (so you can drop <code> in).
 */
export default function ComparisonTable(props: {
  columns: JSX.Element[];
  rows: JSX.Element[][];
}) {
  return (
    <div style={{ "overflow-x": "auto", margin: "1rem 0" }}>
      <table style={{ "border-collapse": "collapse", width: "100%", "font-size": "0.9rem" }}>
        <thead>
          <tr>
            <For each={props.columns}>
              {(col, i) => (
                <th
                  style={{
                    border: "1px solid #e2e8f0",
                    padding: "0.5rem 0.75rem",
                    "text-align": "left",
                    background: "#f8fafc",
                    "font-weight": i() === 0 ? 400 : 700,
                    color: i() === 0 ? "#94a3b8" : "#1e293b",
                  }}
                >
                  {col}
                </th>
              )}
            </For>
          </tr>
        </thead>
        <tbody>
          <For each={props.rows}>
            {(row) => (
              <tr>
                <For each={row}>
                  {(cell, i) => (
                    <td
                      style={{
                        border: "1px solid #e2e8f0",
                        padding: "0.5rem 0.75rem",
                        "vertical-align": "top",
                        color: i() === 0 ? "#475569" : "#1e293b",
                        "font-weight": i() === 0 ? 600 : 400,
                      }}
                    >
                      {cell}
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
