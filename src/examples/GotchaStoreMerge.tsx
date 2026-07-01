import { createStore } from "solid-js/store";

// GOTCHA: setState MERGES at an object path, but REPLACES at a leaf/array path.
//
//   setState("user", { name: "Grace" })   // object path → MERGE (age kept)
//   setState("user", "name", "Grace")      // leaf path   → replace that leaf
//   setState("tags", ["x"])                // array path  → REPLACE whole array
//
// The trap: reaching for an object to "update one array element" doesn't merge
// into elements — you target the element by index instead.
export default function GotchaStoreMerge() {
  const [state, setState] = createStore({
    user: { name: "Ada", age: 36 },
    tags: ["solid", "reactive"],
  });

  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <div style={{ padding: "0.6rem 0.85rem", border: "1px solid #e2e8f0", "border-radius": "8px" }}>
        user = <strong>{`{ name: "${state.user.name}", age: ${state.user.age} }`}</strong>
        <br />
        tags = <strong>{JSON.stringify(state.tags)}</strong>
      </div>

      <div>
        <div style={{ "font-weight": 600, color: "#15803d", "margin-bottom": "0.25rem" }}>
          ✅ object path → MERGE (siblings preserved)
        </div>
        <div style={{ display: "flex", gap: "0.5rem", "flex-wrap": "wrap" }}>
          <button onClick={() => setState("user", { name: "Grace" })}>
            setState("user", &#123; name: "Grace" &#125;)
          </button>
          <button onClick={() => setState("user", "age", (a) => a + 1)}>
            setState("user", "age", a =&gt; a+1)
          </button>
        </div>
        <p style={{ "font-size": "0.85rem", color: "#64748b", margin: "0.25rem 0 0" }}>
          Set the name via an object: <code>age</code> stays — it was merged, not
          replaced.
        </p>
      </div>

      <div>
        <div style={{ "font-weight": 600, color: "#b91c1c", "margin-bottom": "0.25rem" }}>
          ❌ array path → REPLACE (whole array swapped)
        </div>
        <div style={{ display: "flex", gap: "0.5rem", "flex-wrap": "wrap" }}>
          <button onClick={() => setState("tags", ["typescript"])}>
            ❌ setState("tags", ["typescript"]) — replaces all
          </button>
          <button onClick={() => setState("tags", state.tags.length, "added")}>
            ✅ setState("tags", len, "added") — append by index
          </button>
        </div>
        <p style={{ "font-size": "0.85rem", color: "#64748b", margin: "0.25rem 0 0" }}>
          The ❌ button replaces the entire <code>tags</code> array (it's not an
          object, so nothing merges). To add/edit an item, target it by index
          like the ✅ button.
        </p>
      </div>

      <button
        style={{ "justify-self": "start", "border-color": "#cbd5e1" }}
        onClick={() => setState({ user: { name: "Ada", age: 36 }, tags: ["solid", "reactive"] })}
      >
        reset
      </button>
    </div>
  );
}
