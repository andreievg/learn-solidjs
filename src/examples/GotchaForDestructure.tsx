import { For } from "solid-js";
import { createStore } from "solid-js/store";

// GOTCHA: destructuring the <For> callback's item snapshots its fields.
//
// <For> keys by item REFERENCE and runs the callback once per row. It does NOT
// re-run the callback when a FIELD changes in place. Backed by a store, we can
// mutate `items[i].label` WITHOUT changing the row's identity — so the fixed
// side (reads item.label, a tracked store path) updates, while the destructured
// side (captured `label` once) is frozen.
export default function GotchaForDestructure() {
  const [state, setState] = createStore({
    items: [
      { id: 1, label: "alpha" },
      { id: 2, label: "beta" },
    ],
  });

  // mutate each label in place via the store — same row references, new field value
  const shout = () =>
    state.items.forEach((_, i) => setState("items", i, "label", (l) => l.toUpperCase()));

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <button onClick={shout}>UPPERCASE the labels (in place, via setState)</button>
      <div style={{ display: "grid", "grid-template-columns": "1fr 1fr", gap: "0.75rem" }}>
        <div style={{ border: "1px solid #e0457b", "border-radius": "8px", padding: "0.6rem" }}>
          <div style={{ color: "#b91c1c", "font-weight": 600 }}>❌ destructured item</div>
          <ul style={{ margin: "0.25rem 0 0" }}>
            <For each={state.items}>
              {({ label }) => <li>{label}</li>}
            </For>
          </ul>
        </div>
        <div style={{ border: "1px solid #2e9e58", "border-radius": "8px", padding: "0.6rem" }}>
          <div style={{ color: "#15803d", "font-weight": 600 }}>✅ item.label</div>
          <ul style={{ margin: "0.25rem 0 0" }}>
            <For each={state.items}>
              {(item) => <li>{item.label}</li>}
            </For>
          </ul>
        </div>
      </div>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        Click the button: the ✅ list updates to ALPHA/BETA; the ❌ list stays
        lowercase because <code>{"{ label }"}</code> captured the value once and{" "}
        <code>&lt;For&gt;</code> didn't re-run the row (its reference didn't change).
      </p>
    </div>
  );
}
