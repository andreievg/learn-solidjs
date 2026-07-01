import { For, Show } from "solid-js";
import { useItems } from "./ItemsContext";

// Reads the SHARED, reconciled item list from context. It knows nothing about
// the create form — it just renders the current items. When the form calls
// refetch() (from context), reconcile updates the store in place and <For>
// adds only the new row (existing rows keep their DOM — see ItemsContext).
export default function ItemList() {
  const { items, loading } = useItems();

  return (
    <div>
      <h3 style={{ "margin-bottom": "0.25rem" }}>
        Items{" "}
        <Show when={loading()}>
          <span style={{ color: "#94a3b8", "font-size": "0.8rem", "font-weight": 400 }}>updating…</span>
        </Show>
      </h3>
      <table style={{ "border-collapse": "collapse", width: "100%", "font-size": "0.92rem" }}>
        <thead>
          <tr>
            {["Item", "Category", "Quantity"].map((h) => (
              <th style={th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <For each={items()} fallback={<tr><td style={td} colSpan={3}>no items yet</td></tr>}>
            {(item) => (
              <tr>
                <td style={td}>{item.name}</td>
                <td style={td}>{item.category}</td>
                <td style={td}>{item.quantity}</td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
}

const th = { border: "1px solid #e2e8f0", padding: "0.5rem 0.75rem", "text-align": "left", background: "#f8fafc" } as const;
const td = { border: "1px solid #e2e8f0", padding: "0.5rem 0.75rem" } as const;
