import { createStore } from "solid-js/store";

// GOTCHA: mutating the store proxy directly (state.x = ...) bypasses the setter,
// so subscribers are not notified and the UI doesn't update. Always go through
// setState — it makes the immutable update AND notifies the right subscribers.
export default function GotchaStoreMutate() {
  const [state, setState] = createStore({ count: 0 });

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <div style={{ "font-size": "1.3rem" }}>
        count: <strong>{state.count}</strong>
      </div>
      <div style={{ display: "flex", gap: "0.5rem", "flex-wrap": "wrap" }}>
        <button
          style={{ "border-color": "#e0457b", color: "#b91c1c" }}
          onClick={() => {
            // ❌ direct mutation — Solid REJECTS this. In dev it warns in the
            // console ("Cannot mutate a Store directly") and the value is unchanged.
            // (In production the write is simply ignored — no reactivity either way.)
            state.count = state.count + 1;
            console.log("[store] after direct mutation, state.count =", state.count);
          }}
        >
          ❌ state.count = state.count + 1
        </button>
        <button
          style={{ "border-color": "#2e9e58", color: "#15803d" }}
          onClick={() => setState("count", (c) => c + 1)}
        >
          ✅ setState("count", c =&gt; c + 1)
        </button>
      </div>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        Click ❌: the count does NOT move, and the console shows Solid's warning{" "}
        <em>"Cannot mutate a Store directly"</em> — the write is rejected. Click ✅:{" "}
        <code>setState</code> updates correctly. Stores are read like plain objects
        but must be <strong>written</strong> only through their setter.
      </p>
    </div>
  );
}
